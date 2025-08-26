"use client";

import { motion, useScroll, useTransform } from "framer-motion";
import { useState, useRef, useEffect } from "react";
import { MessageSquare, StepForward } from "lucide-react";

export default function Section11() {
  const [isLoaded, setIsLoaded] = useState(false);
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    message: "",
  });

  const ref = useRef(null);

  // Track scroll progress for this section
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start start", "end start"],
  });

  // Scale width from 100% to 80% as we scroll out
  const scaleX = useTransform(scrollYProgress, [0, 1], [1, 0.9]);

  // Trigger loading state after component mounts
  useEffect(() => {
    const timer = setTimeout(() => {
      setIsLoaded(true);
    }, 100);

    return () => clearTimeout(timer);
  }, []);

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    console.log("Form submitted:", formData);
  };

  return (
    <motion.div
      ref={ref}
      style={{ scaleX }}
      className="origin-center relative min-h-screen overflow-hidden bg-black rounded-3xl mx-1 sm:mx-2 mt-8 sm:mt-16 pt-12 sm:pt-20"
    >
      {/* Video Background */}
      <motion.video
        aria-hidden="true"
        role="presentation"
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

      {/* Dark Overlay */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: isLoaded ? 1 : 0 }}
        transition={{ duration: 0.6, ease: "easeOut" }}
        className="absolute inset-0 bg-black/60"
      />

      <div className="relative z-10 min-h-screen flex flex-col">
        {/* Main Content */}
        <div className="flex-1 flex items-center justify-center px-4 sm:px-6 lg:px-12 py-12 sm:py-20">
          <div className="max-w-[90rem] mx-auto w-full">
            <div className="grid lg:grid-cols-2 gap-8 sm:gap-12 lg:gap-16 items-start">
              {/* Left Side - Contact Form */}
              <motion.div
                initial={{ opacity: 0, x: -50 }}
                animate={{ opacity: isLoaded ? 1 : 0, x: isLoaded ? 0 : -50 }}
                transition={{ duration: 0.8, delay: 0.2, ease: "easeOut" }}
                className="bg-white rounded-2xl sm:rounded-3xl p-6 sm:p-8 shadow-2xl w-full max-w-[500px] mx-auto lg:mx-0 h-auto lg:h-[550px] flex flex-col order-2 lg:order-1"
              >
                {/* Brand */}
                <div className="mb-4 sm:mb-6">
                  <h3 className="text-sm sm:text-base font-bold text-[#090909] mb-2">
                    settle
                  </h3>
                  <h2 className="text-2xl sm:text-3xl font-bold text-[#090909]">
                    Have a project{" "}
                    <span className="text-[#737373]">in mind?</span>
                  </h2>
                </div>

                {/* Contact Form */}
                <form
                  onSubmit={handleSubmit}
                  className="space-y-4 flex-1 flex flex-col"
                >
                  <div>
                    <label
                      htmlFor="name"
                      className="block text-sm font-medium text-gray-700 mb-2"
                    >
                      Your name*
                    </label>
                    <input
                      type="text"
                      id="name"
                      name="name"
                      value={formData.name}
                      onChange={handleInputChange}
                      placeholder="John Doe"
                      className="w-full px-4 py-3 bg-gray-50 border-0 rounded-xl text-gray-900 placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-gray-200"
                      required
                      suppressHydrationWarning
                    />
                  </div>

                  <div>
                    <label
                      htmlFor="email"
                      className="block text-sm font-medium text-gray-700 mb-2"
                    >
                      E-mail*
                    </label>
                    <input
                      type="email"
                      id="email"
                      name="email"
                      value={formData.email}
                      onChange={handleInputChange}
                      placeholder="hello@site.com"
                      className="w-full px-4 py-3 bg-gray-50 border-0 rounded-xl text-gray-900 placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-gray-200"
                      required
                      suppressHydrationWarning={true}
                    />
                  </div>

                  <div>
                    <label
                      htmlFor="message"
                      className="block text-sm font-medium text-gray-700 mb-2"
                    >
                      Message
                    </label>
                    <textarea
                      id="message"
                      name="message"
                      value={formData.message}
                      onChange={handleInputChange}
                      placeholder="Your message"
                      rows={3}
                      className="w-full px-4 py-3 bg-gray-50 border-0 rounded-xl text-gray-900 placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-gray-200 resize-none"
                    />
                  </div>

                  <button
                    suppressHydrationWarning={true}
                    type="submit"
                    className="w-full cursor-pointer bg-black text-white py-4 rounded-full font-medium hover:bg-gray-800 transition-colors duration-200 mt-auto"
                  >
                    Send Message
                  </button>
                </form>

                {/* Terms */}
                <p className="text-xs text-gray-500 mt-4 text-center">
                  By submitting, you agree to our{" "}
                  <a href="#" className="underline hover:no-underline">
                    Terms
                  </a>{" "}
                  and{" "}
                  <a href="#" className="underline hover:no-underline">
                    Privacy Policy
                  </a>
                  .
                </p>
              </motion.div>

              {/* Right Side - Content */}
              <div className="space-y-6 sm:space-y-8 order-1 lg:order-2">
                {/* Main Title */}
                <motion.div
                  initial={{ opacity: 0, y: 50 }}
                  animate={{ opacity: isLoaded ? 1 : 0, y: isLoaded ? 0 : 50 }}
                  transition={{ duration: 0.8, delay: 0.3, ease: "easeOut" }}
                  className="text-center lg:text-left"
                >
                  <h1 className="text-4xl sm:text-5xl md:text-6xl lg:text-9xl font-bold text-white leading-none mb-4 sm:mb-6">
                    Let's talk.
                  </h1>
                  <p className="text-white text-base sm:text-lg lg:text-3xl">
                    Tell us about your project{" "}
                    <span className="opacity-60">
                      —whether <br /> it's a website, SEO, or marketing.
                    </span>
                  </p>
                </motion.div>

                <div className="my-12 sm:my-16 lg:my-20 border-t border-white opacity-30"></div>

                {/* Feature Boxes */}
                <motion.div
                  initial={{ opacity: 0, y: 30 }}
                  animate={{ opacity: isLoaded ? 1 : 0, y: isLoaded ? 0 : 30 }}
                  transition={{ duration: 0.6, delay: 0.5, ease: "easeOut" }}
                  className="grid grid-cols-1 md:grid-cols-2 gap-6"
                >
                  {/* Quick Response */}
                  <div className="space-y-3 text-center md:text-left">
                    <div className="flex items-center justify-center md:justify-start space-x-3">
                      <MessageSquare className="w-5 h-5 sm:w-6 sm:h-6 text-white" />
                      <h3 className="text-white font-semibold text-base sm:text-lg">
                        Quick response.
                      </h3>
                    </div>
                    <p className="text-white text-sm opacity-60">
                      If you're ready to create and collaborate, <br /> we'd
                      love to hear from you.
                    </p>
                  </div>

                  {/* Clear Next Steps */}
                  <div className="space-y-3 text-center md:text-left">
                    <div className="flex items-center justify-center md:justify-start space-x-3">
                      <StepForward className="w-5 h-5 sm:w-6 sm:h-6 text-white" />
                      <h3 className="text-white font-semibold text-base sm:text-lg">
                        Clear next steps.
                      </h3>
                    </div>
                    <p className="text-white text-sm opacity-60">
                      After the consultation, we'll provide you <br /> with a
                      detailed plan and timeline.
                    </p>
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
          className="p-4 sm:p-6 lg:p-8"
        >
          <div className="flex flex-col lg:flex-row justify-between items-center space-y-4 lg:space-y-0">
            <div className="text-white text-sm">
              © 2025 settle<span className="text-xs"></span>
            </div>
          </div>
        </motion.footer>
      </div>
    </motion.div>
  );
}
