// Supabase-backed blog queries + mutations.
// Functions accept a supabase client so they work with the static client
// (public ISR pages), the browser client (admin), etc.

function normalizePost(row) {
  if (!row) return null;
  return {
    id: row.id,
    slug: row.slug,
    title: row.title,
    excerpt: row.excerpt,
    content: row.content,
    coverImage: row.cover_image_url,
    published: row.published,
    publishedAt: row.published_at,
    createdAt: row.created_at,
    updatedAt: row.updated_at,
  };
}

// ---------- Public reads (published only) ----------

export async function fetchPublishedPosts(supabase) {
  const { data, error } = await supabase
    .from("blog_posts")
    .select("*")
    .eq("published", true)
    .order("published_at", { ascending: false });
  if (error) throw error;
  return data.map(normalizePost);
}

export async function fetchPublishedPostBySlug(supabase, slug) {
  const { data, error } = await supabase
    .from("blog_posts")
    .select("*")
    .eq("slug", slug)
    .eq("published", true)
    .maybeSingle();
  if (error) throw error;
  return normalizePost(data);
}

// ---------- Admin reads (all, incl. drafts) ----------

export async function fetchAllPosts(supabase) {
  const { data, error } = await supabase
    .from("blog_posts")
    .select("*")
    .order("created_at", { ascending: false });
  if (error) throw error;
  return data.map(normalizePost);
}

export async function fetchPostById(supabase, id) {
  const { data, error } = await supabase
    .from("blog_posts")
    .select("*")
    .eq("id", id)
    .maybeSingle();
  if (error) throw error;
  return normalizePost(data);
}

// ---------- Admin mutations ----------

export async function createPost(supabase, { slug, title, excerpt, content, coverImageUrl, published }) {
  const { data, error } = await supabase
    .from("blog_posts")
    .insert({
      slug,
      title,
      excerpt: excerpt || null,
      content: content || null,
      cover_image_url: coverImageUrl,
      published: !!published,
      published_at: published ? new Date().toISOString() : null,
    })
    .select()
    .single();
  if (error) throw error;
  return normalizePost(data);
}

export async function updatePost(
  supabase,
  id,
  { slug, title, excerpt, content, coverImageUrl, published, wasPublished }
) {
  const patch = {
    slug,
    title,
    excerpt: excerpt || null,
    content: content || null,
    published: !!published,
    updated_at: new Date().toISOString(),
  };
  if (coverImageUrl) patch.cover_image_url = coverImageUrl;
  // stamp published_at the first time it goes live; keep it once set
  if (published && !wasPublished) patch.published_at = new Date().toISOString();

  const { data, error } = await supabase
    .from("blog_posts")
    .update(patch)
    .eq("id", id)
    .select()
    .single();
  if (error) throw error;
  return normalizePost(data);
}

export async function deletePost(supabase, id) {
  const { error } = await supabase.from("blog_posts").delete().eq("id", id);
  if (error) throw error;
}

// ---------- Storage ----------

function extractBlogPath(url) {
  const marker = "/blog-images/";
  const i = url?.indexOf(marker);
  return i >= 0 ? url.slice(i + marker.length) : null;
}

export async function uploadBlogImage(supabase, file, folder = "posts") {
  const ext = file.name.split(".").pop();
  const path = `${folder}/${crypto.randomUUID()}.${ext}`;
  const { error } = await supabase.storage.from("blog-images").upload(path, file, {
    cacheControl: "3600",
    upsert: false,
  });
  if (error) throw error;
  const { data } = supabase.storage.from("blog-images").getPublicUrl(path);
  return data.publicUrl;
}

export async function deleteBlogImage(supabase, url) {
  const path = extractBlogPath(url);
  if (path) {
    await supabase.storage.from("blog-images").remove([path]).catch(() => {});
  }
}
