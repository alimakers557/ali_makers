import Link from "next/link";

// Ali Makers wordmark with a simple cannon/football emblem.
export default function Logo({ compact = false }) {
  return (
    <Link href="/" className="flex items-center gap-2.5 group">
      <span className="grid h-9 w-9 place-items-center rounded-xl bg-pitch text-ink shadow-sm shadow-pitch/30 transition-transform group-hover:scale-105">
        <svg viewBox="0 0 24 24" className="h-5 w-5" fill="none" aria-hidden="true">
          <circle cx="12" cy="12" r="9" stroke="currentColor" strokeWidth="1.8" />
          <path
            d="M12 6.5l3.2 2.3-1.2 3.8h-4L8.8 8.8 12 6.5z"
            fill="currentColor"
          />
          <path
            d="M12 6.5V4M15.2 8.8l2.3-1M13.8 12.6l1.5 2M10.2 12.6l-1.5 2M8.8 8.8l-2.3-1"
            stroke="currentColor"
            strokeWidth="1.4"
            strokeLinecap="round"
          />
        </svg>
      </span>
      {!compact && (
        <span className="flex flex-col leading-none">
          <span className="text-[15px] font-extrabold tracking-tight">ALI MAKERS</span>
          <span className="text-[10px] font-medium uppercase tracking-[0.22em] text-muted">
            Sports Gear
          </span>
        </span>
      )}
    </Link>
  );
}
