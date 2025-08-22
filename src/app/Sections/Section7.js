import { motion, AnimatePresence } from "framer-motion";
import { PlusCircle, ChevronLeft, ChevronRight } from "lucide-react";
import { createRef, useEffect, useRef, useState } from "react";
import { Star, Plus } from "lucide-react";
import AnimatedStats from "./AnimatedStats";
import { cn } from "@/components/lib/utils";

export default function Section7() {
  const sectionRef = useRef(null);
  const cardsRef = useRef([]);
  const [currentTestimonial, setCurrentTestimonial] = useState(0);
  const [isMobile, setIsMobile] = useState(false);

  // Check if screen is mobile
  useEffect(() => {
    const checkMobile = () => {
      setIsMobile(window.innerWidth < 1024); // lg breakpoint
    };

    checkMobile();
    window.addEventListener("resize", checkMobile);
    return () => window.removeEventListener("resize", checkMobile);
  }, []);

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

      // Only animate cards on desktop
      if (!isMobile) {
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
    }
  }, [isMobile]);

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

  const nextTestimonial = () => {
    setCurrentTestimonial((prev) =>
      prev < testimonials.length - 1 ? prev + 1 : prev
    );
  };

  const prevTestimonial = () => {
    setCurrentTestimonial((prev) => (prev > 0 ? prev - 1 : prev));
  };

  const TestimonialCard = ({ testimonial, index, isCurrent = true }) => (
    <motion.div
      key={`${index}-${isCurrent}`}
      initial={isMobile ? { opacity: 0, x: 50 } : { opacity: 1, x: 0 }}
      animate={isMobile ? { opacity: 1, x: 0 } : { opacity: 1, x: 0 }}
      exit={isMobile ? { opacity: 0, x: -50 } : { opacity: 1, x: 0 }}
      transition={{ duration: 0.3, ease: "easeInOut" }}
      ref={(el) => {
        if (el && !isMobile) cardsRef.current[index] = el;
      }}
      className={`${
        isMobile ? "w-full h-[200px]" : "flex-1"
      } flex flex-col h-[400px] gap-1`}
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
        <p className="text-[#090909] font-semibold lg:text-2xl text-lg text-justify mt-auto">
          {testimonial.text}
        </p>
      </div>

      {/* Author Info Card */}
      <div className="bg-white rounded-2xl p-4 shadow-sm flex items-center gap-3">
        <div className="w-12 h-12 rounded-full bg-gray-300 flex items-center justify-center text-gray-600 font-semibold">
          {testimonial.author.charAt(0)}
        </div>
        <div>
          <div className="font-medium text-black text-sm">
            {testimonial.author}
          </div>
          <div className="text-gray-500 text-xs">{testimonial.company}</div>
        </div>
      </div>
    </motion.div>
  );
  function ImageTrailEffect({
    imageSources,
    content,
    containerClassName,
    maxTrailImages = 5,
    imageClassName = "w-40 h-48",
    triggerDistance = 20,
    useFadeEffect = false,
  }) {
    const wrapperRef = useRef(null);
    const imageRefs = useRef(imageSources.map(() => createRef()));
    const zIndexCounterRef = useRef(1);

    let imageIndex = 0;
    let lastPosition = { x: 0, y: 0 };

    const activateImage = (img, x, y) => {
      const containerBounds = wrapperRef.current?.getBoundingClientRect();
      const relativeX = x - containerBounds.left;
      const relativeY = y - containerBounds.top;

      img.style.left = `${relativeX}px`;
      img.style.top = `${relativeY}px`;

      if (zIndexCounterRef.current > 40) {
        zIndexCounterRef.current = 1;
      }

      img.style.zIndex = String(zIndexCounterRef.current++);
      img.dataset.status = "active";

      if (useFadeEffect) {
        setTimeout(() => {
          img.dataset.status = "inactive";
        }, 1500);
      }

      lastPosition = { x, y };
    };

    const calculateDistance = (x, y) => {
      return Math.hypot(x - lastPosition.x, y - lastPosition.y);
    };

    const deactivateImage = (img) => {
      img.dataset.status = "inactive";
    };

    const handleMouseMove = (e) => {
      if (
        calculateDistance(e.clientX, e.clientY) >
        window.innerWidth / triggerDistance
      ) {
        const leadImage =
          imageRefs.current[imageIndex % imageRefs.current.length]?.current;
        const tailImage =
          imageRefs.current[
            (imageIndex - maxTrailImages) % imageRefs.current.length
          ]?.current;

        if (leadImage) activateImage(leadImage, e.clientX, e.clientY);
        if (tailImage) deactivateImage(tailImage);

        imageIndex++;
      }
    };

    return (
      <section
        onMouseMove={handleMouseMove}
        onTouchMove={(e) => handleMouseMove(e.touches[0])}
        ref={wrapperRef}
        className={cn(
          `grid place-content-center h-[600px] w-full bg-background text-foreground
         overflow-hidden rounded-lg absolute top-0`,
          containerClassName
        )}
      >
        {imageSources.map((src, i) => (
          <img
            key={i}
            ref={imageRefs.current[i]}
            src={src}
            alt={`trail-${i}`}
            data-index={i}
            data-status="inactive"
            className={cn(
              "object-cover scale-0 opacity-0 data-[status='active']:scale-100 data-[status='active']:opacity-100 transition-transform data-[status='active']:duration-500 duration-300 data-[status='active']:ease-out-expo absolute -translate-y-[50%] -translate-x-[50%]",
              imageClassName
            )}
          />
        ))}
        {content}
      </section>
    );
  }

  return (
    <section ref={sectionRef} className="max-w-[90rem] mx-auto px-4 lg:px-0">
      <div className="lg:flex items-start mb-16">
        {/* What we do badge */}
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="text-[#090909] px-4 py-2 rounded-full flex items-center gap-2 text-sm font-medium"
        >
          <PlusCircle color="white" fill="black" />
          Testimonials
        </motion.div>

        {/* Services heading */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.2 }}
          className="lg:ml-40 lg:mt-0 mt-5"
        >
          <h2 className="text-4xl lg:text-9xl tracking-[-0.02em] font-bold text-center">
            Experiences.
          </h2>
        </motion.div>
      </div>

      {/* Desktop Layout */}
      <div className="hidden lg:flex flex-row gap-1 w-full">
        {/* Left Stats Section */}
        <div className="flex-1 space-y-12 h-full bg-white p-8 rounded-2xl shadow-sm hover:shadow-md transition-shadow duration-300">
          {/* Rating */}
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.8, delay: 0.6 }}
            className="flex justify-between"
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
              settle
            </div>
          </motion.div>
        </div>

        {/* Desktop Testimonial Cards */}
        {testimonials.map((testimonial, index) => (
          <TestimonialCard
            key={index}
            testimonial={testimonial}
            index={index}
          />
        ))}
      </div>

      {/* Mobile Layout */}
      <div className="lg:hidden">
        {/* Stats Section for Mobile */}
        <div className="bg-white p-6 rounded-2xl shadow-sm hover:shadow-md transition-shadow duration-300 mb-6">
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.8, delay: 0.6 }}
            className="flex justify-between items-center"
          >
            <div className="text-3xl font-semibold text-[#090909]">
              4.9<span className="text-lg">/5</span>
            </div>
            <p className="text-[#737373] text-sm font-medium text-right">
              We've delivered{" "}
              <span className="font-semibold text-[#090909]">
                (*)+ projects
              </span>
              <br />
              that help companies generate
              <br />
              real results.
            </p>
          </motion.div>
          <div className="text-right mt-4">
            <div className="text-lg font-medium text-[#090909]">settle</div>
          </div>
        </div>

        {/* Mobile Carousel */}
        <div className="relative">
          <div className="overflow-hidden">
            <AnimatePresence mode="wait">
              <TestimonialCard
                testimonial={testimonials[currentTestimonial]}
                index={currentTestimonial}
                isCurrent={true}
              />
            </AnimatePresence>
          </div>

          {/* Navigation Arrows */}
          <div className="flex justify-between items-center mt-4">
            <motion.button
              whileHover={{ scale: 1.1 }}
              whileTap={{ scale: 0.9 }}
              onClick={prevTestimonial}
              disabled={currentTestimonial === 0}
              className={`p-3 rounded-full border-2 transition-all duration-200 ${
                currentTestimonial === 0
                  ? "border-gray-200 text-gray-300 cursor-not-allowed"
                  : "border-[#090909] text-[#090909] hover:bg-[#090909] hover:text-white"
              }`}
            >
              <ChevronLeft className="w-5 h-5" />
            </motion.button>

            {/* Dots Indicator */}
            <div className="flex gap-2">
              {testimonials.map((_, index) => (
                <motion.div
                  key={index}
                  className={`w-2 h-2 rounded-full transition-all duration-200 ${
                    index === currentTestimonial
                      ? "bg-[#090909]"
                      : "bg-gray-300"
                  }`}
                  whileHover={{ scale: 1.2 }}
                  onClick={() => setCurrentTestimonial(index)}
                  style={{ cursor: "pointer" }}
                />
              ))}
            </div>

            <motion.button
              whileHover={{ scale: 1.1 }}
              whileTap={{ scale: 0.9 }}
              onClick={nextTestimonial}
              disabled={currentTestimonial === testimonials.length - 1}
              className={`p-3 rounded-full border-2 transition-all duration-200 ${
                currentTestimonial === testimonials.length - 1
                  ? "border-gray-200 text-gray-300 cursor-not-allowed"
                  : "border-[#090909] text-[#090909] hover:bg-[#090909] hover:text-white"
              }`}
            >
              <ChevronRight className="w-5 h-5" />
            </motion.button>
          </div>
        </div>
      </div>
      <div className="mt-28">
        <ImageTrailEffect
          imageSources={[
            "/bundu.png",
            "/bagh.png",
            "/arabian.png",
            "/bundu.png",
            "/bagh.png",
            "/arabian.png",
            "/bundu.png",
            "/bagh.png",
            "/arabian.png",
          ]}
          useFadeEffect={true}
        />
      </div>

      <div className="mt-28 max-w-[95rem] mx-auto">
        <AnimatedStats />
      </div>
    </section>
  );
}
