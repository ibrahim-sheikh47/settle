"use client";
import React, { useEffect, useRef } from "react";
import { motion } from "framer-motion";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import Navbar from "./Navbar";
import { PlusCircle } from "lucide-react";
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

  useEffect(() => {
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
          }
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
          }
        );
      }
    });

    return () => ctx.revert();
  }, []);

  const details = [
    { label: "Year", value: projectData.year },
    { label: "Industry", value: projectData.category },
    { label: "Scope of work", value: "/ Branding / Web design" },
    { label: "Timeline", value: "12 weeks" },
  ];

  const containerRef = useRef(null);

  useEffect(() => {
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
          }
        );
      }
    });
    return () => ctx.revert();
  }, []);

  // Page transition
  const pageVariants = {
    initial: { opacity: 0, y: 20 },
    animate: { opacity: 1, y: 0, transition: { duration: 0.8 } },
    exit: { opacity: 0, y: -20, transition: { duration: 0.5 } },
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
        <Navbar isLoaded={true} />

        <div className="mt-48 p-8 max-w-[100rem] mx-auto">
          <motion.p
            className="text-[140px] font-[650] tracking-[-0.05em] cursor-default hover:text-[#74F5A1]"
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
            className=" text-[#090909] px-4 py-2 rounded-full flex items-start text-[16px] font-medium mt-20 justify-between"
          >
            <div className="flex items-center gap-2">
              <PlusCircle color="white" fill="black" />
              Introduction
            </div>

            <div>
              <motion.p
                style={{ textAlign: "left", textIndent: "3em" }}
                className="justify-end max-w-2xl text-2xl font-semibold mr-20 leading-tight"
              >
                {projectData.description}
              </motion.p>
              <div className="py-16 px-8">
                <div
                  ref={containerRef}
                  className=" mx-auto divide-y divide-gray-300"
                >
                  {details.map((item, idx) => (
                    <motion.div
                      key={idx}
                      className="flex justify-between py-6 text-gray-700 text-lg cursor-pointer rounded-lg px-4 mx-[-16px]"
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
                        className="text-gray-500 text-sm"
                        whileHover={{ color: "#000" }}
                      >
                        {item.label}
                      </motion.span>
                      <motion.span
                        className="font-medium text-base text-[#090909]"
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
                src={"./logo.png"}
                alt="Project Logo"
                width={40}
                height={40}
              />
            </div>
          </motion.div>

          <div ref={featuresRef} className="grid grid-cols-2 gap-2 mt-20">
            <Image
              src={projectData.gallery[0]}
              alt="Project Logo"
              width={800} // dummy width (required by Next.js)
              height={600} // dummy height (required by Next.js)
              className="w-full object-cover rounded-2xl"
            />
            <Image
              src={projectData.gallery[1]}
              alt="Project Logo"
              width={800}
              height={600}
              className="w-full object-cover rounded-2xl"
            />
          </div>
          <motion.div
            initial={{ opacity: 0, y: 0 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="mt-40 text-[#090909] px-4 py-2 rounded-full flex items-start text-[16px] font-medium justify-between"
          >
            <div className="flex items-center gap-2">
              <PlusCircle color="white" fill="black" />
              Challenges
            </div>

            <div>
              <motion.p
                style={{ textAlign: "left" }}
                className="justify-end max-w-2xl text-3xl font-semibold mr-20 leading-tight"
              >
                {projectData.challenge}
              </motion.p>
            </div>
          </motion.div>
          <div ref={heroRef} className="mt-40 flex flex-col gap-4">
            <div ref={imageRef}>
              <Image
                src={projectData.image}
                alt="Project Logo"
                width={800}
                height={600}
                className="w-full object-cover rounded-2xl"
              />
            </div>
            <div ref={imageRef}>
              <Image
                src={projectData.image}
                alt="Project Logo"
                width={800}
                height={600}
                className="w-full object-cover rounded-2xl"
              />
            </div>
            <div ref={imageRef}>
              <Image
                src={projectData.image}
                alt="Project Logo"
                width={800}
                height={600}
                className="w-full object-cover rounded-2xl"
              />
            </div>
          </div>
          <motion.div
            initial={{ opacity: 0, y: 0 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="text-[#090909] px-4 py-2 rounded-full flex items-start text-[16px] font-medium justify-between"
          >
            <div className="flex items-center gap-2">
              <PlusCircle color="white" fill="black" />
              Final thoughts
            </div>

            <div>
              <motion.p
                style={{ textAlign: "left" }}
                className="justify-end max-w-2xl text-3xl font-semibold mr-20 leading-tight"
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
