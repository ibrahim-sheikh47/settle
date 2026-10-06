"use client";

import { useRef } from "react";
import { motion, useScroll, useTransform } from "framer-motion";

export default function Section9() {
  const containerRef = useRef(null);

  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start end", "end start"],
  });

  const imageY = useTransform(scrollYProgress, [0, 0.5, 1], [-60, 0, -30]);
  const imageScale = useTransform(
    scrollYProgress,
    [0, 0.5, 1],
    [1.05, 1, 1.02],
  );
  const imageRotateX = useTransform(scrollYProgress, [0, 0.5, 1], [8, 0, -5]);

  const data = [
    { month: "Dec", value: 1000, display: "+1k" },
    { month: "Jan", value: 1300, display: "+1.3k" },
    { month: "Feb", value: 1100, display: "+1.1k" },
    { month: "Mar", value: 1500, display: "+1.5k" },
    { month: "Apr", value: 2300, display: "+2.3k" },
    { month: "May", value: 5900, display: "+5.9k" },
  ];

  const maxValue = Math.max(...data.map((item) => item.value));

  return (
    <div className="flex flex-col lg:flex-row overflow-visible gap-2 lg:gap-2 max-w-[90rem] mx-auto px-4 sm:px-6 lg:px-0">
      {/* Left column */}
      <div
        className="relative overflow-visible flex-1 flex items-center justify-center order-2 lg:order-1"
        ref={containerRef}
      >
        <motion.img
          src="/3d-photo.webp"
          alt="Profile"
          className="absolute top-42 overflow-visible right-20 w-[280px] h-[300px] rounded-2xl object-cover lg:block hidden"
          style={{
            y: imageY,
            scale: imageScale,
            rotateX: imageRotateX,
            transformStyle: "preserve-3d",
            translateY: "-2rem", // visually shift upward
            zIndex: 15,
          }}
        />
        <motion.img
          src="/3d-photo.webp"
          alt="Profile"
          className="absolute top-22 overflow-visible right-0 w-[200px] h-[250px] rounded-2xl object-cover block lg:hidden"
          style={{
            y: imageY,
            scale: imageScale,
            rotateX: imageRotateX,
            transformStyle: "preserve-3d",
            translateY: "-2rem", // visually shift upward
            zIndex: 9,
          }}
        />

        {/* Black container */}
        <div className="bg-black w-full h-[400px] sm:h-[450px] lg:h-[600px] flex flex-col rounded-2xl relative text-white p-6 sm:p-8 lg:p-10 order-1 lg:order-2">
          {/* Top section */}
          <div className="mb-8 sm:mb-12 lg:mb-0">
            <p className="text-sm sm:text-base lg:text-base">Case study</p>
            <p className="text-[10px] lg:text-xs text-white/35">
              UX/UI Redesign, Frontend Optimization.
            </p>
          </div>

          {/* Center brand logo */}
          <div className="text-center sm:text-left lg:absolute lg:left-10 lg:top-1/2 lg:-translate-y-1/2 mb-8 sm:mb-12 lg:mb-0">
            <p className="text-4xl sm:text-5xl md:text-6xl lg:text-6xl font-bold">
              Name
            </p>
          </div>

          {/* Bottom tagline */}
          <div className="text-center sm:text-right lg:absolute lg:bottom-10 lg:right-10 lg:text-right lg:z-50 z-10 mt-auto lg:mt-0">
            <p className="text-lg sm:text-xl md:text-2xl lg:text-xl font-bold leading-tight">
              From branding to web <br className="hidden sm:block" />
              <span className="sm:hidden lg:inline">to web </span>development
              and marketing
            </p>
            <p className="text-white/35 text-sm sm:text-base lg:text-sm mt-3 sm:mt-5 lg:mt-5">
              we do it all.
            </p>
          </div>
        </div>
      </div>

      {/* Right column */}
      <div className="flex-1 flex flex-col lg:flex-row lg:items-center gap-4 sm:gap-6 lg:gap-2 order-3">
        {/* Performance Stats */}
        <div className="bg-white rounded-2xl h-auto lg:h-[600px] w-full lg:w-1/2 p-6 sm:p-8 lg:p-8 relative flex flex-col justify-between">
          <div>
            <p className="text-[#737373] text-sm">Performance Boost:</p>
            <div className="mt-2 mb-6 lg:mb-2">
              <p className="text-[#0a0a0a] text-2xl sm:text-3xl lg:text-3xl font-semibold">
                Page speed +48%
              </p>
              <p className="text-[#0a0a0a] text-2xl sm:text-3xl lg:text-3xl font-semibold mt-1 lg:mt-2">
                Bounce rate -23%
              </p>
            </div>

            <p className="text-[#737373] text-sm mt-6 lg:mt-10">
              Conversion Rate Improvement:
            </p>
            <p className="text-[#0a0a0a] text-2xl sm:text-3xl lg:text-3xl font-bold mt-2 mb-6 lg:mb-2">
              4.2% → 5.9%
            </p>
          </div>

          <p className="text-sm sm:text-base lg:text-base text-[#0a0a0a] italic lg:not-italic lg:absolute lg:bottom-10 lg:left-8 lg:right-8">
            "Thanks to the redesign, we've seen a steady 60% increase in leads."
          </p>
        </div>

        {/* Right cards container */}
        <div className="w-full lg:w-1/2 flex flex-col gap-4 sm:gap-6 lg:gap-2 md:grid md:grid-cols-2 lg:flex lg:flex-col">
          {/* Pagespeed Score */}
          <div className="rounded-2xl h-[250px] lg:h-[295px] bg-white w-full flex flex-col gap-3 items-center justify-center p-6 lg:p-0">
            <div className="w-20 h-20 sm:w-24 sm:h-24 lg:w-30 lg:h-30 rounded-full border-8 lg:border-15 border-[#f1f1f1] flex items-center justify-center">
              <p className="font-bold text-xl lg:text-xl">100</p>
            </div>
            <p className="font-bold text-base lg:text-base">Pagespeed score</p>
            <p className="text-center text-sm lg:text-sm text-[#737373] leading-tight">
              We prioritize performance without <br />
              sacrificing visual appeal or functionality.
            </p>
          </div>

          {/* Chart */}
          <div className="bg-white p-6 sm:p-8 lg:p-8 rounded-2xl w-full h-[250px] lg:h-[295px]">
            {/* Header */}
            <div className="mb-6 lg:mb-8">
              <div className="flex items-baseline gap-2 mb-1">
                <span className="text-2xl sm:text-3xl lg:text-3xl font-bold text-[#090909]">
                  38K
                </span>
                <span className="text-green-500 text-lg sm:text-xl lg:text-lg font-semibold">
                  +30%
                </span>
              </div>
              <p className="text-gray-500 text-sm">Quarterly visits</p>
            </div>

            {/* Chart */}
            <div className="flex items-end justify-between gap-1 sm:gap-2 lg:gap-3">
              {data.map((item, index) => {
                const height = (item.value / maxValue) * 100;
                const isHighest = item.value === maxValue;

                return (
                  <div key={index} className="flex flex-col items-center gap-2">
                    {/* Bar */}
                    <div className="relative flex flex-col justify-end w-6 sm:w-8 lg:w-8 h-24 sm:h-32 lg:h-35">
                      <div
                        className={`w-full rounded-md sm:rounded-lg lg:rounded-lg transition-all duration-500 relative flex items-center justify-center ${
                          isHighest ? "bg-gray-900" : "bg-gray-200"
                        }`}
                        style={{ height: `${height + 30}%` }}
                      >
                        {/* Value label inside bar */}
                        <div
                          className={`text-xs font-medium transform -rotate-90 hidden sm:block lg:block ${
                            isHighest ? "text-white" : "text-gray-600"
                          }`}
                        >
                          {item.display}
                        </div>
                      </div>
                    </div>

                    {/* Month label */}
                    <span className="text-gray-500 text-xs sm:text-sm lg:text-sm font-medium">
                      {item.month}
                    </span>
                  </div>
                );
              })}
            </div>

            {/* Show values below chart on mobile */}
            <div className="flex justify-between mt-2 sm:hidden">
              {data.map((item, index) => (
                <span key={index} className="text-xs text-gray-600">
                  {item.display}
                </span>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
