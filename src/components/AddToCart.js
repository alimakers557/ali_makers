"use client";

import { useState } from "react";
import Link from "next/link";
import { useCart } from "@/context/CartContext";

export default function AddToCart({ product }) {
  const { addItem } = useCart();
  const [qty, setQty] = useState(1);
  const [added, setAdded] = useState(false);

  const handleAdd = () => {
    addItem(product, qty);
    setAdded(true);
    setTimeout(() => setAdded(false), 1600);
  };

  return (
    <div className="mt-8">
      <div className="flex flex-wrap items-center gap-3">
        {/* quantity stepper */}
        <div className="inline-flex items-center rounded-full border border-border">
          <button
            onClick={() => setQty((q) => Math.max(1, q - 1))}
            aria-label="Decrease quantity"
            className="grid h-11 w-11 place-items-center rounded-full text-lg hover:text-pitch"
          >
            −
          </button>
          <span className="w-8 text-center font-semibold tabular-nums">{qty}</span>
          <button
            onClick={() => setQty((q) => q + 1)}
            aria-label="Increase quantity"
            className="grid h-11 w-11 place-items-center rounded-full text-lg hover:text-pitch"
          >
            +
          </button>
        </div>

        <button
          onClick={handleAdd}
          className={`inline-flex h-11 flex-1 items-center justify-center gap-2 rounded-full px-6 font-semibold transition-colors ${
            added ? "bg-pitch-dark text-ink" : "bg-pitch text-ink hover:bg-pitch-dark"
          }`}
        >
          {added ? (
            <>
              <svg viewBox="0 0 24 24" className="h-5 w-5" fill="none" stroke="currentColor" strokeWidth="2.5">
                <path d="M5 12l5 5L20 6" strokeLinecap="round" strokeLinejoin="round" />
              </svg>
              Added to cart
            </>
          ) : (
            <>
              <svg viewBox="0 0 24 24" className="h-5 w-5" fill="none" stroke="currentColor" strokeWidth="1.8">
                <path d="M3 4h2l2.4 12.2a1 1 0 001 .8h9.2a1 1 0 001-.8L21 8H6" strokeLinecap="round" strokeLinejoin="round" />
                <circle cx="9.5" cy="20" r="1.3" fill="currentColor" stroke="none" />
                <circle cx="17.5" cy="20" r="1.3" fill="currentColor" stroke="none" />
              </svg>
              Add to cart
            </>
          )}
        </button>
      </div>

      <Link
        href="/cart"
        className="mt-3 inline-flex text-sm font-medium text-muted hover:text-pitch"
      >
        Go to cart →
      </Link>
    </div>
  );
}
