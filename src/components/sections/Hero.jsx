import { motion } from "framer-motion";
import { ArrowRight, Info } from "lucide-react";

const HeroSection = () => {
  return (
    <section className="relative h-screen overflow-hidden">
      {/* Background Images Carousel */}
      <div className="absolute inset-0 z-0">
        {backgroundImages.map((image, index) => (
          <motion.div
            key={index}
            initial={false}
            animate={{
              opacity: index === currentIndex ? 1 : 0,
              zIndex: index === currentIndex ? 2 : 1,
            }}
            transition={{
              duration: 0.8,
              ease: [0.25, 0.46, 0.45, 0.94],
            }}
            className="absolute inset-0"
          >
            <img
              src={image.src}
              alt={image.alt}
              className="w-full h-full object-cover"
              loading="eager"
            />

            {/* Parallax overlay effect */}
            <div className="absolute inset-0 bg-gradient-to-r from-black/70 via-black/50 to-black/30" />
          </motion.div>
        ))}
      </div>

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
            key={`subtitle-${currentIndex}`}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            transition={{ duration: 0.4 }}
            className="mb-4"
          >
            <span className="text-amber-200 text-sm font-medium tracking-widest uppercase">
              {backgroundImages[currentIndex].title}
            </span>
          </motion.div>

          {/* Our Heritage */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1, ease: "easeOut" }}
            className="mb-8"
          >
            {/* Option 2: Modern sans-serif (uncomment to use) */}
            <h1 className="text-5xl md:text-6xl lg:text-7xl text-white font-sans font-light tracking-wide leading-tight text-left">
              Where <span className="font-sans italic text-amber-200">Art</span>
              <br />
              Finds Its Home
            </h1>
          </motion.div>

          {/* Dynamic description */}
          <AnimatePresence mode="wait">
            <motion.p
              key={`desc-${currentIndex}`}
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
              transition={{ duration: 0.4 }}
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
            <button className="group relative bg-white text-black px-8 py-4 text-sm font-medium tracking-wide uppercase transition-all duration-200 hover:bg-amber-50 hover:shadow-xl hover:scale-105 hover:-translate-y-1 overflow-hidden">
              <div className="absolute inset-0 bg-gradient-to-r from-amber-400/20 to-transparent translate-x-[-100%] group-hover:translate-x-[100%] transition-transform duration-500"></div>
              <span className="relative flex items-center gap-2">
                Explore Collection
                <ArrowRight
                  size={16}
                  className="transition-transform duration-200 group-hover:translate-x-1 group-hover:rotate-45"
                />
              </span>
            </button>

            {/* Our Heritage Button */}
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
      </div>
    </section>
  );
};

export default HeroSection;
