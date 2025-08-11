"use client";

import { motion, useScroll, useTransform } from "framer-motion";
import { Menu, X } from "lucide-react";
import { useState, useRef, useEffect } from "react";

export default function Section1() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [isLoaded, setIsLoaded] = useState(false);

  const ref = useRef(null);

  // Track scroll progress for this section
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start start", "end start"], // from top to leaving screen
  });

  // Scale width from 100% to 80% as we scroll out
  const scaleX = useTransform(scrollYProgress, [0, 1], [1, 0.9]);

  // Trigger loading state after component mounts
  useEffect(() => {
    const timer = setTimeout(() => {
      setIsLoaded(true);
    }, 100); // Small delay to ensure everything is mounted

    return () => clearTimeout(timer);
  }, []);

  return (
    <motion.div
      ref={ref}
      style={{ scaleX }}
      className="origin-center relative min-h-screen overflow-hidden bg-black rounded-3xl m-3"
    >
      {/* Video Background - Synchronized with content */}
      <motion.video
        initial={{ opacity: 0 }}
        animate={{ opacity: isLoaded ? 0.8 : 0 }}
        transition={{ duration: 0.6, ease: "easeOut" }}
        autoPlay
        muted
        loop
        playsInline
        className="absolute inset-0 w-full h-full object-cover"
      >
        <source src="/placeholder.mp4" type="video/mp4" />
        Your browser does not support the video tag.
      </motion.video>

      {/* Dark Overlay - Synchronized */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: isLoaded ? 1 : 0 }}
        transition={{ duration: 0.6, ease: "easeOut" }}
        className="absolute inset-0 bg-black/40"
      />

      {/* Content */}
      <div className="relative z-10 min-h-screen flex flex-col">
        {/* Navigation */}
        <motion.nav
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: isLoaded ? 1 : 0, y: isLoaded ? 0 : -20 }}
          transition={{ duration: 0.6, ease: "easeOut" }}
          className="flex items-center justify-between p-6 lg:p-8"
        >
          <div className="text-white text-xl font-bold">
            Settle<span className="text-sm align-super">®</span>
          </div>
          <div className="hidden lg:flex items-center space-x-8 text-white">
            <a href="#" className="hover:text-gray-300 transition-colors">
              Studio
            </a>
            <a href="#" className="hover:text-gray-300 transition-colors">
              Projects
            </a>
            <a href="#" className="hover:text-gray-300 transition-colors">
              Blog
            </a>
            <a href="#" className="hover:text-gray-300 transition-colors">
              Contact
            </a>
          </div>

          <button
            onClick={() => setIsMenuOpen(!isMenuOpen)}
            className="lg:hidden text-white"
          >
            {isMenuOpen ? <X size={24} /> : <Menu size={24} />}
          </button>
        </motion.nav>

        {/* Mobile Menu */}
        {isMenuOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
            className="lg:hidden bg-black/90 text-white p-6"
          >
            <div className="flex flex-col space-y-4">
              <a href="#" className="hover:text-gray-300 transition-colors">
                Studio
              </a>
              <a href="#" className="hover:text-gray-300 transition-colors">
                Projects
              </a>
              <a href="#" className="hover:text-gray-300 transition-colors">
                Blog
              </a>
              <a href="#" className="hover:text-gray-300 transition-colors">
                Contact
              </a>
            </div>
          </motion.div>
        )}

        {/* Main Content */}
        <div className="flex-1 flex items-center justify-center px-6 lg:px-8">
          <div className="w-full max-w-[100rem] mx-auto">
            <div className="grid lg:grid-cols-2 gap-12 items-center">
              {/* Left Side - Hero */}
              <div className="space-y-8">
                {/* Decorative Plus */}
                <motion.div
                  initial={{ opacity: 0, scale: 0 }}
                  animate={{
                    opacity: isLoaded ? 1 : 0,
                    scale: isLoaded ? 1 : 0,
                  }}
                  transition={{ duration: 0.6, delay: 0.1, ease: "easeOut" }}
                  className="text-white text-2xl"
                >
                  +
                </motion.div>

                {/* Main Title */}
                <motion.div
                  initial={{ opacity: 0, y: 50 }}
                  animate={{ opacity: isLoaded ? 1 : 0, y: isLoaded ? 0 : 50 }}
                  transition={{ duration: 0.8, delay: 0.2, ease: "easeOut" }}
                  className="space-y-4"
                >
                  <h1 className="text-6xl lg:text-[250px] font-bold text-white leading-none">
                    Settle
                    <span className="text-4xl lg:text-9xl align-super">®</span>
                  </h1>
                  {/* <h2 className="text-4xl lg:text-6xl font-bold text-white text-right mr-16">
                    Studio
                  </h2> */}
                </motion.div>

                {/* Tagline */}
                <motion.p
                  initial={{ opacity: 0, y: 30 }}
                  animate={{ opacity: isLoaded ? 1 : 0, y: isLoaded ? 0 : 30 }}
                  transition={{ duration: 0.6, delay: 0.4, ease: "easeOut" }}
                  className="text-white text-lg lg:text-xl max-w-lg leading-relaxed"
                >
                  Building brands, creatively! Marketing That Moves People—And
                  Metrics
                </motion.p>

                {/* Decorative Plus */}
                <motion.div
                  initial={{ opacity: 0, scale: 0 }}
                  animate={{
                    opacity: isLoaded ? 1 : 0,
                    scale: isLoaded ? 1 : 0,
                  }}
                  transition={{ duration: 0.6, delay: 0.5, ease: "easeOut" }}
                  className="text-white text-2xl"
                >
                  +
                </motion.div>
              </div>

              {/* Right Side - Services & Team */}
              <div className="space-y-8">
                {/* Decorative Plus */}
                <motion.div
                  initial={{ opacity: 0, scale: 0 }}
                  animate={{
                    opacity: isLoaded ? 1 : 0,
                    scale: isLoaded ? 1 : 0,
                  }}
                  transition={{ duration: 0.6, delay: 0.1, ease: "easeOut" }}
                  className="text-white text-2xl text-right"
                >
                  +
                </motion.div>

                {/* Services List */}
                <motion.div
                  initial={{ opacity: 0, x: 50 }}
                  animate={{ opacity: isLoaded ? 1 : 0, x: isLoaded ? 0 : 50 }}
                  transition={{ duration: 0.8, delay: 0.3, ease: "easeOut" }}
                  className="space-y-4 text-right"
                >
                  <div className="text-white text-xl lg:text-2xl font-medium">
                    Branding and Visual Identity
                  </div>
                  <div className="text-white text-xl lg:text-2xl font-medium">
                    Social Media Marketing
                  </div>
                  <div className="text-white text-xl lg:text-2xl font-medium">
                    Content Creation
                  </div>
                  <div className="text-white text-xl lg:text-2xl font-medium">
                    Growth Marketing & Community Building
                  </div>
                </motion.div>

                {/* Decorative Plus */}
                <motion.div
                  initial={{ opacity: 0, scale: 0 }}
                  animate={{
                    opacity: isLoaded ? 1 : 0,
                    scale: isLoaded ? 1 : 0,
                  }}
                  transition={{ duration: 0.6, delay: 0.6, ease: "easeOut" }}
                  className="text-white text-2xl text-right"
                >
                  +
                </motion.div>

                {/* Team Member Card */}
                <motion.div
                  initial={{ opacity: 0, y: 50 }}
                  animate={{ opacity: isLoaded ? 1 : 0, y: isLoaded ? 0 : 50 }}
                  transition={{ duration: 0.6, delay: 0.7, ease: "easeOut" }}
                  className="flex justify-end"
                >
                  <div className="bg-white/90 backdrop-blur-sm rounded-2xl p-6 max-w-sm">
                    <div className="flex items-center space-x-4">
                      {/* <img
                        src="/placeholder.svg?height=80&width=80"
                        alt="Founder & CEO"
                        className="w-20 h-20 rounded-xl object-cover"
                      /> */}
                      <div className="flex-1">
                        <div className="text-sm text-gray-600 mb-1">
                          Founder & CEO of Settle
                        </div>

                        <div className="text-lg font-bold text-[#090909] mb-3">
                          Abdullah Zafar
                        </div>
                        <button className="bg-black cursor-pointer text-white px-4 py-2 rounded-full text-sm font-medium hover:bg-gray-800 transition-colors flex items-center space-x-2">
                          <span>{"Let's talk"}</span>
                          <div className="w-2 h-2 bg-green-400 rounded-full"></div>
                        </button>
                      </div>
                    </div>
                  </div>
                </motion.div>
              </div>
            </div>
          </div>
        </div>

        {/* Footer */}
        <motion.footer
          initial={{ opacity: 0 }}
          animate={{ opacity: isLoaded ? 1 : 0 }}
          transition={{ duration: 0.6, delay: 0.8, ease: "easeOut" }}
          className="p-6 lg:p-8"
        >
          <div className="flex flex-col lg:flex-row justify-between items-center space-y-4 lg:space-y-0">
            <div className="text-white text-sm">
              © 2025 Settle<span className="text-xs">®</span> Studio
            </div>
          </div>
        </motion.footer>
      </div>
    </motion.div>
  );
}
