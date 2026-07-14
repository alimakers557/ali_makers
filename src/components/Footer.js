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
            Premium football gear, goalkeeping gloves, kits and training tools —
            built by players, for players.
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
            <li><Link href="/about" className="text-foreground/80 hover:text-pitch">About</Link></li>
            <li><Link href="/contact" className="text-foreground/80 hover:text-pitch">Contact</Link></li>
            <li><Link href="/products" className="text-foreground/80 hover:text-pitch">All Products</Link></li>
          </ul>
        </div>

        <div>
          <h4 className="text-xs font-semibold uppercase tracking-widest text-muted">
            Get in touch
          </h4>
          <ul className="mt-4 space-y-2.5 text-sm text-muted">
            <li>allymakers31@gmail.com</li>
            <li>Mon–Sat, 9am–6pm</li>
            <li className="flex gap-3 pt-1">
              <span className="grid h-8 w-8 place-items-center rounded-full border border-border">f</span>
              <span className="grid h-8 w-8 place-items-center rounded-full border border-border">ig</span>
              <span className="grid h-8 w-8 place-items-center rounded-full border border-border">x</span>
            </li>
          </ul>
        </div>
      </div>

      <div className="border-t border-border">
        <div className="mx-auto flex max-w-7xl flex-col items-center justify-between gap-2 px-4 py-6 text-xs text-muted sm:flex-row sm:px-6 lg:px-8">
          <p>© {new Date().getFullYear()} Ali Makers. All rights reserved.</p>
          <p>Placeholder demo store — images & copy are samples.</p>
        </div>
      </div>
    </footer>
  );
}
