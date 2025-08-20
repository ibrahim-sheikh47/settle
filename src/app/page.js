"use client";
import React, { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import Section1 from "./Sections/Section1";
import Section2 from "./Sections/Section2";
import Section3 from "./Sections/Section3";
import Section4 from "./Sections/Section4";
import Section5 from "./Sections/Section5";
import Section6 from "./Sections/Section6";
import Section7 from "./Sections/Section7";
import Section8 from "./Sections/Section8";
import Section9 from "./Sections/Section9";
import Navbar from "./Sections/Navbar";
import Section10 from "./Sections/Section10";
import Section11 from "./Sections/Section11";
import WhatsAppFloat from "./Sections/WhatsAppFloat"; // Import the WhatsApp component

// SplashText Component
const SplashText = ({ text = "settle", onFinish }) => {
  const containerVariants = {
    hidden: {},
    visible: {
      transition: {
        staggerChildren: 0.08,
      },
    },
  };

  const letterVariants = {
    hidden: { y: "100vh", opacity: 0 },
    visible: {
      y: 0,
      opacity: 1,
      transition: {
        duration: 0.9,
        ease: "easeOut",
      },
    },
  };
  const logoVariants = {
    hidden: {
      clipPath: "inset(0 100% 0 0)", // fully hidden from the right
      filter: "blur(10px)", // blurred
      opacity: 0,
    },
    visible: {
      clipPath: "inset(0 0% 0 0)", // fully revealed
      filter: "blur(0px)", // sharp
      opacity: 1,
      transition: { duration: 1.2, ease: "easeInOut" },
    },
  };

  useEffect(() => {
    const totalDuration = text.length * 0.08 * 1000 + 900;
    const timer = setTimeout(onFinish, totalDuration + 1000);
    return () => clearTimeout(timer);
  }, [text, onFinish]);

  return (
    <motion.div
      className="flex justify-center text-center items-center h-screen w-screen text-5xl font-bold text-white bg-[#090909]"
      variants={containerVariants}
      initial="hidden"
      animate="visible"
    >
      <motion.img
        src="./logo.png"
        alt="logo"
        className="w-24 h-24 overflow-hidden"
        variants={logoVariants}
      />

      {text.split("").map((letter, index) => (
        <motion.span
          key={index}
          variants={letterVariants}
          className="inline-block mb-2"
        >
          {letter}
        </motion.span>
      ))}
    </motion.div>
  );
};

// Main Website with Splash
const SettleWebsite = () => {
  const [showSplash, setShowSplash] = useState(true);
  const [isLoaded, setIsLoaded] = useState(false);

  // Always start at top when page reloads
  useEffect(() => {
    window.scrollTo({ top: 0, left: 0, behavior: "instant" });
  }, []);

  useEffect(() => {
    const timer = setTimeout(() => {
      setIsLoaded(true);
    }, 100); // Small delay to ensure everything is mounted

    return () => clearTimeout(timer);
  }, []);

  return (
    <div className="w-full overflow-x-hidden">
      <AnimatePresence>
        {showSplash && (
          <motion.div
            key="splash"
            initial={{ y: 0 }}
            exit={{ y: "-100%" }}
            transition={{ duration: 1, ease: "easeInOut" }}
            className="fixed inset-0 z-50 bg-[#090909] w-screen h-screen flex items-center justify-center"
          >
            <SplashText text="settle" onFinish={() => setShowSplash(false)} />
          </motion.div>
        )}
      </AnimatePresence>

      {/* WhatsApp Float Button - Always visible after splash */}
      <WhatsAppFloat />

      {/* Main content container */}
      <div className="w-full m-0">
        {!showSplash && <Navbar isLoaded={isLoaded} />}
        <section className="snap-start ">
          <Section1 />
        </section>

        {/* Remaining sections with snap scrolling */}
        <div className="snap-y snap-mandatory scroll-smooth w-full">
          <section className="snap-start">
            <Section2 />
          </section>
          <section id="projects" className="snap-start">
            <Section3 />
          </section>
          <section id="about-us" className="snap-start lg:mt-32 mt-10">
            <Section6 />
          </section>
          <section id="services" className="snap-start mx-2 lg:mt-32 mt-10">
            <Section5 />
          </section>
          <section className="snap-start lg:mt-32 mt-10">
            <Section4 />
          </section>
          <section className="snap-start lg:mt-32 mt-10">
            <Section7 />
          </section>
          <section className="snap-start lg:mt-32 mt-10">
            <Section8 />
          </section>
          <section className="snap-start lg:mt-32 mt-10">
            <Section9 />
          </section>
          <section className="snap-start lg:mt-32 mt-10">
            <Section10 />
          </section>
          <section className="snap-start ">
            <Section11 />
          </section>
        </div>
      </div>
    </div>
  );
};

export default SettleWebsite;
