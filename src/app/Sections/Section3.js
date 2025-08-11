"use client";
import { motion } from "framer-motion";
import { useState } from "react";

export default function Section3() {
  const projects = [
    {
      id: 1,
      title: "Arcadian Cafe",
      year: "/2025",
      image: "/Arcadian.png",
      logo: "⚡",
    },
    {
      id: 2,
      title: "Arabian Delights",
      year: "/2025",
      image: "/arabian.png",
      logo: "👁️",
    },
    {
      id: 3,
      title: "Bagh",
      year: "/2025",
      image: "/bagh2.png",
      logo: "👁️",
    },
    {
      id: 4,
      title: "Bundu Khan",
      year: "/2025",
      image: "/bundu.png",
      logo: "👁️",
    },
    {
      id: 5,
      title: "Spice Arena",
      year: "/2025",
      image: "/spice.png",
      logo: "👁️",
    },
    {
      id: 6,
      title: "Gwadar Development Authority",
      year: "/2025",
      image: "/gwadar.png",
      logo: "👁️",
    },
  ];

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
    <section className="min-h-screen bg-[#f5f5f5] px-8">
      <div className="max-w-[90rem] mx-auto">
        {/* Header */}
        <motion.div
          className="flex justify-between items-center mb-16"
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
              {" "}
              <h1 className="text-[150px] font-bold text-[#090909] mb-2">
                Projects.
              </h1>
              <p className="text-[#090909] text-2xl font-semibold ml-auto">
                ©2025
              </p>
            </div>
          </motion.div>
          <motion.div className="max-w-xs text-right" variants={itemVariants}>
            <p className="text-[#090909] opacity-70 text-base leading-relaxed">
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
            <TiltCard key={project.id} project={project} />
          ))}
        </motion.div>
      </div>
    </section>
  );
}

// Tilt Card Component
function TiltCard({ project }) {
  const [rotate, setRotate] = useState({ x: 0, y: 0 });

  const handleMouseMove = (e) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const x = ((e.clientY - rect.top) / rect.height - 0.5) * 10; // tilt max 10deg
    const y = ((e.clientX - rect.left) / rect.width - 0.5) * 10;
    setRotate({ x, y });
  };

  const handleMouseLeave = () => {
    setRotate({ x: 0, y: 0 });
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
        whileHover={{ scale: 1.02 }}
        transition={{ duration: 0.3, ease: "easeOut" }}
      >
        {/* Image */}
        <motion.div
          className="group relative h-[500px] rounded-3xl overflow-hidden"
          style={{ rotateX: rotate.x, rotateY: -rotate.y }}
          whileHover={{ scale: 1.001 }}
          transition={{ duration: 0.5, ease: "easeOut" }}
        >
          <img
            src={project.image}
            alt={project.title}
            className="absolute inset-0 w-full h-full object-cover p-1 rounded-3xl bg-white transition-all duration-500 ease-out group-hover:blur-sm group-hover:scale-101"
          />
        </motion.div>

        {/* Overlay */}
        <motion.div
          className="absolute inset-0 flex items-center justify-center "
          initial={{ opacity: 1 }}
          transition={{ duration: 0.4 }}
        >
          <motion.div
            className="flex items-center gap-3 px-5 py-2 rounded-full bg-[#f5f5f5]"
            transition={{ duration: 0.3 }}
            whileHover={{ fontSize: "10px" }}
          >
            <span className="text-2xl">{project.logo}</span>
            <span className="text-[#090909] font-bold text-lg">
              {project.title.replace(".", "")}
            </span>
          </motion.div>
        </motion.div>
      </motion.div>
    </motion.div>
  );
}


