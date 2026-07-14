import { cookies } from "next/headers";
import { createClient } from "@/utils/supabase/server";
import { fetchCategoryBySlug } from "@/lib/queries";
import CategoryContent from "@/components/products/CategoryContent";

export async function generateMetadata({ params }) {
  const { category } = await params;
  const supabase = createClient(await cookies());
  const cat = await fetchCategoryBySlug(supabase, category);
  if (!cat) return { title: "Category not found" };
  return { title: cat.name, description: cat.description };
}

export default async function CategoryPage({ params }) {
  const { category } = await params;
  return <CategoryContent slug={category} />;
}
