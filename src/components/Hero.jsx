import { useEffect, useRef, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { ArrowRight, Info } from "lucide-react";

const HeroSection = () => {
  const [currentIndex, setCurrentIndex] = useState(0);
  const intervalRef = useRef(null);

  // Background images array
  const backgroundImages = [
    {
      src: "/images/bg-image-1.jpg",
      alt: "Classical Art Gallery",
      title: "Classical Heritage",
      subtitle: "Timeless masterpieces that have shaped artistic legacy"
    },
    {
      src: "/images/bg-image-2.jpg", 
      alt: "Contemporary Art Space",
      title: "Contemporary Vision",
      subtitle: "Modern expressions that challenge and inspire"
    },
    {
      src: "/images/bg-image-3.jpg",
      alt: "Abstract Art Collection",
      title: "Abstract Expressions",
      subtitle: "Bold interpretations of emotion and form"
    },
    {
      src: "/images/bg-image-4.jpg",
      alt: "Portrait Gallery",
      title: "Portrait Masters",
      subtitle: "Capturing the essence of human character"
    },
    {
      src: "/images/bg-image-5.jpg",
      alt: "Sculpture Exhibition",
      title: "Sculptural Forms",
      subtitle: "Three-dimensional poetry in stone and bronze"
    }
  ];

  // Auto-advance carousel - always running
  useEffect(() => {
    intervalRef.current = setInterval(() => {
      setCurrentIndex((prevIndex) => 
        prevIndex === backgroundImages.length - 1 ? 0 : prevIndex + 1
      );
    }, 4000); // Change image every 4 seconds

    return () => {
      if (intervalRef.current) {
        clearInterval(intervalRef.current);
      }
    };
  }, [backgroundImages.length]);

  // Navigation functions (keeping for potential future use)
  const goToSlide = (index) => {
    setCurrentIndex(index);
  };

  return (
    <section className="relative h-screen overflow-hidden">
      {/* Background Images Carousel */}
      <div className="absolute inset-0 z-0">
        <AnimatePresence mode="wait">
          <motion.div
            key={currentIndex}
            initial={{ opacity: 0, scale: 1.1 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.95 }}
            transition={{ 
              duration: 1.2, 
              ease: [0.25, 0.46, 0.45, 0.94] 
            }}
            className="absolute inset-0"
          >
            <img
              src={backgroundImages[currentIndex].src}
              alt={backgroundImages[currentIndex].alt}
              className="w-full h-full object-cover"
              loading="eager"
            />
            
            {/* Parallax overlay effect */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.8 }}
              className="absolute inset-0 bg-gradient-to-r from-black/70 via-black/50 to-black/30"
            />
          </motion.div>
        </AnimatePresence>
      </div>

      {/* Enhanced gradient overlay */}
      <div className="absolute inset-0 bg-gradient-to-b from-black/30 via-transparent to-black/60 z-10" />







      {/* Content */}
      <div className="absolute inset-0 z-20 flex items-center justify-start pl-16">
        <div className="max-w-2xl text-left">
          {/* Dynamic subtitle based on current image */}
          <motion.div
            key={`subtitle-${currentIndex}`}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            transition={{ duration: 0.6 }}
            className="mb-4"
          >
            <span className="text-amber-200 text-sm font-medium tracking-widest uppercase">
              {backgroundImages[currentIndex].title}
            </span>
          </motion.div>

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

          {/* Dynamic description */}
          <AnimatePresence mode="wait">
            <motion.p
              key={`desc-${currentIndex}`}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -20 }}
              transition={{ duration: 0.8 }}
              className="text-lg md:text-xl text-neutral-300 max-w-xl mb-12 leading-relaxed font-light text-left"
            >
              {backgroundImages[currentIndex].subtitle}
            </motion.p>
          </AnimatePresence>

          {/* Buttons */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1, delay: 0.6, ease: "easeOut" }}
            className="flex flex-col sm:flex-row items-start justify-start gap-6"
          >
            {/* Shop Now Button */}
            <motion.button
              whileHover={{ scale: 1.02, y: -2 }}
              whileTap={{ scale: 0.98 }}
              className="group relative bg-white text-black px-8 py-4 text-sm font-medium tracking-wide uppercase transition-all duration-300 hover:bg-amber-50 hover:shadow-2xl overflow-hidden"
            >
              <motion.div
                className="absolute inset-0 bg-gradient-to-r from-amber-400/20 to-transparent"
                initial={{ x: "-100%" }}
                whileHover={{ x: "100%" }}
                transition={{ duration: 0.6 }}
              />
              <span className="relative flex items-center gap-2">
                Explore Collection
                <motion.div 
                  className="transition-transform duration-300 group-hover:translate-x-1"
                  whileHover={{ rotate: 45 }}
                >
                  <ArrowRight size={16} />
                </motion.div>
              </span>
            </motion.button>

            {/* Our Story Button */}
            <motion.button
              whileHover={{ scale: 1.02, y: -2 }}
              whileTap={{ scale: 0.98 }}
              className="group relative border border-white/30 text-white px-8 py-4 text-sm font-medium tracking-wide uppercase backdrop-blur-sm transition-all duration-300 hover:border-white/60 hover:bg-white/10 hover:shadow-2xl overflow-hidden"
            >
              <motion.div
                className="absolute inset-0 bg-white/5"
                initial={{ scale: 0, opacity: 0 }}
                whileHover={{ scale: 1, opacity: 1 }}
                transition={{ duration: 0.3 }}
              />
              <span className="relative flex items-center gap-2">
                Our Heritage
                <motion.div 
                  className="transition-transform duration-300"
                  whileHover={{ rotate: 180 }}
                >
                  <Info size={16} />
                </motion.div>
              </span>
            </motion.button>
          </motion.div>

          {/* Enhanced decorative elements */}
          <div className="mt-16 space-y-4">
            <motion.div
              initial={{ width: 0 }}
              animate={{ width: "120px" }}
              transition={{ duration: 1.5, delay: 1, ease: "easeOut" }}
              className="h-px bg-gradient-to-r from-amber-200 via-white/50 to-transparent"
            />
            
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 1.8 }}
              className="flex items-center space-x-4 text-white/60 text-xs tracking-wider"
            >
              <span>CURATED</span>
              <div className="w-1 h-1 bg-amber-200 rounded-full" />
              <span>AUTHENTIC</span>
              <div className="w-1 h-1 bg-amber-200 rounded-full" />
              <span>TIMELESS</span>
            </motion.div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default HeroSection;