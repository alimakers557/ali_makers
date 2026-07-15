"use client";

import { useState } from "react";
import Link from "next/link";
import { buildGenericInquiryLink } from "@/lib/whatsapp";

const contactInfo = [
  {
    label: "Email",
    value: "alimakers557@gmail.com",
    href: "mailto:alimakers557@gmail.com",
    icon: "M4 6h16v12H4zM4 7l8 6 8-6",
  },
  {
    label: "WhatsApp",
    value: "+92 320 7854911",
    href: buildGenericInquiryLink(),
    external: true,
    icon: "M12.04 2c-5.5 0-9.96 4.46-9.96 9.96 0 1.76.46 3.47 1.33 4.98L2 22l5.2-1.36a9.9 9.9 0 004.84 1.24h.01c5.5 0 9.96-4.46 9.96-9.96S17.54 2 12.04 2z",
  },
  {
    label: "Address",
    value: "Capital Road, Sialkot, Punjab, Pakistan",
    icon: "M12 21s-7-5.33-7-11a7 7 0 0114 0c0 5.67-7 11-7 11zM12 13a2 2 0 100-4 2 2 0 000 4z",
  },
  {
    label: "Hours",
    value: "Mon–Sat · 9am–5pm",
    icon: "M12 7v5l3 2M12 3a9 9 0 100 18 9 9 0 000-18z",
  },
  {
    label: "Team orders",
    value: "Bulk & custom kits welcome",
    icon: "M17 21v-2a4 4 0 00-4-4H7a4 4 0 00-4 4v2M9 7a4 4 0 108 0 4 4 0 00-8 0",
  },
];

export default function ContactPage() {
  const [form, setForm] = useState({
    name: "",
    email: "",
    subject: "",
    message: "",
  });
  const [errors, setErrors] = useState({});
  const [sent, setSent] = useState(false);

  const update = (field) => (e) => {
    setForm((f) => ({ ...f, [field]: e.target.value }));
    setErrors((prev) => ({ ...prev, [field]: undefined }));
  };

  const validate = () => {
    const next = {};
    if (!form.name.trim()) next.name = "Please enter your name.";
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email))
      next.email = "Enter a valid email.";
    if (form.message.trim().length < 10)
      next.message = "Message should be at least 10 characters.";
    return next;
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    const next = validate();
    if (Object.keys(next).length) {
      setErrors(next);
      return;
    }
    // Demo only — no backend. Would POST to an API route here.
    setSent(true);
    setForm({ name: "", email: "", subject: "", message: "" });
  };

  const fieldClass = (field) =>
    `w-full rounded-xl border bg-surface px-4 py-3 text-sm outline-none transition-colors focus:border-pitch ${
      errors[field] ? "border-red-500" : "border-border"
    }`;

  return (
    <div className="mx-auto w-full max-w-7xl px-4 py-14 sm:px-6 lg:px-8">
      <div className="max-w-2xl">
        <span className="eyebrow">Get in touch</span>
        <h1 className="mt-2 text-4xl font-extrabold tracking-tight sm:text-5xl">
          Contact us
        </h1>
        <p className="mt-4 text-lg leading-8 text-muted">
          Questions about a product, sizing or a team order? Drop us a line and
          we&apos;ll get back to you within one working day.
        </p>
      </div>

      <div className="mt-12 grid grid-cols-1 gap-10 lg:grid-cols-[1fr_360px]">
        {/* form */}
        <form
          onSubmit={handleSubmit}
          noValidate
          className="rounded-2xl border border-border bg-surface p-6 sm:p-8"
        >
          {sent && (
            <div className="mb-6 flex items-center gap-3 rounded-xl bg-pitch/15 px-4 py-3 text-sm text-pitch">
              <svg
                viewBox="0 0 24 24"
                className="h-5 w-5"
                fill="none"
                stroke="currentColor"
                strokeWidth="2.5"
              >
                <path
                  d="M5 12l5 5L20 6"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
              </svg>
              Thanks! Your message has been sent (demo — no email is actually
              delivered).
            </div>
          )}

          <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
            <div>
              <label className="mb-1.5 block text-sm font-medium">Name</label>
              <input
                value={form.name}
                onChange={update("name")}
                placeholder="Your name"
                className={fieldClass("name")}
              />
              {errors.name && (
                <p className="mt-1 text-xs text-red-500">{errors.name}</p>
              )}
            </div>
            <div>
              <label className="mb-1.5 block text-sm font-medium">Email</label>
              <input
                value={form.email}
                onChange={update("email")}
                placeholder="you@email.com"
                className={fieldClass("email")}
              />
              {errors.email && (
                <p className="mt-1 text-xs text-red-500">{errors.email}</p>
              )}
            </div>
          </div>

          <div className="mt-5">
            <label className="mb-1.5 block text-sm font-medium">Subject</label>
            <input
              value={form.subject}
              onChange={update("subject")}
              placeholder="What's this about?"
              className={fieldClass("subject")}
            />
          </div>

          <div className="mt-5">
            <label className="mb-1.5 block text-sm font-medium">Message</label>
            <textarea
              value={form.message}
              onChange={update("message")}
              rows={5}
              placeholder="Tell us what you need…"
              className={`${fieldClass("message")} resize-none`}
            />
            {errors.message && (
              <p className="mt-1 text-xs text-red-500">{errors.message}</p>
            )}
          </div>

          <button
            type="submit"
            className="mt-6 inline-flex h-12 items-center justify-center rounded-full bg-pitch px-8 font-semibold text-ink transition-colors hover:bg-pitch-dark"
          >
            Send message
          </button>
        </form>

        {/* info */}
        <aside className="h-fit space-y-4">
          {contactInfo.map((c) => {
            const content = (
              <>
                <span className="grid h-10 w-10 shrink-0 place-items-center rounded-xl bg-pitch/15 text-pitch">
                  <svg
                    viewBox="0 0 24 24"
                    className="h-5 w-5"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="1.7"
                  >
                    <path
                      d={c.icon}
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    />
                  </svg>
                </span>
                <div>
                  <div className="text-sm font-semibold">{c.label}</div>
                  <div className="mt-0.5 text-sm text-muted">{c.value}</div>
                </div>
              </>
            );

            const className =
              "flex items-start gap-4 rounded-2xl border border-border bg-surface p-5 transition-colors hover:border-pitch";

            return c.href ? (
              <a
                key={c.label}
                href={c.href}
                {...(c.external
                  ? { target: "_blank", rel: "noopener noreferrer" }
                  : {})}
                className={className}
              >
                {content}
              </a>
            ) : (
              <div key={c.label} className={className}>
                {content}
              </div>
            );
          })}

          <div className="rounded-2xl border border-border bg-ink p-6 text-white">
            <h3 className="font-bold">Prefer to shop?</h3>
            <p className="mt-1 text-sm text-white/70">
              Jump straight into the full range.
            </p>
            <Link
              href="/products"
              className="mt-4 inline-flex h-10 items-center rounded-full bg-pitch px-5 text-sm font-semibold text-ink"
            >
              Browse products
            </Link>
          </div>
        </aside>
      </div>
    </div>
  );
}
