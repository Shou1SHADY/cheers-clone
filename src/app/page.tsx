import HeroSection from "@/components/sections/hero-section";
import ThankYouSection from "@/components/sections/thank-you-section";
import TeamGallerySection from "@/components/sections/team-gallery-section";
import VideoShowcaseSection from "@/components/sections/video-showcase-section";
import ClosingMessageSection from "@/components/sections/closing-message-section";
import FooterSection from "@/components/sections/footer-section";
import ProductShowcaseSection from "@/components/sections/product-showcase-section";

export default function HomePage() {
  return (
    <>
      <HeroSection />
      <ThankYouSection />
      <ProductShowcaseSection />
      <TeamGallerySection />
      <VideoShowcaseSection />
      <ClosingMessageSection />
      <FooterSection />
    </>
  );
}
