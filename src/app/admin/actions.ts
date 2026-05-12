"use server";

import { revalidatePath } from "next/cache";
import { redirect } from "next/navigation";
import { z } from "zod";
import { prisma } from "@/lib/prisma";
import { slugify } from "@/lib/utils";

const ProductSchema = z.object({
  name: z.string().min(1, "Name is required").max(120),
  slug: z.string().optional(),
  description: z.string().min(1, "Description is required").max(2000),
  priceDollars: z.coerce.number().min(0).max(100000),
  color: z
    .string()
    .regex(/^#[0-9A-Fa-f]{6}$/i, "Color must be a 6-digit hex like #D4FF3A"),
  category: z.string().min(1, "Category is required").max(60),
  stock: z.coerce.number().int().min(0).max(100000),
  featured: z.preprocess((v) => v === "on" || v === true || v === "true", z.boolean()),
});

export type ActionState = { ok: boolean; error?: string };

async function uniqueSlug(base: string, excludeId?: number): Promise<string> {
  let slug = base || "product";
  let n = 1;
  while (true) {
    const existing = await prisma.product.findUnique({ where: { slug } });
    if (!existing || existing.id === excludeId) return slug;
    n += 1;
    slug = `${base}-${n}`;
  }
}

export async function createProduct(_prev: ActionState, formData: FormData): Promise<ActionState> {
  const parsed = ProductSchema.safeParse({
    name: formData.get("name"),
    slug: formData.get("slug") || undefined,
    description: formData.get("description"),
    priceDollars: formData.get("priceDollars"),
    color: formData.get("color"),
    category: formData.get("category"),
    stock: formData.get("stock"),
    featured: formData.get("featured"),
  });

  if (!parsed.success) {
    return { ok: false, error: parsed.error.issues.map((i) => i.message).join(" · ") };
  }

  const d = parsed.data;
  const base = d.slug ? slugify(d.slug) : slugify(d.name);
  const slug = await uniqueSlug(base);

  await prisma.product.create({
    data: {
      name: d.name.trim(),
      slug,
      description: d.description.trim(),
      priceCents: Math.round(d.priceDollars * 100),
      color: d.color.toUpperCase(),
      category: d.category.trim(),
      stock: d.stock,
      featured: d.featured,
      images: "[]",
    },
  });

  revalidatePath("/");
  revalidatePath("/products");
  revalidatePath("/admin/products");
  redirect("/admin/products");
}

export async function updateProduct(
  id: number,
  _prev: ActionState,
  formData: FormData,
): Promise<ActionState> {
  const parsed = ProductSchema.safeParse({
    name: formData.get("name"),
    slug: formData.get("slug") || undefined,
    description: formData.get("description"),
    priceDollars: formData.get("priceDollars"),
    color: formData.get("color"),
    category: formData.get("category"),
    stock: formData.get("stock"),
    featured: formData.get("featured"),
  });

  if (!parsed.success) {
    return { ok: false, error: parsed.error.issues.map((i) => i.message).join(" · ") };
  }

  const d = parsed.data;
  const base = d.slug ? slugify(d.slug) : slugify(d.name);
  const slug = await uniqueSlug(base, id);

  await prisma.product.update({
    where: { id },
    data: {
      name: d.name.trim(),
      slug,
      description: d.description.trim(),
      priceCents: Math.round(d.priceDollars * 100),
      color: d.color.toUpperCase(),
      category: d.category.trim(),
      stock: d.stock,
      featured: d.featured,
    },
  });

  revalidatePath("/");
  revalidatePath("/products");
  revalidatePath(`/products/${slug}`);
  revalidatePath("/admin/products");
  redirect("/admin/products");
}

export async function deleteProduct(formData: FormData): Promise<void> {
  const id = Number(formData.get("id"));
  if (!Number.isFinite(id)) return;
  await prisma.product.delete({ where: { id } });
  revalidatePath("/");
  revalidatePath("/products");
  revalidatePath("/admin/products");
}

export async function toggleFeatured(formData: FormData): Promise<void> {
  const id = Number(formData.get("id"));
  if (!Number.isFinite(id)) return;
  const product = await prisma.product.findUnique({ where: { id } });
  if (!product) return;
  await prisma.product.update({ where: { id }, data: { featured: !product.featured } });
  revalidatePath("/");
  revalidatePath("/admin/products");
}
