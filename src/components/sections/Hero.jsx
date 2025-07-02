/* eslint-disable no-unused-vars */
import { motion } from "framer-motion";
import { ArrowRight, Info } from "lucide-react";
import { Link } from "react-router-dom";

const HeroSection = () => {
  return (
    <section className="relative h-screen w-full overflow-x-hidden overflow-y-hidden bg-black text-white">
      {/* Main background image */}
      <video
        src="/videos/bg-video-2.mp4"
        className="absolute inset-0 top-0 left-0 w-screen h-screen object-cover z-0"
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
      <div className="relative z-20 max-w-screen w-full flex flex-col lg:flex-row items-center justify-center lg:justify-between px-4 sm:px-6 md:px-8 lg:px-16 py-16 sm:py-20 lg:py-0">
        {/* LEFT CONTENT */}
        <div className="w-full lg:w-1/2 space-y-4 sm:space-y-6 md:space-y-8 text-center lg:text-left mb-8 md:mb-12 lg:mb-0 max-w-2xl lg:max-w-none mx-auto lg:mx-0">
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
            className="text-2xl sm:text-3xl md:text-4xl lg:text-5xl xl:text-6xl font-bold leading-tight tracking-tight"
          >
            When soul meets
            <br />
            <span className="text-white bg-gradient-to-r from-white to-amber-100 bg-clip-text">
              stories that inspire.
            </span>
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1, delay: 0.3 }}
            className="text-sm sm:text-base md:text-lg text-neutral-300 max-w-sm sm:max-w-md md:max-w-lg mx-auto lg:mx-0 leading-relaxed"
          >
            As a dynamic video studio agency, we craft high-quality content that
            engages, inspires, and leaves a lasting impression.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1, delay: 0.5 }}
            className="flex flex-col sm:flex-row items-center justify-center lg:justify-start gap-3 sm:gap-4 md:gap-6 mt-6 sm:mt-8"
          >
            {/* Primary Button */}
            <Link to="/collection">
              <button className="group relative bg-white text-black px-4 sm:px-6 md:px-8 py-2.5 sm:py-3 md:py-4 text-xs sm:text-sm font-medium tracking-wide uppercase transition-all duration-300 hover:bg-amber-50 hover:shadow-xl hover:scale-105 hover:-translate-y-1 overflow-hidden w-full sm:w-auto max-w-xs sm:max-w-none">
                <div className="absolute inset-0 bg-gradient-to-r from-amber-400/20 to-transparent translate-x-[-100%] group-hover:translate-x-[100%] transition-transform duration-500"></div>
                <span className="relative flex items-center justify-center gap-2">
                  Explore Collections
                  <ArrowRight
                    size={16}
                    className="transition-transform duration-300 group-hover:translate-x-1 group-hover:rotate-45"
                  />
                </span>
              </button>
            </Link>

            {/* Secondary Button */}
            <Link to="/about">
              <button className="group relative border border-white/30 text-white px-4 sm:px-6 md:px-8 py-2.5 sm:py-3 md:py-4 text-xs sm:text-sm font-medium tracking-wide uppercase backdrop-blur-sm transition-all duration-300 hover:border-white/60 hover:bg-white/10 hover:shadow-xl hover:scale-105 hover:-translate-y-1 overflow-hidden w-full sm:w-auto max-w-xs sm:max-w-none">
                <div className="absolute inset-0 bg-white/5 scale-0 group-hover:scale-100 transition-transform duration-300"></div>
                <span className="relative flex items-center justify-center gap-2">
                  Our Heritage
                  <Info
                    size={16}
                    className="transition-transform duration-300 group-hover:rotate-180"
                  />
                </span>
              </button>
            </Link>
          </motion.div>
        </div>

        {/* RIGHT IMAGE CARDS - RESPONSIVE LAYOUT */}
        <div className="w-full lg:w-1/2 xl:w-2/5 flex flex-col sm:flex-row gap-3 sm:gap-4 md:gap-6 items-center justify-center lg:justify-end mt-4 sm:mt-6 lg:mt-0">
          {/* Left card */}
          <motion.div
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.6 }}
            className="w-full sm:w-[48%] h-40 sm:h-48 md:h-56 lg:h-64 xl:h-72 rounded-lg overflow-hidden relative group cursor-pointer shadow-xl"
          >
            <img
              src="/images/art-1.jpg"
              alt="Whispers in the Wind"
              className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500 grayscale"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/20 to-transparent z-10" />
            <p className="absolute bottom-2 sm:bottom-3 md:bottom-4 left-2 sm:left-3 md:left-4 text-white text-xs sm:text-sm md:text-base lg:text-lg font-medium z-20">
              Whispers in the Wind
            </p>
          </motion.div>

          {/* Right card */}
          <motion.div
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.8 }}
            className="w-full sm:w-[48%] h-40 sm:h-48 md:h-56 lg:h-64 xl:h-72 rounded-lg overflow-hidden relative group cursor-pointer shadow-xl"
          >
            <img
              src="/images/bg-image-1.jpg"
              alt="Sunset Silhouettes"
              className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500 grayscale"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/20 to-transparent z-10" />
            <p className="absolute bottom-2 sm:bottom-3 md:bottom-4 left-2 sm:left-3 md:left-4 text-white text-xs sm:text-sm md:text-base lg:text-lg font-medium z-20">
              Sunset Silhouettes
            </p>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default HeroSection;
