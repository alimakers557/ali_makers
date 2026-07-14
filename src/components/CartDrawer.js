"use client";

import { useEffect } from "react";
import Image from "next/image";
import Link from "next/link";
import { useCart } from "@/context/CartContext";
import { formatPrice } from "@/lib/data";

export default function CartDrawer() {
  const { items, count, subtotal, setQty, removeItem, isDrawerOpen, closeDrawer } = useCart();

  useEffect(() => {
    if (!isDrawerOpen) return;
    const onKey = (e) => e.key === "Escape" && closeDrawer();
    document.addEventListener("keydown", onKey);
    document.body.style.overflow = "hidden";
    return () => {
      document.removeEventListener("keydown", onKey);
      document.body.style.overflow = "";
    };
  }, [isDrawerOpen, closeDrawer]);

  return (
    <div
      className={`fixed inset-0 z-[80] transition-opacity duration-300 ${
        isDrawerOpen ? "pointer-events-auto opacity-100" : "pointer-events-none opacity-0"
      }`}
      aria-hidden={!isDrawerOpen}
    >
      {/* backdrop */}
      <button
        aria-label="Close cart"
        onClick={closeDrawer}
        className="absolute inset-0 bg-ink/60 backdrop-blur-sm"
      />

      {/* panel */}
      <div
        className={`absolute right-0 top-0 flex h-full w-full max-w-md flex-col bg-surface shadow-2xl transition-transform duration-300 ${
          isDrawerOpen ? "translate-x-0" : "translate-x-full"
        }`}
      >
        {/* header */}
        <div className="flex items-center justify-between border-b border-border px-5 py-4">
          <h2 className="flex items-center gap-2 text-lg font-bold">
            Your cart
            {count > 0 && (
              <span className="rounded-full bg-pitch/15 px-2 py-0.5 text-xs font-bold text-pitch">
                {count}
              </span>
            )}
          </h2>
          <button
            onClick={closeDrawer}
            aria-label="Close"
            className="grid h-9 w-9 place-items-center rounded-full text-muted hover:bg-surface-2 hover:text-foreground"
          >
            <svg viewBox="0 0 24 24" className="h-4.5 w-4.5" fill="none" stroke="currentColor" strokeWidth="2">
              <path d="M6 6l12 12M18 6L6 18" strokeLinecap="round" />
            </svg>
          </button>
        </div>

        {/* items */}
        {count === 0 ? (
          <div className="flex flex-1 flex-col items-center justify-center px-6 text-center">
            <span className="grid h-14 w-14 place-items-center rounded-full border border-border text-muted">
              <svg viewBox="0 0 24 24" className="h-6 w-6" fill="none" stroke="currentColor" strokeWidth="1.7">
                <path d="M3 4h2l2.4 12.2a1 1 0 001 .8h9.2a1 1 0 001-.8L21 8H6" strokeLinecap="round" strokeLinejoin="round" />
              </svg>
            </span>
            <p className="mt-4 font-semibold">Your cart is empty</p>
            <p className="mt-1 text-sm text-muted">Add some gear to see it here.</p>
            <button
              onClick={closeDrawer}
              className="mt-6 inline-flex h-10 items-center rounded-full bg-pitch px-5 text-sm font-semibold text-ink"
            >
              Keep browsing
            </button>
          </div>
        ) : (
          <ul className="flex-1 divide-y divide-border overflow-y-auto px-5">
            {items.map((item) => (
              <li key={item.id} className="flex gap-3 py-4">
                <Link
                  href={`/product/${item.id}`}
                  onClick={closeDrawer}
                  className="relative h-20 w-20 shrink-0 overflow-hidden rounded-xl bg-surface-2"
                >
                  <Image src={item.image} alt={item.name} fill sizes="80px" className="object-cover" />
                </Link>

                <div className="flex flex-1 flex-col">
                  <div className="flex items-start justify-between gap-2">
                    <Link
                      href={`/product/${item.id}`}
                      onClick={closeDrawer}
                      className="line-clamp-2 text-sm font-semibold leading-tight hover:text-pitch"
                    >
                      {item.name}
                    </Link>
                    <button
                      onClick={() => removeItem(item.id)}
                      aria-label="Remove"
                      className="shrink-0 text-muted hover:text-red-500"
                    >
                      <svg viewBox="0 0 24 24" className="h-4 w-4" fill="none" stroke="currentColor" strokeWidth="1.8">
                        <path d="M6 6l12 12M18 6L6 18" strokeLinecap="round" />
                      </svg>
                    </button>
                  </div>

                  <div className="mt-auto flex items-center justify-between pt-2">
                    <div className="inline-flex items-center rounded-full border border-border">
                      <button
                        onClick={() => setQty(item.id, item.qty - 1)}
                        aria-label="Decrease"
                        className="grid h-7 w-7 place-items-center text-sm hover:text-pitch"
                      >
                        −
                      </button>
                      <span className="w-6 text-center text-xs font-semibold tabular-nums">{item.qty}</span>
                      <button
                        onClick={() => setQty(item.id, item.qty + 1)}
                        aria-label="Increase"
                        className="grid h-7 w-7 place-items-center text-sm hover:text-pitch"
                      >
                        +
                      </button>
                    </div>
                    <span className="text-sm font-bold">{formatPrice(item.price * item.qty)}</span>
                  </div>
                </div>
              </li>
            ))}
          </ul>
        )}

        {/* footer */}
        {count > 0 && (
          <div className="border-t border-border p-5">
            <div className="flex items-center justify-between text-sm">
              <span className="text-muted">Subtotal</span>
              <span className="text-lg font-extrabold">{formatPrice(subtotal)}</span>
            </div>
            <p className="mt-1 text-xs text-muted">Shipping & totals calculated at checkout.</p>
            <Link
              href="/cart"
              onClick={closeDrawer}
              className="mt-4 inline-flex h-12 w-full items-center justify-center rounded-full bg-pitch font-semibold text-ink transition-colors hover:bg-pitch-dark"
            >
              View cart & checkout
            </Link>
            <button
              onClick={closeDrawer}
              className="mt-2 inline-flex w-full items-center justify-center text-sm font-medium text-muted hover:text-pitch"
            >
              Continue shopping
            </button>
          </div>
        )}
      </div>
    </div>
  );
}
