import { motion } from "framer-motion";
import { ArrowRight, Info } from "lucide-react";

const HeroSection = () => {
  return (
<<<<<<< HEAD
    <section className="relative min-h-screen w-full overflow-hidden bg-black text-white">
      {/* Main background video */}
      <video
        src="/videos/bg-video-2.mp4"
        className="absolute inset-0 w-full h-full object-cover z-0 grayscale"
=======
    <section className="relative h-screen w-full overflow-hidden bg-black text-white">
      {/* Main background image */}
      <video
        src="/videos/bg-video-2.mp4"
        className="absolute inset-0 w-full h-full object-cover z-0"
>>>>>>> 335cd5e3418acb01fb53f8d9223c91ef6583dfee
        autoPlay
        muted
        loop
        playsInline
      >
        Your browser does not support the video tag.
      </video>

      {/* Overlay */}
      <div className="absolute inset-0 bg-black/50 md:bg-black/40 z-10" />

      {/* Content Container */}
      <div className="relative z-20 min-h-screen w-full flex flex-col lg:flex-row items-center justify-between px-4 sm:px-6 md:px-8 lg:px-16 py-20 lg:py-0">
        
        {/* LEFT CONTENT */}
        <div className="w-full lg:w-1/2 space-y-4 sm:space-y-6 text-center lg:text-left mb-12 lg:mb-0">
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="text-xs sm:text-sm uppercase text-neutral-300 tracking-wider font-light"
          >
            When Soul meets Art.
          </motion.p>

          <motion.h1
            initial={{ opacity: 0, y: 40 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1 }}
            className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-bold leading-tight tracking-tight"
          >
            When soul meets<br />
            <span className="text-white bg-gradient-to-r from-white to-amber-100 bg-clip-text">
              stories that inspire.
            </span>
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1, delay: 0.3 }}
            className="text-base sm:text-lg text-neutral-300 max-w-md mx-auto lg:mx-0 leading-relaxed"
          >
            As a dynamic video studio agency, we craft high-quality content that
            engages, inspires, and leaves a lasting impression.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1, delay: 0.5 }}
            className="flex flex-col sm:flex-row items-center justify-center lg:justify-start gap-4 sm:gap-6 mt-6 sm:mt-8"
          >
            {/* Primary Button */}
            <button className="group relative bg-white text-black px-6 sm:px-8 py-3 sm:py-4 text-xs sm:text-sm font-medium tracking-wide uppercase transition-all duration-300 hover:bg-amber-50 hover:shadow-xl hover:scale-105 hover:-translate-y-1 overflow-hidden w-full sm:w-auto">
              <div className="absolute inset-0 bg-gradient-to-r from-amber-400/20 to-transparent translate-x-[-100%] group-hover:translate-x-[100%] transition-transform duration-500"></div>
              <span className="relative flex items-center justify-center gap-2">
                Explore Collections
                <ArrowRight
                  size={16}
                  className="transition-transform duration-300 group-hover:translate-x-1 group-hover:rotate-45"
                />
              </span>
            </button>

            {/* Secondary Button */}
            <button className="group relative border border-white/30 text-white px-6 sm:px-8 py-3 sm:py-4 text-xs sm:text-sm font-medium tracking-wide uppercase backdrop-blur-sm transition-all duration-300 hover:border-white/60 hover:bg-white/10 hover:shadow-xl hover:scale-105 hover:-translate-y-1 overflow-hidden w-full sm:w-auto">
              <div className="absolute inset-0 bg-white/5 scale-0 group-hover:scale-100 transition-transform duration-300"></div>
              <span className="relative flex items-center justify-center gap-2">
                Our Heritage
                <Info
                  size={16}
                  className="transition-transform duration-300 group-hover:rotate-180"
                />
              </span>
            </button>
          </motion.div>
        </div>

