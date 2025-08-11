"use client";
import { motion, useScroll, useTransform, useAnimation } from "framer-motion";
import { useRef, useEffect } from "react";

export default function Section2() {
  const ref = useRef(null);
  const controls = useAnimation();

  // Track scroll for section 2
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start 80%", "start 20%"], // triggers before fully in view
  });

  // Animate position & opacity
  const y = useTransform(scrollYProgress, [0, 1], [-100, 0]);
  const opacity = useTransform(scrollYProgress, [0, 1], [0, 1]);

  // Company logos data - replace with your actual image paths
  const companies = [
    { name: "Howdy", logo: "/howdy.png" },
    { name: "The Cakery", logo: "/cakery.png" },
    { name: "Chomp Chomp", logo: "/chomp.png" },
    { name: "Cluckin", logo: "/cluckin.png" },
    { name: "Damasco", logo: "/damasco.png" },
    { name: "Bagh", logo: "/bagh.png" },
    { name: "Banera", logo: "/baner.png" },
    { name: "Fryd", logo: "/fryd.png" },
    { name: "Mastani", logo: "/mastani.png" },
    { name: "Muneeze Khalid", logo: "/muneeze.png" },
    { name: "Mardo", logo: "/mardo.png" },
    { name: "Pizza Junction", logo: "/pizza.png" },
    { name: "Pret a plate", logo: "/pretaplate.png" },
    { name: "Aslam Supermarket", logo: "/aslam.png" },
  ];

  // Auto-scroll animation
  useEffect(() => {
    const animateScroll = async () => {
      await controls.start({
        x: -270 * companies.length, // Adjusted for new container width + gap
        transition: {
          duration: 40,
          ease: "linear",
          repeat: Infinity,
        },
      });
    };
    animateScroll();
  }, [controls, companies.length]);

  return (
    <motion.section
      ref={ref}
      style={{ y, opacity }}
      className="min-h-screen flex flex-col items-center justify-center -mt-30"
    >
      <motion.h1
        className="text-6xl font-extrabold text-[#090909] mb-4 -z-10"
        initial={{ scale: 0.8, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        transition={{ delay: 0.2, duration: 0.8 }}
      >
        Trusted By
      </motion.h1>

      <motion.p
        className="text-gray-600 text-lg mb-20"
        initial={{ y: 20, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ delay: 0.4, duration: 0.8 }}
      >
        Leading companies
      </motion.p>

      <div className="relative overflow-hidden w-full max-w-7xl">
        {/* Logo carousel container */}
        <div className="flex items-center justify-center overflow-hidden h-[200px]">
          <motion.div
            className="flex items-center gap-5"
            animate={controls}
            style={{
              width: `${companies.length * 270}px`,
            }}
          >
            {/* Duplicate the array for seamless loop */}
            {[...companies, ...companies, ...companies].map(
              (company, index) => (
                <motion.div
                  key={`${company.name}-${index}`}
                  className="bg-white/90 backdrop-blur-sm min-w-[250px] min-h-[180px] rounded-2xl shadow-xl border border-white/30 flex flex-col items-center justify-center group cursor-pointer relative overflow-hidden"
                  initial={{ rotateX: 15, scale: 0.9 }}
                  animate={{ rotateX: 0, scale: 1 }}
                  whileHover={{
                    scale: 1.05,
                    rotateY: 8,
                    z: 50,
                    rotateX: -5,
                  }}
                  transition={{
                    type: "spring",
                    stiffness: 300,
                    delay: index * 0.1,
                  }}
                  style={{
                    transformStyle: "preserve-3d",
                  }}
                >
                  {/* Animated background gradient for each container */}
                  <motion.div
                    className="absolute inset-0 opacity-20"
                    animate={{
                      background: [
                        `linear-gradient(45deg, rgba(9, 9, 9, 0.05), rgba(245, 245, 245, 0.05))`,
                        `linear-gradient(45deg, rgba(245, 245, 245, 0.05), rgba(9, 9, 9, 0.05))`,
                        `linear-gradient(45deg, rgba(9, 9, 9, 0.05), rgba(245, 245, 245, 0.05))`,
                      ],
                    }}
                    transition={{
                      duration: 6 + (index % 3),
                      repeat: Infinity,
                      delay: index * 0.5,
                    }}
                  />

                  {/* Company logo image */}
                  <motion.div
                    className="mb-4 group-hover:scale-110 transition-transform duration-300 z-10 flex items-center justify-center"
                    animate={{
                      rotateY: [0, 8, 0, -8, 0],
                      scale: [1, 1.05, 1],
                    }}
                    transition={{
                      duration: 5,
                      repeat: Infinity,
                      delay: index * 0.3,
                    }}
                  >
                    <img
                      src={company.logo}
                      alt={`${company.name} logo`}
                      className="w-20 h-20 object-contain transition-all duration-300"
                      onError={(e) => {
                        // Fallback to placeholder if image fails to load
                        e.target.src = "/api/placeholder/64/64";
                      }}
                    />
                  </motion.div>

                  {/* Company name */}
                  <motion.span
                    className="text-lg font-bold transition-colors duration-300 z-10"
                    initial={{ opacity: 0.8 }}
                    whileHover={{ opacity: 1, scale: 1.05 }}
                  >
                    {company.name}
                  </motion.span>

                  {/* Floating particles for each container */}
                  {[...Array(3)].map((_, i) => (
                    <motion.div
                      key={i}
                      className="absolute w-1.5 h-1.5 bg-gradient-to-r rounded-full opacity-40"
                      animate={{
                        x: [0, 50, 0],
                        y: [0, -30, 0],
                        scale: [1, 1.3, 1],
                        opacity: [0.4, 0.8, 0.4],
                      }}
                      transition={{
                        duration: 4 + i,
                        repeat: Infinity,
                        delay: (index + i) * 0.3,
                      }}
                      style={{
                        left: `${20 + i * 25}%`,
                        top: `${30 + i * 15}%`,
                        backgroundColor: "#090909",
                      }}
                    />
                  ))}

                  {/* Individual glow effect */}
                  <div
                    className="absolute inset-0 transition-all duration-300"
                    style={{
                      background:
                        "linear-gradient(to right, transparent, rgba(9, 9, 9, 0.05), transparent)",
                    }}
                  />
                  <div
                    className="absolute -inset-0.5 rounded-2xl blur-sm opacity-0 group-hover:opacity-100 transition-opacity duration-300"
                    style={{
                      background: `linear-gradient(to right, rgba(9, 9, 9, 0.1), rgba(245, 245, 245, 0.1), rgba(9, 9, 9, 0.1))`,
                    }}
                  />
                </motion.div>
              )
            )}
          </motion.div>
        </div>

        {/* Side fade effects */}
        <div
          className="absolute left-0 top-0 w-32 h-full pointer-events-none z-10"
          style={{
            background: `linear-gradient(to right, #f5f5f5, rgba(245, 245, 245, 0.8), transparent)`,
          }}
        />
        <div
          className="absolute right-0 top-0 w-32 h-full pointer-events-none z-10"
          style={{
            background: `linear-gradient(to left, #f5f5f5, rgba(245, 245, 245, 0.8), transparent)`,
          }}
        />
      </div>
    </motion.section>
  );
}
