import { Suspense } from "react";
import { PRODUCTS, getProductBySlug } from "@/data/catalog";
import { ProductDetailClient } from "@/components/ProductDetailClient";

export function generateStaticParams() {
  return PRODUCTS.map((p) => ({ slug: p.slug }));
}

export default async function ProductPage({
  params,
}: PageProps<"/product/[slug]">) {
  const { slug } = await params;
  const product = getProductBySlug(slug);

  return (
    <Suspense fallback={<div className="min-h-screen bg-[#FAFAF9]" />}>
      <ProductDetailClient product={product} />
    </Suspense>
  );
}
