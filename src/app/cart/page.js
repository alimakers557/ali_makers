"use client";

import Image from "next/image";
import Link from "next/link";
import { useState } from "react";
import { useCart } from "@/context/CartContext";
import { formatPrice } from "@/lib/data";
import { useStoreSettings } from "@/hooks/useCatalog";
import BackButton from "@/components/BackButton";
import { buildOrderMessage, buildWhatsAppLink } from "@/lib/whatsapp";

const STEPS = [
  { key: "cart", label: "Cart" },
  { key: "details", label: "Shipping details" },
  { key: "placed", label: "Confirmation" },
];

function StepIndicator({ step }) {
  const activeIndex = STEPS.findIndex((s) => s.key === step);
  return (
    <div className="flex items-center gap-2 sm:gap-3">
      {STEPS.map((s, i) => (
        <div key={s.key} className="flex items-center gap-2 sm:gap-3">
          <div className="flex items-center gap-2">
            <span
              className={`grid h-7 w-7 shrink-0 place-items-center rounded-full text-xs font-bold ${
                i < activeIndex
                  ? "bg-pitch text-ink"
                  : i === activeIndex
                  ? "bg-foreground text-background"
                  : "border border-border text-muted"
              }`}
            >
              {i < activeIndex ? (
                <svg viewBox="0 0 24 24" className="h-3.5 w-3.5" fill="none" stroke="currentColor" strokeWidth="3">
                  <path d="M5 12l5 5L20 6" strokeLinecap="round" strokeLinejoin="round" />
                </svg>
              ) : (
                i + 1
              )}
            </span>
            <span className={`hidden text-sm font-medium sm:inline ${i <= activeIndex ? "text-foreground" : "text-muted"}`}>
              {s.label}
            </span>
          </div>
          {i < STEPS.length - 1 && <span className="h-px w-6 bg-border sm:w-10" />}
        </div>
      ))}
    </div>
  );
}

