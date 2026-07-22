import Image from "next/image";
import Link from "next/link";

// Ali Makers brand mark.
export default function Logo({ compact = false }) {
  return (
    <Link href="/" className="flex items-center gap-2.5 group">
      <span className="relative h-9 w-21 shrink-0 overflow-hidden rounded-lg shadow-sm transition-transform group-hover:scale-105">
        <Image
          src="/logo.jpeg"
          alt="Ali Makers"
          fill
          sizes="84px"
          priority
          className="object-cover"
        />
      </span>
      {!compact && (
        <span className="hidden flex-col leading-none sm:flex">
          <span className="text-[15px] font-extrabold tracking-tight">ALI MAKERS</span>
          <span className="text-[9px] font-medium uppercase tracking-[0.14em] text-muted">
            Your Football Source
          </span>
        </span>
      )}
    </Link>
  );
}
