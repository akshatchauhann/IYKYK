// pages/Home.jsx
import React, { useRef } from "react";
import HeroSection from "../components/sections/Hero";
import Gallery from "../components/sections/Gallery";
import TextCarousel from "../components/sections/TextCarousel";
import Shop from "../components/sections/Shop";
import BrandStory from "../components/sections/BrandStory";
import CategorySection from "../components/sections/CategorySection";

const Home = () => {
  const collectionsRef = useRef(null);

  return (
    <main className="w-full bg-stone-50">
      {/* Hero Section */}
      <HeroSection />

      {/* Gallery Section */}
      <Gallery />

      {/* Text Carousel Section */}
      <TextCarousel />

      {/* Shop Section */}
      <Shop />

      <CategorySection/>

      {/* Brand Story Section */}
      <BrandStory />
    </main>
  );
};

export default Home;
