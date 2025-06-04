// pages/Home.jsx
import React, { useRef } from "react";
import { Link } from "react-router-dom";
import { motion } from "framer-motion";

const Home = () => {
  const collectionsRef = useRef(null);

  const collections = [
    {
      name: "Signature Series",
      description: "Our classic collection of timeless scents.",
      image: "/assets/collections/signature.jpg",
      link: "/shop?collection=signature",
    },
    {
      name: "Aromatherapy",
      description: "Designed to enhance your mood and wellbeing.",
      image: "/assets/collections/aromatherapy.jpg",
      link: "/shop?collection=aromatherapy",
    },
    {
      name: "Seasonal Delights",
      description: "Limited edition scents inspired by the seasons.",
      image: "/assets/collections/seasonal.jpg",
      link: "/shop?collection=seasonal",
    },
  ];

  return (
    <main className="pt-16">
      {/* Hero Section */}
      <section className="relative h-screen">
        <img
          src="/images/bg-image.jpg"
          alt="Hero"
          className="absolute top-0 left-0 w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-black bg-opacity-30"></div>
        <div className="container mx-auto px-4 h-full flex items-center relative z-10">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="max-w-2xl text-white"
          >
            <h1 className="font-cormorant text-4xl md:text-6xl lg:text-7xl font-light mb-4">
              Where Art finds its Home.
            </h1>
            <p className="text-lg md:text-xl mb-8">
              From bold strokes to fine lines, our art pieces are made to
              reflect your taste. Frame what matters most.
            </p>
            <div className="flex flex-col sm:flex-row space-y-4 sm:space-y-0 sm:space-x-4">
              <Link
                to="/shop"
                className="bg-white text-dark-gray px-8 py-3 text-sm tracking-wider hover:bg-amber-700 hover:text-white transition-colors inline-block text-center"
              >
                SHOP NOW
              </Link>
              <Link
                to="/about"
                className="border border-white text-white px-8 py-3 text-sm tracking-wider hover:bg-white hover:text-dark-gray transition-colors inline-block text-center"
              >
                OUR STORY
              </Link>
            </div>
          </motion.div>
        </div>
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 1, delay: 1 }}
          className="absolute bottom-12 left-0 right-0 flex justify-center"
        >
          <a
            href="#collections"
            className="text-white animate-bounce"
            onClick={(e) => {
              e.preventDefault();
              collectionsRef.current?.scrollIntoView({ behavior: "smooth" });
            }}
          >
            <svg
              xmlns="http://www.w3.org/2000/svg"
              fill="none"
              viewBox="0 0 24 24"
              stroke="currentColor"
              className="w-8 h-8"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={1.5}
                d="M19.5 8.25l-7.5 7.5-7.5-7.5"
              />
            </svg>
          </a>
        </motion.div>
      </section>

      {/* Brand Story Section */}
      <section className="py-20 bg-light-cream">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-12 items-center">
            <motion.div
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8 }}
              className="order-2 md:order-1"
            >
              <h2 className="font-cormorant text-3xl md:text-4xl mb-6">
                Crafted with Passion
              </h2>
              <p className="mb-6 text-gray-700">
                At LUXE LUMINAA, we believe in the power of scent to transform
                spaces and evoke emotions. Each of our candles is handcrafted
                with care using premium ingredients and sustainable practices.
              </p>
              <p className="mb-8 text-gray-700">
                Our mission is to create luxury candles that not only illuminate
                your home but also elevate your mood and wellbeing.
              </p>
              <Link
                to="/about"
                className="inline-block border-b border-amber-700 text-amber-700 pb-1 hover:border-dark-gray hover:text-dark-gray transition-colors"
              >
                Learn more about our story
              </Link>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, x: 20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8 }}
              className="order-1 md:order-2"
            >
              <div className="relative">
                <img
                  src="/assets/Candles/image1.png"
                  alt="Handcrafted candle making process"
                  className="w-full h-auto"
                />
                <div className="absolute -bottom-6 -right-6 bg-amber-100 p-4 md:p-6 max-w-xs">
                  <p className="font-cormorant text-xl italic">
                    "Every candle tells a story through scent."
                  </p>
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Collections Section */}
      <section
        ref={collectionsRef}
        id="collections"
        className="py-20 bg-light-cream"
      >
        <div className="container mx-auto px-4">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="text-center mb-12"
          >
            <h2 className="font-cormorant text-3xl md:text-4xl mb-3">
              Explore Our Collections
            </h2>
            <p className="max-w-2xl mx-auto text-gray-600">
              Curated collections designed to suit every mood, occasion, and
              space.
            </p>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {collections.map((collection, index) => (
              <motion.div
                key={collection.name}
                initial={{ opacity: 0, scale: 0.95 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
                className="group"
              >
                <Link
                  to={collection.link}
                  className="block relative overflow-hidden"
                >
                  <div className="aspect-w-1 aspect-h-1 w-full">
                    <img
                      src={collection.image}
                      alt={collection.name}
                      className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                    />
                  </div>
                  <div className="absolute inset-0 bg-black bg-opacity-20 group-hover:bg-opacity-30 transition-opacity duration-300 flex items-center justify-center">
                    <div className="text-center text-white p-6">
                      <h3 className="font-cormorant text-2xl md:text-3xl mb-2">
                        {collection.name}
                      </h3>
                      <p className="mb-4 opacity-90">
                        {collection.description}
                      </p>
                      <span className="inline-block border-b border-white pb-1 group-hover:border-amber-300 transition-colors">
                        Explore Collection
                      </span>
                    </div>
                  </div>
                </Link>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Benefits Section */}
      <section className="py-20">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {[
              {
                icon: "🌿",
                title: "100% Natural Ingredients",
                description:
                  "Made with organic soy wax, cotton wicks, and premium essential oils.",
              },
              {
                icon: "✨",
                title: "Long Lasting Burn",
                description:
                  "Enjoy up to 60 hours of clean, even burning and captivating fragrance.",
              },
              {
                icon: "♻️",
                title: "Sustainable Packaging",
                description:
                  "Eco-friendly materials that are reusable and fully recyclable.",
              },
            ].map((benefit, index) => (
              <motion.div
                key={benefit.title}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
                className="text-center p-6"
              >
                <div className="text-4xl mb-4">{benefit.icon}</div>
                <h3 className="font-cormorant text-xl md:text-2xl mb-3">
                  {benefit.title}
                </h3>
                <p className="text-gray-600">{benefit.description}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>
    </main>
  );
};

export default Home;
