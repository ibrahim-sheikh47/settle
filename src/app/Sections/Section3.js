"use client";
import { motion } from "framer-motion";
import { useState } from "react";
import { useRouter } from "next/navigation";

export default function Section3() {
  const router = useRouter();
  const [isNavigating, setIsNavigating] = useState(false);

  const projects = [
    {
      id: 1,
      title: "Arcadian Cafe",
      year: "/2025",
      image: "/Arcadian.png",
      slug: "arcadian-cafe",
    },
    {
      id: 2,
      title: "Arabian Delights",
      year: "/2025",
      image: "/arabian.png",
      slug: "arabian-delights",
    },
    {
      id: 3,
      title: "Bagh",
      year: "/2025",
      image: "/bagh2.png",
      slug: "bagh",
    },
    {
      id: 4,
      title: "Bundu Khan",
      year: "/2025",
      image: "/bundu.png",
      slug: "bundu-khan",
    },
    {
      id: 5,
      title: "Spice Arena",
      year: "/2025",
      image: "/spice.png",
      slug: "spice-arena",
    },
    {
      id: 6,
      title: "Gwadar Development Authority",
      year: "/2025",
      image: "/gwadar.png",
      slug: "gwadar-development-authority",
    },
  ];

  const handleProjectClick = (slug) => {
    if (isNavigating) return; // Prevent multiple clicks

    setIsNavigating(true);

    // Small delay to ensure loader appears, then navigate
    setTimeout(() => {
      router.push(`/projects/${slug}`);
    }, 100);
  };

  const handleSeeAllClick = () => {
    if (isNavigating) return;

    setIsNavigating(true);

    setTimeout(() => {
      router.push("/projects");
    }, 100);
  };

  // Animation variants
  const containerVariants = {
    hidden: {},
    visible: {
      transition: { staggerChildren: 0.2 },
    },
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 50 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.8, ease: "easeOut" },
    },
  };

  return (
    <section className="min-h-screen bg-[#f5f5f5] lg:px-8 px-4">
      <div className="max-w-[90rem] mx-auto">
        {/* Header */}
        <motion.div
          className="lg:flex justify-between items-center mb-16"
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.2 }}
          variants={containerVariants}
        >
          <motion.div
            className="flex-1 flex flex-col items-center"
            variants={itemVariants}
          >
            <div>
              <h1 className="lg:text-[150px] text-4xl font-bold text-[#090909] lg:mb-0 mb-2">
                Projects.
              </h1>
            </div>
          </motion.div>
          <motion.div
            className="max-w-xs text-center lg:text-right"
            variants={itemVariants}
          >
            <p className="text-[#090909] opacity-70 lg:text-base text-xs">
              We've helped businesses across industries achieve their goals.
              Here are some of our recent projects.
            </p>
          </motion.div>
        </motion.div>

        {/* Projects Grid */}
        <motion.div
          className="grid grid-cols-1 lg:grid-cols-2 gap-x-2 gap-y-2"
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.2 }}
          variants={containerVariants}
        >
          {projects.map((project) => (
            <TiltCard
              key={project.id}
              project={project}
              onClick={() => handleProjectClick(project.slug)}
              disabled={isNavigating}
            />
          ))}
        </motion.div>

        {/* See All Button */}
        <motion.div
          className="flex justify-center mt-16 lg:mt-20"
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.2 }}
          variants={itemVariants}
        >
          <motion.button
            onClick={handleSeeAllClick}
            disabled={isNavigating}
            className={`group relative px-8 py-4 text-lg font-bold text-[#090909] bg-white rounded-full border-2 border-[#090909] transition-all duration-300 ${
              isNavigating
                ? "cursor-wait opacity-70"
                : "hover:bg-[#090909] hover:text-white hover:scale-105"
            }`}
            whileHover={!isNavigating ? { scale: 1.05 } : {}}
            whileTap={!isNavigating ? { scale: 0.95 } : {}}
            suppressHydrationWarning={true}
          >
            <span className="relative z-10">
              {isNavigating ? "Loading..." : "See All Projects"}
            </span>
            <div className="absolute inset-0 bg-[#090909] rounded-full scale-0 group-hover:scale-100 transition-transform duration-300 ease-out" />
          </motion.button>
        </motion.div>
      </div>
    </section>
  );
}

// Tilt Card Component
function TiltCard({ project, onClick, disabled }) {
  const [rotate, setRotate] = useState({ x: 0, y: 0 });

  const handleMouseMove = (e) => {
    if (disabled) return;
    const rect = e.currentTarget.getBoundingClientRect();
    const x = ((e.clientY - rect.top) / rect.height - 0.5) * 10;
    const y = ((e.clientX - rect.left) / rect.width - 0.5) * 10;
    setRotate({ x, y });
  };

  const handleMouseLeave = () => {
    if (disabled) return;
    setRotate({ x: 0, y: 0 });
  };

  const handleClick = () => {
    if (disabled) return;
    onClick();
  };

  return (
    <motion.div
      variants={{
        hidden: { opacity: 0, y: 50 },
        visible: {
          opacity: 1,
          y: 0,
          transition: { duration: 0.8, ease: "easeOut" },
        },
      }}
    >
      {/* Card Header */}
      <div className="flex items-center justify-between mb-2 bg-white px-5 py-3 rounded-2xl mt-8">
        <div className="flex items-center gap-2">
          <h3 className="text-lg font-bold text-[#090909]">{project.title}</h3>
          <span className="text-[#090909] opacity-50 text-xs ml-5">
            {project.year}
          </span>
        </div>
        <div className="flex gap-1">
          {[...Array(3)].map((_, i) => (
            <div
              key={i}
              className="w-2 h-2 rounded-full bg-[#090909] opacity-20"
            />
          ))}
        </div>
      </div>

      {/* Tilt + Hover Card */}
      <motion.div
        className={`group relative h-[500px] rounded-3xl overflow-hidden transition-opacity ${
          disabled
            ? "cursor-wait opacity-70 pointer-events-none"
            : "cursor-pointer hover:opacity-95"
        }`}
        style={{ rotateX: rotate.x, rotateY: -rotate.y }}
        whileHover={!disabled ? { scale: 1.02 } : {}}
        transition={{ duration: 0.3, ease: "easeOut" }}
        onMouseMove={handleMouseMove}
        onMouseLeave={handleMouseLeave}
        onClick={handleClick}
      >
        {/* Image */}
        <div className="relative h-[500px] rounded-3xl overflow-hidden">
          <img
            src={project.image}
            alt={project.title}
            className="absolute inset-0 w-full h-full object-cover p-1 rounded-3xl bg-white transition-all duration-300 ease-out group-hover:blur-sm group-hover:scale-105"
          />
        </div>

        {/* Overlay */}
        <div className="absolute inset-0 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity duration-300">
          <motion.div
            className="flex items-center gap-3 px-6 py-3 rounded-full bg-[#f5f5f5]/95 backdrop-blur-sm shadow-lg"
            whileHover={!disabled ? { scale: 1.05 } : {}}
            transition={{ duration: 0.2 }}
          >
            <span className="text-[#090909] font-bold text-base">
              View Project
            </span>
            <svg
              className="w-4 h-4 text-[#090909]"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M9 5l7 7-7 7"
              />
            </svg>
          </motion.div>
        </div>
      </motion.div>
    </motion.div>
  );
}
