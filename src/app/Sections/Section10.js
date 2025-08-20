"use client";

import { useState, useEffect, useRef } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { Plus, Minus, MinusCircle, PlusCircle } from "lucide-react";

gsap.registerPlugin(ScrollTrigger);

export default function Section10() {
  const [openItems, setOpenItems] = useState(new Set());
  const sectionRef = useRef(null);
  const titleRef = useRef(null);
  const subtitleRef = useRef(null);
  const faqItemsRef = useRef([]);

  useEffect(() => {
    const ctx = gsap.context(() => {
      // Animate title
      gsap.fromTo(
        titleRef.current,
        {
          opacity: 0,
          y: 100,
          scale: 0.8,
        },
        {
          opacity: 1,
          y: 0,
          scale: 1,
          duration: 1.2,
          ease: "easeOut",
          scrollTrigger: {
            trigger: titleRef.current,
            start: "top 80%",
            end: "bottom 20%",
          },
        }
      );

      // Animate subtitle
      gsap.fromTo(
        subtitleRef.current,
        {
          opacity: 0,
          y: 50,
        },
        {
          opacity: 1,
          y: 0,
          duration: 0.8,
          delay: 0.3,
          ease: "easeOut",
          scrollTrigger: {
            trigger: subtitleRef.current,
            start: "top 80%",
          },
        }
      );

      // Animate FAQ items
      faqItemsRef.current.forEach((item, index) => {
        if (item) {
          gsap.fromTo(
            item,
            {
              opacity: 0,
              x: 100,
              scale: 0.95,
            },
            {
              opacity: 1,
              x: 0,
              scale: 1,
              duration: 0.6,
              delay: 0.1 * index,
              ease: "easeOut",
              scrollTrigger: {
                trigger: item,
                start: "top 85%",
              },
            }
          );
        }
      });
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  const toggleItem = (id) => {
    setOpenItems((prev) => {
      const newSet = new Set(prev);
      if (newSet.has(id)) {
        newSet.delete(id);
      } else {
        newSet.add(id);
      }
      return newSet;
    });
  };
  const faqData = [
    {
      id: 1,
      question:
        "What is Social Media Marketing and how can it help my business?",
      answer:
        "We build social media strategies that go beyond just filling up a feed — they spark conversations, grow communities, and convert followers into loyal customers. From daily account management to paid ad campaigns, we help your brand connect and convert.",
    },
    {
      id: 2,
      question: "What’s included in your Branding & Visual Identity service?",
      answer:
        "Your brand is more than just a logo — it’s how people see, feel, and remember you. We create cohesive visual identities, brand guidelines, and storytelling systems that help you stand out, connect emotionally, and make a lasting impression.",
    },
    {
      id: 3,
      question: "What types of Content Creation do you offer?",
      answer:
        "Content is the heartbeat of your online presence. We produce scroll-stopping reels, cinematic videos, high-quality photography, animations, and more — all designed to resonate with your audience and reflect your brand’s unique personality.",
    },
    {
      id: 4,
      question: "How can AI Integration improve my marketing?",
      answer:
        "We help you leverage AI to work smarter and faster — from generating on-brand content to creating intelligent chatbots and predictive insights. Our AI solutions boost efficiency and creativity without losing the human touch.",
    },
    {
      id: 5,
      question: "Do you manage Paid Advertising campaigns?",
      answer:
        "Yes. We run data-driven ad campaigns on platforms like Meta and Google, focusing on ROAS (Return on Ad Spend) rather than just reach. Our approach combines smart targeting, creative execution, and real-time analytics to deliver measurable results.",
    },
    {
      id: 6,
      question: "How do you approach Growth Marketing & Community Building?",
      answer:
        "We help brands grow with purpose by nurturing engaged communities and partnering with the right influencers. Through audience engagement, loyalty programs, and authentic collaborations, we turn casual followers into brand advocates.",
    },
  ];

  return (
    <section ref={sectionRef} className=" py-20 px-6 lg:px-12">
      <div className="max-w-7xl mx-auto">
        <div className="grid lg:grid-cols-2 gap-16 lg:gap-24 items-start">
          {/* Left Column - Title */}
          <div className="lg:sticky lg:top-20">
            <motion.h1
              ref={titleRef}
              className="text-4xl lg:text-8xl font-bold leading-none mb-8"
              style={{ color: "#090909" }}
            >
              FAQ.
            </motion.h1>
            <motion.p
              ref={subtitleRef}
              className="text-xs lg:text-sm font-medium text-[#737373]"
            >
              Got questions? We've got answers. Here's <br /> everything you
              need to know about working with us.
            </motion.p>
          </div>

          {/* Right Column - FAQ Items */}
          <div className="space-y-2">
            {faqData.map((item, index) => (
              <motion.div
                key={item.id}
                ref={(el) => (faqItemsRef.current[index] = el)}
                className="bg-white rounded-xl lg:px-6 px-3 py-1"
                initial={false}
              >
                <button
                  suppressHydrationWarning={true}
                  onClick={() => toggleItem(item.id)}
                  className="w-full flex items-center justify-between text-left group py-4 hover:opacity-70 transition-opacity duration-300 cursor-pointer"
                >
                  <h3
                    className="text-xs lg:text-sm font-medium lg:pr-8 pr-5 leading-tight"
                    style={{ color: "#090909" }}
                  >
                    {item.question}
                  </h3>
                  <motion.div
                    animate={{
                      rotate: openItems.has(item.id) ? 180 : 0,
                      scale: openItems.has(item.id) ? 1.1 : 1,
                    }}
                    whileHover={{ scale: 1.2 }}
                    whileTap={{ scale: 0.95 }}
                    transition={{
                      duration: 0.2,
                      ease: "easeOut",
                    }}
                    className="flex-shrink-0 group-hover:scale-110 transition-transform duration-300"
                  >
                    <AnimatePresence mode="wait">
                      {openItems.has(item.id) ? (
                        <motion.div
                          key="minus"
                          initial={{ opacity: 0, rotate: -90, scale: 0.8 }}
                          animate={{ opacity: 1, rotate: 0, scale: 1 }}
                          exit={{ opacity: 0, rotate: 90, scale: 0.8 }}
                          transition={{ duration: 0.2, ease: "easeOut" }}
                        >
                          <MinusCircle
                            fill="#090909"
                            size={20}
                            color="#fff"
                            strokeWidth={2.5}
                          />
                        </motion.div>
                      ) : (
                        <motion.div
                          key="plus"
                          initial={{ opacity: 0, rotate: 90, scale: 0.8 }}
                          animate={{ opacity: 1, rotate: 0, scale: 1 }}
                          exit={{ opacity: 0, rotate: -90, scale: 0.8 }}
                          transition={{ duration: 0.2, ease: "easeOut" }}
                        >
                          <PlusCircle
                            fill="#090909"
                            size={20}
                            color="#fff"
                            strokeWidth={2.5}
                          />
                        </motion.div>
                      )}
                    </AnimatePresence>
                  </motion.div>
                </button>

                <AnimatePresence initial={false}>
                  {openItems.has(item.id) && (
                    <motion.div
                      initial={{
                        height: 0,
                        opacity: 0,
                        y: -20,
                      }}
                      animate={{
                        height: "auto",
                        opacity: 1,
                        y: 0,
                      }}
                      exit={{
                        height: 0,
                        opacity: 0,
                        y: -20,
                      }}
                      transition={{
                        duration: 0.4,
                        ease: "easeOut",
                      }}
                      className="overflow-hidden"
                    >
                      <motion.p
                        className="text-gray-600 text-xs pb-4 pr-12"
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        exit={{ opacity: 0 }}
                        transition={{ delay: 0.1, duration: 0.3 }}
                      >
                        {item.answer}
                      </motion.p>
                    </motion.div>
                  )}
                </AnimatePresence>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
