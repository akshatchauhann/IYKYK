import { motion } from "framer-motion";
import { ArrowRight, Info } from "lucide-react";

const HeroSection = () => {
  return (
    <section className="relative h-screen w-full overflow-hidden bg-black text-white">
      {/* Main background image */}
      <video
        src="/videos/bg-video-2.mp4"
        className="absolute inset-0 w-full h-full object-cover z-0"
        autoPlay
        muted
        loop
        playsInline
      >
        Your browser does not support the video tag.
      </video>

      {/* Overlay */}
      <div className="absolute inset-0 bg-black/40 z-10" />

      {/* Content */}
      <div className="relative z-20 h-full w-full flex items-center justify-between px-16">
        {/* LEFT CONTENT */}
        <div className="w-1/2 space-y-6">
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="text-sm uppercase text-neutral-300 tracking-wide"
          >
            When Soul meets Art.
          </motion.p>

          <motion.h1
            initial={{ opacity: 0, y: 40 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1 }}
            className="text-5xl md:text-6xl font-bold leading-tight tracking-tight"
          >
            When soul <br />
            <span className="text-white">stories that inspire.</span>
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1, delay: 0.3 }}
            className="text-lg text-neutral-300 max-w-md"
          >
            As a dynamic video studio agency, we craft high-quality content that
            engages, inspires, and leaves a lasting impression.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1, delay: 0.5 }}
            className="flex items-center gap-6 mt-4"
          >
            {/* Your Styled Buttons (copied from your working version) */}
            <button className="group relative bg-white text-black px-8 py-4 text-sm font-medium tracking-wide uppercase transition-all duration-200 hover:bg-amber-50 hover:shadow-xl hover:scale-105 hover:-translate-y-1 overflow-hidden">
              <div className="absolute inset-0 bg-gradient-to-r from-amber-400/20 to-transparent translate-x-[-100%] group-hover:translate-x-[100%] transition-transform duration-500"></div>
              <span className="relative flex items-center gap-2">
                Explore Collections
                <ArrowRight
                  size={16}
                  className="transition-transform duration-200 group-hover:translate-x-1 group-hover:rotate-45"
                />
              </span>
            </button>

            <button className="group relative border border-white/30 text-white px-8 py-4 text-sm font-medium tracking-wide uppercase backdrop-blur-sm transition-all duration-200 hover:border-white/60 hover:bg-white/10 hover:shadow-xl hover:scale-105 hover:-translate-y-1 overflow-hidden">
              <div className="absolute inset-0 bg-white/5 scale-0 group-hover:scale-100 transition-transform duration-200"></div>
              <span className="relative flex items-center gap-2">
                Our Heritage
                <Info
                  size={16}
                  className="transition-transform duration-300 group-hover:rotate-180"
                />
              </span>
            </button>
          </motion.div>
        </div>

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
        </div>
      </div>
    </section>
  );
};

export default HeroSection;
