import { SITE_URL, SITE_NAME, BUSINESS } from "@/lib/site";
import JsonLd from "@/components/seo/JsonLd";
import { breadcrumbJsonLd } from "@/lib/jsonld";

// contact/page.js is a Client Component (it has a stateful form), so it can't
// export metadata itself — this route layout supplies it.
export const metadata = {
  title: "Contact",
  description: `Get in touch with ${SITE_NAME} — ${BUSINESS.street}, ${BUSINESS.city}, ${BUSINESS.region}, Pakistan. WhatsApp ${BUSINESS.phone} or email ${BUSINESS.email}. Bulk and custom team orders welcome.`,
  alternates: { canonical: `${SITE_URL}/contact` },
  openGraph: {
    type: "website",
    url: `${SITE_URL}/contact`,
    siteName: SITE_NAME,
    title: "Contact · Ali Makers",
    description: `Get in touch with ${SITE_NAME} in ${BUSINESS.city}, Pakistan. Bulk and custom team orders welcome.`,
    images: [`${SITE_URL}/logo.jpeg`],
  },
};

export default function ContactLayout({ children }) {
  return (
    <>
      <JsonLd data={breadcrumbJsonLd([{ name: "Contact", url: `${SITE_URL}/contact` }])} />
      {children}
    </>
  );
}
