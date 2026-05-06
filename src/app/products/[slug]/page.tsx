import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { ProductDetailView } from "@/components/product-detail-view";
import { getVariants } from "@/lib/product-variants";
import { getAllProductSlugs, getProductBySlug } from "@/lib/products";

type ProductPageProps = {
  params: Promise<{ slug: string }>;
};

export async function generateStaticParams() {
  const slugs = await getAllProductSlugs();
  return slugs.map((slug) => ({ slug }));
}

export async function generateMetadata({
  params,
}: ProductPageProps): Promise<Metadata> {
  const { slug } = await params;
  const product = await getProductBySlug(slug);

  if (!product) {
    return { title: "Product · Moccamaster" };
  }

  const variants = getVariants(product);
  const ogImage = variants[0]?.image_url ?? product.image_url;

  return {
    title: `${product.title} · Moccamaster`,
    description: product.description,
    openGraph: {
      title: product.title,
      description: product.description,
      images: [{ url: ogImage }],
    },
  };
}

export default async function ProductPage({ params }: ProductPageProps) {
  const { slug } = await params;
  const product = await getProductBySlug(slug);

  if (!product) {
    notFound();
  }

  return <ProductDetailView product={product} />;
}
