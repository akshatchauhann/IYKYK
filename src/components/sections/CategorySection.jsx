import React from "react";
import { Link } from "react-router-dom";
import { motion } from "framer-motion";

const CategorySection = () => {
  // Category data - reduced to 5 items for horizontal layout
  const categories = [
    {
      name: "Paintings",
      slug: "paintings",
      image: "/images/art-1.jpg",
      description: "Original paintings and canvas artworks",
      itemCount: "124 items"
    },
    {
      name: "Photography",
      slug: "photography", 
      image: "/images/art-2.jpg",
      description: "Fine art and contemporary photography",
      itemCount: "89 items"
    },
    {
      name: "Sculptures",
      slug: "sculptures",
      image: "/images/art-3.jpg", 
      description: "Three-dimensional artistic expressions",
      itemCount: "67 items"
    },
    {
      name: "Digital Art",
      slug: "digital-art",
      image: "/images/art-4.jpg",
      description: "Modern digital and mixed media works",
      itemCount: "156 items"
    },
    {
      name: "Abstract",
      slug: "abstract",
      image: "/images/art-5.jpg",
      description: "Contemporary abstract compositions",
      itemCount: "92 items"
    }
  ];

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1,
        delayChildren: 0.2
      }
    }
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 30 },
    visible: {
      opacity: 1,
      y: 0,
      transition: {
        duration: 0.6,
        ease: [0.23, 1, 0.32, 1]
      }
    }
  };

  return (
    <section className="py-12 md:py-16 bg-white">
      <div className="container mx-auto px-4 max-w-7xl">
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="text-center mb-10 md:mb-12"
        >
          <motion.div
            initial={{ width: 0 }}
            whileInView={{ width: "80px" }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="h-px bg-amber-600 mx-auto mb-6"
          />

          <h2 className="font-cormorant text-3xl md:text-4xl font-light mb-4 text-stone-800">
            Explore Categories
          </h2>

          <p className="text-lg text-stone-600 font-light max-w-2xl mx-auto leading-relaxed">
            Discover our curated collections across diverse artistic mediums
          </p>
        </motion.div>

        {/* Categories Horizontal Layout */}
        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.2 }}
          className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-5 gap-4 md:gap-6"
        >
          {categories.map((category, index) => (
            <motion.div
              key={category.slug}
              variants={itemVariants}
              className="group cursor-pointer w-full"
            >
              <Link 
                to={`/category/${category.slug}`}
                className="block w-full"
              >
                <div className="relative overflow-hidden w-full h-48 md:h-56 mb-3 rounded-lg shadow-lg">
                  {/* Category Image */}
                  <motion.img
                    src={category.image}
                    alt={category.name}
                    className="w-full h-full object-cover object-center transition-all duration-700 group-hover:scale-110"
                    initial={{ filter: "grayscale(100%)" }}
                    whileInView={{ filter: "grayscale(20%)" }}
                    viewport={{ once: false, amount: 0.4 }}
                    transition={{ duration: 1.2 }}
                  />

                  {/* Overlay */}
                  <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-black/20 to-transparent opacity-70 group-hover:opacity-50 transition-opacity duration-500" />

                  {/* Category Name Overlay */}
                  <div className="absolute inset-0 flex items-end p-3 md:p-4">
                    <motion.div
                      initial={{ opacity: 0, y: 10 }}
                      whileInView={{ opacity: 1, y: 0 }}
                      viewport={{ once: true }}
                      transition={{ duration: 0.6, delay: index * 0.1 + 0.3 }}
                      className="text-white w-full"
                    >
                      <h3 className="font-cormorant text-lg md:text-xl font-light group-hover:text-amber-200 transition-colors duration-300 text-center">
                        {category.name}
                      </h3>
                    </motion.div>
                  </div>

                  {/* Hover Arrow */}
                  <motion.div
                    initial={{ opacity: 0, scale: 0.8 }}
                    whileHover={{ opacity: 1, scale: 1 }}
                    transition={{ duration: 0.3 }}
                    className="absolute top-3 right-3 opacity-0 group-hover:opacity-100 transition-all duration-300"
                  >
                    <div className="w-6 h-6 md:w-8 md:h-8 border border-white/50 rounded-full flex items-center justify-center backdrop-blur-sm bg-white/10">
                      <svg 
                        className="w-3 h-3 md:w-4 md:h-4 text-white transform group-hover:translate-x-0.5 transition-transform duration-300" 
                        fill="none" 
                        stroke="currentColor" 
                        viewBox="0 0 24 24"
                      >
                        <path 
                          strokeLinecap="round" 
                          strokeLinejoin="round" 
                          strokeWidth={1.5} 
                          d="M17 8l4 4m0 0l-4 4m4-4H3" 
                        />
                      </svg>
                    </div>
                  </motion.div>
                </div>

                {/* Category Title and Count (Below Image) */}
                <div className="text-center">
                  <h4 className="font-cormorant text-base md:text-lg text-stone-800 group-hover:text-amber-700 transition-colors duration-300 mb-1">
                    {category.name}
                  </h4>
                  <p className="text-xs md:text-sm text-stone-600 font-light">
                    {category.itemCount}
                  </p>
                </div>
              </Link>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
};

export default CategorySection;