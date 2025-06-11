// components/sections/TextCarousel.jsx
import React from "react";
import { motion } from "framer-motion";

const TextCarousel = () => {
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
  );
};

export default TextCarousel;