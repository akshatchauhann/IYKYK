import React from "react";
import { motion } from "framer-motion";

const About = () => {
  const values = [
    {
      title: "Heritage",
      description: "Preserving the artistic legacy of centuries past",
      icon: (
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" className="w-8 h-8">
          <path d="M3 9l9-7 9 7v11a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z"/>
          <polyline points="9,22 9,12 15,12 15,22"/>
        </svg>
      ),
    },
    {
      title: "Authenticity",
      description: "Every piece carefully verified and documented",
      icon: (
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" className="w-8 h-8">
          <circle cx="12" cy="12" r="10"/>
          <path d="M12 6v6l4 2"/>
        </svg>
      ),
    },
    {
      title: "Curation",
      description: "Handpicked treasures that tell compelling stories",
      icon: (
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" className="w-8 h-8">
          <rect x="3" y="3" width="18" height="18" rx="2" ry="2"/>
          <circle cx="9" cy="9" r="2"/>
          <path d="M21 15l-3.086-3.086a2 2 0 0 0-2.828 0L6 21"/>
        </svg>
      ),
    },
    {
      title: "Craftsmanship",
      description: "Celebrating the mastery of traditional artisans",
      icon: (
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" className="w-8 h-8">
          <path d="M14.7 6.3a1 1 0 0 0 0 1.4l1.6 1.6a1 1 0 0 0 1.4 0l3.77-3.77a6 6 0 0 1-7.94 7.94l-6.91 6.91a2.12 2.12 0 0 1-3-3l6.91-6.91a6 6 0 0 1 7.94-7.94l-3.76 3.76z"/>
        </svg>
      ),
    },
  ];

  const timeline = [
    {
      year: "1995",
      title: "The Beginning",
      description: "Founded with a passion for preserving cultural heritage through art",
    },
    {
      year: "2001",
      title: "Global Expansion",
      description: "Established partnerships with galleries and collectors worldwide",
    },
    {
      year: "2015",
      title: "Digital Renaissance",
      description: "Launched our online platform to reach art lovers globally",
    },
    {
      year: "2024",
      title: "Today",
      description: "Continuing to bridge the past and present through timeless art",
    },
  ];

  const team = [
    {
      name: "Arjun Mehta",
      role: "Founder & Curator",
      description: "Art historian with 30+ years of experience in cultural preservation",
      image: "/images/team-1.jpg",
    },
    {
      name: "Priya Sharma",
      role: "Head of Collections",
      description: "Expert in antique maps and historical cartography",
      image: "/images/team-2.jpg",
    },
    {
      name: "David Chen",
      role: "Authentication Specialist",
      description: "Master craftsman specializing in vintage poster restoration",
      image: "/images/team-3.jpg",
    },
  ];

  return (
    <main className="w-full bg-stone-50">
      {/* Hero Section */}
      <section className="relative py-24 md:py-32 bg-white overflow-hidden">
        <div className="container mx-auto px-4 max-w-6xl">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <motion.div
              initial={{ opacity: 0, x: -40 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 1 }}
              className="space-y-6"
            >
              <div>
                <motion.div
                  initial={{ width: 0 }}
                  animate={{ width: "80px" }}
                  transition={{ duration: 0.8, delay: 0.3 }}
                  className="h-px bg-amber-600 mb-6"
                ></motion.div>

                <h1 className="font-cormorant text-4xl md:text-5xl lg:text-6xl font-light mb-6 text-stone-800 leading-tight">
                  The Story of
                  <br />
                  <em className="text-amber-700">Kalaswati</em>
                </h1>
              </div>

              <div className="space-y-4 text-lg text-stone-600 leading-relaxed">
                <p>
                  Born from a profound love for artistic heritage, Kalaswati has been 
                  the guardian of cultural treasures for nearly three decades.
                </p>
                <p>
                  We believe that art transcends time, carrying the whispers of 
                  forgotten civilizations into our modern world.
                </p>
              </div>

              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: 0.8 }}
                className="pt-4"
              >
                <a
                  href="/shop"
                  className="group inline-flex items-center space-x-2 px-8 py-4 border border-stone-800 text-stone-800 hover:bg-stone-800 hover:text-white transition-all duration-500"
                >
                  <span className="font-light tracking-wider">
                    Explore Our Collection
                  </span>
                  <motion.span className="transform group-hover:translate-x-1 transition-transform duration-300">
                    →
                  </motion.span>
                </a>
              </motion.div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, x: 40 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 1, delay: 0.2 }}
              className="relative"
            >
              <div className="aspect-[4/5] overflow-hidden">
                <motion.img
                  src="/images/about-hero.jpg"
                  alt="Kalaswati Gallery"
                  className="w-full h-full object-cover"
                  initial={{ filter: "grayscale(100%)" }}
                  animate={{ filter: "grayscale(0%)" }}
                  transition={{ duration: 1.5, delay: 0.5 }}
                />
              </div>
              
              <motion.div
                initial={{ opacity: 0, scale: 0.8 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.8, delay: 1 }}
                className="absolute -bottom-6 -right-6 bg-amber-700 text-white p-6 max-w-xs"
              >
                <p className="font-cormorant text-lg italic leading-relaxed">
                  "Every piece tells a story. Every story enriches a soul."
                </p>
                <p className="text-sm mt-2 opacity-80">- Kalaswati Philosophy</p>
              </motion.div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Our Values Section */}
      <section className="py-16 bg-stone-50">
        <div className="container mx-auto px-4 max-w-6xl">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="text-center mb-16"
          >
            <motion.div
              initial={{ width: 0 }}
              whileInView={{ width: "80px" }}
              viewport={{ once: true }}
              transition={{ duration: 0.8 }}
              className="h-px bg-amber-600 mx-auto mb-6"
            ></motion.div>

            <h2 className="font-cormorant text-3xl md:text-4xl font-light mb-4 text-stone-800">
              Our Values
            </h2>

            <p className="text-lg text-stone-600 font-light max-w-2xl mx-auto leading-relaxed">
              The principles that guide our passion for preserving artistic heritage
            </p>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {values.map((value, index) => (
              <motion.div
                key={value.title}
                initial={{ opacity: 0, y: 40 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.8, delay: index * 0.15 }}
                className="text-center group"
              >
                <div className="text-amber-700 mb-6 flex justify-center group-hover:text-amber-600 transition-colors duration-300">
                  {value.icon}
                </div>
                <h3 className="font-cormorant text-xl text-stone-800 mb-3 group-hover:text-amber-700 transition-colors duration-300">
                  {value.title}
                </h3>
                <p className="text-stone-600 font-light leading-relaxed">
                  {value.description}
                </p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Timeline Section */}
      <section className="py-16 bg-white">
        <div className="container mx-auto px-4 max-w-4xl">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="text-center mb-16"
          >
            <motion.div
              initial={{ width: 0 }}
              whileInView={{ width: "80px" }}
              viewport={{ once: true }}
              transition={{ duration: 0.8 }}
              className="h-px bg-amber-600 mx-auto mb-6"
            ></motion.div>

            <h2 className="font-cormorant text-3xl md:text-4xl font-light mb-4 text-stone-800">
              Our Journey
            </h2>

            <p className="text-lg text-stone-600 font-light max-w-2xl mx-auto leading-relaxed">
              Three decades of dedication to preserving cultural heritage
            </p>
          </motion.div>

          <div className="relative">
            {/* Timeline Line */}
            <div className="absolute left-1/2 transform -translate-x-1/2 w-px h-full bg-amber-200"></div>

            <div className="space-y-12">
              {timeline.map((item, index) => (
                <motion.div
                  key={item.year}
                  initial={{ opacity: 0, x: index % 2 === 0 ? -40 : 40 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.8, delay: index * 0.2 }}
                  className={`flex items-center ${
                    index % 2 === 0 ? "flex-row" : "flex-row-reverse"
                  }`}
                >
                  <div className={`w-1/2 ${index % 2 === 0 ? "pr-8 text-right" : "pl-8"}`}>
                    <div className="bg-white p-6 shadow-lg border-l-4 border-amber-600">
                      <div className="text-amber-700 font-bold text-lg mb-2">
                        {item.year}
                      </div>
                      <h3 className="font-cormorant text-xl text-stone-800 mb-2">
                        {item.title}
                      </h3>
                      <p className="text-stone-600 font-light leading-relaxed">
                        {item.description}
                      </p>
                    </div>
                  </div>

                  {/* Timeline Dot */}
                  <div className="relative z-10 w-4 h-4 bg-amber-600 rounded-full border-4 border-white shadow-lg"></div>

                  <div className="w-1/2"></div>
                </motion.div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Team Section */}
      <section className="py-16 bg-stone-50">
        <div className="container mx-auto px-4 max-w-6xl">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="text-center mb-16"
          >
            <motion.div
              initial={{ width: 0 }}
              whileInView={{ width: "80px" }}
              viewport={{ once: true }}
              transition={{ duration: 0.8 }}
              className="h-px bg-amber-600 mx-auto mb-6"
            ></motion.div>

            <h2 className="font-cormorant text-3xl md:text-4xl font-light mb-4 text-stone-800">
              Meet Our Curators
            </h2>

            <p className="text-lg text-stone-600 font-light max-w-2xl mx-auto leading-relaxed">
              Passionate experts dedicated to preserving artistic heritage
            </p>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {team.map((member, index) => (
              <motion.div
                key={member.name}
                initial={{ opacity: 0, y: 40 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.8, delay: index * 0.15 }}
                className="group text-center"
              >
                <div className="relative overflow-hidden aspect-[3/4] mb-6 max-w-xs mx-auto">
                  <motion.img
                    src={member.image}
                    alt={member.name}
                    className="w-full h-full object-cover transform group-hover:scale-105 transition-transform duration-700"
                    initial={{ filter: "grayscale(100%)" }}
                    whileInView={{ filter: "grayscale(0%)" }}
                    viewport={{ once: false, amount: 0.4 }}
                    transition={{ duration: 1.2, delay: index * 0.1 }}
                  />
                  <div className="absolute inset-0 bg-black bg-opacity-0 group-hover:bg-opacity-10 transition-opacity duration-500"></div>
                </div>

                <div className="space-y-2">
                  <h3 className="font-cormorant text-xl text-stone-800 group-hover:text-amber-700 transition-colors duration-300">
                    {member.name}
                  </h3>
                  <p className="text-amber-700 font-medium text-sm tracking-wider uppercase">
                    {member.role}
                  </p>
                  <p className="text-stone-600 font-light leading-relaxed">
                    {member.description}
                  </p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Mission Statement */}
      <section className="py-20 bg-white relative overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-br from-amber-50 to-stone-50 opacity-50"></div>
        
        <div className="container mx-auto px-4 max-w-4xl relative z-10">
          <motion.div
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 1 }}
            className="text-center"
          >
            <motion.div
              initial={{ width: 0 }}
              whileInView={{ width: "80px" }}
              viewport={{ once: true }}
              transition={{ duration: 0.8 }}
              className="h-px bg-amber-600 mx-auto mb-8"
            ></motion.div>

            <h2 className="font-cormorant text-3xl md:text-4xl lg:text-5xl font-light mb-8 text-stone-800 leading-tight">
              Our Mission
            </h2>

            <div className="max-w-3xl mx-auto space-y-6 text-lg text-stone-600 leading-relaxed">
              <p className="text-xl font-light">
                To preserve and celebrate the artistic heritage of humanity by curating 
                exceptional pieces that bridge the past and present, inspiring future 
                generations to appreciate the timeless beauty of cultural expression.
              </p>
              
              <p>
                At Kalaswati, we believe that every antique map tells the story of brave 
                explorers, every vintage poster captures the zeitgeist of its era, and 
                every painting holds the soul of its creator. We are not just collectors; 
                we are storytellers, guardians of memory, and champions of artistic legacy.
              </p>
            </div>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: 0.5 }}
              className="pt-8"
            >
              <a
                href="/contact"
                className="group inline-flex items-center space-x-2 text-stone-700 hover:text-amber-700 transition-colors duration-300"
              >
                <span className="border-b border-stone-300 group-hover:border-amber-700 pb-1 transition-colors duration-300 text-lg">
                  Get in Touch
                </span>
                <motion.span className="transform group-hover:translate-x-1 transition-transform duration-300">
                  →
                </motion.span>
              </a>
            </motion.div>
          </motion.div>
        </div>
      </section>
    </main>
  );
};

export default About;