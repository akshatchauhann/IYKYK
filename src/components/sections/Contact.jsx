import React, { useState } from "react";
import { motion } from "framer-motion";
import { MapPin, Phone, Mail, Clock, Send, User, MessageSquare, Calendar, Award, Globe, Shield } from "lucide-react";

const Contact = () => {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    subject: "",
    message: "",
    interest: "general"
  });
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitted, setSubmitted] = useState(false);

  const handleInputChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setIsSubmitting(true);
    
    // Simulate form submission
    await new Promise(resolve => setTimeout(resolve, 2000));
    
    setIsSubmitting(false);
    setSubmitted(true);
    
    // Reset form after 3 seconds
    setTimeout(() => {
      setSubmitted(false);
      setFormData({
        name: "",
        email: "",
        phone: "",
        subject: "",
        message: "",
        interest: "general"
      });
    }, 3000);
  };

  const contactInfo = [
    {
      icon: MapPin,
      title: "Gallery Location",
      details: ["123 Art District Avenue", "Florence, Italy 50123"],
      link: "https://maps.google.com"
    },
    {
      icon: Phone,
      title: "Phone",
      details: ["+39 055 123 4567", "+39 055 765 4321"],
      link: "tel:+390551234567"
    },
    {
      icon: Mail,
      title: "Email",
      details: ["info@kalaswati.com", "curator@kalaswati.com"],
      link: "mailto:info@kalaswati.com"
    },
    {
      icon: Clock,
      title: "Gallery Hours",
      details: ["Tuesday - Sunday: 10AM - 7PM", "Monday: By Appointment"],
      link: null
    }
  ];

  const services = [
    {
      icon: Award,
      title: "Art Consultation",
      description: "Expert guidance for private collectors and institutional acquisitions"
    },
    {
      icon: Calendar,
      title: "Private Viewings",
      description: "Exclusive access to collections with personal curator guidance"
    },
    {
      icon: Globe,
      title: "International Shipping",
      description: "Secure, climate-controlled delivery to collectors worldwide"
    },
    {
      icon: Shield,
      title: "Authentication",
      description: "Comprehensive provenance research and certification services"
    }
  ];

  const team = [
    {
      name: "Dr. Elena Vasquez",
      role: "Chief Curator",
      specialization: "Renaissance & Baroque Art",
      image: "/images/team-1.jpg",
      email: "elena@kalaswati.com"
    },
    {
      name: "Prof. Marco Benedetti",
      role: "Historical Maps Specialist",
      specialization: "Cartography & Maritime History",
      image: "/images/team-2.jpg",
      email: "marco@kalaswati.com"
    },
    {
      name: "Mme. Sophie Dubois",
      role: "Modern Art Curator",
      specialization: "Art Nouveau & Contemporary",
      image: "/images/team-3.jpg",
      email: "sophie@kalaswati.com"
    }
  ];

  return (
    <main className="min-h-screen bg-stone-50">
      {/* Hero Section */}
      <section className="relative py-32 bg-gradient-to-br from-stone-900 via-stone-800 to-amber-900 overflow-hidden">
        <div className="absolute inset-0 opacity-10">
          <div className="absolute inset-0 bg-[url('/images/contact-pattern.jpg')] bg-cover bg-center" />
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
              animate={{ width: "120px" }}
              transition={{ duration: 1, delay: 0.3 }}
              className="h-px bg-gradient-to-r from-amber-400 via-amber-300 to-transparent mx-auto mb-8"
            />
            
            <h1 className="font-cormorant text-6xl md:text-8xl font-light mb-8 text-white tracking-wide leading-tight">
              Connect
              <br />
              <span className="text-amber-300 italic">With Us</span>
            </h1>
            
            <p className="text-xl md:text-2xl text-stone-300 font-light leading-relaxed mb-12 max-w-3xl mx-auto">
              Begin your journey into the world of fine art with personalized guidance from our expert curators
            </p>
            
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.8 }}
              className="flex flex-wrap justify-center gap-8 text-sm text-stone-300"
            >
              <div className="flex items-center space-x-2">
                <Award className="w-4 h-4 text-amber-400" />
                <span>Expert Curators</span>
              </div>
              <div className="w-px h-4 bg-stone-600" />
              <div className="flex items-center space-x-2">
                <Globe className="w-4 h-4 text-amber-400" />
                <span>Global Reach</span>
              </div>
              <div className="w-px h-4 bg-stone-600" />
              <div className="flex items-center space-x-2">
                <Shield className="w-4 h-4 text-amber-400" />
                <span>Trusted Authenticity</span>
              </div>
            </motion.div>
          </motion.div>
        </div>
      </section>

      {/* Contact Form & Info */}
      <section className="py-20">
        <div className="container mx-auto px-4 max-w-7xl">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16">
            {/* Contact Form */}
            <motion.div
              initial={{ opacity: 0, x: -40 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 1 }}
            >
              <div className="mb-8">
                <motion.div
                  initial={{ width: 0 }}
                  animate={{ width: "80px" }}
                  transition={{ duration: 0.8, delay: 0.3 }}
                  className="h-px bg-amber-600 mb-6"
                />
                
                <h2 className="font-cormorant text-4xl md:text-5xl font-light mb-6 text-stone-800 leading-tight">
                  Get in <em className="text-amber-700">Touch</em>
                </h2>
                
                <p className="text-lg text-stone-600 leading-relaxed mb-8">
                  Whether you're a seasoned collector or just beginning your artistic journey, 
                  our team is here to provide personalized guidance and expert insights.
                </p>
              </div>

              {!submitted ? (
                <form onSubmit={handleSubmit} className="space-y-6">
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <div>
                      <label className="block text-sm font-medium text-stone-700 mb-2 uppercase tracking-wider">
                        Full Name *
                      </label>
                      <input
                        type="text"
                        name="name"
                        value={formData.name}
                        onChange={handleInputChange}
                        required
                        className="w-full px-4 py-3 border border-stone-200 focus:border-amber-600 focus:outline-none transition-colors bg-white text-stone-800"
                        placeholder="Your name"
                      />
                    </div>
                    
                    <div>
                      <label className="block text-sm font-medium text-stone-700 mb-2 uppercase tracking-wider">
                        Email Address *
                      </label>
                      <input
                        type="email"
                        name="email"
                        value={formData.email}
                        onChange={handleInputChange}
                        required
                        className="w-full px-4 py-3 border border-stone-200 focus:border-amber-600 focus:outline-none transition-colors bg-white text-stone-800"
                        placeholder="your@email.com"
                      />
                    </div>
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <div>
                      <label className="block text-sm font-medium text-stone-700 mb-2 uppercase tracking-wider">
                        Phone Number
                      </label>
                      <input
                        type="tel"
                        name="phone"
                        value={formData.phone}
                        onChange={handleInputChange}
                        className="w-full px-4 py-3 border border-stone-200 focus:border-amber-600 focus:outline-none transition-colors bg-white text-stone-800"
                        placeholder="+1 (555) 123-4567"
                      />
                    </div>
                    
                    <div>
                      <label className="block text-sm font-medium text-stone-700 mb-2 uppercase tracking-wider">
                        Interest
                      </label>
                      <select
                        name="interest"
                        value={formData.interest}
                        onChange={handleInputChange}
                        className="w-full px-4 py-3 border border-stone-200 focus:border-amber-600 focus:outline-none transition-colors bg-white text-stone-800"
                      >
                        <option value="general">General Inquiry</option>
                        <option value="purchase">Purchase Inquiry</option>
                        <option value="consultation">Art Consultation</option>
                        <option value="private-viewing">Private Viewing</option>
                        <option value="authentication">Authentication</option>
                        <option value="shipping">International Shipping</option>
                      </select>
                    </div>
                  </div>

                  <div>
                    <label className="block text-sm font-medium text-stone-700 mb-2 uppercase tracking-wider">
                      Subject
                    </label>
                    <input
                      type="text"
                      name="subject"
                      value={formData.subject}
                      onChange={handleInputChange}
                      className="w-full px-4 py-3 border border-stone-200 focus:border-amber-600 focus:outline-none transition-colors bg-white text-stone-800"
                      placeholder="How can we help you?"
                    />
                  </div>

                  <div>
                    <label className="block text-sm font-medium text-stone-700 mb-2 uppercase tracking-wider">
                      Message *
                    </label>
                    <textarea
                      name="message"
                      value={formData.message}
                      onChange={handleInputChange}
                      required
                      rows={6}
                      className="w-full px-4 py-3 border border-stone-200 focus:border-amber-600 focus:outline-none transition-colors bg-white text-stone-800 resize-vertical"
                      placeholder="Tell us about your artistic interests, collection goals, or specific pieces you're looking for..."
                    />
                  </div>

                  <motion.button
                    type="submit"
                    disabled={isSubmitting}
                    whileHover={{ scale: 1.02 }}
                    whileTap={{ scale: 0.98 }}
                    className="group w-full py-4 bg-stone-800 text-white hover:bg-stone-700 transition-colors disabled:opacity-50 disabled:cursor-not-allowed overflow-hidden relative"
                  >
                    {!isSubmitting && (
                      <motion.div
                        className="absolute inset-0 bg-amber-600"
                        initial={{ x: "-100%" }}
                        whileHover={{ x: "100%" }}
                        transition={{ duration: 0.6 }}
                      />
                    )}
                    
                    <span className="relative flex items-center justify-center space-x-2">
                      {isSubmitting ? (
                        <div className="w-5 h-5 border-2 border-white border-t-transparent rounded-full animate-spin" />
                      ) : (
                        <>
                          <Send className="w-5 h-5" />
                          <span className="font-light tracking-wider uppercase">Send Message</span>
                        </>
                      )}
                    </span>
                  </motion.button>
                </form>
              ) : (
                <motion.div
                  initial={{ opacity: 0, scale: 0.95 }}
                  animate={{ opacity: 1, scale: 1 }}
                  transition={{ duration: 0.6 }}
                  className="text-center py-16 bg-stone-100 border border-stone-200"
                >
                  <div className="w-16 h-16 bg-amber-600 rounded-full flex items-center justify-center mx-auto mb-6">
                    <Send className="w-8 h-8 text-white" />
                  </div>
                  
                  <h3 className="font-cormorant text-2xl text-stone-800 mb-4">
                    Message Sent Successfully
                  </h3>
                  
                  <p className="text-stone-600 leading-relaxed">
                    Thank you for reaching out. Our team will respond within 24 hours.
                  </p>
                </motion.div>
              )}
            </motion.div>

            {/* Contact Information */}
            <motion.div
              initial={{ opacity: 0, x: 40 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 1 }}
              className="space-y-8"
            >
              <div>
                <h3 className="font-cormorant text-3xl font-light mb-8 text-stone-800">
                  Visit Our Gallery
                </h3>
                
                <div className="space-y-6">
                  {contactInfo.map((info, index) => (
                    <motion.div
                      key={index}
                      initial={{ opacity: 0, y: 20 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ duration: 0.6, delay: index * 0.1 }}
                      className="flex items-start space-x-4 p-4 hover:bg-stone-100 transition-colors rounded"
                    >
                      <div className="flex-shrink-0 w-12 h-12 bg-amber-600 text-white rounded-full flex items-center justify-center">
                        <info.icon className="w-6 h-6" />
                      </div>
                      
                      <div className="flex-1">
                        <h4 className="font-medium text-stone-800 mb-2">{info.title}</h4>
                        <div className="space-y-1">
                          {info.details.map((detail, detailIndex) => (
                            <p key={detailIndex} className="text-stone-600">
                              {info.link && detailIndex === 0 ? (
                                <a 
                                  href={info.link}
                                  className="hover:text-amber-700 transition-colors"
                                  target="_blank"
                                  rel="noopener noreferrer"
                                >
                                  {detail}
                                </a>
                              ) : (
                                detail
                              )}
                            </p>
                          ))}
                        </div>
                      </div>
                    </motion.div>
                  ))}
                </div>
              </div>

              {/* Map Placeholder */}
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.8, delay: 0.5 }}
                className="aspect-video bg-stone-200 rounded overflow-hidden relative group cursor-pointer"
              >
                <div className="absolute inset-0 bg-gradient-to-br from-stone-300 to-stone-400 flex items-center justify-center">
                  <div className="text-center">
                    <MapPin className="w-12 h-12 text-stone-600 mx-auto mb-4" />
                    <p className="text-stone-700 font-medium">Interactive Map</p>
                    <p className="text-stone-600 text-sm">Click to view location</p>
                  </div>
                </div>
                
                <div className="absolute inset-0 bg-black bg-opacity-0 group-hover:bg-opacity-20 transition-opacity" />
              </motion.div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Services Section */}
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
            
            <h2 className="font-cormorant text-4xl md:text-5xl font-light mb-6 text-stone-800">
              Our <em className="text-amber-700">Services</em>
            </h2>
            
            <p className="text-lg text-stone-600 font-light max-w-3xl mx-auto leading-relaxed">
              From acquisition guidance to authentication, we provide comprehensive support for collectors and art enthusiasts worldwide
            </p>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {services.map((service, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
                className="text-center group"
              >
                <motion.div
                  whileHover={{ scale: 1.1, rotate: 5 }}
                  transition={{ duration: 0.3 }}
                  className="w-16 h-16 bg-amber-600 text-white rounded-full flex items-center justify-center mx-auto mb-6"
                >
                  <service.icon className="w-8 h-8" />
                </motion.div>
                
                <h3 className="font-cormorant text-xl text-stone-800 mb-4 group-hover:text-amber-700 transition-colors">
                  {service.title}
                </h3>
                
                <p className="text-stone-600 leading-relaxed text-sm">
                  {service.description}
                </p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Team Section */}
      <section className="py-20 bg-stone-50">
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
              whileInView={{ width: "80px" }}
              viewport={{ once: true }}
              transition={{ duration: 0.8, delay: 0.3 }}
              className="h-px bg-amber-600 mx-auto mb-8"
            />
            
            <h2 className="font-cormorant text-4xl md:text-5xl font-light mb-6 text-stone-800">
              Meet Our <em className="text-amber-700">Curators</em>
            </h2>
            
            <p className="text-lg text-stone-600 font-light max-w-3xl mx-auto leading-relaxed">
              Our distinguished team brings decades of expertise in art history, authentication, and curatorial excellence
            </p>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {team.map((member, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
                className="text-center group"
              >
                <div className="relative overflow-hidden aspect-[4/5] mb-6 max-w-sm mx-auto">
                  <img
                    src={member.image}
                    alt={member.name}
                    className="w-full h-full object-cover grayscale group-hover:grayscale-0 transition-all duration-700"
                  />
                  
                  <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
                  
                  <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.6, delay: index * 0.1 + 0.3 }}
                    className="absolute bottom-4 left-4 right-4 text-white opacity-0 group-hover:opacity-100 transition-opacity duration-500"
                  >
                    <a
                      href={`mailto:${member.email}`}
                      className="inline-flex items-center space-x-2 text-sm border-b border-white pb-1 hover:border-amber-400 hover:text-amber-400 transition-colors"
                    >
                      <Mail className="w-4 h-4" />
                      <span>Contact</span>
                    </a>
                  </motion.div>
                </div>
                
                <div className="space-y-2">
                  <h3 className="font-cormorant text-xl text-stone-800 group-hover:text-amber-700 transition-colors">
                    {member.name}
                  </h3>
                  
                  <p className="text-amber-700 font-medium text-sm uppercase tracking-wider">
                    {member.role}
                  </p>
                  
                  <p className="text-stone-600 text-sm leading-relaxed">
                    {member.specialization}
                  </p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* FAQ Section */}
      <section className="py-20 bg-white">
        <div className="container mx-auto px-4 max-w-4xl">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="text-center mb-16"
          >
            <h2 className="font-cormorant text-4xl font-light mb-6 text-stone-800">
              Frequently Asked Questions
            </h2>
            
            <p className="text-lg text-stone-600 font-light leading-relaxed">
              Common inquiries from our collectors and art enthusiasts
            </p>
          </motion.div>

          <div className="space-y-6">
            {[
              {
                question: "How do you authenticate artworks?",
                answer: "Our authentication process involves comprehensive provenance research, scientific analysis, and expert evaluation by certified appraisers. Each piece comes with detailed documentation and certificates of authenticity."
              },
              {
                question: "Do you offer international shipping?",
                answer: "Yes, we provide secure, climate-controlled shipping worldwide. Our specialized art logistics partners ensure your pieces arrive safely, with full insurance coverage and white-glove delivery service."
              },
              {
                question: "Can I schedule a private viewing?",
                answer: "Absolutely. We offer private viewings by appointment, allowing you to experience our collections in an intimate setting with personal curator guidance. Contact us to arrange your visit."
              },
              {
                question: "Do you accept consignments?",
                answer: "We selectively accept consignments of museum-quality pieces that align with our curatorial vision. Our experts will evaluate your artwork and discuss potential collaboration opportunities."
              },
              {
                question: "What payment methods do you accept?",
                answer: "We accept various payment methods including wire transfers, certified checks, and cryptocurrency for qualified purchases. Extended payment plans are available for significant acquisitions."
              }
            ].map((faq, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
                className="border-b border-stone-200 pb-6"
              >
                <h3 className="font-cormorant text-xl text-stone-800 mb-3">
                  {faq.question}
                </h3>
                
                <p className="text-stone-600 leading-relaxed">
                  {faq.answer}
                </p>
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
              Begin Your
              <br />
              <em className="text-amber-400">Artistic Journey</em>
            </h2>
            
            <motion.div
              initial={{ width: 0 }}
              whileInView={{ width: "120px" }}
              viewport={{ once: true }}
              transition={{ duration: 0.8, delay: 0.3 }}
              className="h-px bg-amber-400 mx-auto mb-8"
            />
            
            <p className="text-xl text-stone-300 mb-12 leading-relaxed">
              Whether you're seeking a single masterpiece or building a collection, we're here to guide your journey
            </p>
            
            <div className="flex flex-col sm:flex-row justify-center gap-6">
              <motion.button
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                className="px-8 py-4 bg-amber-600 text-white hover:bg-amber-700 transition-colors"
              >
                <span className="font-light tracking-wider uppercase">Schedule Consultation</span>
              </motion.button>
              
              <motion.button
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                className="px-8 py-4 border border-white text-white hover:bg-white hover:text-stone-800 transition-all duration-500"
              >
                <span className="font-light tracking-wider uppercase">Browse Collections</span>
              </motion.button>
            </div>
          </motion.div>
        </div>
      </section>
    </main>
  );
};

export default Contact;