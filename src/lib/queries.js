// Supabase-backed catalogue queries + mutations.
// Functions accept a supabase client instance so the same function works
// with either the server client (Server Components) or the browser client
// (Client Components / React Query hooks).

function normalizeProduct(row) {
  if (!row) return null;
  const imageObjects = (row.images || [])
    .slice()
    .sort((a, b) => a.position - b.position)
    .map((img) => ({ id: img.id, url: img.url, position: img.position }));
  const images = imageObjects.map((img) => img.url);

  return {
    id: row.id,
    name: row.name,
    description: row.description,
    price: row.price != null ? Number(row.price) : null,
    oldPrice: row.old_price != null ? Number(row.old_price) : null,
    badge: row.badge,
    category: row.category?.slug,
    categoryName: row.category?.name,
    categoryId: row.category_id,
    images,
    imageObjects,
    image: images[0] || "/products/football-hero.jpg",
    createdAt: row.created_at,
  };
}

function normalizeCategory(row) {
  if (!row) return null;
  return {
    id: row.id,
    slug: row.slug,
    name: row.name,
    tagline: row.tagline,
    description: row.description,
    image: row.image_url,
    accent: row.accent,
  };
}

const PRODUCT_SELECT = "*, category:categories(*), images:product_images(*)";

// ---------- Reads ----------

export async function fetchCategories(supabase) {
  const { data, error } = await supabase
    .from("categories")
    .select("*")
    .order("name", { ascending: true });
  if (error) throw error;
  return data.map(normalizeCategory);
}

export async function fetchCategoryBySlug(supabase, slug) {
  const { data, error } = await supabase
    .from("categories")
    .select("*")
    .eq("slug", slug)
    .maybeSingle();
  if (error) throw error;
  return normalizeCategory(data);
}

export async function fetchProducts(supabase) {
  const { data, error } = await supabase
    .from("products")
    .select(PRODUCT_SELECT)
    .order("created_at", { ascending: false });
  if (error) throw error;
  return data.map(normalizeProduct);
}

export async function fetchProductsByCategory(supabase, categorySlug) {
  const category = await fetchCategoryBySlug(supabase, categorySlug);
  if (!category) return [];

  const { data, error } = await supabase
    .from("products")
    .select(PRODUCT_SELECT)
    .eq("category_id", category.id)
    .order("created_at", { ascending: false });
  if (error) throw error;
  return data.map(normalizeProduct);
}

export async function fetchProduct(supabase, id) {
  const { data, error } = await supabase
    .from("products")
    .select(PRODUCT_SELECT)
    .eq("id", id)
    .maybeSingle();
  if (error) throw error;
  return normalizeProduct(data);
}

export async function fetchFeaturedProducts(supabase, limit = 4) {
  const { data, error } = await supabase
    .from("products")
    .select(PRODUCT_SELECT)
    .in("badge", ["Best Seller", "New"])
    .order("created_at", { ascending: false })
    .limit(limit);
  if (error) throw error;
  return data.map(normalizeProduct);
}

const DEFAULT_SETTINGS = { shippingFee: 250, freeShippingThreshold: 5000 };

export async function fetchStoreSettings(supabase) {
  const { data, error } = await supabase
    .from("store_settings")
    .select("*")
    .eq("id", 1)
    .maybeSingle();
  if (error) throw error;
  if (!data) return DEFAULT_SETTINGS;
  return {
    shippingFee: Number(data.shipping_fee),
    freeShippingThreshold: Number(data.free_shipping_threshold),
  };
}

export async function updateStoreSettings(supabase, { shippingFee, freeShippingThreshold }) {
  const { data, error } = await supabase
    .from("store_settings")
    .update({
      shipping_fee: shippingFee,
      free_shipping_threshold: freeShippingThreshold,
      updated_at: new Date().toISOString(),
    })
    .eq("id", 1)
    .select()
    .single();
  if (error) throw error;
  return { shippingFee: Number(data.shipping_fee), freeShippingThreshold: Number(data.free_shipping_threshold) };
}

