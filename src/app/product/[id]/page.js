import { cookies } from "next/headers";
import { HydrationBoundary, dehydrate } from "@tanstack/react-query";
import { createClient } from "@/utils/supabase/server";
import { fetchProduct, fetchProductsByCategory } from "@/lib/queries";
import { getQueryClient } from "@/lib/get-query-client";
import { SITE_URL, SITE_NAME } from "@/lib/site";
import ProductContent from "@/components/products/ProductContent";
import JsonLd from "@/components/seo/JsonLd";
import { productJsonLd, breadcrumbJsonLd } from "@/lib/jsonld";

export async function generateMetadata({ params }) {
  const { id } = await params;
  const supabase = createClient(await cookies());
  const product = await fetchProduct(supabase, id);
  if (!product) return { title: "Product not found" };

  const url = `${SITE_URL}/product/${id}`;
  const image = product.image?.startsWith("http")
    ? product.image
    : `${SITE_URL}${product.image}`;

  return {
    title: product.name,
    description: product.description || undefined,
    alternates: { canonical: url },
    openGraph: {
      type: "website",
      url,
      siteName: SITE_NAME,
      title: product.name,
      description: product.description || undefined,
      images: [image],
    },
  };
}

export default async function ProductPage({ params }) {
  const { id } = await params;
  const supabase = createClient(await cookies());
  const queryClient = getQueryClient();

  // Prefetch on the server so the product HTML is present for crawlers that
  // don't run JS, then hand the cache to the client via HydrationBoundary.
  const product = await queryClient.fetchQuery({
    queryKey: ["product", id],
    queryFn: () => fetchProduct(supabase, id),
  });

  if (product?.category) {
    await queryClient.prefetchQuery({
      queryKey: ["products", product.category],
      queryFn: () => fetchProductsByCategory(supabase, product.category),
    });
  }

  return (
    <>
      {product && (
        <>
          <JsonLd data={productJsonLd(product)} />
          <JsonLd
            data={breadcrumbJsonLd([
              { name: "Products", url: `${SITE_URL}/products` },
              { name: product.categoryName, url: `${SITE_URL}/products/${product.category}` },
              { name: product.name, url: `${SITE_URL}/product/${product.id}` },
            ])}
          />
        </>
      )}
      <HydrationBoundary state={dehydrate(queryClient)}>
        <ProductContent id={id} />
      </HydrationBoundary>
    </>
  );
}
