// schema.org structured data builders.
// This is the main thing AI search (Google AI Overviews/AI Mode, ChatGPT,
// Perplexity) uses to understand what the business sells and at what price.

import { SITE_URL, SITE_NAME, SITE_DESCRIPTION, BUSINESS, SOCIALS } from "@/lib/site";

function absoluteImage(src) {
  if (!src) return `${SITE_URL}/og.png`;
  return src.startsWith("http") ? src : `${SITE_URL}${src}`;
}

export function organizationJsonLd() {
  return {
    "@context": "https://schema.org",
    "@type": "SportingGoodsStore",
    "@id": `${SITE_URL}/#business`,
    name: SITE_NAME,
    description: SITE_DESCRIPTION,
    url: SITE_URL,
    logo: BUSINESS.logo,
    image: BUSINESS.logo,
    email: BUSINESS.email,
    telephone: BUSINESS.phoneE164,
    priceRange: "$$",
    currenciesAccepted: "PKR",
    paymentAccepted: "Cash on Delivery",
    openingHours: BUSINESS.hours,
    address: {
      "@type": "PostalAddress",
      streetAddress: BUSINESS.street,
      addressLocality: BUSINESS.city,
      addressRegion: BUSINESS.region,
      addressCountry: BUSINESS.country,
    },
    sameAs: SOCIALS,
  };
}

export function websiteJsonLd() {
  return {
    "@context": "https://schema.org",
    "@type": "WebSite",
    "@id": `${SITE_URL}/#website`,
    name: SITE_NAME,
    url: SITE_URL,
    description: SITE_DESCRIPTION,
    publisher: { "@id": `${SITE_URL}/#business` },
  };
}

export function productJsonLd(product) {
  const data = {
    "@context": "https://schema.org",
    "@type": "Product",
    "@id": `${SITE_URL}/product/${product.id}#product`,
    name: product.name,
    description: product.description || SITE_DESCRIPTION,
    image: (product.images?.length ? product.images : [product.image]).map(absoluteImage),
    brand: { "@type": "Brand", name: SITE_NAME },
    category: product.categoryName || undefined,
    url: `${SITE_URL}/product/${product.id}`,
  };

  if (product.price != null) {
    data.offers = {
      "@type": "Offer",
      url: `${SITE_URL}/product/${product.id}`,
      priceCurrency: "PKR",
      price: String(product.price),
      availability: "https://schema.org/InStock",
      seller: { "@id": `${SITE_URL}/#business` },
    };
  } else {
    // Price-on-request products: advertise availability without a price.
    data.offers = {
      "@type": "Offer",
      url: `${SITE_URL}/product/${product.id}`,
      priceCurrency: "PKR",
      availability: "https://schema.org/InStock",
      seller: { "@id": `${SITE_URL}/#business` },
    };
  }

  return data;
}

export function breadcrumbJsonLd(items) {
  return {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: items.filter(Boolean).map((item, i) => ({
      "@type": "ListItem",
      position: i + 1,
      name: item.name,
      item: item.url,
    })),
  };
}

export function blogPostingJsonLd(post) {
  return {
    "@context": "https://schema.org",
    "@type": "BlogPosting",
    "@id": `${SITE_URL}/blog/${post.slug}#post`,
    headline: post.title,
    description: post.excerpt || undefined,
    image: [absoluteImage(post.coverImage)],
    url: `${SITE_URL}/blog/${post.slug}`,
    datePublished: post.publishedAt || undefined,
    dateModified: post.updatedAt || post.publishedAt || undefined,
    author: { "@type": "Organization", name: SITE_NAME, url: SITE_URL },
    publisher: { "@id": `${SITE_URL}/#business` },
    mainEntityOfPage: { "@type": "WebPage", "@id": `${SITE_URL}/blog/${post.slug}` },
  };
}

export function itemListJsonLd(products) {
  return {
    "@context": "https://schema.org",
    "@type": "ItemList",
    numberOfItems: products.length,
    itemListElement: products.map((p, i) => ({
      "@type": "ListItem",
      position: i + 1,
      url: `${SITE_URL}/product/${p.id}`,
      name: p.name,
    })),
  };
}
