import { useEffect, useRef } from "react";
import { motion } from "framer-motion";

export default function Section8() {
  const sectionRef = useRef(null);
  const brandRef = useRef(null);
  const subtitleRef = useRef(null);
  const headingRef = useRef(null);
  const descriptionRef = useRef(null);

  useEffect(() => {
    // GSAP animations
    if (typeof window !== "undefined" && window.gsap) {
      const gsap = window.gsap;

      // Create timeline for staggered animations
      const tl = gsap.timeline({
        scrollTrigger: {
          trigger: sectionRef.current,
          start: "top 80%",
          end: "bottom 20%",
          toggleActions: "play none none reverse",
        },
      });

      // Animate elements in sequence
      tl.fromTo(
        brandRef.current,
        { opacity: 0, y: 30 },
        { opacity: 1, y: 0, duration: 0.8, ease: "power2.out" }
      )
        .fromTo(
          subtitleRef.current,
          { opacity: 0, y: 20 },
          { opacity: 1, y: 0, duration: 0.6, ease: "power2.out" },
          "-=0.4"
        )
        .fromTo(
          headingRef.current,
          { opacity: 0, y: 40 },
          { opacity: 1, y: 0, duration: 1, ease: "power2.out" },
          "-=0.2"
        )
        .fromTo(
          descriptionRef.current,
          { opacity: 0, y: 30 },
          { opacity: 1, y: 0, duration: 0.8, ease: "power2.out" },
          "-=0.5"
        );
    }
  }, []);

  // Fallback Framer Motion animations if GSAP is not available
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.2,
        delayChildren: 0.1,
      },
    },
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 30 },
    visible: {
      opacity: 1,
      y: 0,
      transition: {
        duration: 0.8,
        ease: [0.25, 0.1, 0.25, 1],
      },
    },
  };

  return (
    <section
      ref={sectionRef}
      className="lg:px-8 px-4 py-8 lg:py-16  mx-auto max-w-[95rem]"
    >
      <motion.div
        variants={containerVariants}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, amount: 0.3 }}
        className="flex lg:flex-row flex-col items-start lg:gap-40 gap-10"
      >
        {/* Left Column */}
        <div className="lg:space-y-6 space-y-3">
          <motion.div
            ref={brandRef}
            variants={itemVariants}
            className="text-lg font-medium text-black"
          >
            settle
          </motion.div>

          <motion.p
            ref={subtitleRef}
            variants={itemVariants}
            className="text-[#737373] text-sm mt-5 leading-tight font-medium max-w-xs"
          >
            Every project we take on is <br /> designed for long-term success.
          </motion.p>
        </div>

        {/* Right Column */}
        <div className="space-y-8">
          <motion.h2
            ref={headingRef}
            variants={itemVariants}
            className="text-lg md:text-xl lg:text-3xl font-semibold text-[#090909] leading-tight"
          >
            <span className="text-[#737373]">Our approach is simple: </span>
            <span className="font-semibold">
              we focus on functionality, speed,{" "}
              <br className="lg:block hidden" /> and clarity, ensuring that
              every project serves a clear <br className="lg:block hidden" />{" "}
              purpose without unnecessary complexity.
            </span>
          </motion.h2>

          <motion.p
            ref={descriptionRef}
            variants={itemVariants}
            className="text-[#737373] font-semibold text-base lg:text-lg leading-tight mt-10"
          >
            We don't over promise or use flashy marketing language. We simply
            build well-designed, <br className="lg:block hidden" /> functional
            websites and strategies that help businesses succeed.
          </motion.p>
        </div>
      </motion.div>
    </section>
  );
}