export default function CartPage() {
  const { items, subtotal, count, setQty, removeItem, clear } = useCart();
  const { data: settings } = useStoreSettings();
  const [step, setStep] = useState("cart");
  const [shipping, setShipping] = useState({ name: "", phone: "", address: "", city: "" });
  const [errors, setErrors] = useState({});
  const [whatsappLink, setWhatsappLink] = useState("");

  const freeShippingThreshold = settings?.freeShippingThreshold ?? 5000;
  const shippingRate = settings?.shippingFee ?? 250;
  const shippingFee = subtotal > 0 && subtotal < freeShippingThreshold ? shippingRate : 0;
  const total = subtotal + shippingFee;

  const updateShipping = (field) => (e) => {
    setShipping((s) => ({ ...s, [field]: e.target.value }));
    setErrors((prev) => ({ ...prev, [field]: undefined }));
  };

  const validateShipping = () => {
    const next = {};
    if (!shipping.name.trim()) next.name = "Required";
    if (!/^[0-9+\-\s]{7,}$/.test(shipping.phone)) next.phone = "Enter a valid phone number";
    if (!shipping.address.trim()) next.address = "Required";
    if (!shipping.city.trim()) next.city = "Required";
    return next;
  };

  const handlePlaceOrder = (e) => {
    e.preventDefault();
    const next = validateShipping();
    if (Object.keys(next).length) {
      setErrors(next);
      return;
    }

    const message = buildOrderMessage({ shipping, items, subtotal, shippingFee, total });
    const link = buildWhatsAppLink(message);
    setWhatsappLink(link);
    // Open in the same user gesture so browsers don't treat it as a popup.
    window.open(link, "_blank", "noopener,noreferrer");

    setStep("placed");
    clear();
  };

  // ---------- Step 3: confirmation ----------
  if (step === "placed") {
    return (
      <div className="mx-auto flex max-w-lg flex-col items-center px-4 py-28 text-center">
        <span className="grid h-16 w-16 place-items-center rounded-full bg-pitch/15 text-pitch">
          <svg viewBox="0 0 24 24" className="h-8 w-8" fill="none" stroke="currentColor" strokeWidth="2.5">
            <path d="M5 12l5 5L20 6" strokeLinecap="round" strokeLinejoin="round" />
          </svg>
        </span>
        <h1 className="mt-6 text-3xl font-extrabold tracking-tight">Order placed!</h1>
        <p className="mt-3 text-muted">
          Thanks for shopping with Ali Makers, {shipping.name.split(" ")[0] || "friend"}. We&apos;ve opened
          WhatsApp with your order details — hit send there to confirm. Payment is Cash on Delivery to{" "}
          {shipping.city || "your city"}.
        </p>

        {whatsappLink && (
          <a
            href={whatsappLink}
            target="_blank"
            rel="noopener noreferrer"
            className="mt-6 inline-flex h-12 items-center gap-2 rounded-full bg-[#25D366] px-7 font-semibold text-black transition-transform hover:scale-[1.03]"
          >
            <svg viewBox="0 0 24 24" className="h-5 w-5" fill="currentColor" aria-hidden="true">
              <path d="M12.04 2c-5.5 0-9.96 4.46-9.96 9.96 0 1.76.46 3.47 1.33 4.98L2 22l5.2-1.36a9.9 9.9 0 004.84 1.24h.01c5.5 0 9.96-4.46 9.96-9.96S17.54 2 12.04 2zm0 18.2a8.2 8.2 0 01-4.18-1.14l-.3-.18-3.09.81.82-3-.2-.31a8.22 8.22 0 01-1.27-4.4c0-4.55 3.7-8.24 8.25-8.24 2.2 0 4.27.86 5.83 2.42a8.19 8.19 0 012.42 5.83c0 4.55-3.7 8.21-8.28 8.21zm4.52-6.16c-.25-.12-1.47-.72-1.7-.81-.23-.08-.39-.12-.56.12-.17.25-.64.81-.78.97-.14.17-.29.19-.53.06-.25-.12-1.05-.39-2-1.23-.74-.66-1.24-1.48-1.39-1.72-.14-.25-.02-.38.11-.51.11-.11.25-.29.37-.43.12-.15.16-.25.25-.42.08-.17.04-.31-.02-.44-.06-.12-.56-1.36-.77-1.86-.2-.48-.4-.42-.56-.43h-.48c-.17 0-.44.06-.67.31-.23.25-.87.86-.87 2.09 0 1.23.9 2.42 1.02 2.59.12.17 1.76 2.7 4.29 3.78.6.26 1.07.42 1.43.53.6.19 1.15.16 1.58.1.48-.07 1.47-.6 1.68-1.18.21-.58.21-1.07.14-1.18-.06-.1-.23-.16-.48-.28z" />
            </svg>
            Message us on WhatsApp
          </a>
        )}

        <Link
          href="/products"
          className="mt-4 inline-flex h-11 items-center rounded-full border border-border px-7 font-semibold hover:border-pitch"
        >
          Continue shopping
        </Link>
      </div>
    );
  }

  // ---------- Empty cart ----------
  if (count === 0) {
    return (
      <div className="mx-auto flex max-w-lg flex-col items-center px-4 py-28 text-center">
        <span className="grid h-16 w-16 place-items-center rounded-full border border-border text-muted">
          <svg viewBox="0 0 24 24" className="h-7 w-7" fill="none" stroke="currentColor" strokeWidth="1.7">
            <path d="M3 4h2l2.4 12.2a1 1 0 001 .8h9.2a1 1 0 001-.8L21 8H6" strokeLinecap="round" strokeLinejoin="round" />
          </svg>
        </span>
        <h1 className="mt-6 text-3xl font-extrabold tracking-tight">Your cart is empty</h1>
        <p className="mt-3 text-muted">Add some gear and it&apos;ll show up here.</p>
        <Link
          href="/products"
          className="mt-8 inline-flex h-12 items-center rounded-full bg-pitch px-7 font-semibold text-ink"
        >
          Browse products
        </Link>
      </div>
    );
  }

  return (
    <div className="mx-auto w-full max-w-7xl px-4 py-14 sm:px-6 lg:px-8">
      <BackButton fallbackHref="/products" />

      <div className="mt-4 flex flex-wrap items-center justify-between gap-4">
        <h1 className="text-4xl font-extrabold tracking-tight">
          {step === "cart" ? "Your cart" : "Shipping details"}
        </h1>
        <StepIndicator step={step} />
      </div>

      <div className="mt-10 grid grid-cols-1 gap-10 lg:grid-cols-[1fr_360px]">
        {step === "cart" ? (
          <div>
            <div className="mb-3 flex items-center justify-between">
              <p className="text-sm text-muted">{count} item{count !== 1 ? "s" : ""}</p>
              <button onClick={clear} className="text-sm font-medium text-muted hover:text-red-500">
                Clear all
              </button>
            </div>
            <ul className="divide-y divide-border rounded-2xl border border-border bg-surface">
              {items.map((item) => (
                <li key={item.id} className="flex gap-4 p-4">
                  <Link
                    href={`/product/${item.id}`}
                    className="relative h-24 w-24 shrink-0 overflow-hidden rounded-xl bg-surface-2"
                  >
                    <Image src={item.image} alt={item.name} fill sizes="96px" className="object-cover" />
                  </Link>

                  <div className="flex flex-1 flex-col">
                    <div className="flex items-start justify-between gap-3">
                      <Link href={`/product/${item.id}`} className="font-semibold leading-tight hover:text-pitch">
                        {item.name}
                      </Link>
                      <button
                        onClick={() => removeItem(item.id)}
                        aria-label="Remove"
                        className="text-muted hover:text-red-500"
                      >
                        <svg viewBox="0 0 24 24" className="h-5 w-5" fill="none" stroke="currentColor" strokeWidth="1.7">
                          <path d="M6 6l12 12M18 6L6 18" strokeLinecap="round" />
                        </svg>
                      </button>
                    </div>
                    <p className="mt-0.5 text-sm text-muted">{formatPrice(item.price)} each</p>

                    <div className="mt-auto flex items-center justify-between pt-3">
                      <div className="inline-flex items-center rounded-full border border-border">
                        <button
                          onClick={() => setQty(item.id, item.qty - 1)}
                          aria-label="Decrease"
                          className="grid h-9 w-9 place-items-center hover:text-pitch"
                        >
                          −
                        </button>
                        <span className="w-8 text-center text-sm font-semibold tabular-nums">{item.qty}</span>
                        <button
                          onClick={() => setQty(item.id, item.qty + 1)}
                          aria-label="Increase"
                          className="grid h-9 w-9 place-items-center hover:text-pitch"
                        >
                          +
                        </button>
                      </div>
                      <span className="font-bold">{formatPrice(item.price * item.qty)}</span>
                    </div>
                  </div>
                </li>
              ))}
            </ul>
          </div>
        ) : (
          <form onSubmit={handlePlaceOrder} noValidate className="rounded-2xl border border-border bg-surface p-6">
            <h2 className="font-bold">Where should we deliver?</h2>
            <div className="mt-5 grid grid-cols-1 gap-4 sm:grid-cols-2">
              <div>
                <label className="mb-1.5 block text-sm font-medium">Full name</label>
                <input
                  value={shipping.name}
                  onChange={updateShipping("name")}
                  placeholder="Your name"
                  className={`w-full rounded-xl border bg-surface px-3 py-2.5 text-sm outline-none focus:border-pitch ${errors.name ? "border-red-500" : "border-border"}`}
                />
                {errors.name && <p className="mt-1 text-xs text-red-500">{errors.name}</p>}
              </div>
              <div>
                <label className="mb-1.5 block text-sm font-medium">Phone</label>
                <input
                  value={shipping.phone}
                  onChange={updateShipping("phone")}
                  placeholder="03xx-xxxxxxx"
                  className={`w-full rounded-xl border bg-surface px-3 py-2.5 text-sm outline-none focus:border-pitch ${errors.phone ? "border-red-500" : "border-border"}`}
                />
                {errors.phone && <p className="mt-1 text-xs text-red-500">{errors.phone}</p>}
              </div>
              <div className="sm:col-span-2">
                <label className="mb-1.5 block text-sm font-medium">Address</label>
                <input
                  value={shipping.address}
                  onChange={updateShipping("address")}
                  placeholder="House #, street, area"
                  className={`w-full rounded-xl border bg-surface px-3 py-2.5 text-sm outline-none focus:border-pitch ${errors.address ? "border-red-500" : "border-border"}`}
                />
                {errors.address && <p className="mt-1 text-xs text-red-500">{errors.address}</p>}
              </div>
              <div>
                <label className="mb-1.5 block text-sm font-medium">City</label>
                <input
                  value={shipping.city}
                  onChange={updateShipping("city")}
                  placeholder="e.g. Lahore"
                  className={`w-full rounded-xl border bg-surface px-3 py-2.5 text-sm outline-none focus:border-pitch ${errors.city ? "border-red-500" : "border-border"}`}
                />
                {errors.city && <p className="mt-1 text-xs text-red-500">{errors.city}</p>}
              </div>
            </div>

            <div className="mt-5">
              <label className="mb-1.5 block text-sm font-medium">Payment method</label>
              <div className="flex items-center gap-3 rounded-xl border border-pitch bg-pitch/10 px-4 py-3">
                <span className="grid h-5 w-5 shrink-0 place-items-center rounded-full border-2 border-pitch">
                  <span className="h-2.5 w-2.5 rounded-full bg-pitch" />
                </span>
                <div>
                  <p className="text-sm font-semibold">Cash on Delivery (COD)</p>
                  <p className="text-xs text-muted">Pay in cash when your order arrives.</p>
                </div>
              </div>
            </div>

            <button
              type="button"
              onClick={() => setStep("cart")}
              className="mt-6 text-sm font-medium text-muted hover:text-pitch"
            >
              ← Back to cart
            </button>
          </form>
        )}

        {/* summary */}
        <aside className="h-fit rounded-2xl border border-border bg-surface p-6 lg:sticky lg:top-24">
          <h2 className="text-lg font-bold">Order summary</h2>
          <dl className="mt-5 space-y-3 text-sm">
            <div className="flex justify-between">
              <dt className="text-muted">Subtotal ({count} items)</dt>
              <dd className="font-medium">{formatPrice(subtotal)}</dd>
            </div>
            <div className="flex justify-between">
              <dt className="text-muted">Shipping</dt>
              <dd className="font-medium">{shippingFee === 0 ? "Free" : formatPrice(shippingFee)}</dd>
            </div>
            {shippingFee > 0 && (
              <p className="text-xs text-muted">
                Add {formatPrice(freeShippingThreshold - subtotal)} more for free shipping.
              </p>
            )}
            <div className="flex justify-between border-t border-border pt-3 text-base">
              <dt className="font-bold">Total</dt>
              <dd className="font-extrabold">{formatPrice(total)}</dd>
            </div>
          </dl>

          {step === "cart" ? (
            <button
              onClick={() => setStep("details")}
              className="mt-6 inline-flex h-12 w-full items-center justify-center rounded-full bg-pitch font-semibold text-ink transition-colors hover:bg-pitch-dark"
            >
              Proceed to checkout
            </button>
          ) : (
            <button
              onClick={handlePlaceOrder}
              className="mt-6 inline-flex h-12 w-full items-center justify-center rounded-full bg-pitch font-semibold text-ink transition-colors hover:bg-pitch-dark"
            >
              Place order
            </button>
          )}
          <Link
            href="/products"
            className="mt-3 inline-flex w-full justify-center text-sm font-medium text-muted hover:text-pitch"
          >
            Continue shopping
          </Link>
        </aside>
      </div>
    </div>
  );
}
