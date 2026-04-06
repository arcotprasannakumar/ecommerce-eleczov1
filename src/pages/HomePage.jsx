import { useState } from "react";

import HeroSection from "../components/home/HeroSection";
import CategoryStrip from "../components/home/CategoryStrip";
import FeaturedCategoryProducts from "../components/home/FeaturedCategoryProducts";
import IndustrialDeals from "../components/home/IndustrialDeals";
import TopDeals from "../components/home/TopDeals";
import TrustedBrandsSection from "../components/home/TrustedBrandsSection";

export default function HomePage() {
  const [selectedCategory, setSelectedCategory] = useState("OEM's");

  return (
    <>
      <HeroSection
        key={`hero-${selectedCategory}`}
        selectedCategory={selectedCategory}
      />
      <CategoryStrip
        selectedCategory={selectedCategory}
        onCategorySelect={setSelectedCategory}
      />
      <FeaturedCategoryProducts
        key={`featured-${selectedCategory}`}
        selectedCategory={selectedCategory}
      />
      <IndustrialDeals />
      <TopDeals />
      <TrustedBrandsSection />
    </>
  );
}
