import Link from "next/link";
import { cookies } from "next/headers";
import Logo from "./Logo";
import { createClient } from "@/utils/supabase/server";
import { fetchCategories } from "@/lib/queries";

export default async function Footer() {
  let categories = [];
  try {
    const supabase = createClient(await cookies());
    categories = await fetchCategories(supabase);
  } catch {
    // Footer degrades gracefully if Supabase is unreachable.
  }

  return (
    <footer className="mt-24 border-t border-border bg-surface-2">
      <div className="mx-auto grid max-w-7xl grid-cols-2 gap-8 px-4 py-14 sm:px-6 md:grid-cols-4 lg:px-8">
        <div className="col-span-2 md:col-span-1">
          <Logo />
          <p className="mt-4 max-w-xs text-sm leading-6 text-muted">
            Your one-stop shop for all things football — high-quality,
            customized gear for players at all levels.
          </p>
        </div>

        <div>
          <h4 className="text-xs font-semibold uppercase tracking-widest text-muted">
            Shop
          </h4>
          <ul className="mt-4 space-y-2.5 text-sm">
            {categories.map((c) => (
              <li key={c.slug}>
                <Link
                  href={`/products/${c.slug}`}
                  className="text-foreground/80 transition-colors hover:text-pitch"
                >
                  {c.name}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        <div>
          <h4 className="text-xs font-semibold uppercase tracking-widest text-muted">
            Company
          </h4>
          <ul className="mt-4 space-y-2.5 text-sm">
            <li>
              <Link
                href="/about"
                className="text-foreground/80 hover:text-pitch"
              >
                About
              </Link>
            </li>
            <li>
              <Link
                href="/contact"
                className="text-foreground/80 hover:text-pitch"
              >
                Contact
              </Link>
            </li>
            <li>
              <Link
                href="/products"
                className="text-foreground/80 hover:text-pitch"
              >
                All Products
              </Link>
            </li>
            <li>
              <Link
                href="/blog"
                className="text-foreground/80 hover:text-pitch"
              >
                Blog
              </Link>
            </li>
          </ul>
        </div>

        <div>
          <h4 className="text-xs font-semibold uppercase tracking-widest text-muted">
            Get in touch
          </h4>
          <ul className="mt-4 space-y-2.5 text-sm text-muted">
            <li>alimakers557@gmail.com</li>
            <li>+92 320 7854911</li>
            <li>Capital Road, Sialkot, Punjab, Pakistan</li>
            <li>Mon–Sat, 9am–5pm</li>
            <li className="flex gap-3 pt-1">
              <a
                href="https://www.instagram.com/ali_makers"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Ali Makers on Instagram"
                className="inline-grid h-9 w-9 place-items-center rounded-full border border-border text-foreground/80 transition-colors hover:border-pitch hover:text-pitch"
              >
                <svg
                  viewBox="0 0 24 24"
                  className="h-4.5 w-4.5"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="1.7"
                >
                  <rect x="3" y="3" width="18" height="18" rx="5" />
                  <circle cx="12" cy="12" r="4" />
                  <circle
                    cx="17.2"
                    cy="6.8"
                    r="1.1"
                    fill="currentColor"
                    stroke="none"
                  />
                </svg>
              </a>
              <a
                href="https://www.youtube.com/@am.gloves"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Ali Makers on YouTube"
                className="inline-grid h-9 w-9 place-items-center rounded-full border border-border text-foreground/80 transition-colors hover:border-pitch hover:text-pitch"
              >
                <svg
                  viewBox="0 0 24 24"
                  className="h-4.5 w-4.5"
                  fill="currentColor"
                  aria-hidden="true"
                >
                  <path d="M23.5 6.2a3 3 0 00-2.1-2.1C19.4 3.5 12 3.5 12 3.5s-7.4 0-9.4.6A3 3 0 00.5 6.2 31 31 0 000 12a31 31 0 00.5 5.8 3 3 0 002.1 2.1c2 .6 9.4.6 9.4.6s7.4 0 9.4-.6a3 3 0 002.1-2.1A31 31 0 0024 12a31 31 0 00-.5-5.8zM9.6 15.6V8.4l6.3 3.6-6.3 3.6z" />
                </svg>
              </a>
              <a
                href="https://www.tiktok.com/@am.sports875?_r=1"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Ali Makers on TikTok"
                className="inline-grid h-9 w-9 place-items-center rounded-full border border-border text-foreground/80 transition-colors hover:border-pitch hover:text-pitch"
              >
                <svg
                  viewBox="0 0 24 24"
                  className="h-4 w-4"
                  fill="currentColor"
                  aria-hidden="true"
                >
                  <path d="M12.53.02C13.84 0 15.14.01 16.44 0c.08 1.53.63 3.09 1.75 4.17 1.12 1.11 2.7 1.62 4.24 1.79v4.03c-1.44-.05-2.89-.35-4.2-.97-.57-.26-1.1-.59-1.62-.93-.01 2.92.01 5.84-.02 8.75-.08 1.4-.54 2.79-1.35 3.94-1.31 1.92-3.58 3.17-5.91 3.21-1.43.08-2.86-.31-4.08-1.03-2.02-1.19-3.44-3.37-3.65-5.71-.02-.5-.03-1-.01-1.49.18-1.9 1.12-3.72 2.58-4.96 1.66-1.44 3.98-2.13 6.15-1.72.02 1.48-.04 2.96-.04 4.44-.99-.32-2.15-.23-3.02.37-.63.41-1.11 1.04-1.36 1.75-.21.51-.15 1.07-.14 1.61.24 1.64 1.82 3.02 3.5 2.87 1.12-.01 2.19-.66 2.77-1.61.19-.33.4-.67.41-1.06.1-1.79.06-3.57.07-5.36.01-4.03-.01-8.05.02-12.07z" />
                </svg>
              </a>
            </li>
          </ul>
        </div>
      </div>

      <div className="border-t border-border">
        <div className="mx-auto flex max-w-7xl flex-col items-center justify-between gap-2 px-4 py-6 text-xs text-muted sm:flex-row sm:px-6 lg:px-8">
          <p>© {new Date().getFullYear()} Ali Makers. All rights reserved.</p>
          <p>
            Sport &amp; recreation · Wholesale &amp; supply · Apparel &amp;
            clothing
          </p>
        </div>
      </div>
    </footer>
  );
}
