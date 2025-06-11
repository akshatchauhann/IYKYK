// components/sections/Gallery.jsx
import React from "react";
import { motion } from "framer-motion";

const Gallery = () => {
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

  return (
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
  );
};

export default Gallery;