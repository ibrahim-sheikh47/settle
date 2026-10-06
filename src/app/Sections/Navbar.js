"use client";

import { motion } from "framer-motion";
import { Menu, X } from "lucide-react";
import Image from "next/image";
import { useState } from "react";

export default function Navbar({ isLoaded, hideLinks = false }) {
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  return (
    <>
      <motion.nav
        initial={{ opacity: 0 }}
        animate={{ opacity: isLoaded ? 1 : 0 }}
        transition={{ duration: 0.6, ease: "easeOut" }}
        className="fixed top-0 left-0 w-full z-50 h-16 px-5 bg-[#f5f5f5] m-0 flex items-center"
      >
        <div className="hidden lg:flex items-center justify-between w-full space-x-8 text-[#090909] font-medium text-black">
          {/* <Image
            src="/logoWtextBlack.webp"
            alt="Logo"
            width={160} // same as w-40 (40 * 4 = 160px)
            height={60} // adjust as needed
            className="object-contain"
          /> */}
          LOGO HERE
          {!hideLinks && (
            <>
              <a
                onClick={(e) => {
                  e.preventDefault();
                  document.querySelector("#about-us")?.scrollIntoView({
                    behavior: "smooth",
                  });
                }}
                className="hover:text-gray-800 transition-colors cursor-pointer"
              >
                About us
              </a>
              <a
                onClick={(e) => {
                  e.preventDefault();
                  document.querySelector("#projects")?.scrollIntoView({
                    behavior: "smooth",
                  });
                }}
                className="hover:text-gray-800 transition-colors cursor-pointer"
              >
                Projects
              </a>

              <a
                onClick={(e) => {
                  e.preventDefault();
                  document.querySelector("#services")?.scrollIntoView({
                    behavior: "smooth",
                  });
                }}
                className="hover:text-gray-800 transition-colors cursor-pointer"
              >
                Services
              </a>

              <a
                onClick={(e) => {
                  e.preventDefault();
                  document.querySelector("#contact")?.scrollIntoView({
                    behavior: "smooth",
                  });
                }}
                className="hover:text-gray-800 transition-colors cursor-pointer"
              >
                Contact
              </a>
            </>
          )}
        </div>

        <div className="flex items-center justify-between w-full lg:hidden">
          <Image
            src="/logoWtextBlack.webp"
            alt="Logo"
            width={130} // same as w-40 (40 * 4 = 160px)
            height={50} // adjust as needed
            className="object-contain -ml-5"
          />

          {!hideLinks && (
            <button
              onClick={() => setIsMenuOpen(!isMenuOpen)}
              className="lg:hidden text-black"
              aria-label={isMenuOpen ? "Close menu" : "Open menu"}
              suppressHydrationWarning={true}
            >
              {isMenuOpen ? <X size={24} /> : <Menu size={24} />}
            </button>
          )}
        </div>
      </motion.nav>

      {/* Mobile Menu */}
      {isMenuOpen && !hideLinks && (
        <motion.div
          initial={{ opacity: 0, height: 0 }}
          animate={{ opacity: 1, height: "auto" }}
          exit={{ opacity: 0, height: 0 }}
          className="lg:hidden bg-black/90 text-white p-6 mt-16 transition-opacity duration-300 ease-in-out"
        >
          <div className="flex flex-col space-y-6">
            <a
              onClick={(e) => {
                e.preventDefault();
                document.querySelector("#about-us")?.scrollIntoView({
                  behavior: "smooth",
                });
              }}
              className="hover:text-gray-800 transition-colors cursor-pointer"
            >
              About us
            </a>
            <a
              onClick={(e) => {
                e.preventDefault();
                document.querySelector("#projects")?.scrollIntoView({
                  behavior: "smooth",
                });
              }}
              className="hover:text-gray-800 transition-colors cursor-pointer"
            >
              Projects
            </a>

            <a
              onClick={(e) => {
                e.preventDefault();
                document.querySelector("#services")?.scrollIntoView({
                  behavior: "smooth",
                });
              }}
              className="hover:text-gray-800 transition-colors cursor-pointer"
            >
              Services
            </a>

            <a
              onClick={(e) => {
                e.preventDefault();
                document.querySelector("#contact")?.scrollIntoView({
                  behavior: "smooth",
                });
              }}
              className="hover:text-gray-800 transition-colors cursor-pointer"
            >
              Contact
            </a>
          </div>
        </motion.div>
      )}
    </>
  );
}
