"use client";
import { motion, useInView, useMotionValue, useSpring } from "framer-motion";
import { useRef, useEffect } from "react";
import { CirclePlus } from "lucide-react";

function AnimatedCounter({ value }) {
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
        ref.current.textContent = Intl.NumberFormat("en-US").format(
          Math.floor(latest),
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
  const isInView = useInView(sectionRef, { once: true });

  return (
    <section
      ref={sectionRef}
      className=" bg-[#f5f5f5] lg:px-8 lg:py-16 px-4 py-8 mt-10"
    >
      <div className="max-w-[90rem] mx-auto flex flex-col lg:gap-16 ">
        {/* Row 1: Badge + Heading */}
        <div className="flex flex-col lg:flex-row items-start justify-between">
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: -20 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="text-[#090909] flex items-center gap-2 text-[16px] font-medium"
          >
            <CirclePlus color="white" fill="#090909" />
            Why choose us
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 30 }}
            transition={{ duration: 0.8, delay: 0.3 }}
            className="lg:mt-0 mt-5"
          >
            <p className="text-3xl lg:text-6xl font-semibold text-[#090909] leading-[1.1]">
              Proven results for every project,{" "}
              <br className="lg:block hidden" />
              powered by {""}
              <span className="text-[#737373]">
                strategy, creativity, <br className="lg:block hidden" /> and
                innovation.
              </span>
            </p>
          </motion.div>
        </div>

        {/* Row 2: Image + Right Content */}
        <div className="flex flex-col lg:flex-row justify-center items-center lg:mt-20 mt-10">
          {/* Image */}
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            animate={isInView ? { opacity: 1, x: 0 } : { opacity: 0, x: -50 }}
            transition={{ duration: 0.8, delay: 0.4 }}
            className="lg:flex-shrink-0"
          >
            <div className="rounded-2xl overflow-hidden">
              <img
                src="/image.png"
                alt="Our digital agency team"
                className="w-[500px] h-[600px] object-cover"
              />
            </div>
          </motion.div>

          {/* Right Content */}
          <div className="lg:flex-1 space-y-12">
            {/* Description */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 }}
              transition={{ duration: 0.6, delay: 0.5 }}
              className="lg:mt-0 mt-5"
            >
              <p
                className="text-[#737373] lg:text-xl text-lg font-bold lg:text-right"
                // style={{ textIndent: "2em" }}
              >
                <span className=" text-[#090909]">
                  No empty promises—only measurable impact.
                </span>{" "}
                From{" "}
                <span className="font-bold">
                  <br className="lg:block hidden" />
                  social media marketing
                </span>{" "}
                to <span className="font-bold">AI integration</span>,{" "}
                <br className="lg:block hidden" /> we deliver solutions that
                blend creativity, strategy,
                <br className="lg:block hidden" />
                and technology to grow your business.
              </p>
            </motion.div>

            {/* Stats */}
            <div className="lg:flex items-start justify-end gap-1">
              {/* Stat 1 */}
              <motion.div
                initial={{ opacity: 0, y: 30 }}
                animate={
                  isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 30 }
                }
                transition={{ duration: 0.8, delay: 0.7 }}
                className="flex flex-col justify-between lg:w-[350px]"
              >
                <div className="bg-white mb-1 h-[100px] relative rounded-2xl p-6">
                  <div className="absolute top-4 right-4 text-[#737373] text-xs font-medium">
                    01
                  </div>
                  <div className="text-4xl font-bold text-[#090909]">
                    <AnimatedCounter value={50} />+
                  </div>
                </div>

                <div
                  className="bg-white p-6 rounded-2xl h-[300px] relative
                    hover:scale-y-105 transition-all duration-300 ease-in-out"
                >
                  <p className="text-[#090909] font-medium text-right text-[16px] leading-tight">
                    Successful projects
                    <br />
                    delivered
                  </p>
                  <p className="text-[#737373] text-sm absolute bottom-10">
                    Over 50 campaigns executed across{" "}
                    <span className="font-bold">
                      branding, content, and paid advertising
                    </span>
                    , driving measurable growth.
                  </p>
                </div>
              </motion.div>

              {/* Stat 2 */}
              <motion.div
                initial={{ opacity: 0, y: 30 }}
                animate={
                  isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 30 }
                }
                transition={{ duration: 0.8, delay: 0.9 }}
                className="relative flex flex-col justify-between lg:w-[350px] lg:mt-0 mt-3"
              >
                <div className="bg-white mb-1 h-[100px] relative rounded-2xl p-6 ">
                  <div className="absolute top-4 right-4 text-[#737373] text-xs font-medium">
                    02
                  </div>
                  <div className="text-4xl font-bold text-[#090909]">
                    <AnimatedPercentage value={95} />
                  </div>
                </div>

                <div
                  className="bg-white p-6 rounded-2xl h-[300px] relative
                    hover:scale-y-105 transition-all duration-300 ease-in-out"
                >
                  <p className="text-[#090909] font-medium text-right text-[16px] leading-tight">
                    Client satisfaction
                    <br />
                    rate
                  </p>
                  <p className="text-[#737373] text-sm absolute bottom-10">
                    A <span className="font-bold">95% satisfaction score</span>{" "}
                    built on trust, transparency, and results in{" "}
                    <strong className="font-bold">
                      growth marketing & community building
                    </strong>
                    .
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
