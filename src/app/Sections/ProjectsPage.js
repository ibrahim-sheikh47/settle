"use client";
import { motion } from "framer-motion";
import { useState } from "react";
import { useRouter } from "next/navigation";
import Navbar from "../Sections/Navbar";
import Section11 from "../Sections/Section11";

export default function ProjectsPage() {
  const router = useRouter();
  const [isNavigating, setIsNavigating] = useState(false);

  // Extended projects list - add more projects here
  const allProjects = [
    {
      id: 1,
      title: "Arcadian Cafe",
      year: "/2025",
      image: "/Arcadian.png",
      slug: "arcadian-cafe",
      category: "Restaurant & Hospitality",
    },
    {
      id: 2,
      title: "Arabian Delights",
      year: "/2025",
      image: "/arabian.png",
      slug: "arabian-delights",
      category: "Restaurant & Hospitality",
    },
    {
      id: 3,
      title: "Bagh",
      year: "/2025",
      image: "/bagh2.png",
      slug: "bagh",
      category: "Restaurant & Hospitality",
    },
    {
      id: 4,
      title: "Bundu Khan",
      year: "/2025",
      image: "/bundu.png",
      slug: "bundu-khan",
      category: "Restaurant & Hospitality",
    },
    {
      id: 5,
      title: "Spice Arena",
      year: "/2025",
      image: "/spice.png",
      slug: "spice-arena",
      category: "Restaurant & Hospitality",
    },
    {
      id: 6,
      title: "Gwadar Development Authority",
      year: "/2025",
      image: "/gwadar.png",
      slug: "gwadar-development-authority",
      category: "Government",
    },
    // Add more projects here
    {
      id: 7,
      title: "Gwadar Development Authority",
      year: "/2025",
      image: "/gwadar.png",
      slug: "gwadar-development-authority",
      category: "Government",
    },
    {
      id: 8,
      title: "Gwadar Development Authority",
      year: "/2025",
      image: "/gwadar.png",
      slug: "gwadar-development-authority",
      category: "Government",
    },
    {
      id: 9,
      title: "Gwadar Development Authority",
      year: "/2025",
      image: "/gwadar.png",
      slug: "gwadar-development-authority",
      category: "Government",
    },
  ];

  const handleProjectClick = (slug) => {
    if (isNavigating) return;

    setIsNavigating(true);

    setTimeout(() => {
      router.push(`/projects/${slug}`);
    }, 100);
  };

  const handleBackClick = () => {
    if (isNavigating) return;

    setIsNavigating(true);

    setTimeout(() => {
      router.push("/");
    }, 100);
  };

  // Animation variants
  const containerVariants = {
    hidden: {},
    visible: {
      transition: { staggerChildren: 0.1 },
    },
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 30 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.6, ease: "easeOut" },
    },
  };

  const titleVariants = {
    hidden: { opacity: 0, y: 50 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.8, ease: "easeOut" },
    },
  };

  return (
    <>
      <Navbar isLoaded={true} hideLinks={true} />

      <div className="min-h-screen bg-[#f5f5f5] pt-20 lg:pt-24">
        <div className="max-w-[90rem] mx-auto lg:px-8 px-4">
          {/* Back Button */}
          <motion.div
            className="mb-8"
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

          {/* Header */}
          <motion.div
            className="text-center mb-16 lg:mb-20"
            initial="hidden"
            animate="visible"
            variants={containerVariants}
          >
            <motion.h1
              className="lg:text-[150px] text-6xl font-bold text-[#090909] lg:mb-4 mb-2"
              variants={titleVariants}
            >
              All Projects.
            </motion.h1>
            <motion.p
              className="text-[#090909] opacity-70 lg:text-lg text-base max-w-2xl mx-auto"
              variants={itemVariants}
            >
              Explore our complete portfolio of projects across various
              industries. Each project represents our commitment to excellence
              and innovation.
            </motion.p>
          </motion.div>

          {/* Projects Grid */}
          <motion.div
            className="grid grid-cols-1 lg:grid-cols-3 xl:grid-cols-3 gap-6 lg:gap-8"
            initial="hidden"
            animate="visible"
            variants={containerVariants}
          >
            {allProjects.map((project, index) => (
              <ProjectCard
                key={project.id}
                project={project}
                index={index}
                onClick={() => handleProjectClick(project.slug)}
                disabled={isNavigating}
              />
            ))}
          </motion.div>

          {/* Bottom Spacing */}
          <div className="h-20 lg:h-32" />
        </div>
      </div>

      <Section11 />
    </>
  );
}

// Project Card Component
function ProjectCard({ project, index, onClick, disabled }) {
  const [rotate, setRotate] = useState({ x: 0, y: 0 });

  const handleMouseMove = (e) => {
    if (disabled) return;
    const rect = e.currentTarget.getBoundingClientRect();
    const x = ((e.clientY - rect.top) / rect.height - 0.5) * 8;
    const y = ((e.clientX - rect.left) / rect.width - 0.5) * 8;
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

  const itemVariants = {
    hidden: { opacity: 0, y: 30 },
    visible: {
      opacity: 1,
      y: 0,
      transition: {
        duration: 0.6,
        ease: "easeOut",
        delay: index * 0.1,
      },
    },
  };

  return (
    <motion.div variants={itemVariants} className="group">
      {/* Card Header */}
      <div className="flex items-center justify-between mb-3 bg-white px-4 py-3 rounded-2xl">
        <div className="flex items-center gap-3">
          <h3 className="text-base font-bold text-[#090909] truncate">
            {project.title}
          </h3>
          <span className="text-[#090909] opacity-50 text-xs whitespace-nowrap">
            {project.year}
          </span>
        </div>
        <div className="flex gap-1 flex-shrink-0">
          {[...Array(3)].map((_, i) => (
            <div
              key={i}
              className="w-1.5 h-1.5 rounded-full bg-[#090909] opacity-20"
            />
          ))}
        </div>
      </div>

      {/* Project Card */}
      <motion.div
        className={`relative h-[350px] lg:h-[400px] rounded-3xl overflow-hidden bg-white transition-all duration-300 ${
          disabled
            ? "cursor-wait opacity-70 pointer-events-none"
            : "cursor-pointer hover:shadow-2xl"
        }`}
        style={{ rotateX: rotate.x, rotateY: -rotate.y }}
        whileHover={!disabled ? { scale: 1.02 } : {}}
        transition={{ duration: 0.3, ease: "easeOut" }}
        onMouseMove={handleMouseMove}
        onMouseLeave={handleMouseLeave}
        onClick={handleClick}
      >
        {/* Project Image */}
        <div className="relative h-full rounded-3xl overflow-hidden">
          <img
            src={project.image}
            alt={project.title}
            className="absolute inset-0 w-full h-full object-cover p-1 rounded-3xl transition-all duration-300 ease-out group-hover:blur-sm group-hover:scale-105"
          />

          {/* Category Badge */}
          <div className="absolute top-4 left-4 px-3 py-1 bg-white/90 backdrop-blur-sm rounded-full">
            <span className="text-xs font-medium text-[#090909]">
              {project.category}
            </span>
          </div>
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