<<<<<<< HEAD
        {/* RIGHT IMAGE CARDS */}
        <div className="w-full lg:w-1/2 flex flex-col sm:flex-row gap-4 sm:gap-6 items-center justify-center lg:justify-end">
          
          {/* Mobile: Stacked Layout */}
          <div className="w-full sm:hidden space-y-4">
            {/* First card - full width on mobile */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.6 }}
              className="w-full h-48 rounded-lg overflow-hidden relative group cursor-pointer shadow-xl"
            >
              <img
                src="/images/art-1.jpg"
                alt="Whispers in the Wind"
                className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/20 to-transparent z-10" />
              <div className="absolute bottom-0 left-0 right-0 p-4 z-20">
                <p className="text-white text-lg font-medium">
                  Whispers in the Wind
                </p>
                <p className="text-neutral-300 text-sm mt-1">
                  Contemporary Collection
                </p>
              </div>
            </motion.div>

            {/* Second card - full width on mobile */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.8 }}
              className="w-full h-48 rounded-lg overflow-hidden relative group cursor-pointer shadow-xl"
            >
              <img
                src="/images/bg-image-1.jpg"
                alt="Sunset Silhouettes"
                className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/20 to-transparent z-10" />
              <div className="absolute bottom-0 left-0 right-0 p-4 z-20">
                <p className="text-white text-lg font-medium">
                  Sunset Silhouettes
                </p>
                <p className="text-neutral-300 text-sm mt-1">
                  Abstract Series
                </p>
              </div>
            </motion.div>
          </div>

          {/* Tablet and Desktop: Side by Side Layout */}
          <div className="hidden sm:flex gap-4 md:gap-6 w-full">
            {/* Left card */}
            <motion.div
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: 0.6 }}
              className="w-1/2 h-48 sm:h-56 md:h-64 lg:h-72 rounded-lg overflow-hidden relative group cursor-pointer shadow-xl"
            >
              <img
                src="/images/art-1.jpg"
                alt="Whispers in the Wind"
                className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/20 to-transparent z-10" />
              <div className="absolute bottom-0 left-0 right-0 p-3 sm:p-4 z-20">
                <p className="text-white text-sm sm:text-base lg:text-lg font-medium">
                  Whispers in the Wind
                </p>
                <p className="text-neutral-300 text-xs sm:text-sm mt-1">
                  Contemporary
                </p>
              </div>
            </motion.div>

            {/* Right card */}
            <motion.div
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: 0.8 }}
              className="w-1/2 h-48 sm:h-56 md:h-64 lg:h-72 rounded-lg overflow-hidden relative group cursor-pointer shadow-xl"
            >
              <img
                src="/images/bg-image-1.jpg"
                alt="Sunset Silhouettes"
                className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/20 to-transparent z-10" />
              <div className="absolute bottom-0 left-0 right-0 p-3 sm:p-4 z-20">
                <p className="text-white text-sm sm:text-base lg:text-lg font-medium">
                  Sunset Silhouettes
                </p>
                <p className="text-neutral-300 text-xs sm:text-sm mt-1">
                  Abstract Series
                </p>
              </div>
            </motion.div>
          </div>
=======
        {/* RIGHT IMAGE CARDS - SIDE BY SIDE */}
        <div className="w-1/2 flex gap-6 items-center justify-end">
          {/* Left card */}
          <motion.div
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.6 }}
            className="w-[48%] h-64 rounded-lg overflow-hidden relative group cursor-pointer shadow-xl"
          >
            <img
              src="/images/art-1.jpg"
              alt="Whispers in the Wind"
              className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500 grayscale"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/20 to-transparent z-10" />
            <p className="absolute bottom-4 left-4 text-white text-lg font-medium z-20">
              Whispers in the Wind
            </p>
          </motion.div>

          {/* Right card */}
          <motion.div
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.8 }}
            className="w-[48%] h-64 rounded-lg overflow-hidden relative group cursor-pointer shadow-xl"
          >
            <img
              src="/images/bg-image-1.jpg"
              alt="Sunset Silhouettes"
              className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500 grayscale"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/20 to-transparent z-10" />
            <p className="absolute bottom-4 left-4 text-white text-lg font-medium z-20">
              Sunset Silhouettes
            </p>
          </motion.div>
>>>>>>> 335cd5e3418acb01fb53f8d9223c91ef6583dfee
        </div>
      </div>
    </section>
  );
};

export default HeroSection;