"use client";

import Image from "next/image";
import { useState } from "react";

export default function ProductGallery({ images = [], name, badge }) {
  const pics = images.length ? images : ["/products/football-hero.jpg"];
  const [active, setActive] = useState(0);

  return (
    <div>
      <div className="relative aspect-square overflow-hidden rounded-3xl border border-border bg-surface-2">
        <Image
          src={pics[active]}
          alt={name}
          fill
          priority
          sizes="(max-width: 1024px) 100vw, 50vw"
          className="object-cover"
        />
        {badge && (
          <span className="absolute left-4 top-4 rounded-full bg-pitch px-3 py-1 text-xs font-bold text-ink">
            {badge}
          </span>
        )}
      </div>

      {pics.length > 1 && (
        <div className="mt-3 grid grid-cols-5 gap-3">
          {pics.map((src, i) => (
            <button
              key={src + i}
              onClick={() => setActive(i)}
              className={`relative aspect-square overflow-hidden rounded-xl border-2 transition-colors ${
                i === active ? "border-pitch" : "border-border hover:border-pitch/50"
              }`}
              aria-label={`View image ${i + 1}`}
            >
              <Image src={src} alt="" fill sizes="80px" className="object-cover" />
            </button>
          ))}
        </div>
      )}
    </div>
  );
}
