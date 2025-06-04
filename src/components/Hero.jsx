import { useEffect, useRef } from "react";
import { motion } from "framer-motion";
import { ArrowRight, Info } from "lucide-react";

const HeroSection = () => {
  const sliderRef = useRef(null);

  useEffect(() => {
    // Video will autoplay, no need for scroll animation
  }, []);

  return (
    <section className="relative h-screen overflow-hidden bg-neutral-900">
      {/* Image background */}
      <div className="absolute inset-0 z-0">
        <img
          src="/images/bg-image-5.jpg"
          alt=""
          className="w-full h-full object-cover"
        />
      </div>

      {/* Elegant overlay */}
      <div className="absolute inset-0 bg-gradient-to-b from-black/40 via-black/60 to-black/70 z-10" />

      {/* Content */}
      <div className="absolute inset-0 z-20 flex items-center justify-start pl-16">
        <div className="max-w-2xl text-left">
          {/* Main heading */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1, ease: "easeOut" }}
            className="mb-8"
          >
            <h1 className="text-5xl md:text-6xl lg:text-7xl text-white font-light tracking-wide leading-tight text-left">
              Where{" "}
              <span className="font-serif italic text-amber-200">Art</span>
              <br />
              Finds Its Home
            </h1>
          </motion.div>

          {/* Subtitle */}
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1, delay: 0.3, ease: "easeOut" }}
            className="text-lg md:text-xl text-neutral-300 max-w-xl mb-12 leading-relaxed font-light text-left"
          >
            Discover our carefully curated collection of contemporary and
            classical artworks, each piece selected to transform your space into
            a gallery of distinction.
          </motion.p>

          {/* Buttons */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1, delay: 0.6, ease: "easeOut" }}
            className="flex flex-col sm:flex-row items-start justify-start gap-6"
          >
            {/* Shop Now Button */}
            <motion.button
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
              className="group relative bg-white text-black px-8 py-3 text-sm font-medium tracking-wide uppercase transition-all duration-300 hover:bg-amber-50"
            >
              <span className="flex items-center gap-2">
                Explore Collection
                <motion.div className="transition-transform duration-300 group-hover:translate-x-1">
                  <ArrowRight size={16} />
                </motion.div>
              </span>
            </motion.button>

            {/* Our Story Button */}
            <motion.button
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
              className="group border border-white/30 text-white px-8 py-3 text-sm font-medium tracking-wide uppercase backdrop-blur-sm transition-all duration-300 hover:border-white/60 hover:bg-white/5"
            >
              <span className="flex items-center gap-2">
                Our Heritage
                <motion.div className="transition-transform duration-300 group-hover:rotate-90">
                  <Info size={16} />
                </motion.div>
              </span>
            </motion.button>
          </motion.div>

          {/* Decorative line */}
          <motion.div
            initial={{ width: 0 }}
            animate={{ width: "100px" }}
            transition={{ duration: 1.5, delay: 1, ease: "easeOut" }}
            className="h-px bg-gradient-to-r from-amber-200 via-transparent to-transparent mt-16"
          />
        </div>
      </div>

      {/* Subtle corner elements */}
      <div className="absolute top-8 left-8 w-16 h-16 border-l border-t border-white/20 z-30" />
      <div className="absolute bottom-8 right-8 w-16 h-16 border-r border-b border-white/20 z-30" />
    </section>
  );
};

export default HeroSection;
