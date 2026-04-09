import { notFound } from "next/navigation";
import ProductDetail from "@/components/ProductDetail";
import { getProductById } from "@/lib/utils/product";

interface Props {
  params: Promise<{ id: string }>;
}

export default async function ProductPage({ params }: Props) {
  const { id } = await params;

  const product = await getProductById(id);

  if (!product) notFound();

  return (
    <div className="max-w-4xl mx-auto px-4 py-8">
      <ProductDetail product={product} />
    </div>
  );
}
