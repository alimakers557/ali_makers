// Single source of truth for site-wide SEO / business identity.
// Override the URL per-environment with NEXT_PUBLIC_SITE_URL if needed.

export const SITE_URL = (
  process.env.NEXT_PUBLIC_SITE_URL || "https://alimakers.com"
).replace(/\/$/, "");

export const SITE_NAME = "Ali Makers";

export const SITE_DESCRIPTION =
  "Ali Makers is your one-stop shop for all things football — high-quality, customized gear for players at all levels. Football, GK gloves, bags, socks and more.";

export const BUSINESS = {
  email: "alimakers557@gmail.com",
  phone: "+92 320 7854911",
  // E.164 for structured data
  phoneE164: "+923207854911",
  street: "Capital Road",
  city: "Sialkot",
  region: "Punjab",
  country: "PK",
  hours: "Mo-Sa 09:00-17:00",
  logo: `${SITE_URL}/logo.jpeg`,
};

export const SOCIALS = [
  "https://www.instagram.com/ali_makers",
  "https://www.youtube.com/@am.gloves",
  "https://www.tiktok.com/@am.sports875",
];
