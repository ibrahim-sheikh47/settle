"use client";

import { useEffect, useRef } from "react";
import { motion, useInView } from "framer-motion";
import { Circle } from "lucide-react";

const FlexCardsRow = () => {
  const containerRef = useRef(null);
  const cardsRef = useRef([]);
  const isInView = useInView(containerRef, { once: true });

  const cards = [
    {
      id: "01",
      title: "The team that",
      subtitle: "communicates every step",
      icon: "/diverse-team-meeting.png",
      dots: 1,
    },
    {
      id: "02",
      title: "Customized solutions",
      subtitle: "for your unique needs",
      icon: "/document-papers-stack.png",
      dots: 2,
    },
    {
      id: "03",
      title: "Transparent pricing",
      subtitle: "with no hidden fees",
      icon: "/chart-graph-analytics.PNG",
      dots: 3,
    },
    {
      id: "04",
      title: "Proven track record",
      subtitle: "with measurable results",
      icon: "/analytics-dashboard-dark.png",
      dots: 4,
    },
  ];

  // Function to render dots with correct fill
  const renderDots = (filledCount, cardIndex) => {
    return (
      <div className="flex gap-1 mb-4" id={`dots-card-${cardIndex}`}>
        {Array.from({ length: 4 }, (_, i) => (
          <Circle
            key={i}
            size={9}
            className={
              i < filledCount
                ? "text-[#0a0a0a] fill-[#0a0a0a]"
                : "text-[#e9e9e9] fill-[#e9e9e9]"
            }
          />
        ))}
      </div>
    );
  };

  useEffect(() => {
    if (isInView && containerRef.current) {
      // Simple entrance animation without GSAP
      cardsRef.current.forEach((card, index) => {
        if (card) {
          // Set initial state
          card.style.opacity = "0";
          card.style.transform = "translateY(50px) scale(0.9)";

          // Animate in
          setTimeout(() => {
            card.style.transition = "all 0.8s ease-out";
            card.style.opacity = "1";
            card.style.transform = "translateY(0px) scale(1)";
          }, index * 150);

          // Add hover effects
          card.addEventListener("mouseenter", () => {
            card.style.transform = "translateY(-8px) scale(1.02)";
            card.style.transition = "all 0.3s ease-out";
          });

          card.addEventListener("mouseleave", () => {
            card.style.transform = "translateY(0px) scale(1)";
            card.style.transition = "all 0.3s ease-out";
          });
        }
      });

      // Animate dots after cards load
      setTimeout(() => {
        cards.forEach((_, index) => {
          const dotsContainer = document.getElementById(`dots-card-${index}`);
          if (dotsContainer) {
            const dots = dotsContainer.querySelectorAll("svg");
            dots.forEach((dot, dotIndex) => {
              dot.style.opacity = "0";
              dot.style.transform = "scale(0)";
              setTimeout(() => {
                dot.style.transition =
                  "all 0.3s cubic-bezier(0.68, -0.55, 0.265, 1.55)";
                dot.style.opacity = "1";
                dot.style.transform = "scale(1)";
              }, dotIndex * 100);
            });
          }
        });
      }, 800);
    }
  }, [isInView]);

  return (
    <div ref={containerRef} className="w-full py-12 mt-10 lg:mt-20">
      <div className="mx-auto px-4">
        <motion.div
          className="flex flex-col lg:flex-row gap-1"
          initial={{ opacity: 0 }}
          animate={isInView ? { opacity: 1 } : { opacity: 0 }}
          transition={{ duration: 0.6 }}
        >
          {cards.map((card, index) => (
            <motion.div
              key={card.id}
              ref={(el) => (cardsRef.current[index] = el)}
              className="flex-1 bg-white rounded-2xl p-6 shadow-sm border border-gray-100 relative cursor-pointer"
              whileHover={{
                boxShadow: "0 10px 30px rgba(0,0,0,0.1)",
                transition: { duration: 0.2 },
              }}
            >
              {/* Number indicator */}
              <div className="absolute top-4 right-6 text-xs font-medium text-gray-500">
                {card.id}
              </div>

              {/* Dots indicator */}
              {renderDots(card.dots, index)}

              {/* Content */}
              <div className="flex items-start gap-4">
                <div className="flex-shrink-0">
                  <img
                    src={card.icon || "/placeholder.svg"}
                    alt=""
                    className="w-10 h-10 rounded-lg object-cover"
                  />
                </div>
                <div className="flex-1 min-w-0">
                  <h3 className="text-sm font-semibold text-[#090909] leading-tight mb-1">
                    {card.title}
                  </h3>
                  <p className="text-sm font-semibold text-[#090909] leading-tight">
                    {card.subtitle}
                  </p>
                </div>
              </div>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </div>
  );
};

export default FlexCardsRow;
