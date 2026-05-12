import { notFound } from "next/navigation";
import { prisma } from "@/lib/prisma";
import { ProductForm } from "@/components/ProductForm";
import { updateProduct, type ActionState } from "@/app/admin/actions";

export const dynamic = "force-dynamic";

export default async function EditProductPage({ params }: { params: { id: string } }) {
  const id = Number(params.id);
  if (!Number.isFinite(id)) notFound();

  const product = await prisma.product.findUnique({ where: { id } });
  if (!product) notFound();

  async function action(state: ActionState, fd: FormData): Promise<ActionState> {
    "use server";
    return updateProduct(id, state, fd);
  }

  return (
    <div>
      <div className="mb-8">
        <h1 className="font-display italic text-5xl">Edit product.</h1>
        <p className="mt-2 text-[color:var(--color-ink-muted)]">
          Editing <strong>{product.name}</strong>.
        </p>
      </div>
      <ProductForm action={action} initial={product} submitLabel="Save changes" />
    </div>
  );
}
