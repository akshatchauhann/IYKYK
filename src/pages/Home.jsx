// pages/Home.jsx
import React, { useRef } from "react";
import HeroSection from "../components/sections/Hero";
import Gallery from "../components/sections/Gallery";
import TextCarousel from "../components/sections/TextCarousel";
import Shop from "../components/sections/Shop";
import Collections from "../components/sections/Collections";
import BrandStory from "../components/sections/BrandStory";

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

      {/* Collections Section */}
      <Collections ref={collectionsRef} />

      {/* Brand Story Section */}
      <BrandStory />
    </main>
  );
};

export default Home;