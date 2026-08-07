"use client";

import Link from "next/link";

// Segment error boundary — if a post ever fails to render, show a friendly
// branded message with a retry instead of a hard 500 page.
export default function BlogPostError({ reset }) {
  return (
    <div className="mx-auto flex max-w-lg flex-col items-center px-4 py-32 text-center">
      <span className="text-6xl font-extrabold text-pitch">Oops</span>
      <h1 className="mt-4 text-3xl font-extrabold tracking-tight">
        This post couldn&apos;t be loaded
      </h1>
      <p className="mt-3 text-muted">
        Something went wrong while opening this article. Please try again.
      </p>
      <div className="mt-8 flex gap-3">
        <button
          onClick={reset}
          className="inline-flex h-12 items-center rounded-full bg-pitch px-7 font-semibold text-ink"
        >
          Try again
        </button>
        <Link
          href="/blog"
          className="inline-flex h-12 items-center rounded-full border border-border px-7 font-semibold hover:border-pitch"
        >
          All posts
        </Link>
      </div>
    </div>
  );
}
