import { NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";

export const dynamic = "force-dynamic";

export async function GET(req: Request) {
  const url = new URL(req.url);
  const ids = url.searchParams.get("ids");
  if (!ids) return NextResponse.json({ products: [] });

  const numbers = ids
    .split(",")
    .map((s) => Number(s))
    .filter((n) => Number.isFinite(n));

  if (numbers.length === 0) return NextResponse.json({ products: [] });

  const products = await prisma.product.findMany({
    where: { id: { in: numbers } },
  });

  return NextResponse.json({ products });
}
