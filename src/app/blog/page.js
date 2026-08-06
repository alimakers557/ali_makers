import { createStaticClient } from "@/utils/supabase/static";
import { fetchPublishedPosts } from "@/lib/blog";
import { SITE_URL, SITE_NAME } from "@/lib/site";
import BlogCard from "@/components/blog/BlogCard";
import JsonLd from "@/components/seo/JsonLd";
import { breadcrumbJsonLd } from "@/lib/jsonld";

// ISR: static + CDN-cached, regenerated at most once a minute → fast.
export const revalidate = 60;

export const metadata = {
  title: "Blog",
  description:
    "Tips, guides and news from Ali Makers on football gear, goalkeeping gloves, training and more.",
  alternates: { canonical: `${SITE_URL}/blog` },
  openGraph: {
    type: "website",
    url: `${SITE_URL}/blog`,
    siteName: SITE_NAME,
    title: "Blog · Ali Makers",
    description:
      "Tips, guides and news from Ali Makers on football gear, goalkeeping gloves, training and more.",
    images: [`${SITE_URL}/og.png`],
  },
};

export default async function BlogPage() {
  let posts = [];
  try {
    posts = await fetchPublishedPosts(createStaticClient());
  } catch {
    // Degrade gracefully if the DB is unreachable.
  }

  return (
    <div className="mx-auto w-full max-w-7xl px-4 py-14 sm:px-6 lg:px-8">
      <JsonLd data={breadcrumbJsonLd([{ name: "Blog", url: `${SITE_URL}/blog` }])} />

      <div className="max-w-2xl">
        <span className="eyebrow">From the pitch</span>
        <h1 className="mt-2 text-4xl font-extrabold tracking-tight sm:text-5xl">Blog</h1>
        <p className="mt-4 text-lg leading-8 text-muted">
          Tips, guides and news on football gear, goalkeeping and training.
        </p>
      </div>

      {posts.length > 0 ? (
        <div className="mt-12 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {posts.map((p) => (
            <BlogCard key={p.id} post={p} />
          ))}
        </div>
      ) : (
        <p className="mt-12 rounded-2xl border border-dashed border-border p-12 text-center text-muted">
          No posts yet — check back soon.
        </p>
      )}
    </div>
  );
}
