"use client";
import { motion, AnimatePresence } from "framer-motion";
import { Plus, PlusCircle } from "lucide-react";
import { useState } from "react";

export default function Section5() {
  const [expandedService, setExpandedService] = useState(null);

  const services = [
    {
      id: "001",
      title: "Social media marketing",
      description:
        "We build social media strategies that do more than just fill up a feed — they spark conversations, grow communities, and convert followers into loyal customers. From daily management to paid ad campaigns, we’ve got you covered.",
      image: "/service1.png",
      categories: ["Strategy ", "Management ", "Paid Ads", "4+"],
    },
    {
      id: "002",
      title: "Branding & Visual Identity",
      description:
        "Your brand is more than just a logo — it’s how the world sees, feels, and remembers you. We develop cohesive visual identities and branding systems that help you stand out, connect emotionally, and leave a lasting impression.",
      image: "/service2.png",
      categories: ["Logo ", "Guidelines ", "Brand Storytelling", "6+"],
    },

    {
      id: "003",
      title: "Content Creation",
      description:
        "Content is the heartbeat of your digital presence. From scroll-stopping reels and cinematic videos to high-quality photos and animations, we create visuals that resonate with your audience and reflect your brand's essence.",
      image: "/service3.png",
      categories: [
        "Photography ",
        "Videography ",
        "Link building",
        "Reels",
        "Animations",
        "5+",
      ],
    },
    {
      id: "004",
      title: "AI Integration",
      description:
        "We help you unlock the power of AI to scale your marketing smarter and faster. From generating on-brand content to building intelligent chatbots and predictive insights, our AI solutions bring efficiency, creativity, and results — without losing the human touch.",
      image: "/service4.png",
      categories: ["Automation ", "Content ", "Optimization", "8+"],
    },
    {
      id: "005",
      title: "Paid Advertising",
      description:
        "We use smart targeting, creative execution, and real-time analytics to build ad campaigns that deliver real results. Whether it's Meta or Google, we focus on ROAS, not just reach.",
      image: "/service5.png",
      categories: ["Meta Ads ", "Google Ads ", "Conversion Funnels", "8+"],
    },
    {
      id: "006",
      title: "Growth Marketing & Community Building",
      description:
        "We help brands grow with purpose. By nurturing communities and leveraging the right voices, we turn casual scrollers into engaged fans and brand advocates.",
      image: "/service5.png",
      categories: [
        "Audience Engagement",
        "Influencer Collaborations ",
        "Loyalty Programs",
        "8+",
      ],
    },
  ];

  const toggleService = (serviceId) => {
    setExpandedService(expandedService === serviceId ? null : serviceId);
  };

  return (
    <section
      className="min-h-screen text-white px-8 py-16 relative rounded-3xl w-full"
      style={{
        backgroundImage: "url('/bg-img.jpg')",
        backgroundSize: "cover",
        backgroundPosition: "center",
        backgroundRepeat: "no-repeat",
      }}
    >
      {/* Dark overlay for better text readability */}
      {/* <div className="absolute inset-0 bg-[#090909]/80"></div> */}

      <div className="max-w-7xl mx-auto relative z-10">
        {/* Header */}
        <div className="flex items-start mb-16">
          {/* What we do badge */}
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className=" text-white px-4 py-2 rounded-full flex items-center gap-2 text-sm font-medium"
          >
            <PlusCircle color="black" fill="white" />
            What we do
          </motion.div>

          {/* Services heading */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="ml-30"
          >
            <h2 className="text-7xl lg:text-9xl font-bold">Services.</h2>
          </motion.div>

          {/* Number indicator */}
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.4 }}
            className="text-[#737373] font-bold text-4xl"
          >
            (6)
          </motion.div>
        </div>

        {/* Services List */}
        <div className="space-y-0">
          {services.map((service, index) => (
            <motion.div
              key={service.id}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.1 * index }}
              className="border-b border-[#737373]/30 last:border-b-0"
            >
              {/* Service Header - Always Visible */}
              <div
                className="flex items-center justify-between py-8 cursor-pointer transition-colors duration-300"
                onClick={() => toggleService(service.id)}
              >
                <div className="flex items-center gap-8">
                  <span className="text-white text-lg font-mono">
                    ({service.id})
                  </span>
                  <h3 className="text-xl lg:text-2xl font-medium">
                    {service.title}
                  </h3>
                </div>

                <motion.button
                  className="w-12 h-12 rounded-full border border-gray-600 flex items-center justify-center cursor-pointer hover:bg-white hover:text-[#090909] transition-colors duration-300"
                  animate={{ rotate: expandedService === service.id ? 45 : 0 }}
                  transition={{ duration: 0.3 }}
                >
                  <Plus />
                </motion.button>
              </div>

              {/* Expanded Content */}
              <AnimatePresence>
                {expandedService === service.id && (
                  <motion.div
                    initial={{ height: 0, opacity: 0 }}
                    animate={{ height: "auto", opacity: 1 }}
                    exit={{ height: 0, opacity: 0 }}
                    transition={{ duration: 0.4, ease: "easeInOut" }}
                    className="overflow-hidden"
                  >
                    <div className="pb-8 pl-16">
                      <div className="flex flex-col lg:flex-row gap-8 items-start">
                        {/* Service Image */}
                        <motion.div
                          initial={{ scale: 0.8, opacity: 0 }}
                          animate={{ scale: 1, opacity: 1 }}
                          transition={{ duration: 0.4, delay: 0.1 }}
                          className="flex-shrink-0"
                        >
                          <div className="w-32 h-32 rounded-2xl overflow-hidden bg-gray-800/50 backdrop-blur-sm">
                            <img
                              src={service.image || "/placeholder.svg"}
                              alt={service.title}
                              className="w-full h-full object-cover"
                            />
                          </div>
                        </motion.div>

                        {/* Service Details */}
                        <div className="flex-1">
                          <motion.h4
                            initial={{ y: 20, opacity: 0 }}
                            animate={{ y: 0, opacity: 1 }}
                            transition={{ duration: 0.4, delay: 0.2 }}
                            className="text-2xl lg:text-3xl font-bold mb-4"
                          >
                            {service.title}
                          </motion.h4>

                          <motion.p
                            initial={{ y: 20, opacity: 0 }}
                            animate={{ y: 0, opacity: 1 }}
                            transition={{ duration: 0.4, delay: 0.3 }}
                            className="text-[#737373] text-[16px] font-bold mb-6"
                          >
                            {service.description}
                          </motion.p>
                        </div>

                        {/* Categories */}
                        <motion.div
                          initial={{ x: 20, opacity: 0 }}
                          animate={{ x: 0, opacity: 1 }}
                          transition={{ duration: 0.4, delay: 0.4 }}
                          className="flex-shrink-0"
                        >
                          <h5 className="text-[#f5f5f5] text-sm font-medium mb-4">
                            Categories
                          </h5>
                          <div className="flex flex-wrap gap-2 max-w-xs">
                            {service.categories.map((category, idx) => (
                              <motion.span
                                key={idx}
                                initial={{ scale: 0.8, opacity: 0 }}
                                animate={{ scale: 1, opacity: 1 }}
                                transition={{
                                  duration: 0.3,
                                  delay: 0.5 + idx * 0.1,
                                }}
                                className="px-3 py-1 bg-white backdrop-blur-sm text-[#090909] text-sm rounded-full"
                              >
                                {category}
                              </motion.span>
                            ))}
                          </div>
                        </motion.div>
                      </div>
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </motion.div>
          ))}
        </div>

        {/* Get Started Button */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.8 }}
          className="flex justify-center mt-16"
        >
          <button className="bg-white text-[#090909] px-8 py-4 rounded-full font-medium hover:bg-gray-100 transition-colors duration-300 backdrop-blur-sm cursor-pointer">
            Get started
          </button>
        </motion.div>
      </div>
    </section>
  );
}
