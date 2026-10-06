"use client";
import React, { useEffect, useRef, useState } from "react";
import { motion } from "framer-motion";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import Navbar from "./Navbar";
import { PlusCircle, ChevronLeft, ChevronRight } from "lucide-react";
import Image from "next/image";
import Section11 from "./Section11";

if (typeof window !== "undefined") {
  gsap.registerPlugin(ScrollTrigger);
}

const ProjectPage = ({ projectData }) => {
  const heroRef = useRef(null);
  const imageRef = useRef(null);
  const contentRef = useRef(null);
  const featuresRef = useRef(null);
  const [active, setActive] = useState(0);
  const [isClient, setIsClient] = useState(false);
  const [isNavigating, setIsNavigating] = useState(false);

  // Track if we're on the client side
  useEffect(() => {
    setIsClient(true);
  }, []);

  // Carousel images - replace with actual different images
  const carouselImages = [
    projectData.image,
    projectData.image, // Replace with actual different image
    projectData.image, // Replace with actual different image
  ];

  useEffect(() => {
    if (!isClient) return;

    const ctx = gsap.context(() => {
      // Hero image parallax
      if (imageRef.current && heroRef.current) {
        gsap.to(imageRef.current, {
          yPercent: -50,
          ease: "none",
          scrollTrigger: {
            trigger: heroRef.current,
            start: "top bottom",
            end: "bottom top",
            scrub: true,
          },
        });
      }

      // Content fade-in
      if (contentRef.current) {
        gsap.fromTo(
          contentRef.current.children,
          { opacity: 0, y: 100 },
          {
            opacity: 1,
            y: 0,
            duration: 1,
            stagger: 0.2,
            ease: "power2.out",
            scrollTrigger: {
              trigger: contentRef.current,
              start: "top 80%",
              end: "bottom 20%",
            },
          },
        );
      }

      // Features animation
      if (featuresRef.current) {
        gsap.fromTo(
          featuresRef.current.children,
          { opacity: 0, scale: 0.8 },
          {
            opacity: 1,
            scale: 1,
            duration: 0.8,
            stagger: 0.15,
            ease: "back.out(1.7)",
            scrollTrigger: {
              trigger: featuresRef.current,
              start: "top 85%",
            },
          },
        );
      }
    });

    return () => ctx.revert();
  }, [isClient]);

  const details = [
    { label: "Year", value: projectData.year },
    { label: "Industry", value: projectData.category },
    { label: "Scope of work", value: "/ Branding / Web design" },
    { label: "Timeline", value: "12 weeks" },
  ];

  const containerRef = useRef(null);

  useEffect(() => {
    if (!isClient) return;

    const ctx = gsap.context(() => {
      if (containerRef.current) {
        gsap.fromTo(
          containerRef.current.children,
          { opacity: 0, y: 30 },
          {
            opacity: 1,
            y: 0,
            duration: 0.8,
            stagger: 0.2,
            ease: "power2.out",
            scrollTrigger: {
              trigger: containerRef.current,
              start: "top 80%",
            },
          },
        );
      }
    });
    return () => ctx.revert();
  }, [isClient]);

  // Auto-rotate carousel
  useEffect(() => {
    const interval = setInterval(() => {
      setActive((prev) => (prev + 1) % carouselImages.length);
    }, 4000);
    return () => clearInterval(interval);
  }, [carouselImages.length]);

  const getCardAnimationClass = (index) => {
    if (index === active) return "scale-100 opacity-100 z-20 translate-x-0";
    if (index === (active + 1) % carouselImages.length)
      return "translate-x-[40%] scale-95 opacity-60 z-10";
    if (index === (active - 1 + carouselImages.length) % carouselImages.length)
      return "translate-x-[-40%] scale-95 opacity-60 z-10";
    return "scale-90 opacity-0 translate-x-0";
  };

  // Helper function to get text indent based on screen size
  const getTextIndent = () => {
    if (!isClient) return "0";
    return window.innerWidth >= 1024 ? "3em" : "0";
  };

  // Page transition
  const pageVariants = {
    initial: { opacity: 0, y: 20 },
    animate: { opacity: 1, y: 0, transition: { duration: 0.8 } },
    exit: { opacity: 0, y: -20, transition: { duration: 0.5 } },
  };
  const handleBackClick = () => {
    if (isNavigating) return;

    setIsNavigating(true);

    setTimeout(() => {
      router.push("/");
    }, 100);
  };

  return (
    <>
      <motion.div
        variants={pageVariants}
        initial="initial"
        animate="animate"
        exit="exit"
      >
        {/* ✅ Navbar at the top */}
        <Navbar isLoaded={true} hideLinks={true} />

        <div className="mt-12 lg:mt-24 p-4 md:p-6 lg:p-8 max-w-[100rem] mx-auto">
          <motion.div
            className="mb-8 lg:ml-0 -ml-3"
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6 }}
          >
            <button
              onClick={handleBackClick}
              disabled={isNavigating}
              className={`group flex items-center gap-2 px-4 py-2 text-[#090909] hover:bg-white rounded-full transition-all duration-300 ${
                isNavigating ? "cursor-wait opacity-70" : "hover:scale-105"
              }`}
              suppressHydrationWarning={true}
            >
              <svg
                className="w-5 h-5 transition-transform duration-300 group-hover:-translate-x-1"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M15 19l-7-7 7-7"
                />
              </svg>
              <span className="font-medium">Back to Home</span>
            </button>
          </motion.div>
          <motion.p
            className="text-4xl sm:text-6xl md:text-8xl lg:text-[140px] font-[650] tracking-[-0.05em] cursor-default hover:text-[#74F5A1] break-words hyphens-auto"
            whileHover={{
              scale: 1.05,
              transition: { duration: 0.3 },
            }}
          >
            {projectData.title}
          </motion.p>

          <motion.div
            ref={contentRef}
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="text-[#090909] px-2 md:px-4 py-2 rounded-full flex flex-col lg:flex-row lg:items-start text-sm md:text-base lg:text-[16px] font-medium mt-10 md:mt-16 lg:mt-20 lg:justify-between space-y-6 lg:space-y-0"
          >
            <div className="flex items-center gap-2">
              <PlusCircle
                color="white"
                fill="black"
                className="w-5 h-5 lg:w-6 lg:h-6"
              />
              Introduction
            </div>

            <div>
              <motion.p
                style={{
                  textAlign: "left",
                  textIndent: getTextIndent(),
                }}
                className="text-lg md:text-xl lg:text-2xl font-semibold lg:mr-20 leading-tight max-w-full lg:max-w-2xl"
              >
                {projectData.description}
              </motion.p>
              <div className="py-8 md:py-12 lg:py-16 px-0 lg:px-8">
                <div
                  ref={containerRef}
                  className="mx-auto divide-y divide-gray-300"
                >
                  {details.map((item, idx) => (
                    <motion.div
                      key={idx}
                      className="flex justify-between py-4 md:py-5 lg:py-6 text-gray-700 text-base md:text-lg cursor-pointer rounded-lg px-2 md:px-3 lg:px-4 mx-[-8px] md:mx-[-12px] lg:mx-[-16px]"
                      initial={{ opacity: 0, y: 20 }}
                      whileInView={{ opacity: 1, y: 0 }}
                      viewport={{ once: true }}
                      transition={{ duration: 0.3, delay: idx * 0.1 }}
                      whileHover={{
                        backgroundColor: "rgba(0,0,0,0.05)",
                        x: 20,
                        scale: 1.02,
                      }}
                    >
                      <motion.span
                        className="text-gray-500 text-xs md:text-sm"
                        whileHover={{ color: "#000" }}
                      >
                        {item.label}
                      </motion.span>
                      <motion.span
                        className="font-medium text-sm md:text-base text-[#090909]"
                        whileHover={{
                          scale: 1.1,
                          color: "#4F46E5",
                        }}
                      >
                        {item.value}
                      </motion.span>
                    </motion.div>
                  ))}
                </div>
              </div>
              <Image
                src={"./logo.webp"}
                alt="Project Logo"
                width={40}
                height={40}
                className="w-8 h-8 md:w-10 md:h-10"
              />
            </div>
          </motion.div>

          <div
            ref={featuresRef}
            className="grid grid-cols-1 lg:grid-cols-2 gap-2 mt-10 md:mt-16 lg:mt-20"
          >
            <Image
              src={projectData.gallery[0]}
              alt="Project Logo"
              width={800}
              height={600}
              className="w-full object-cover rounded-xl lg:rounded-2xl"
            />
            <Image
              src={projectData.gallery[1]}
              alt="Project Logo"
              width={800}
              height={600}
              className="w-full object-cover rounded-xl lg:rounded-2xl"
            />
          </div>

          <motion.div
            initial={{ opacity: 0, y: 0 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="mt-20 md:mt-32 lg:mt-40 text-[#090909] px-2 md:px-4 py-2 rounded-full flex flex-col lg:flex-row lg:items-start text-sm md:text-base lg:text-[16px] font-medium lg:justify-between space-y-6 lg:space-y-0"
          >
            <div className="flex items-center gap-2">
              <PlusCircle
                color="white"
                fill="black"
                className="w-5 h-5 lg:w-6 lg:h-6"
              />
              Challenges
            </div>

            <div>
              <motion.p
                style={{ textAlign: "left" }}
                className="text-xl md:text-2xl lg:text-3xl font-semibold lg:mr-20 leading-tight max-w-full lg:max-w-2xl"
              >
                {projectData.challenge}
              </motion.p>
            </div>
          </motion.div>

          {/* Custom 3D Carousel */}
          <div ref={heroRef} className="mt-20 md:mt-32 lg:mt-40">
            <div className="relative overflow-hidden h-[400px] md:h-[500px] lg:h-[600px] flex items-center justify-center">
              {/* 3D Carousel Container */}
              <div className="relative w-full max-w-sm md:max-w-md lg:max-w-lg h-full">
                {carouselImages.map((image, index) => (
                  <motion.div
                    key={index}
                    className={`absolute top-0 w-full h-full transform transition-all duration-700 ease-in-out ${getCardAnimationClass(
                      index,
                    )}`}
                    style={{ transformStyle: "preserve-3d" }}
                  >
                    <div className="w-full h-full bg-white rounded-xl lg:rounded-2xl shadow-2xl overflow-hidden border border-gray-200">
                      <Image
                        src={image}
                        alt={`Project Image ${index + 1}`}
                        width={600}
                        height={500}
                        className="w-full h-full object-cover"
                      />
                      {/* Optional overlay for depth */}
                      <div className="absolute inset-0 bg-gradient-to-t from-black/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
                    </div>
                  </motion.div>
                ))}
              </div>

              {/* Navigation Buttons */}
              <button
                onClick={() =>
                  setActive(
                    (prev) =>
                      (prev - 1 + carouselImages.length) %
                      carouselImages.length,
                  )
                }
                className="absolute left-4 md:left-8 top-1/2 transform -translate-y-1/2 w-10 h-10 md:w-12 md:h-12 bg-white/80 hover:bg-white rounded-full flex items-center justify-center text-gray-600 hover:text-gray-800 z-30 shadow-lg transition-all duration-300 hover:scale-110"
                suppressHydrationWarning={true}
              >
                <ChevronLeft className="w-5 h-5 md:w-6 md:h-6" />
              </button>

              <button
                onClick={() =>
                  setActive((prev) => (prev + 1) % carouselImages.length)
                }
                className="absolute right-4 md:right-8 top-1/2 transform -translate-y-1/2 w-10 h-10 md:w-12 md:h-12 bg-white/80 hover:bg-white rounded-full flex items-center justify-center text-gray-600 hover:text-gray-800 z-30 shadow-lg transition-all duration-300 hover:scale-110"
              >
                <ChevronRight className="w-5 h-5 md:w-6 md:h-6" />
              </button>

              {/* Dot Indicators */}
              <div className="absolute bottom-6 left-0 right-0 flex justify-center items-center space-x-3 z-30">
                {carouselImages.map((_, idx) => (
                  <button
                    key={idx}
                    className={`h-2 rounded-full transition-all duration-300 ${
                      active === idx
                        ? "bg-gray-700 w-8"
                        : "bg-gray-300 hover:bg-gray-400 w-2"
                    }`}
                    onClick={() => setActive(idx)}
                  />
                ))}
              </div>
            </div>
          </div>

          <motion.div
            initial={{ opacity: 0, y: 0 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="mt-20 md:mt-32 lg:mt-40 text-[#090909] px-2 md:px-4 py-2 rounded-full flex flex-col lg:flex-row lg:items-start text-sm md:text-base lg:text-[16px] font-medium lg:justify-between space-y-6 lg:space-y-0"
          >
            <div className="flex items-center gap-2">
              <PlusCircle
                color="white"
                fill="black"
                className="w-5 h-5 lg:w-6 lg:h-6"
              />
              Final thoughts
            </div>

            <div>
              <motion.p
                style={{ textAlign: "left" }}
                className="text-xl md:text-2xl lg:text-3xl font-semibold lg:mr-20 leading-tight max-w-full lg:max-w-2xl"
              >
                {projectData.challenge}
              </motion.p>
            </div>
          </motion.div>
        </div>
      </motion.div>
      <Section11 />
    </>
  );
};

export default ProjectPage;
