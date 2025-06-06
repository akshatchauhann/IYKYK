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

  return (
    <main className="w-full bg-stone-50">
      {/* Hero Section */}
      <HeroSection />

      {/* Brand Story Section - Compact */}
      <section className="py-16">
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
                  <img
                    src="/images/art-5.jpg"
                    alt="Artistic heritage"
                    className="w-full h-full object-cover grayscale hover:grayscale-0 transition-all duration-700"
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
                    "Art finds its eternal home in the hearts of those who truly see."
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
                  Kalaswati curates centuries of human creativity — from explorers' maps 
                  that charted unknown territories to vintage posters that captured the 
                  spirit of their times.
                </p>
                
                <p>
                  Each piece in our collection tells a story, whispers of forgotten worlds, 
                  and transforms your space into a sanctuary of timeless elegance.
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
                  <motion.span
                    className="transform group-hover:translate-x-1 transition-transform duration-300"
                  >
                    →
                  </motion.span>
                </Link>
              </motion.div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Collections Section - Compact Grid */}
      <section
        ref={collectionsRef}
        id="collections"
        className="py-16 bg-white"
      >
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
                    <img
                      src={collection.image}
                      alt={collection.name}
                      className="w-full h-full object-cover grayscale group-hover:grayscale-0 transform group-hover:scale-105 transition-all duration-700"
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

      {/* Values Section - Compact */}
      <section className="py-16 bg-stone-50">
        <div className="container mx-auto px-4 max-w-5xl">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="text-center mb-12"
          >
            <motion.div
              initial={{ width: 0 }}
              whileInView={{ width: "60px" }}
              viewport={{ once: true }}
              transition={{ duration: 0.8 }}
              className="h-px bg-amber-600 mx-auto mb-6"
            ></motion.div>
            
            {/* <h2 className="font-cormorant text-3xl font-light text-stone-800">
              Our Promise
            </h2> */}
          </motion.div>

          {/* <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {[
              {
                icon: "🎨",
                title: "Authentic Artistry",
                description: "Each piece carefully selected for its historical significance and artistic merit.",
              },
              {
                icon: "🌍",
                title: "Global Heritage",
                description: "Sourced from cultures worldwide, celebrating humanity's diverse creative legacy.",
              },
              {
                icon: "✨",
                title: "Timeless Quality",
                description: "Museum-quality preservation ensuring your treasures endure for generations.",
              },
            ].map((value, index) => (
              <motion.div
                key={value.title}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.8, delay: index * 0.15 }}
                className="text-center group"
              >
                <motion.div 
                  className="text-3xl mb-6 transform group-hover:scale-110 transition-transform duration-300"
                  whileHover={{ rotate: [0, -10, 10, 0] }}
                  transition={{ duration: 0.5 }}
                >
                  {value.icon}
                </motion.div>
                
                <h3 className="font-cormorant text-lg text-stone-800 mb-3">
                  {value.title}
                </h3>
                
                <p className="text-stone-600 font-light leading-relaxed text-sm max-w-xs mx-auto">
                  {value.description}
                </p>
              </motion.div>
            ))}
          </div> */}
        </div>
      </section>

      {/* CTA Section - Compact */}
      <section className="py-16 bg-stone-800">
        <div className="container mx-auto px-4 text-center">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="max-w-2xl mx-auto"
          >
            <h2 className="font-cormorant text-3xl md:text-4xl font-light text-white mb-6 leading-tight">
              Begin your journey into 
              <br />
              <em className="text-amber-400">artistic heritage</em>
            </h2>
            
            <motion.div
              initial={{ width: 0 }}
              whileInView={{ width: "100px" }}
              viewport={{ once: true }}
              transition={{ duration: 0.8, delay: 0.3 }}
              className="h-px bg-amber-400 mx-auto mb-8"
            ></motion.div>
            
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: 0.5 }}
            >
              <Link
                to="/collection"
                className="group inline-block border border-white text-white px-10 py-3 hover:bg-white hover:text-stone-800 transition-all duration-500"
              >
                <span className="font-light tracking-wider">Explore Collection</span>
              </Link>
            </motion.div>
          </motion.div>
        </div>
      </section>
    </main>
  );
};

export default Home;