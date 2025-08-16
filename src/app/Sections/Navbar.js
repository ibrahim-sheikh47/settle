"use client";

import { motion } from "framer-motion";
import { Menu, X } from "lucide-react";
import { useState } from "react";

export default function Navbar({ isLoaded }) {
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  return (
    <>
      <motion.nav
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: isLoaded ? 1 : 0, y: isLoaded ? 0 : -20 }}
        transition={{ duration: 0.6, ease: "easeOut" }}
        className="fixed top-0 left-0 w-full z-50 h-16 px-5 bg-[#f5f5f5] m-0 flex items-center"
      >
        <div className="hidden lg:flex items-center justify-between w-full space-x-8 text-[#090909] font-medium">
          <img
            className="w-40 object-contain"
            src="./logoWtextBlack.png"
            alt=""
          />
          <a href="#" className="hover:text-gray-800 transition-colors">
            Studio
          </a>
          <a href="#" className="hover:text-gray-800 transition-colors">
            Projects
          </a>
          <a href="#" className="hover:text-gray-800 transition-colors">
            Blog
          </a>
          <a href="#" className="hover:text-gray-800 transition-colors">
            Contact
          </a>
        </div>

        <button
          onClick={() => setIsMenuOpen(!isMenuOpen)}
          className="lg:hidden text-black"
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
    </>
  );
}
