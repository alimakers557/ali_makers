import { cookies } from "next/headers";
import { createClient } from "@/utils/supabase/server";
import { fetchProduct } from "@/lib/queries";
import ProductContent from "@/components/products/ProductContent";

export async function generateMetadata({ params }) {
  const { id } = await params;
  const supabase = createClient(await cookies());
  const product = await fetchProduct(supabase, id);
  if (!product) return { title: "Product not found" };
  return { title: product.name, description: product.description };
}

export default async function ProductPage({ params }) {
  const { id } = await params;
  return <ProductContent id={id} />;
}
