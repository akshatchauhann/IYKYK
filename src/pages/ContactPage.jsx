/* eslint-disable no-unused-vars */
import React from "react";
import { motion } from "framer-motion";
import {
  MapPin,
  Phone,
  Mail,
  Clock,
  Send,
  User,
  MessageSquare,
  Calendar,
  Award,
  Globe,
  Shield,
} from "lucide-react";
import { Link } from "react-router-dom";
import Waves from "../components/animations/wave_bgeffect";

const Contact = () => {
  const contactInfo = [
    {
      icon: Phone,
      title: "Phone",
      details: ["+39 055 123 4567", "+39 055 765 4321"],
      link: "tel:+390551234567",
    },
    {
      icon: Mail,
      title: "Email",
      details: ["info@gurugramgallryofart.com", "curator@gurugramgallryofart.com"],
      link: "mailto:info@gurugramgallryofart.com",
    },
  ];

  return (
    <main className="min-h-screen bg-stone-50">
      {/* Hero Section */}
      <section className="relative py-24 bg-gradient-to-br from-stone-100 via-amber-50/30 to-stone-200">
        <Waves
          lineColor="rgba(120, 53, 15, 0.1)"
          backgroundColor="transparent"
          waveSpeedX={0.008}
          waveSpeedY={0.003}
          waveAmpX={20}
          waveAmpY={12}
          xGap={15}
          yGap={40}
          friction={0.95}
          tension={0.003}
          maxCursorMove={80}
          className="absolute inset-0 z-0"
        />
        <div className="container mx-auto px-4 max-w-7xl">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1 }}
            className="text-center max-w-3xl mx-auto"
          >
            <motion.div
              initial={{ width: 0 }}
              animate={{ width: "120px" }}
              transition={{ duration: 0.8, delay: 0.3 }}
              className="h-px bg-amber-600 mx-auto mb-8"
            />
            <h1 className="font-serif text-5xl md:text-7xl font-light mb-6 text-stone-800 tracking-wide">
              Contact Us
            </h1>
            <p className="text-xl text-stone-600 font-light leading-relaxed mb-8">
              Begin your journey into the world of fine art with personalized
              guidance from our expert curators
            </p>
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
                  Whether you're a seasoned collector or just beginning your
                  artistic journey, our team is here to provide personalized
                  guidance and expert insights.
                </p>
              </div>

              <form
                action="https://formsubmit.co/gurugramgalleryofart@gmail.com"
                method="POST"
                className="space-y-6"
              >
                <input type="hidden" name="_captcha" value="false" />
                <input
                  type="hidden"
                  name="_next"
                  value="https://yourwebsite.com/thank-you"
                />

                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div>
                    <label className="block text-sm font-medium text-stone-700 mb-2 uppercase tracking-wider">
                      Full Name *
                    </label>
                    <input
                      type="text"
                      name="name"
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
                    required
                    rows={6}
                    className="w-full px-4 py-3 border border-stone-200 focus:border-amber-600 focus:outline-none transition-colors bg-white text-stone-800 resize-vertical"
                    placeholder="Tell us about your artistic interests..."
                  />
                </div>

                <motion.button
                  type="submit"
                  whileHover={{ scale: 1.02 }}
                  whileTap={{ scale: 0.98 }}
                  className="group w-full py-4 bg-stone-800 text-white hover:bg-stone-700 transition-colors overflow-hidden relative"
                >
                  <span className="relative flex items-center justify-center space-x-2">
                    <Send className="w-5 h-5" />
                    <span className="font-light tracking-wider uppercase">
                      Send Message
                    </span>
                  </span>
                </motion.button>
              </form>
            </motion.div>

            {/* Contact Info */}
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
                          {info.details.map((detail, i) => (
                            <p key={i} className="text-stone-600">
                              {info.link && i === 0 ? (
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
            </motion.div>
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
              Whether you're seeking a single masterpiece or building a
              collection, we're here to guide your journey
            </p>
            <div className="flex flex-col sm:flex-row justify-center gap-6">
              <Link to="/shop">
                <motion.button
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                  className="px-8 py-4 border border-white text-white hover:bg-white hover:text-stone-800 transition-all duration-500"
                >
                  <span className="font-light tracking-wider uppercase">
                    Browse Collections
                  </span>
                </motion.button>
              </Link>
            </div>
          </motion.div>
        </div>
      </section>
    </main>
  );
};

export default Contact;
