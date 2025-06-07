// pages/Home.jsx
import React, { useRef } from "react";
import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import HeroSection from "../components/sections/Hero";

const Home = () => {
  const collectionsRef = useRef(null);

  const collections = [
    {
      name: "Antique Maps",
      description: "Rare cartographic treasures from forgotten worlds",
      image: "/images/art-1.jpg",
      link: "/shop?collection=maps",
    },
    {
      name: "Vintage Posters",
      description: "Cultural artifacts from bygone eras",
      image: "/images/art-2.jpg",
      link: "/shop?collection=posters",
    },
    {
      name: "Timeless Paintings",
      description: "Masterpieces that whisper eternal stories",
      image: "/images/art-3.jpg",
      link: "/shop?collection=paintings",
    },
  ];

  // Different image sets for each carousel
  const carousel1Images = [
    "/images/Carousel-1/carousel-1-1.jpg",
    "/images/Carousel-1/carousel-1-2.jpg",
    "/images/Carousel-1/carousel-1-3.jpg",
    "/images/Carousel-1/carousel-1-4.jpg",
    "/images/Carousel-1/carousel-1-5.jpg",
    "/images/Carousel-1/carousel-1-6.jpg",
    "/images/Carousel-1/carousel-1-7.jpg",
    "/images/Carousel-1/carousel-1-8.jpg",
  ];

  const carousel2Images = [
    "/images/Carousel-2/carousel-2-1.jpg",
    "/images/Carousel-2/carousel-2-2.jpg",
    "/images/Carousel-2/carousel-2-3.jpg",
    "/images/Carousel-2/carousel-2-4.jpg",
    "/images/Carousel-2/carousel-2-5.jpg",
    "/images/Carousel-2/carousel-2-6.jpg",
    "/images/Carousel-2/carousel-2-7.jpg",
    "/images/Carousel-2/carousel-2-8.jpg",
  ];

  const carousel3Images = [
    "/images/Carousel-3/carousel-3-1.jpg",
    "/images/Carousel-3/carousel-3-2.jpg",
    "/images/Carousel-3/carousel-3-3.jpg",
    "/images/Carousel-3/carousel-3-4.jpg",
    "/images/Carousel-3/carousel-3-5.jpg",
    "/images/Carousel-3/carousel-3-6.jpg",
    "/images/Carousel-3/carousel-3-7.jpg",
    "/images/Carousel-3/carousel-3-8.jpg",
  ];

  // Text carousel content
  const textCarouselItems = [
    "CURATED WITH PASSION",
    "TIMELESS ELEGANCE",
    "ARTISTIC HERITAGE",
    "VINTAGE TREASURES",
    "CULTURAL ARTIFACTS",
    "HANDPICKED MASTERPIECES",
    "STORIES OF THE PAST",
    "ETERNAL BEAUTY",
  ];

  return (
    <main className="w-full bg-stone-50">
      {/* Hero Section */}
      <HeroSection />

      {/* Brand Story Section - Compact */}
      <section className="py-16" style={{ backgroundColor: "#FFFFFF" }}>
        <div className="container mx-auto px-4 max-w-6xl">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <motion.div
              initial={{ opacity: 0, x: -40 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 1 }}
            >
              <div className="relative">
                <motion.div
                  initial={{ scale: 0.9, opacity: 0 }}
                  whileInView={{ scale: 1, opacity: 1 }}
                  viewport={{ once: true }}
                  transition={{ duration: 1.2 }}
                  className="aspect-[4/5] overflow-hidden max-w-sm mx-auto lg:mx-0"
                >
                  <motion.img
                    src="/images/art-5.jpg"
                    alt="Artistic heritage"
                    className="w-full h-full object-cover transition-all duration-700"
                    initial={{ filter: "grayscale(100%)" }}
                    whileInView={{ filter: "grayscale(0%)" }}
                    viewport={{ once: false, amount: 0.3 }}
                    transition={{ duration: 1.5 }}
                  />
                </motion.div>

                <motion.div
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.8, delay: 0.3 }}
                  className="absolute -bottom-4 -right-4 bg-white p-4 shadow-xl max-w-xs text-sm"
                >
                  <p className="font-cormorant italic text-stone-700 leading-relaxed">
                    "Art finds its eternal home in the hearts of those who truly
                    see."
                  </p>
                </motion.div>
              </div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, x: 40 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 1 }}
              className="space-y-6"
            >
              <div>
                <motion.div
                  initial={{ width: 0 }}
                  whileInView={{ width: "60px" }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.8 }}
                  className="h-px bg-amber-600 mb-4"
                ></motion.div>

                <h2 className="font-cormorant text-3xl md:text-4xl font-light mb-6 text-stone-800 leading-tight">
                  Crafted with
                  <br />
                  <em className="text-amber-700">Passion</em>
                </h2>
              </div>

              <div className="space-y-4 text-stone-600 leading-relaxed">
                <p>
                  Kalaswati curates centuries of human creativity — from
                  explorers' maps that charted unknown territories to vintage
                  posters that captured the spirit of their times.
                </p>

                <p>
                  Each piece in our collection tells a story, whispers of
                  forgotten worlds, and transforms your space into a sanctuary
                  of timeless elegance.
                </p>
              </div>

              <motion.div
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: 0.3 }}
              >
                <Link
                  to="/about"
                  className="group inline-flex items-center space-x-2 text-stone-700 hover:text-amber-700 transition-colors duration-300"
                >
                  <span className="border-b border-stone-300 group-hover:border-amber-700 pb-1 transition-colors duration-300">
                    Our Story
                  </span>
                  <motion.span className="transform group-hover:translate-x-1 transition-transform duration-300">
                    →
                  </motion.span>
                </Link>
              </motion.div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Collections Section - Compact Grid */}
      <section ref={collectionsRef} id="collections" className="py-16 bg-white">
        <div className="container mx-auto px-4 max-w-6xl">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="text-center mb-12"
          >
            <motion.div
              initial={{ width: 0 }}
              whileInView={{ width: "80px" }}
              viewport={{ once: true }}
              transition={{ duration: 0.8 }}
              className="h-px bg-amber-600 mx-auto mb-6"
            ></motion.div>

            <h2 className="font-cormorant text-3xl md:text-4xl font-light mb-4 text-stone-800">
              Collections
            </h2>

            <p className="text-lg text-stone-600 font-light max-w-2xl mx-auto leading-relaxed">
              Curated treasures that bridge the past and present
            </p>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 lg:gap-8">
            {collections.map((collection, index) => (
              <motion.div
                key={collection.name}
                initial={{ opacity: 0, y: 40 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.8, delay: index * 0.15 }}
                className="group cursor-pointer"
              >
                <Link to={collection.link} className="block">
                  <div className="relative overflow-hidden aspect-[4/5] mb-4 max-w-xs mx-auto">
                    <motion.img
                      src={collection.image}
                      alt={collection.name}
                      className="w-full h-full object-cover transform group-hover:scale-105 transition-transform duration-700"
                      initial={{ filter: "grayscale(100%)" }}
                      whileInView={{ filter: "grayscale(0%)" }}
                      viewport={{ once: false, amount: 0.4 }}
                      transition={{ duration: 1.2, delay: index * 0.1 }}
                    />

                    <div className="absolute inset-0 bg-black bg-opacity-0 group-hover:bg-opacity-20 transition-opacity duration-500"></div>

                    <motion.div
                      initial={{ opacity: 0, y: 20 }}
                      whileInView={{ opacity: 1, y: 0 }}
                      viewport={{ once: true }}
                      transition={{ duration: 0.6, delay: index * 0.1 + 0.3 }}
                      className="absolute bottom-4 left-4 right-4 text-white opacity-0 group-hover:opacity-100 transition-opacity duration-500"
                    >
                      <span className="inline-block border-b border-white pb-1 text-sm tracking-wider">
                        Explore →
                      </span>
                    </motion.div>
                  </div>

                  <div className="space-y-2 text-center">
                    <h3 className="font-cormorant text-xl text-stone-800 group-hover:text-amber-700 transition-colors duration-300">
                      {collection.name}
                    </h3>

                    <p className="text-stone-600 font-light leading-relaxed text-sm">
                      {collection.description}
                    </p>
                  </div>
                </Link>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Artistic Text Carousel Section */}
      <section className="py-20 relative overflow-hidden">
        {/* Blurry Grey Background Layer */}
        <div className="absolute inset-0 z-0 bg-gray-200/50 backdrop-blur-md"></div>

        <div className="relative z-10">
          {/* Main scrolling text */}
          <div className="flex whitespace-nowrap">
            <motion.div
              animate={{ x: ["0%", "-100%"] }}
              transition={{
                duration: 120,
                repeat: Infinity,
                ease: "linear",
                repeatType: "loop",
              }}
              className="flex items-center text-2xl md:text-3xl lg:text-4xl font-cormorant font-extralight"
            >
              {[
                ...textCarouselItems,
                ...textCarouselItems,
                ...textCarouselItems,
              ].map((text, index) => (
                <span key={index} className="flex items-center">
                  <motion.span
                    className="text-orange-500 opacity-70 tracking-[0.3em] uppercase transition-all duration-700"
                    style={{
                      opacity: 1,
                      color: "#f97316",
                    }}
                    whileInView={{
                      opacity: 1,
                      color: "#ea580c",
                    }}
                    viewport={{
                      amount: 0.5,
                      margin: "-50% 0px -50% 0px",
                    }}
                    transition={{
                      duration: 0.5,
                      ease: "easeInOut",
                    }}
                  >
                    {text}
                  </motion.span>
                  <span className="text-orange-400 opacity-50 mx-8">•</span>
                </span>
              ))}
            </motion.div>
          </div>
        </div>

        {/* Center highlight zone indicator (invisible) */}
        <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 w-1 h-full pointer-events-none z-10"></div>

        {/* Gradient fade edges */}
        <div className="absolute inset-y-0 left-0 w-32 bg-gradient-to-r from-gray-200 to-transparent pointer-events-none z-10"></div>
        <div className="absolute inset-y-0 right-0 w-32 bg-gradient-to-l from-gray-200 to-transparent pointer-events-none z-10"></div>
      </section>

      {/* Vertical Carousels Section */}
      <section className="py-16 bg-white overflow-hidden">
        <div className="container mx-auto px-4 max-w-6xl">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="text-center mb-12"
          >
            <motion.div
              initial={{ width: 0 }}
              whileInView={{ width: "80px" }}
              viewport={{ once: true }}
              transition={{ duration: 0.8 }}
              className="h-px bg-amber-600 mx-auto mb-6"
            ></motion.div>

            <h2 className="font-cormorant text-3xl md:text-4xl font-light mb-4 text-stone-800">
              Gallery
            </h2>

            <p className="text-lg text-stone-600 font-light max-w-2xl mx-auto leading-relaxed">
              A glimpse into our curated collection
            </p>
          </motion.div>

          <div className="flex justify-center gap-8 h-96">
            {/* First Carousel - Moving Up */}
            <div className="relative w-48 h-full overflow-hidden">
              <motion.div
                animate={{ y: [-100, -100 - carousel1Images.length * 208] }}
                transition={{
                  duration: 20,
                  repeat: Infinity,
                  ease: "linear",
                  repeatType: "loop",
                }}
                className="flex flex-col gap-4"
              >
                {/* Triple the images to create seamless loop */}
                {[
                  ...carousel1Images,
                  ...carousel1Images,
                  ...carousel1Images,
                ].map((image, index) => (
                  <div
                    key={index}
                    className="relative w-full h-48 flex-shrink-0 overflow-hidden shadow-lg"
                  >
                    <img
                      src={image}
                      alt={`Gallery 1-${index + 1}`}
                      className="w-full h-full object-cover transition-all duration-500"
                    />
                    <div className="absolute inset-0 bg-black bg-opacity-0 hover:bg-opacity-20 transition-opacity duration-300"></div>
                  </div>
                ))}
              </motion.div>
            </div>

            {/* Second Carousel - Moving Down */}
            <div className="relative w-48 h-full overflow-hidden">
              <motion.div
                animate={{ y: [-100 - carousel2Images.length * 208, -100] }}
                transition={{
                  duration: 25,
                  repeat: Infinity,
                  ease: "linear",
                  repeatType: "loop",
                }}
                className="flex flex-col gap-4"
              >
                {/* Triple the images to create seamless loop */}
                {[
                  ...carousel2Images,
                  ...carousel2Images,
                  ...carousel2Images,
                ].map((image, index) => (
                  <div
                    key={index}
                    className="relative w-full h-48 flex-shrink-0 overflow-hidden shadow-lg"
                  >
                    <img
                      src={image}
                      alt={`Gallery 2-${index + 1}`}
                      className="w-full h-full object-cover transition-all duration-500"
                    />
                    <div className="absolute inset-0 bg-black bg-opacity-0 hover:bg-opacity-20 transition-opacity duration-300"></div>
                  </div>
                ))}
              </motion.div>
            </div>

            {/* Third Carousel - Moving Up (Slower) */}
            <div className="relative w-48 h-full overflow-hidden">
              <motion.div
                animate={{ y: [-100, -100 - carousel3Images.length * 208] }}
                transition={{
                  duration: 30,
                  repeat: Infinity,
                  ease: "linear",
                  repeatType: "loop",
                }}
                className="flex flex-col gap-4"
              >
                {/* Triple the images to create seamless loop */}
                {[
                  ...carousel3Images,
                  ...carousel3Images,
                  ...carousel3Images,
                ].map((image, index) => (
                  <div
                    key={index}
                    className="relative w-full h-48 flex-shrink-0 overflow-hidden shadow-lg"
                  >
                    <img
                      src={image}
                      alt={`Gallery 3-${index + 1}`}
                      className="w-full h-full object-cover transition-all duration-500"
                    />
                    <div className="absolute inset-0 bg-black bg-opacity-0 hover:bg-opacity-20 transition-opacity duration-300"></div>
                  </div>
                ))}
              </motion.div>
            </div>
          </div>
        </div>
      </section>
    </main>
  );
};

export default Home;
