"use client";

import Image from "next/image";
import Link from "next/link";
import { useState } from "react";
import { useCart } from "@/context/CartContext";
import { formatPrice } from "@/lib/data";
import { buildQuotationRequestLink } from "@/lib/whatsapp";

const badgeStyles = {
  "Best Seller": "bg-pitch text-ink",
  New: "bg-lime text-ink",
  Sale: "bg-orange-500 text-white",
  Pro: "bg-blue-500 text-white",
  default: "bg-foreground text-background",
};

export default function ProductCard({ product }) {
  const { addItem } = useCart();
  const [added, setAdded] = useState(false);

  const handleAdd = () => {
    addItem(product, 1);
    setAdded(true);
    setTimeout(() => setAdded(false), 1400);
  };

  return (
    <div className="card-hover group flex flex-col overflow-hidden rounded-2xl border border-border bg-surface">
      <Link href={`/product/${product.id}`} className="relative block aspect-square overflow-hidden bg-surface-2">
        <Image
          src={product.image}
          alt={product.name}
          fill
          sizes="(max-width: 640px) 50vw, (max-width: 1024px) 33vw, 25vw"
          className="zoom-img object-cover"
        />
        {product.badge && (
          <span
            className={`absolute left-3 top-3 rounded-full px-2.5 py-1 text-[11px] font-bold ${
              badgeStyles[product.badge] || badgeStyles.default
            }`}
          >
            {product.badge}
          </span>
        )}
      </Link>

      <div className="flex flex-1 flex-col p-4">
        <Link href={`/product/${product.id}`}>
          <h3 className="line-clamp-1 font-semibold leading-tight transition-colors group-hover:text-pitch">
            {product.name}
          </h3>
        </Link>
        <p className="mt-1 line-clamp-2 flex-1 text-sm leading-5 text-muted">
          {product.description}
        </p>

        <div className="mt-4 flex items-center justify-between gap-2">
          {product.price != null ? (
            <>
              <div className="flex items-baseline gap-1.5">
                <span className="text-lg font-bold">{formatPrice(product.price)}</span>
                {product.oldPrice && (
                  <span className="text-sm text-muted line-through">
                    {formatPrice(product.oldPrice)}
                  </span>
                )}
              </div>
              <button
                onClick={handleAdd}
                aria-label="Add to cart"
                className={`inline-flex h-10 w-10 items-center justify-center rounded-full text-sm font-semibold transition-all ${
                  added
                    ? "bg-pitch-dark text-ink"
                    : "bg-foreground text-background hover:bg-pitch hover:text-ink"
                }`}
              >
                {added ? (
                  <svg viewBox="0 0 24 24" className="h-4.5 w-4.5" fill="none" stroke="currentColor" strokeWidth="2.5">
                    <path d="M5 12l5 5L20 6" strokeLinecap="round" strokeLinejoin="round" />
                  </svg>
                ) : (
                  <svg viewBox="0 0 24 24" className="h-4.5 w-4.5" fill="none" stroke="currentColor" strokeWidth="1.8">
                    <path d="M3 4h2l2.4 12.2a1 1 0 001 .8h9.2a1 1 0 001-.8L21 8H6" strokeLinecap="round" strokeLinejoin="round" />
                    <circle cx="9.5" cy="20" r="1.3" fill="currentColor" stroke="none" />
                    <circle cx="17.5" cy="20" r="1.3" fill="currentColor" stroke="none" />
                  </svg>
                )}
              </button>
            </>
          ) : (
            <a
              href={buildQuotationRequestLink(product.name)}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex h-10 w-full items-center justify-center gap-2 rounded-full bg-pitch text-sm font-semibold text-ink transition-colors hover:bg-pitch-dark"
            >
              Get a quotation
            </a>
          )}
        </div>
      </div>
    </div>
  );
}
