import HeroSection from "@/components/sections/HeroSection";
import CategoriesGrid from "@/components/sections/CategoriesGrid";
import BestSellers from "@/components/sections/BestSellers";
import HealthGoals from "@/components/sections/HealthGoals";
import WellnessPacksPreview from "@/components/sections/WellnessPacksPreview";
import Testimonials from "@/components/sections/Testimonials";
import BlogSection from "@/components/sections/BlogSection";
import Certifications from "@/components/sections/Certifications";
import BuildPackTeaser from "@/components/sections/BuildPackTeaser";
import AIRecommendTeaser from "@/components/sections/AIRecommendTeaser";

export default function HomePage() {
  return (
    <>
      <HeroSection />
      <CategoriesGrid />
      <BestSellers />
      <HealthGoals />
      <WellnessPacksPreview />
      <BuildPackTeaser />
      <AIRecommendTeaser />
      <Testimonials />
      <BlogSection />
      <Certifications />
    </>
  );
}
