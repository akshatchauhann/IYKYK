// components/sections/Collections.jsx
import React, { forwardRef } from "react";
import { Link } from "react-router-dom";
import { motion } from "framer-motion";

const Collections = forwardRef((props, ref) => {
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

  return (
    <section ref={ref} id="collections" className="py-16 bg-stone-50">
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
  );
});

Collections.displayName = "Collections";

export default Collections;