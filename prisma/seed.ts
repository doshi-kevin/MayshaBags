import { PrismaClient } from "@prisma/client";

const prisma = new PrismaClient();

const u = (id: string, w = 900) =>
  `https://images.unsplash.com/${id}?w=${w}&auto=format&fit=crop&q=80`;

const products = [
  {
    name: "Cloud Tote — Lime",
    slug: "cloud-tote-lime",
    description:
      "An oversized everyday tote in lime-treated canvas. Soft enough to crumple in your fist, structured enough to stand on its own. Reinforced base, magnetic closure, one interior zip.",
    priceCents: 14800,
    color: "#D4FF3A",
    category: "Tote",
    images: JSON.stringify([
      u("photo-1584917865442-de89df76afd3"),
      u("photo-1591561954557-26941169b49e"),
      u("photo-1564422170194-896b89110ef8"),
    ]),
    stock: 24,
    featured: true,
  },
  {
    name: "Pocket Sling — Onyx",
    slug: "pocket-sling-onyx",
    description:
      "A featherweight crossbody for short trips and long days. Three zip compartments, adjustable strap, water-resistant ripstop.",
    priceCents: 8900,
    color: "#0A0A0F",
    category: "Crossbody",
    images: JSON.stringify([
      u("photo-1547949003-9792a18a2601"),
      u("photo-1548036328-c9fa89d128fa"),
      u("photo-1622560480605-d83c853bc5c3"),
    ]),
    stock: 41,
    featured: true,
  },
  {
    name: "Studio Backpack — Bone",
    slug: "studio-backpack-bone",
    description:
      "A 16L commuter pack built around a 16-inch laptop sleeve. Padded straps, hidden back pocket, top handle for hand-carry.",
    priceCents: 18900,
    color: "#F8F7F4",
    category: "Backpack",
    images: JSON.stringify([
      u("photo-1553062407-98eeb64c6a62"),
      u("photo-1581605405669-fcdf81165afa"),
      u("photo-1622560480605-d83c853bc5c3"),
    ]),
    stock: 12,
    featured: true,
  },
  {
    name: "Weekender — Tangerine",
    slug: "weekender-tangerine",
    description:
      "Two days of stuff, one bag. Trolley sleeve, shoe compartment, removable shoulder strap.",
    priceCents: 22400,
    color: "#FF6A1F",
    category: "Travel",
    images: JSON.stringify([
      u("photo-1590874103328-eac38a683ce7"),
      u("photo-1581605405669-fcdf81165afa"),
      u("photo-1553062407-98eeb64c6a62"),
    ]),
    stock: 8,
    featured: true,
  },
  {
    name: "Mini Pouch — Lavender",
    slug: "mini-pouch-lavender",
    description:
      "Cards, keys, lip balm, done. Magnetic snap, wristlet strap, vegan leather.",
    priceCents: 4900,
    color: "#C9B6FF",
    category: "Pouch",
    images: JSON.stringify([
      u("photo-1592078615290-033ee584e267"),
      u("photo-1564422170194-896b89110ef8"),
      u("photo-1591561954557-26941169b49e"),
    ]),
    stock: 60,
    featured: true,
  },
  {
    name: "Belt Bag — Cherry",
    slug: "belt-bag-cherry",
    description:
      "Hands free, hips loaded. Adjustable webbing belt, dual-zip main pocket, hidden back pocket.",
    priceCents: 7800,
    color: "#E63946",
    category: "Belt",
    images: JSON.stringify([
      u("photo-1564422170194-896b89110ef8"),
      u("photo-1548036328-c9fa89d128fa"),
      u("photo-1622560480605-d83c853bc5c3"),
    ]),
    stock: 33,
    featured: true,
  },
  {
    name: "City Bucket — Bone",
    slug: "city-bucket-bone",
    description:
      "Drawstring closure, structured base, removable crossbody strap. Holds your sunscreen, your book, and your snacks.",
    priceCents: 12800,
    color: "#F8F7F4",
    category: "Tote",
    images: JSON.stringify([
      u("photo-1564422170194-896b89110ef8"),
      u("photo-1584917865442-de89df76afd3"),
      u("photo-1591561954557-26941169b49e"),
    ]),
    stock: 19,
    featured: false,
  },
  {
    name: "Trail Pack — Onyx",
    slug: "trail-pack-onyx",
    description:
      "A 22L pack for weekday hikes and overnight escapes. Hydration sleeve, compression straps, lifetime warranty.",
    priceCents: 21800,
    color: "#0A0A0F",
    category: "Backpack",
    images: JSON.stringify([
      u("photo-1581605405669-fcdf81165afa"),
      u("photo-1553062407-98eeb64c6a62"),
      u("photo-1547949003-9792a18a2601"),
    ]),
    stock: 14,
    featured: false,
  },
];

async function main() {
  for (const p of products) {
    await prisma.product.upsert({
      where: { slug: p.slug },
      update: p,
      create: p,
    });
  }
  console.log(`Seeded ${products.length} products.`);
}

main()
  .catch((e) => {
    console.error(e);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