export async function fetchCategoryCounts(supabase) {
  const { data, error } = await supabase.from("products").select("category_id");
  if (error) throw error;
  const counts = {};
  for (const row of data) {
    counts[row.category_id] = (counts[row.category_id] || 0) + 1;
  }
  return counts;
}

// ---------- Admin mutations ----------

export async function createCategory(supabase, { slug, name, tagline, description, imageUrl, accent }) {
  const { data, error } = await supabase
    .from("categories")
    .insert({
      slug,
      name,
      tagline: tagline || null,
      description: description || null,
      image_url: imageUrl || null,
      accent: accent || null,
    })
    .select()
    .single();
  if (error) throw error;
  return normalizeCategory(data);
}

export async function updateCategory(
  supabase,
  id,
  { slug, name, tagline, description, imageUrl, accent }
) {
  const patch = {
    slug,
    name,
    tagline: tagline || null,
    description: description || null,
    accent: accent || null,
  };
  if (imageUrl) patch.image_url = imageUrl;

  const { data, error } = await supabase
    .from("categories")
    .update(patch)
    .eq("id", id)
    .select()
    .single();
  if (error) throw error;
  return normalizeCategory(data);
}

export async function deleteCategory(supabase, id) {
  const { error } = await supabase.from("categories").delete().eq("id", id);
  if (error) throw error;
}

export async function createProduct(
  supabase,
  { categoryId, name, description, price, oldPrice, badge, imageUrls }
) {
  const { data: product, error } = await supabase
    .from("products")
    .insert({
      category_id: categoryId,
      name,
      description: description || null,
      price: price ?? null,
      // an old (discounted-from) price only makes sense when there's a price
      old_price: price != null ? oldPrice || null : null,
      badge: badge || null,
    })
    .select()
    .single();
  if (error) throw error;

  if (imageUrls?.length) {
    const rows = imageUrls.map((url, i) => ({ product_id: product.id, url, position: i }));
    const { error: imgError } = await supabase.from("product_images").insert(rows);
    if (imgError) throw imgError;
  }

  return product;
}

export async function updateProduct(
  supabase,
  id,
  { categoryId, name, description, price, oldPrice, badge }
) {
  const { data, error } = await supabase
    .from("products")
    .update({
      category_id: categoryId,
      name,
      description: description || null,
      price: price ?? null,
      old_price: price != null ? oldPrice || null : null,
      badge: badge || null,
    })
    .eq("id", id)
    .select()
    .single();
  if (error) throw error;
  return data;
}

export async function deleteProduct(supabase, id) {
  const { error } = await supabase.from("products").delete().eq("id", id);
  if (error) throw error;
}

export async function addProductImages(supabase, productId, urls, startPosition = 0) {
  if (!urls?.length) return;
  const rows = urls.map((url, i) => ({ product_id: productId, url, position: startPosition + i }));
  const { error } = await supabase.from("product_images").insert(rows);
  if (error) throw error;
}

export async function deleteProductImage(supabase, image) {
  const { error } = await supabase.from("product_images").delete().eq("id", image.id);
  if (error) throw error;

  const path = extractStoragePath(image.url);
  if (path) {
    await supabase.storage.from("product-images").remove([path]).catch(() => {});
  }
}

// ---------- Storage uploads ----------

function extractStoragePath(url) {
  const marker = "/product-images/";
  const i = url?.indexOf(marker);
  return i >= 0 ? url.slice(i + marker.length) : null;
}

export async function uploadImage(supabase, file, folder = "misc") {
  const ext = file.name.split(".").pop();
  const path = `${folder}/${crypto.randomUUID()}.${ext}`;
  const { error } = await supabase.storage.from("product-images").upload(path, file, {
    cacheControl: "3600",
    upsert: false,
  });
  if (error) throw error;
  const { data } = supabase.storage.from("product-images").getPublicUrl(path);
  return data.publicUrl;
}

export async function uploadImages(supabase, files, folder = "products") {
  const urls = [];
  for (const file of files) {
    urls.push(await uploadImage(supabase, file, folder));
  }
  return urls;
}

export async function deleteStorageImage(supabase, url) {
  const path = extractStoragePath(url);
  if (path) {
    await supabase.storage.from("product-images").remove([path]).catch(() => {});
  }
}
