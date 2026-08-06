"use client";

import Logo from "@/components/Logo";

const NAV_ITEMS = [
  {
    key: "overview",
    label: "Overview",
    icon: "M3 12l2-2m0 0l7-7 7 7M5 10v10a1 1 0 001 1h3m10-11l2 2m-2-2v10a1 1 0 01-1 1h-3m-6 0a1 1 0 001-1v-4a1 1 0 011-1h2a1 1 0 011 1v4a1 1 0 001 1m-6 0h6",
  },
  {
    key: "categories",
    label: "Categories",
    icon: "M3 7a2 2 0 012-2h4l2 2h8a2 2 0 012 2v8a2 2 0 01-2 2H5a2 2 0 01-2-2V7z",
  },
  {
    key: "products",
    label: "Products",
    icon: "M21 8l-9-5-9 5 9 5 9-5zM3 8v8l9 5 9-5V8M12 13v8",
  },
  {
    key: "blog",
    label: "Blog",
    icon: "M4 5a2 2 0 012-2h9l5 5v11a2 2 0 01-2 2H6a2 2 0 01-2-2V5zM8 11h8M8 15h6M8 7h4",
  },
  {
    key: "settings",
    label: "Settings",
    icon: "M10.3 3.3a2 2 0 013.4 0l.4.7a2 2 0 002.3.9l.8-.2a2 2 0 012.4 2.4l-.2.8a2 2 0 00.9 2.3l.7.4a2 2 0 010 3.4l-.7.4a2 2 0 00-.9 2.3l.2.8a2 2 0 01-2.4 2.4l-.8-.2a2 2 0 00-2.3.9l-.4.7a2 2 0 01-3.4 0l-.4-.7a2 2 0 00-2.3-.9l-.8.2a2 2 0 01-2.4-2.4l.2-.8a2 2 0 00-.9-2.3l-.7-.4a2 2 0 010-3.4l.7-.4a2 2 0 00.9-2.3l-.2-.8a2 2 0 012.4-2.4l.8.2a2 2 0 002.3-.9l.4-.7zM12 15a3 3 0 100-6 3 3 0 000 6z",
  },
];

export default function AdminShell({ active, onChange, email, onSignOut, children }) {
  return (
    <div className="mx-auto flex w-full max-w-7xl gap-8 px-4 py-10 sm:px-6 lg:px-8">
      {/* sidebar */}
      <aside className="hidden w-56 shrink-0 lg:block">
        <div className="sticky top-24">
          <Logo />
          <p className="mt-1 pl-0.5 text-[11px] font-semibold uppercase tracking-widest text-muted">
            Admin
          </p>

          <nav className="mt-6 space-y-1">
            {NAV_ITEMS.map((item) => (
              <button
                key={item.key}
                onClick={() => onChange(item.key)}
                className={`flex w-full items-center gap-3 rounded-xl px-3 py-2.5 text-sm font-medium transition-colors ${
                  active === item.key
                    ? "bg-pitch text-ink"
                    : "text-muted hover:bg-surface-2 hover:text-foreground"
                }`}
              >
                <svg viewBox="0 0 24 24" className="h-4.5 w-4.5 shrink-0" fill="none" stroke="currentColor" strokeWidth="1.8">
                  <path d={item.icon} strokeLinecap="round" strokeLinejoin="round" />
                </svg>
                {item.label}
              </button>
            ))}
          </nav>

          <div className="mt-8 rounded-xl border border-border bg-surface p-3">
            <p className="truncate text-xs font-medium">{email}</p>
            <button
              onClick={onSignOut}
              className="mt-2 inline-flex w-full items-center justify-center rounded-full border border-border py-1.5 text-xs font-semibold text-muted hover:border-red-500 hover:text-red-500"
            >
              Sign out
            </button>
          </div>
        </div>
      </aside>

      {/* mobile tab bar */}
      <div className="fixed inset-x-0 bottom-0 z-40 border-t border-border bg-surface/95 backdrop-blur lg:hidden">
        <div className="flex">
          {NAV_ITEMS.map((item) => (
            <button
              key={item.key}
              onClick={() => onChange(item.key)}
              className={`flex flex-1 flex-col items-center gap-1 py-2.5 text-[11px] font-medium ${
                active === item.key ? "text-pitch" : "text-muted"
              }`}
            >
              <svg viewBox="0 0 24 24" className="h-5 w-5" fill="none" stroke="currentColor" strokeWidth="1.8">
                <path d={item.icon} strokeLinecap="round" strokeLinejoin="round" />
              </svg>
              {item.label}
            </button>
          ))}
        </div>
      </div>

      {/* content */}
      <div className="min-w-0 flex-1 pb-16 lg:pb-0">{children}</div>
    </div>
  );
}
