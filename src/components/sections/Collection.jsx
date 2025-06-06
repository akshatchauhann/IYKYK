import React, { useState, useRef } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Play, Pause, Volume2, ArrowLeft, ArrowRight, Eye, Clock, MapPin, Award } from "lucide-react";

const Collection = () => {
  const [selectedCollection, setSelectedCollection] = useState(0);
  const [isPlaying, setIsPlaying] = useState(false);
  const [currentImageIndex, setCurrentImageIndex] = useState(0);
  const audioRef = useRef(null);

  const collections = [
    {
      id: 1,
      title: "Renaissance Masterworks",
      subtitle: "Florence, 1400-1600",
      description: "Journey through the golden age of artistic achievement, where masters like Leonardo, Michelangelo, and Raphael redefined the boundaries of human expression.",
      fullDescription: "The Renaissance collection represents the pinnacle of artistic achievement from 15th and 16th century Florence. Each piece has been carefully authenticated and restored using museum-quality techniques. These works showcase the revolutionary techniques of perspective, chiaroscuro, and anatomical precision that defined this transformative period in art history.",
      period: "15th-16th Century",
      location: "Florence, Italy",
      pieces: 24,
      curator: "Dr. Elena Vasquez",
      featured: true,
      images: [
        "/images/renaissance-1.jpg",
        "/images/renaissance-2.jpg",
        "/images/renaissance-3.jpg",
        "/images/renaissance-4.jpg"
      ],
      highlights: [
        "Madonna and Child study attributed to Leonardo's workshop",
        "Preparatory sketch for Sistine Chapel by Michelangelo's student",
        "Portrait of a Florentine merchant, 1485",
        "Architectural studies from Brunelleschi's circle"
      ],
      audio: "/audio/renaissance-guide.mp3"
    },
    {
      id: 2,
      title: "Venetian Cartography",
      subtitle: "Maritime Routes, 1500-1750",
      description: "Explore the world through the eyes of Venetian navigators and cartographers who mapped unknown territories and established trade routes across the globe.",
      fullDescription: "This extraordinary collection of Venetian maps represents over two centuries of maritime exploration and trade. From detailed harbor charts to expansive world maps, these pieces document Venice's role as a bridge between East and West. Each map tells the story of discovery, commerce, and the evolving understanding of our world.",
      period: "16th-18th Century",
      location: "Venice, Italy",
      pieces: 18,
      curator: "Prof. Marco Benedetti",
      featured: false,
      images: [
        "/images/maps-1.jpg",
        "/images/maps-2.jpg",
        "/images/maps-3.jpg"
      ],
      highlights: [
        "Complete Mediterranean trade route map, 1642",
        "First accurate map of the Black Sea, 1588",
        "Manuscript chart of Venetian lagoon, 1534",
        "Spice route documentation with original annotations"
      ],
      audio: "/audio/venetian-guide.mp3"
    },
    {
      id: 3,
      title: "Art Nouveau Posters",
      subtitle: "Paris Belle Époque, 1890-1910",
      description: "Witness the birth of modern graphic design through the revolutionary posters that transformed Paris during the Belle Époque period.",
      fullDescription: "The Art Nouveau poster collection captures the revolutionary spirit of turn-of-the-century Paris. These works by masters like Toulouse-Lautrec, Mucha, and Chéret transformed commercial art into fine art. Each poster represents a moment in time when art met commerce, creating a new visual language that still influences design today.",
      period: "1890-1910",
      location: "Paris, France",
      pieces: 32,
      curator: "Mme. Sophie Dubois",
      featured: true,
      images: [
        "/images/posters-1.jpg",
        "/images/posters-2.jpg",
        "/images/posters-3.jpg",
        "/images/posters-4.jpg"
      ],
      highlights: [
        "Original Moulin Rouge poster by Toulouse-Lautrec",
        "Sarah Bernhardt theatrical poster by Mucha",
        "Folies Bergère advertisement by Chéret",
        "Complete set of exposition universelle posters"
      ],
      audio: "/audio/art-nouveau-guide.mp3"
    }
  ];

  const currentCollection = collections[selectedCollection];

  const nextImage = () => {
    setCurrentImageIndex((prev) => 
      prev === currentCollection.images.length - 1 ? 0 : prev + 1
    );
  };

  const prevImage = () => {
    setCurrentImageIndex((prev) => 
      prev === 0 ? currentCollection.images.length - 1 : prev - 1
    );
  };

  const toggleAudio = () => {
    if (audioRef.current) {
      if (isPlaying) {
        audioRef.current.pause();
      } else {
        audioRef.current.play();
      }
      setIsPlaying(!isPlaying);
    }
  };

  return (
    <main className="min-h-screen bg-stone-50">
      {/* Hero Section */}
      <section className="relative py-32 bg-gradient-to-br from-stone-900 via-stone-800 to-amber-900 overflow-hidden">
        <div className="absolute inset-0 opacity-20">
          <div className="absolute inset-0 bg-[url('/images/texture-paper.jpg')] bg-cover bg-center mix-blend-multiply" />
        </div>
        
        <div className="container mx-auto px-4 max-w-7xl relative z-10">
          <motion.div
            initial={{ opacity: 0, y: 40 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1.2 }}
            className="text-center max-w-4xl mx-auto"
          >
            <motion.div
              initial={{ width: 0 }}
              animate={{ width: "150px" }}
              transition={{ duration: 1, delay: 0.3 }}
              className="h-px bg-gradient-to-r from-amber-400 via-amber-300 to-transparent mx-auto mb-8"
            />
            
            <h1 className="font-cormorant text-6xl md:text-8xl font-light mb-8 text-white tracking-wide leading-tight">
              Curated
              <br />
              <span className="text-amber-300 italic">Collections</span>
            </h1>
            
            <p className="text-xl md:text-2xl text-stone-300 font-light leading-relaxed mb-12 max-w-3xl mx-auto">
              Immerse yourself in carefully curated journeys through art history's most defining moments
            </p>
            
            {/* Collection Navigation */}
            <div className="flex flex-wrap justify-center gap-4">
              {collections.map((collection, index) => (
                <motion.button
                  key={collection.id}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.6, delay: 0.8 + index * 0.1 }}
                  onClick={() => {
                    setSelectedCollection(index);
                    setCurrentImageIndex(0);
                  }}
                  className={`px-6 py-3 text-sm tracking-wider uppercase transition-all duration-500 ${
                    selectedCollection === index
                      ? 'bg-amber-600 text-white shadow-lg'
                      : 'bg-white/10 text-white hover:bg-white/20 backdrop-blur-sm'
                  }`}
                >
                  {collection.title}
                </motion.button>
              ))}
            </div>
          </motion.div>
        </div>
      </section>

      {/* Featured Collection */}
      <section className="py-20">
        <div className="container mx-auto px-4 max-w-7xl">
          <AnimatePresence mode="wait">
            <motion.div
              key={selectedCollection}
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -30 }}
              transition={{ duration: 0.8 }}
              className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center"
            >
              {/* Image Gallery */}
              <div className="relative">
                <div className="relative aspect-[4/5] overflow-hidden bg-stone-100 shadow-2xl">
                  <AnimatePresence mode="wait">
                    <motion.img
                      key={currentImageIndex}
                      src={currentCollection.images[currentImageIndex]}
                      alt={currentCollection.title}
                      initial={{ opacity: 0, scale: 1.1 }}
                      animate={{ opacity: 1, scale: 1 }}
                      exit={{ opacity: 0, scale: 0.95 }}
                      transition={{ duration: 0.6 }}
                      className="w-full h-full object-cover"
                    />
                  </AnimatePresence>
                  
                  {/* Navigation Arrows */}
                  <button
                    onClick={prevImage}
                    className="absolute left-4 top-1/2 transform -translate-y-1/2 p-3 bg-white/80 hover:bg-white transition-colors shadow-lg"
                  >
                    <ArrowLeft className="w-5 h-5 text-stone-800" />
                  </button>
                  
                  <button
                    onClick={nextImage}
                    className="absolute right-4 top-1/2 transform -translate-y-1/2 p-3 bg-white/80 hover:bg-white transition-colors shadow-lg"
                  >
                    <ArrowRight className="w-5 h-5 text-stone-800" />
                  </button>
                  
                  {/* Image Counter */}
                  <div className="absolute bottom-4 left-1/2 transform -translate-x-1/2 flex space-x-2">
                    {currentCollection.images.map((_, index) => (
                      <button
                        key={index}
                        onClick={() => setCurrentImageIndex(index)}
                        className={`w-2 h-2 rounded-full transition-colors ${
                          index === currentImageIndex ? 'bg-white' : 'bg-white/50'
                        }`}
                      />
                    ))}
                  </div>
                </div>
                
                {/* Audio Guide */}
                <motion.div
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.6, delay: 0.5 }}
                  className="mt-6 flex items-center justify-center space-x-4"
                >
                  <button
                    onClick={toggleAudio}
                    className="flex items-center space-x-3 px-6 py-3 bg-stone-800 text-white hover:bg-stone-700 transition-colors"
                  >
                    {isPlaying ? <Pause className="w-4 h-4" /> : <Play className="w-4 h-4" />}
                    <span className="text-sm tracking-wider">AUDIO GUIDE</span>
                    <Volume2 className="w-4 h-4" />
                  </button>
                  <audio ref={audioRef} src={currentCollection.audio} />
                </motion.div>
              </div>

              {/* Collection Details */}
              <div className="space-y-8">
                <div>
                  <motion.div
                    initial={{ width: 0 }}
                    animate={{ width: "80px" }}
                    transition={{ duration: 0.8, delay: 0.3 }}
                    className="h-px bg-amber-600 mb-6"
                  />
                  
                  <motion.h2
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.8, delay: 0.4 }}
                    className="font-cormorant text-4xl md:text-5xl font-light mb-4 text-stone-800 leading-tight"
                  >
                    {currentCollection.title}
                  </motion.h2>
                  
                  <motion.p
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.8, delay: 0.5 }}
                    className="text-xl text-amber-700 font-light mb-6"
                  >
                    {currentCollection.subtitle}
                  </motion.p>
                  
                  <motion.p
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.8, delay: 0.6 }}
                    className="text-lg text-stone-600 leading-relaxed mb-8"
                  >
                    {currentCollection.description}
                  </motion.p>
                </div>

                {/* Collection Stats */}
                <motion.div
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.8, delay: 0.7 }}
                  className="grid grid-cols-2 md:grid-cols-4 gap-6"
                >
                  <div className="text-center">
                    <Clock className="w-6 h-6 text-amber-600 mx-auto mb-2" />
                    <div className="text-sm text-stone-500 uppercase tracking-wider mb-1">Period</div>
                    <div className="font-light text-stone-800">{currentCollection.period}</div>
                  </div>
                  
                  <div className="text-center">
                    <MapPin className="w-6 h-6 text-amber-600 mx-auto mb-2" />
                    <div className="text-sm text-stone-500 uppercase tracking-wider mb-1">Origin</div>
                    <div className="font-light text-stone-800">{currentCollection.location}</div>
                  </div>
                  
                  <div className="text-center">
                    <Eye className="w-6 h-6 text-amber-600 mx-auto mb-2" />
                    <div className="text-sm text-stone-500 uppercase tracking-wider mb-1">Pieces</div>
                    <div className="font-light text-stone-800">{currentCollection.pieces}</div>
                  </div>
                  
                  <div className="text-center">
                    <Award className="w-6 h-6 text-amber-600 mx-auto mb-2" />
                    <div className="text-sm text-stone-500 uppercase tracking-wider mb-1">Curator</div>
                    <div className="font-light text-stone-800">{currentCollection.curator}</div>
                  </div>
                </motion.div>

                {/* CTA Buttons */}
                <motion.div
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.8, delay: 0.8 }}
                  className="flex flex-col sm:flex-row gap-4"
                >
                  <button className="group px-8 py-4 bg-stone-800 text-white hover:bg-stone-700 transition-colors overflow-hidden relative">
                    <motion.div
                      className="absolute inset-0 bg-amber-600"
                      initial={{ x: "-100%" }}
                      whileHover={{ x: "100%" }}
                      transition={{ duration: 0.6 }}
                    />
                    <span className="relative font-light tracking-wider uppercase">Explore Collection</span>
                  </button>
                  
                  <button className="px-8 py-4 border border-stone-300 text-stone-700 hover:border-stone-800 hover:text-stone-800 transition-colors">
                    <span className="font-light tracking-wider uppercase">View All Pieces</span>
                  </button>
                </motion.div>
              </div>
            </motion.div>
          </AnimatePresence>
        </div>
      </section>

      {/* Collection Highlights */}
      <section className="py-20 bg-white">
        <div className="container mx-auto px-4 max-w-7xl">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="text-center mb-16"
          >
            <motion.div
              initial={{ width: 0 }}
              whileInView={{ width: "100px" }}
              viewport={{ once: true }}
              transition={{ duration: 0.8, delay: 0.3 }}
              className="h-px bg-amber-600 mx-auto mb-8"
            />
            
            <h3 className="font-cormorant text-3xl md:text-4xl font-light mb-6 text-stone-800">
              Collection Highlights
            </h3>
            
            <p className="text-lg text-stone-600 font-light max-w-2xl mx-auto leading-relaxed">
              Discover the most significant pieces that define this extraordinary collection
            </p>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {currentCollection.highlights.map((highlight, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
                className="flex items-start space-x-4 p-6 bg-stone-50 hover:bg-stone-100 transition-colors"
              >
                <div className="flex-shrink-0 w-8 h-8 bg-amber-600 text-white rounded-full flex items-center justify-center text-sm font-light">
                  {index + 1}
                </div>
                <div>
                  <p className="text-stone-800 leading-relaxed">{highlight}</p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Detailed Description */}
      <section className="py-20 bg-stone-50">
        <div className="container mx-auto px-4 max-w-4xl">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="text-center"
          >
            <h3 className="font-cormorant text-3xl font-light mb-8 text-stone-800">
              About This Collection
            </h3>
            
            <div className="prose prose-lg prose-stone max-w-none">
              <p className="text-stone-600 leading-relaxed font-light text-lg">
                {currentCollection.fullDescription}
              </p>
            </div>
            
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: 0.3 }}
              className="mt-12"
            >
              <button className="px-8 py-4 border border-stone-300 text-stone-700 hover:bg-stone-800 hover:text-white hover:border-stone-800 transition-all duration-500">
                <span className="font-light tracking-wider uppercase">Schedule Private Viewing</span>
              </button>
            </motion.div>
          </motion.div>
        </div>
      </section>

      {/* Other Collections Preview */}
      <section className="py-20 bg-white">
        <div className="container mx-auto px-4 max-w-7xl">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="text-center mb-16"
          >
            <h3 className="font-cormorant text-3xl md:text-4xl font-light mb-6 text-stone-800">
              Other Collections
            </h3>
            
            <p className="text-lg text-stone-600 font-light max-w-2xl mx-auto leading-relaxed">
              Continue your journey through our curated selections
            </p>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {collections.filter((_, index) => index !== selectedCollection).map((collection, index) => (
              <motion.div
                key={collection.id}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
                className="group cursor-pointer"
                onClick={() => {
                  setSelectedCollection(collections.indexOf(collection));
                  setCurrentImageIndex(0);
                  window.scrollTo({ top: 0, behavior: 'smooth' });
                }}
              >
                <div className="relative overflow-hidden aspect-[4/5] mb-6 bg-stone-100">
                  <img
                    src={collection.images[0]}
                    alt={collection.title}
                    className="w-full h-full object-cover grayscale group-hover:grayscale-0 transform group-hover:scale-105 transition-all duration-700"
                  />
                  
                  <div className="absolute inset-0 bg-black bg-opacity-0 group-hover:bg-opacity-30 transition-opacity duration-500" />
                  
                  <div className="absolute inset-0 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity duration-500">
                    <span className="text-white border-b border-white pb-1 text-sm tracking-wider">
                      EXPLORE →
                    </span>
                  </div>
                </div>
                
                <div className="text-center space-y-2">
                  <h4 className="font-cormorant text-xl text-stone-800 group-hover:text-amber-700 transition-colors">
                    {collection.title}
                  </h4>
                  <p className="text-stone-600 text-sm">{collection.subtitle}</p>
                  <p className="text-xs text-stone-500 uppercase tracking-wider">
                    {collection.pieces} Pieces
                  </p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 bg-stone-800">
        <div className="container mx-auto px-4 max-w-4xl text-center">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
          >
            <h2 className="font-cormorant text-4xl md:text-5xl font-light text-white mb-8 leading-tight">
              Immerse Yourself in
              <br />
              <em className="text-amber-400">Artistic Heritage</em>
            </h2>
            
            <motion.div
              initial={{ width: 0 }}
              whileInView={{ width: "120px" }}
              viewport={{ once: true }}
              transition={{ duration: 0.8, delay: 0.3 }}
              className="h-px bg-amber-400 mx-auto mb-8"
            />
            
            <p className="text-xl text-stone-300 mb-12 leading-relaxed">
              Experience our collections in person with guided tours and private viewings
            </p>
            
            <div className="flex flex-col sm:flex-row justify-center gap-6">
              <motion.button
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                className="px-8 py-4 bg-amber-600 text-white hover:bg-amber-700 transition-colors"
              >
                <span className="font-light tracking-wider uppercase">Book Private Tour</span>
              </motion.button>
              
              <motion.button
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                className="px-8 py-4 border border-white text-white hover:bg-white hover:text-stone-800 transition-all duration-500"
              >
                <span className="font-light tracking-wider uppercase">Contact Curator</span>
              </motion.button>
            </div>
          </motion.div>
        </div>
      </section>
    </main>
  );
};

export default Collection;