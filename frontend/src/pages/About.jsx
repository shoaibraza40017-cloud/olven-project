import React from "react";
import { assets } from "../assets/assets";
import { FaLeaf, FaGem, FaLightbulb, FaQuoteRight, FaHeart, FaStar } from "react-icons/fa";
import { Link } from "react-router-dom";
import { FaArrowRightLong } from "react-icons/fa6";
import { motion } from "framer-motion";

const About = () => {
  // Animation variants
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.2,
        delayChildren: 0.3
      }
    }
  };

  const itemVariants = {
    hidden: { y: 30, opacity: 0 },
    visible: {
      y: 0,
      opacity: 1,
      transition: {
        type: "spring",
        stiffness: 100,
        damping: 12
      }
    }
  };

  const heroTextVariants = {
    hidden: { opacity: 0, y: 50 },
    visible: {
      opacity: 1,
      y: 0,
      transition: {
        type: "spring",
        stiffness: 100,
        damping: 20,
        delay: 0.2
      }
    }
  };

  const imageVariants = {
    hidden: { scale: 0.8, opacity: 0 },
    visible: {
      scale: 1,
      opacity: 1,
      transition: {
        type: "spring",
        stiffness: 100,
        damping: 15
      }
    }
  };

  const founderVariants = {
    hidden: { scale: 0.9, opacity: 0 },
    visible: {
      scale: 1,
      opacity: 1,
      transition: {
        type: "spring",
        stiffness: 200,
        damping: 20
      }
    }
  };

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      className="bg-gradient-to-b from-gray-50 to-white text-gray-900 pt-16 sm:pt-20 overflow-hidden"
    >
      {/* Hero Section */}
      <motion.section
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        className="relative min-h-[50vh] sm:min-h-[60vh] flex items-center justify-center bg-cover bg-center"
        style={{ backgroundImage: `url(${assets.about_img_neww})` }}
      >
        {/* Animated Overlay */}
        <motion.div 
          initial={{ opacity: 0 }}
          animate={{ opacity: 0.6 }}
          transition={{ duration: 1 }}
          className="absolute inset-0 bg-gradient-to-r from-black/70 to-black/50"
        ></motion.div>
        
        {/* Floating Elements */}
        <motion.div
          animate={{
            y: [0, 20, 0],
            rotate: [0, 5, -5, 0],
          }}
          transition={{
            duration: 6,
            repeat: Infinity,
            ease: "easeInOut"
          }}
          className="absolute top-20 left-10 text-white/10 text-6xl hidden sm:block"
        >
          <FaStar />
        </motion.div>

        <motion.div
          animate={{
            y: [0, -20, 0],
            rotate: [0, -5, 5, 0],
          }}
          transition={{
            duration: 7,
            repeat: Infinity,
            ease: "easeInOut"
          }}
          className="absolute bottom-20 right-10 text-white/10 text-6xl hidden sm:block"
        >
          <FaHeart />
        </motion.div>

        {/* Hero Content */}
        <motion.div 
          variants={heroTextVariants}
          initial="hidden"
          animate="visible"
          className="relative z-10 text-center text-white px-4 sm:px-6 max-w-4xl mx-auto"
        >
          <motion.h1 
            className="text-2xl sm:text-4xl md:text-5xl lg:text-6xl font-bold leading-tight"
          >
            Crafted with Passion, 
            <motion.span 
              animate={{ 
                textShadow: ["0 0 10px rgba(255,255,255,0.5)", "0 0 20px rgba(255,255,255,0.8)", "0 0 10px rgba(255,255,255,0.5)"]
              }}
              transition={{ duration: 2, repeat: Infinity }}
              className="block text-pink-300"
            >
              Worn with Confidence
            </motion.span>
          </motion.h1>
          
          <motion.p 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.5 }}
            className="mt-3 sm:mt-4 text-sm sm:text-lg md:text-xl text-gray-200"
          >
            Dudedice blends craftsmanship, culture, and confidence into every stitch.
          </motion.p>

          {/* Animated Scroll Indicator */}
          <motion.div
            animate={{ y: [0, 10, 0] }}
            transition={{ duration: 1.5, repeat: Infinity }}
            className="absolute bottom-[-100px] left-1/2 transform -translate-x-1/2 hidden sm:block"
          >
            <div className="w-6 h-10 border-2 border-white rounded-full flex justify-center">
              <div className="w-1 h-2 bg-white rounded-full mt-2"></div>
            </div>
          </motion.div>
        </motion.div>
      </motion.section>

      {/* About Story Section */}
      <motion.section
        variants={containerVariants}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, margin: "-100px" }}
        className="max-w-7xl mx-auto py-12 sm:py-16 md:py-20 px-4 sm:px-6"
      >
        <motion.h2 
          variants={itemVariants}
          className="text-2xl sm:text-3xl md:text-4xl font-bold text-center mb-8 sm:mb-12 relative inline-block w-full"
        >
          <span className="relative">
            Our Story
            <motion.span
              initial={{ width: 0 }}
              whileInView={{ width: "100%" }}
              transition={{ duration: 0.8, delay: 0.3 }}
              className="absolute -bottom-2 left-0 h-1 bg-pink-600"
            />
          </span>
        </motion.h2>

        <div className="flex flex-col md:flex-row gap-6 sm:gap-8 items-center">
          {/* Image with overlay animation */}
          <motion.div 
            variants={imageVariants}
            className="w-full md:w-1/2 relative group"
          >
            <div className="relative overflow-hidden rounded-xl sm:rounded-2xl shadow-xl">
              <motion.img
                whileHover={{ scale: 1.05 }}
                transition={{ duration: 0.6 }}
                src={assets.rack_images}
                alt="Our Journey"
                className="w-full h-[250px] sm:h-[350px] md:h-[400px] object-cover"
              />
              
              {/* Overlay on hover */}
              <motion.div
                initial={{ opacity: 0 }}
                whileHover={{ opacity: 0.3 }}
                className="absolute inset-0 bg-black"
              />
            </div>

            {/* Floating badge */}
            <motion.div
              initial={{ x: -50, opacity: 0 }}
              whileInView={{ x: 0, opacity: 1 }}
              transition={{ delay: 0.5 }}
              className="absolute -top-4 -left-4 bg-pink-600 text-white p-2 sm:p-3 rounded-full shadow-lg"
            >
              <FaGem className="text-sm sm:text-base" />
            </motion.div>
          </motion.div>

          {/* Text content */}
          <motion.div 
            variants={itemVariants}
            className="w-full md:w-1/2 space-y-4 sm:space-y-6"
          >
            <motion.p 
              variants={itemVariants}
              className="text-base sm:text-lg leading-relaxed text-gray-700"
            >
              Born out of a passion for individuality and premium craftsmanship, 
              <span className="font-bold text-pink-600"> Dudedice </span> 
              started with a vision: to offer men clothing that speaks power, polish, and personality.
            </motion.p>

            <motion.p 
              variants={itemVariants}
              className="text-base sm:text-lg leading-relaxed text-gray-700"
            >
              As a self-manufacturing brand, we ensure complete control over quality, design, and detail.
              Every collection we launch is an evolution—of bold style, meticulous tailoring, and a commitment 
              to delivering luxury that's authentic and wearable.
            </motion.p>

            {/* Stats with animations */}
            <motion.div 
              variants={itemVariants}
              className="grid grid-cols-2 sm:grid-cols-3 gap-4 mt-6"
            >
              {[
                { number: "1000+", label: "Happy Customers" },
                { number: "50+", label: "Unique Designs" },
                { number: "100%", label: "Quality Assured" },
              ].map((stat, index) => (
                <motion.div
                  key={index}
                  whileHover={{ scale: 1.05 }}
                  className="text-center p-3 bg-gray-50 rounded-lg"
                >
                  <motion.span
                    initial={{ opacity: 0, y: 10 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.2 + index * 0.1 }}
                    className="block text-lg sm:text-xl font-bold text-pink-600"
                  >
                    {stat.number}
                  </motion.span>
                  <span className="text-xs sm:text-sm text-gray-600">{stat.label}</span>
                </motion.div>
              ))}
            </motion.div>
          </motion.div>
        </div>
      </motion.section>

      {/* Founder's Message */}
      <motion.section
        variants={containerVariants}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true }}
        className="bg-gradient-to-r from-pink-50 to-white py-12 sm:py-16 md:py-20"
      >
        <div className="max-w-4xl mx-auto text-center px-4 sm:px-6">
          {/* Founder Image with animation */}
          <motion.div 
            variants={founderVariants}
            className="relative inline-block"
          >
            <div className="relative">
              <motion.img
                whileHover={{ scale: 1.1 }}
                src={assets.banner_image1}
                alt="Founder"
                className="w-20 h-20 sm:w-24 sm:h-24 md:w-28 md:h-28 mx-auto rounded-full border-4 border-white shadow-xl"
              />
              
              {/* Animated rings */}
              <motion.div
                animate={{ scale: [1, 1.2, 1], opacity: [0.5, 0, 0.5] }}
                transition={{ duration: 2, repeat: Infinity }}
                className="absolute inset-0 rounded-full border-2 border-pink-600"
              />
            </div>

            {/* Quote icon */}
            <motion.div
              animate={{ rotate: [0, 10, -10, 0] }}
              transition={{ duration: 4, repeat: Infinity }}
              className="absolute -top-2 -right-2 bg-pink-600 text-white p-2 rounded-full shadow-lg"
            >
              <FaQuoteRight className="text-xs sm:text-sm" />
            </motion.div>
          </motion.div>

          <motion.h3 
            variants={itemVariants}
            className="text-xl sm:text-2xl md:text-3xl font-semibold mt-6 mb-4"
          >
            A Note from Our Founder
          </motion.h3>

          <motion.div 
            variants={itemVariants}
            className="relative"
          >
            {/* Animated quotation marks */}
            <motion.span
              animate={{ opacity: [0.3, 0.8, 0.3] }}
              transition={{ duration: 2, repeat: Infinity }}
              className="absolute -top-4 -left-4 text-4xl sm:text-6xl text-pink-300"
            >
              "
            </motion.span>

            <p className="text-base sm:text-lg md:text-xl italic text-gray-700 px-4 sm:px-8 leading-relaxed">
              "I started Dudedice to create not just clothes, but a lifestyle—a way for men to show up every day 
              with purpose and pride. What you wear should make a statement, and ours says: refined, fearless, 
              and unapologetically you."
            </p>

            <motion.span
              animate={{ opacity: [0.3, 0.8, 0.3] }}
              transition={{ duration: 2, repeat: Infinity }}
              className="absolute -bottom-4 -right-4 text-4xl sm:text-6xl text-pink-300"
            >
              "
            </motion.span>
          </motion.div>

          <motion.p 
            variants={itemVariants}
            className="mt-6 font-semibold text-gray-800"
          >
            — Arif Qalbi
          </motion.p>

          {/* Signature line animation */}
          <motion.div
            initial={{ width: 0 }}
            whileInView={{ width: "100px" }}
            transition={{ duration: 1, delay: 0.5 }}
            className="h-0.5 bg-pink-600 mx-auto mt-4"
          />
        </div>
      </motion.section>

      {/* Values Section - Added for completeness */}
      <motion.section
        variants={containerVariants}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true }}
        className="max-w-7xl mx-auto py-12 sm:py-16 px-4 sm:px-6"
      >
        <motion.h2 
          variants={itemVariants}
          className="text-2xl sm:text-3xl md:text-4xl font-bold text-center mb-8 sm:mb-12"
        >
          Our Core Values
        </motion.h2>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-6">
          {[
            {
              icon: FaGem,
              title: "Premium Quality",
              description: "We never compromise on the quality of materials or craftsmanship."
            },
            {
              icon: FaLeaf,
              title: "Sustainable Practices",
              description: "Committed to ethical manufacturing and sustainable fashion."
            },
            {
              icon: FaLightbulb,
              title: "Innovative Design",
              description: "Constantly evolving our designs to stay ahead of trends."
            }
          ].map((value, index) => (
            <motion.div
              key={index}
              variants={itemVariants}
              whileHover={{ y: -10, boxShadow: "0 20px 30px -10px rgba(0,0,0,0.2)" }}
              className="bg-white p-6 sm:p-8 rounded-xl shadow-lg text-center group"
            >
              <motion.div
                whileHover={{ scale: 1.2, rotate: 360 }}
                transition={{ duration: 0.6 }}
                className="w-16 h-16 mx-auto bg-pink-100 rounded-full flex items-center justify-center mb-4 group-hover:bg-pink-600 transition-colors"
              >
                <value.icon className="text-2xl text-pink-600 group-hover:text-white transition-colors" />
              </motion.div>
              
              <h3 className="text-lg sm:text-xl font-semibold mb-2">{value.title}</h3>
              <p className="text-sm sm:text-base text-gray-600">{value.description}</p>
            </motion.div>
          ))}
        </div>
      </motion.section>

      {/* Call to Action */}
      <motion.section
        initial={{ opacity: 0, y: 50 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8 }}
        viewport={{ once: true }}
        className="bg-black text-white py-12 sm:py-16"
      >
        <div className="max-w-4xl mx-auto text-center px-4 sm:px-6">
          <motion.h2 
            animate={{ scale: [1, 1.05, 1] }}
            transition={{ duration: 2, repeat: Infinity }}
            className="text-2xl sm:text-3xl md:text-4xl font-bold mb-4"
          >
            Ready to Elevate Your Style?
          </motion.h2>
          
          <p className="text-sm sm:text-base md:text-lg text-gray-300 mb-6 sm:mb-8">
            Explore our collection and find your perfect fit.
          </p>

          <motion.div
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
          >
            <Link
              to="/collection"
              className="inline-flex items-center gap-2 bg-pink-600 text-white px-6 sm:px-8 py-3 sm:py-4 rounded-full text-sm sm:text-base font-semibold hover:bg-pink-700 transition-colors"
            >
              Shop Now
              <FaArrowRightLong className="text-sm sm:text-base" />
            </Link>
          </motion.div>
        </div>
      </motion.section>

      <style jsx>{`
        @keyframes float {
          0%, 100% { transform: translateY(0px); }
          50% { transform: translateY(-20px); }
        }
        
        .animate-float {
          animation: float 6s ease-in-out infinite;
        }
      `}</style>
    </motion.div>
  );
};

export default About;