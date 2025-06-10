// components/sections/BrandStory.jsx
import React from "react";
import { Link } from "react-router-dom";
import { motion } from "framer-motion";

const BrandStory = () => {
  return (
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
  );
};

export default BrandStory;