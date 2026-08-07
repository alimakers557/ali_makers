import Image from "next/image";
import { notFound } from "next/navigation";
import { createStaticClient } from "@/utils/supabase/static";
import { fetchPublishedPostBySlug, fetchPublishedPosts } from "@/lib/blog";
import { sanitizeBlogHtml } from "@/lib/sanitize";
import { SITE_URL, SITE_NAME } from "@/lib/site";
import BackButton from "@/components/BackButton";
import JsonLd from "@/components/seo/JsonLd";
import { blogPostingJsonLd, breadcrumbJsonLd } from "@/lib/jsonld";

export const revalidate = 60;

// Pre-render known posts at build; new ones render on first request then cache.
export async function generateStaticParams() {
  try {
    const posts = await fetchPublishedPosts(createStaticClient());
    return posts.map((p) => ({ slug: p.slug }));
  } catch {
    return [];
  }
}

export async function generateMetadata({ params }) {
  const { slug } = await params;
  try {
    const post = await fetchPublishedPostBySlug(createStaticClient(), slug);
    if (!post) return { title: "Post not found" };

    const url = `${SITE_URL}/blog/${slug}`;
    const image = post.coverImage?.startsWith("http") ? post.coverImage : `${SITE_URL}${post.coverImage}`;

    return {
      title: post.title,
      description: post.excerpt || undefined,
      alternates: { canonical: url },
      openGraph: {
        type: "article",
        url,
        siteName: SITE_NAME,
        title: post.title,
        description: post.excerpt || undefined,
        images: [image],
        publishedTime: post.publishedAt || undefined,
      },
      twitter: { card: "summary_large_image", title: post.title, description: post.excerpt || undefined, images: [image] },
    };
  } catch (err) {
    // A metadata failure must never 500 the whole route — fall back to a title.
    // TEMP diagnostic: surface the real error in a meta tag so we can read it.
    return {
      title: SITE_NAME,
      other: { "x-meta-error": String(err?.message || err).slice(0, 300) },
    };
  }
}

function fmtDate(d) {
  if (!d) return "";
  return new Date(d).toLocaleDateString("en-GB", { day: "numeric", month: "long", year: "numeric" });
}

export default async function BlogPostPage({ params }) {
  const { slug } = await params;
  const post = await fetchPublishedPostBySlug(createStaticClient(), slug);
  if (!post) notFound();

  const safeHtml = await sanitizeBlogHtml(post.content);

  return (
    <article className="mx-auto w-full max-w-3xl px-4 py-14 sm:px-6 lg:px-8">
      <JsonLd data={blogPostingJsonLd(post)} />
      <JsonLd
        data={breadcrumbJsonLd([
          { name: "Blog", url: `${SITE_URL}/blog` },
          { name: post.title, url: `${SITE_URL}/blog/${post.slug}` },
        ])}
      />

      <BackButton fallbackHref="/blog" />

      <header className="mt-4">
        <time className="text-sm font-medium text-pitch">{fmtDate(post.publishedAt)}</time>
        <h1 className="mt-2 text-4xl font-extrabold leading-tight tracking-tight sm:text-5xl">
          {post.title}
        </h1>
        {post.excerpt && <p className="mt-4 text-lg leading-8 text-muted">{post.excerpt}</p>}
      </header>

      <div className="relative mt-8 aspect-video overflow-hidden rounded-2xl border border-border bg-surface-2">
        <Image
          src={post.coverImage}
          alt={post.title}
          fill
          priority
          sizes="(max-width: 768px) 100vw, 768px"
          className="object-cover"
        />
      </div>

      {/* Content is admin-authored HTML, sanitized server-side before render */}
      <div className="blog-content mt-10" dangerouslySetInnerHTML={{ __html: safeHtml }} />
    </article>
  );
}
