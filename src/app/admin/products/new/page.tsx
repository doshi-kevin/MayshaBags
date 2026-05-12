import { ProductForm } from "@/components/ProductForm";
import { createProduct } from "@/app/admin/actions";

export default function NewProductPage() {
  return (
    <div>
      <div className="mb-8">
        <h1 className="font-display italic text-5xl">New product.</h1>
        <p className="mt-2 text-[color:var(--color-ink-muted)]">
          Add a piece to the catalog. It'll go live as soon as you hit save.
        </p>
      </div>
      <ProductForm action={createProduct} submitLabel="Create product" />
    </div>
  );
}
