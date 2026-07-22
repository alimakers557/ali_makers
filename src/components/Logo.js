import Image from "next/image";
import Link from "next/link";

// Ali Makers brand mark (black line-art on transparent; inverts to white in
// dark mode via the .logo-mark rule in globals.css).
export default function Logo({ compact = false }) {
  return (
    <Link href="/" className="flex items-center gap-2.5 group">
      <span className="relative h-9 w-14 shrink-0">
        <Image
          src="/logo-mark.png"
          alt="Ali Makers"
          fill
          sizes="56px"
          priority
          className="logo-mark object-contain transition-transform group-hover:scale-105"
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
