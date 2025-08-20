"use client";
import { motion } from "framer-motion";
import { useState } from "react";
import { useRouter } from "next/navigation";
import AnimatedPixelsLoop from "./AnimatedPixelsLoop";

export default function Section3() {
  const router = useRouter();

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
    // Immediate navigation without waiting for animations
    router.push(`/projects/${slug}`);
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
      {/* <AnimatedPixelsLoop/> */}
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
              <h1 className="lg:text-[150px] text-4xl font-bold text-[#090909] mb-2">
                Projects.
              </h1>
            </div>
          </motion.div>
          <motion.div className="max-w-xs text-center lg:text-right" variants={itemVariants}>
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
            />
          ))}
        </motion.div>
      </div>
    </section>
  );
}

// Tilt Card Component
function TiltCard({ project, onClick }) {
  const [rotate, setRotate] = useState({ x: 0, y: 0 });
  const [isClicked, setIsClicked] = useState(false);

  const handleMouseMove = (e) => {
    if (isClicked) return; // Don't update rotation if clicked
    const rect = e.currentTarget.getBoundingClientRect();
    const x = ((e.clientY - rect.top) / rect.height - 0.5) * 10;
    const y = ((e.clientX - rect.left) / rect.width - 0.5) * 10;
    setRotate({ x, y });
  };

  const handleMouseLeave = () => {
    if (isClicked) return;
    setRotate({ x: 0, y: 0 });
  };

  const handleClick = () => {
    setIsClicked(true);
    onClick(); // Immediate navigation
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
      <div className="flex items-center justify-between mb-2 bg-white px-5 py-3 rounded-2xl">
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
        className="group relative h-[500px] rounded-3xl overflow-hidden cursor-pointer"
        style={{ rotateX: rotate.x, rotateY: -rotate.y }}
        whileHover={!isClicked ? { scale: 1.02 } : {}}
        whileTap={{ scale: 0.98 }}
        transition={{ duration: 0.1, ease: "easeOut" }} // Faster transition
        onMouseMove={handleMouseMove}
        onMouseLeave={handleMouseLeave}
        onClick={handleClick}
      >
        {/* Image */}
        <motion.div
          className="group relative h-[500px] rounded-3xl overflow-hidden"
          style={{ rotateX: rotate.x, rotateY: -rotate.y }}
          whileHover={!isClicked ? { scale: 1.001 } : {}}
          transition={{ duration: 0.1, ease: "easeOut" }} // Faster transition
        >
          <img
            src={project.image}
            alt={project.title}
            className="absolute inset-0 w-full h-full object-cover p-1 rounded-3xl bg-white transition-all duration-200 ease-out group-hover:blur-sm group-hover:scale-101"
          />
        </motion.div>

        {/* Overlay */}
        <motion.div
          className="absolute inset-0 flex items-center justify-center"
          initial={{ opacity: 1 }}
          transition={{ duration: 0.2 }}
        >
          <motion.div
            className="flex items-center gap-3 px-4 py-2 rounded-full bg-[#f5f5f5]"
            transition={{ duration: 0.1 }}
            whileHover={!isClicked ? { scale: 1.05 } : {}}
          >
            <span className="text-[#090909] font-bold text-base">
              {project.title.replace(".", "")}
            </span>
          </motion.div>
        </motion.div>
      </motion.div>
    </motion.div>
  );
}
