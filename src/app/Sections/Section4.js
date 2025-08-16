"use client";
import { motion, useInView, useMotionValue, useSpring } from "framer-motion";
import { useRef, useEffect } from "react";
import { CirclePlus } from "lucide-react";

function AnimatedCounter({ value, duration = 2 }) {
  const ref = useRef(null);
  const motionValue = useMotionValue(0);

  // Convert motionValue into a spring with stiffness/damping
  const springValue = useSpring(motionValue, {
    stiffness: 50,
    damping: 20,
  });

  const isInView = useInView(ref, { once: true, rootMargin: "-100px" });

  useEffect(() => {
    if (isInView) {
      motionValue.set(value); // will animate smoothly via spring
    }
  }, [isInView, value, motionValue]);

  useEffect(() => {
    springValue.on("change", (latest) => {
      if (ref.current) {
        ref.current.textContent = Intl.NumberFormat("en-US").format(
          Math.floor(latest)
        );
      }
    });
  }, [springValue]);

  return <span ref={ref} />;
}

function AnimatedPercentage({ value }) {
  const ref = useRef(null);
  const motionValue = useMotionValue(0);
  const springValue = useSpring(motionValue, {
    stiffness: 50,
    damping: 20,
  });

  const isInView = useInView(ref, { once: true, rootMargin: "-100px" });

  useEffect(() => {
    if (isInView) {
      motionValue.set(value);
    }
  }, [isInView, value, motionValue]);

  useEffect(() => {
    springValue.on("change", (latest) => {
      if (ref.current) {
        ref.current.textContent = Math.floor(latest) + "%";
      }
    });
  }, [springValue]);

  return <span ref={ref} />;
}

export default function Section4() {
  const sectionRef = useRef(null);
  const isInView = useInView(sectionRef, { once: true, margin: "-100px" });

  return (
    <section
      ref={sectionRef}
      className="min-h-screen bg-[#f5f5f5] px-8 py-16 mt-30"
    >
      <div className="max-w-[90rem] mx-auto flex flex-col gap-16">
        {/* Row 1: Why choose us badge and Proven results heading */}
        <div className="flex flex-col lg:flex-row items-start justify-between gap-40">
          {/* Why choose us badge */}
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: -20 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="text-[#090909] flex items-center gap-2 text-[16px] font-medium"
          >
            <CirclePlus color="white" fill="#090909" />
            Why choose us
          </motion.div>

          {/* Main Heading */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 30 }}
            transition={{ duration: 0.8, delay: 0.3 }}
            className="flex-1 lg:ml-16"
          >
            <p className="text-5xl lg:text-6xl font-semibold text-[#090909] leading-tighter">
              Proven results for every project, <br />
              <span className="text-[#0A0A0A99]">
                with a focus on design and functionality.
              </span>
            </p>
          </motion.div>
        </div>

        {/* Row 2: Image and remaining content */}
        <div className="flex flex-col lg:flex-row gap-40 items-center mt-20">
          {/* Image */}
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            animate={isInView ? { opacity: 1, x: 0 } : { opacity: 0, x: -50 }}
            transition={{ duration: 0.8, delay: 0.4 }}
            className="flex-shrink-0"
          >
            <div className="rounded-2xl overflow-hidden">
              <img
                src="/image.png"
                alt="Team member"
                className="w-[400px] h-[600px] object-cover"
              />
            </div>
          </motion.div>

          {/* Right Side Content */}
          <div className="flex-1 space-y-12">
            {/* Description */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 }}
              transition={{ duration: 0.6, delay: 0.5 }}
            >
              <p className="text-[#0A0A0A99] text-xl font-bold text-center">
                <span className=" text-[#090909]">No fluff, just results.</span>{" "}
                Thoughtful design and <br /> tools that make your work easier.
                We focus on smart <br /> design and useful features, project
                after project.
              </p>
            </motion.div>

            {/* Statistics */}
            <div className="flex items-start justify-end gap-1">
              {/* Stat 1 - Projects */}
              <motion.div
                initial={{ opacity: 0, y: 30 }}
                animate={
                  isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 30 }
                }
                transition={{ duration: 0.8, delay: 0.7 }}
                className=" flex flex-col justify-between w-[350px]"
              >
                {/* Top: Number & Index */}
                <div className="bg-white mb-1  h-[100px] relative rounded-2xl p-6">
                  <div className="absolute top-4 right-4 text-[#0A0A0A99] text-xs font-medium">
                    01
                  </div>
                  <div className="text-4xl font-bold text-[#090909]">
                    <AnimatedCounter value={50} duration={2} />+
                  </div>
                </div>

                {/* Middle: Heading */}
                <div
                  className="bg-white p-6 rounded-2xl h-[300px] relative
     hover:scale-y-105
     transition-all duration-300 ease-in-out"
                >
                  <p className="text-[#090909] font-medium text-right text-[16px] leading-tight">
                    Successful projects
                    <br />
                    completed
                  </p>

                  {/* Bottom: Description */}
                  <p className="text-[#0A0A0A99] text-sm absolute bottom-10">
                    We’ve delivered 50+ projects that <br /> help companies
                    generate real results.
                  </p>
                </div>
              </motion.div>

              {/* Stat 2 - Satisfaction */}
              <motion.div
                initial={{ opacity: 0, y: 30 }}
                animate={
                  isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 30 }
                }
                transition={{ duration: 0.8, delay: 0.9 }}
                className="relative  flex flex-col justify-between w-[350px]"
              >
                {/* Top: Number & Index */}
                <div className="bg-white mb-1 h-[100px] relative rounded-2xl p-6 ">
                  <div className="absolute top-4 right-4 text-[#0A0A0A99] text-xs font-medium">
                    02
                  </div>
                  <div className="text-4xl font-bold text-[#090909]">
                    <AnimatedPercentage value={95} duration={2} />
                  </div>
                </div>

                {/* Middle: Heading */}
                <div
                  className="bg-white p-6 rounded-2xl h-[300px] relative
     hover:scale-y-105
     transition-all duration-300 ease-in-out"
                >
                  <p className="text-[#090909] font-medium text-right text-[16px] leading-tight">
                    Customer
                    <br />
                    satisfaction rate
                  </p>

                  {/* Bottom: Description */}
                  <p className="text-[#0A0A0A99] text-sm absolute bottom-10">
                    We’ve delivered 50+ projects that <br /> help companies
                    generate real results.
                  </p>
                </div>
              </motion.div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
