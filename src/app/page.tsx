import { Hero } from "@/components/Hero";
import { Featured } from "@/components/Featured";
import { Stats } from "@/components/Stats";
import { Manifesto } from "@/components/Manifesto";
import { Marquee } from "@/components/Marquee";
import { Testimonials } from "@/components/Testimonials";
import { Lookbook } from "@/components/Lookbook";
import { Stories } from "@/components/Stories";
import { getFeaturedProducts } from "@/lib/products";

export const dynamic = "force-dynamic";

export default async function HomePage() {
  const featured = await getFeaturedProducts();

  return (
    <>
      <Hero />
      <Stats />
      <Featured products={featured} />
      <Manifesto />
      <Marquee />
      <Testimonials />
      <Lookbook />
      <Stories />
    </>
  );
}
