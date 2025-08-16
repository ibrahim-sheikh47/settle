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
    [1.05, 1, 1.02]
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
    <div className="flex overflow-visible gap-2 mt-30 max-w-[90rem] mx-auto">
      {/* Left column */}
      <div
        className="relative overflow-visible flex-1 flex items-center justify-center"
        ref={containerRef}
      >
        {/* Floating image */}
        <motion.img
          src="/3d-photo.png"
          alt="Profile"
          className="absolute top-42 overflow-visible right-20 w-[280px] h-[300px] rounded-2xl object-cover "
          style={{
            y: imageY,
            scale: imageScale,
            rotateX: imageRotateX,
            transformStyle: "preserve-3d",
            translateY: "-2rem", // visually shift upward
            zIndex: 15,
          }}
        />

        {/* Black container */}
        <div className="bg-black w-full h-[610px] flex flex-col rounded-2xl relative text-white p-10">
          {/* Top left small text */}
          <div>
            <p className="text-base">Case study</p>
            <p className="text-xs text-white/35">
              UX/UI Redesign, Frontend Optimization.
            </p>
          </div>

          {/* Center left brand logo */}
          <div className="absolute left-10 top-1/2 -translate-y-1/2">
            <p className="text-6xl font-bold">Settle</p>
          </div>

          {/* Bottom right tagline */}
          <div className="absolute bottom-10  right-10 text-right z-50">
            <p className="text-xl font-bold">
              From branding to web <br /> development and marketing
            </p>
            <p className="text-white/35 text-sm mt-5">we do it all.</p>
          </div>
        </div>
      </div>

      {/* Right column */}
      <div className="flex-1 flex items-center gap-2">
        <div className="bg-white rounded-2xl h-[610px] w-1/2 p-8 relative">
          <p className="text-[#737373] text-sm">Performance Boost: </p>
          <p className="text-[#0a0a0a] text-3xl font-semibold mt-2">
            Page speed +48%,
          </p>
          <p className="text-[#0a0a0a] text-3xl font-semibold mt-2">
            Bounce rate -23%
          </p>
          <p className="text-[#737373] text-sm mt-10">
            Conversion Rate Improvement:
          </p>
          <p className="text-[#0a0a0a] text-3xl font-bold mt-2">4.2% → 5.9%</p>
          <p className="absolute bottom-10">
            “Thanks to the redesign, we've seen a steady 60% increase in leads.”
          </p>
        </div>
        <div className="w-1/2 flex-col gap-2 flex">
          <div className="rounded-2xl h-[300px] bg-white w-full flex flex-col gap-3 items-center justify-center ">
            <div className="border-15 rounded-full border-[#f1f1f1] w-30 h-30 flex items-center justify-center ">
              <p className="font-bold text-xl">100</p>
            </div>
            <p className="font-bold text-base">Pagespeed score</p>
            <p className="text-center text-sm text-[#737373] leading-tight">
              We prioritize performance without <br />
              sacrificing visual appeal or functionality.
            </p>
          </div>
          <div className="bg-white p-8 rounded-2xl w-full h-[300px] mx-auto">
            {/* Header */}
            <div className="mb-8">
              <div className="flex items-baseline gap-2 mb-1">
                <span className="text-3xl font-bold text-[#090909]">38K</span>
                <span className="text-green-500 text-lg font-semibold">
                  +30%
                </span>
              </div>
              <p className="text-gray-500 text-sm">Quarterly visits</p>
            </div>

            {/* Chart */}
            <div className="flex items-end justify-between gap-3">
              {data.map((item, index) => {
                const height = (item.value / maxValue) * 100;
                const isHighest = item.value === maxValue;

                return (
                  <div key={index} className="flex flex-col items-center gap-2">
                    {/* Bar */}
                    <div className="relative flex flex-col justify-end w-8 h-35">
                      <div
                        className={`w-full rounded-lg transition-all duration-500 relative flex items-center justify-center ${
                          isHighest ? "bg-gray-900" : "bg-gray-200"
                        }`}
                        style={{ height: `${height + 30}%` }}
                      >
                        {/* Value label inside bar */}
                        <div
                          className={`text-xs font-medium transform -rotate-90 ${
                            isHighest ? "text-white" : "text-gray-600"
                          }`}
                        >
                          {item.display}
                        </div>
                      </div>
                    </div>

                    {/* Month label */}
                    <span className="text-gray-500 text-sm font-medium">
                      {item.month}
                    </span>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
