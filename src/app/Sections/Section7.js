import { motion } from "framer-motion";
import { PlusCircle } from "lucide-react";
import { useEffect, useRef } from "react";
import { Star, Plus } from "lucide-react";
import AnimatedStats from "./AnimatedStats";

export default function Section7() {
  const sectionRef = useRef(null);
  const cardsRef = useRef([]);

  useEffect(() => {
    if (sectionRef.current) {
      // Animate section entrance
      sectionRef.current.style.opacity = "0";
      sectionRef.current.style.transform = "translateY(50px)";

      setTimeout(() => {
        sectionRef.current.style.transition = "all 1s ease-out";
        sectionRef.current.style.opacity = "1";
        sectionRef.current.style.transform = "translateY(0px)";
      }, 100);

      // Animate cards with stagger
      cardsRef.current.forEach((card, index) => {
        if (card) {
          // Set initial state
          card.style.opacity = "0";
          card.style.transform = "translateY(30px) scale(0.95)";

          // Animate in
          setTimeout(() => {
            card.style.transition =
              "all 0.8s cubic-bezier(0.68, -0.55, 0.265, 1.55)";
            card.style.opacity = "1";
            card.style.transform = "translateY(0px) scale(1)";
          }, 300 + index * 200);

          // Add hover effects
          const handleMouseEnter = () => {
            card.style.transform = "translateY(-5px) scale(1.02)";
            card.style.transition = "all 0.3s ease-out";
          };

          const handleMouseLeave = () => {
            card.style.transform = "translateY(0px) scale(1)";
            card.style.transition = "all 0.3s ease-out";
          };

          card.addEventListener("mouseenter", handleMouseEnter);
          card.addEventListener("mouseleave", handleMouseLeave);

          // Cleanup function
          return () => {
            card.removeEventListener("mouseenter", handleMouseEnter);
            card.removeEventListener("mouseleave", handleMouseLeave);
          };
        }
      });
    }
  }, []);

  const testimonials = [
    {
      text: "Incredible team! They delivered exactly what we needed, on time and beyond expectations.",
      author: "James Carter",
      company: "Wilson & Co",
      avatar: "/professional-man.png",
    },
    {
      text: "A smooth process from start to finish. Highly professional team!",
      author: "Emily Davis",
      company: "StartUp Hub",
      avatar: "/professional-woman-diverse.png",
    },
    {
      text: "Our new branding is exactly what we envisioned—clean, modern, and unique. #1 in our industry.",
      author: "Anna Martinez",
      company: "Marketing Director",
      avatar: "/marketing-professional.png",
    },
  ];

  const clientAvatars = [
    "/client-one-abstract.png",
    "/abstract-geometric-shapes.png",
    "/abstract-client-three.png",
    "/client-four.png",
  ];

  return (
    <section ref={sectionRef} className="max-w-[90rem] mx-auto mt-30">
      <div className="flex items-start mb-16">
        {/* What we do badge */}
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className=" text-[#090909] px-4 py-2 rounded-full flex items-center gap-2 text-sm font-medium"
        >
          <PlusCircle color="white" fill="black" />
          Testimonials
        </motion.div>

        {/* Services heading */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.2 }}
          className="ml-40"
        >
          <h2 className="text-7xl lg:text-9xl tracking-[-0.02em] font-bold">
            Experiences.
          </h2>

          <motion.p
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.6, delay: 0.4 }}
            className="text-lg ml-2 font-semibold text-[#090909] mt-5"
          >
            ©2025
          </motion.p>
        </motion.div>
      </div>

      <div className="flex flex-row gap-1 w-full">
        {/* Left Stats Section */}
        <div className="flex-1 space-y-12 h-full bg-white p-8 rounded-2xl shadow-sm hover:shadow-md transition-shadow duration-300">
          {/* Rating */}
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.8, delay: 0.6 }}
            className="flex  justify-between "
          >
            <div className="text-4xl font-semibold text-[#090909] mb-3">
              4.9<span className="text-xl">/5</span>
            </div>
            <p className="text-[#737373] text-[16px] font-medium">
              We've delivered{" "}
              <span className="font-semibold text-[#090909]">(*)+ </span>
              <br />
              <span className="font-semibold text-[#090909]">
                projects
              </span>{" "}
              that help
              <br /> companies generate real
              <br /> results.
            </p>
          </motion.div>

          {/* Fabrica Branding */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.8 }}
            className="space-y-4 flex"
          >
            <div className="text-lg font-medium text-[#090909] ml-auto">
              settle®
            </div>
          </motion.div>
        </div>

        {/* Testimonial Cards */}
        {testimonials.map((testimonial, index) => (
          <div
            key={index}
            ref={(el) => {
              if (el) cardsRef.current[index] = el;
            }}
            className="flex-1 flex flex-col h-[400px] gap-1" // no bg here
          >
            {/* Testimonial Content Card */}
            <div className="bg-white rounded-2xl p-8 shadow-sm hover:shadow-md transition-shadow duration-300 flex flex-col flex-grow">
              {/* Stars and Plus Icon */}
              <div className="flex justify-between items-start mb-6">
                <div className="flex">
                  {[...Array(5)].map((_, i) => (
                    <Star
                      key={i}
                      className="w-3 h-3 fill-orange-400 text-orange-400"
                    />
                  ))}
                </div>
                <Plus className="w-5 h-5 text-[#737373] group-hover:text-gray-600 transition-colors" />
              </div>

              {/* Testimonial Text */}
              <p className="text-[#090909] font-semibold text-2xl text-justify mt-auto">
                {testimonial.text}
              </p>
            </div>

            {/* Author Info Card */}
            <div className="bg-white rounded-2xl p-4 shadow-sm flex items-center gap-3">
              <img
                src={testimonial.avatar || "/placeholder.svg"}
                alt={testimonial.author}
                className="w-12 h-12 rounded-full"
              />
              <div>
                <div className="font-medium text-black text-sm">
                  {testimonial.author}
                </div>
                <div className="text-gray-500 text-xs">
                  {testimonial.company}
                </div>
              </div>
            </div>
          </div>
        ))}
      </div>
      <AnimatedStats />
    </section>
  );
}
