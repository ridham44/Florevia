import { Hero } from "@/components/home/hero";
import { Marquee } from "@/components/home/marquee";
import { Story } from "@/components/home/story";
import { FeaturedCollections } from "@/components/home/featured-collections";
import { WeddingShowcase } from "@/components/home/wedding-showcase";
import { PopularArrangements } from "@/components/home/popular-arrangements";
import { WhyUs } from "@/components/home/why-us";
import { OccasionsList } from "@/components/home/occasions-list";
import { GalleryCollage } from "@/components/home/gallery-collage";
import { Testimonials } from "@/components/home/testimonials";
import { EnquiryCta } from "@/components/home/enquiry-cta";

export default function HomePage() {
  return (
    <>
      <Hero />
      <Marquee />
      <Story />
      <FeaturedCollections />
      <WeddingShowcase />
      <PopularArrangements />
      <WhyUs />
      <OccasionsList />
      <GalleryCollage />
      <Testimonials />
      <EnquiryCta />
    </>
  );
}
