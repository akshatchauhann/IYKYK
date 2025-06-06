import { motion } from "framer-motion";
import { ArrowRight, Info } from "lucide-react";

const HeroSection = () => {
  return (
    <section className="relative w-full h-screen overflow-hidden bg-[#3d3d30] text-white">
      {/* Background image */}
      <img
        src="/images/bg-image-6.jpg"
        alt="Floral Hero"
        className="absolute inset-0 w-full h-full object-cover opacity-90 z-0"
      />

      {/* Overlay */}
      <div className="absolute inset-0 bg-gradient-to-r from-black/60 to-black/30 z-10" />

      {/* Content */}
      <div className="relative z-20 flex flex-col lg:flex-row justify-between h-full px-8 lg:px-20 py-20">
        {/* Left Side Text */}
        <div className="flex flex-col justify-center lg:max-w-xl space-y-4 text-left">
          <p className="tracking-widest text-sm lg:text-base text-gray-200 uppercase">
            BESPOKE FLORAL DESIGNS FOR YOUR SPECIAL DAY
          </p>
          <h1 className="text-6xl lg:text-8xl font-serif text-white">
            FLORALY
          </h1>
        </div>

        {/* Right Side Buttons */}
        {/* Call-to-Action Buttons styled like Floraly side grid */}
        <div className="grid grid-cols-2 gap-4 max-w-sm mt-10 lg:mt-0">
          {/* Explore Collection */}
          <motion.div
            whileHover={{ scale: 1.05 }}
            className="bg-white text-black rounded-xl flex items-center justify-center h-20 shadow-md cursor-pointer transition-all duration-300 group relative overflow-hidden"
          >
            <div className="absolute inset-0 bg-gradient-to-r from-amber-400/20 to-transparent translate-x-[-100%] group-hover:translate-x-[100%] transition-transform duration-500 z-0" />
            <span className="relative z-10 flex items-center gap-2 font-medium text-sm tracking-wide uppercase">
              Explore Collection
              <ArrowRight
                size={16}
                className="transition-transform duration-200 group-hover:translate-x-1 group-hover:rotate-45"
              />
            </span>
          </motion.div>

          {/* Our Heritage */}
          <motion.div
            whileHover={{ scale: 1.05 }}
            className="border border-white/30 text-white rounded-xl flex items-center justify-center h-20 backdrop-blur-sm shadow-md cursor-pointer transition-all duration-300 group relative overflow-hidden"
          >
            <div className="absolute inset-0 bg-white/5 scale-0 group-hover:scale-100 transition-transform duration-300 z-0" />
            <span className="relative z-10 flex items-center gap-2 font-medium text-sm tracking-wide uppercase">
              Our Heritage
              <Info
                size={16}
                className="transition-transform duration-300 group-hover:rotate-180"
              />
            </span>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default HeroSection;
