"use client";

import React from "react";
import { motion } from "framer-motion";

const SplashText = ({ text = "settle" }) => {
  const containerVariants = {
    hidden: {},
    visible: {
      transition: {
        staggerChildren: 0.08, // fast
      },
    },
  };

  const letterVariants = {
    hidden: {
      y: "100vh", // from bottom of screen
      opacity: 0,
    },
    visible: {
      y: 0,
      opacity: 1,
      transition: {
        duration: 0.9,
        ease: "easeOut",
      },
    },
  };

  return (
    <motion.div
      className="flex justify-center items-center h-screen text-7xl font-bold text-black bg-white"
      variants={containerVariants}
      initial="hidden"
      animate="visible"
    >
      {text.split("").map((letter, index) => (
        <motion.span
          key={index}
          variants={letterVariants}
          className="inline-block"
        >
          {letter}
        </motion.span>
      ))}
    </motion.div>
  );
};

export default SplashText;
