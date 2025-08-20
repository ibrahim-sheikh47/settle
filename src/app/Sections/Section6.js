"use client";
import { motion, AnimatePresence } from "framer-motion";
import { PlusCircle } from "lucide-react";
import FlexCardsRow from "./FlexCardsRow";

export default function Section6() {
  return (
    <div>
      <div className=" max-w-[95rem] overflow-hidden mx-auto relative z-10 lg:flex items-start">
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className=" text-[#090909] px-4 py-2 rounded-full flex items-center gap-2 text-[16px] font-medium"
        >
          <PlusCircle color="white" fill="black" />
          About us
        </motion.div>
        <div className="text-start flex flex-col lg:ml-40 px-5 gap-5">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
          >
            <h2 className="text-xl font-bold lg:block hidden">
              Settle <span className="text-sm align-super"></span>
            </h2>
          </motion.div>
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className=""
          >
            <p className="lg:text-6xl text-3xl font-bold text-[#090909]/80  tracking-[-0.02em]">
              How we craft{" "}
              <span className="text-[#737373]">
                digital <br /> experiences, grow brands
                <br /> and drive real results.
              </span>
            </p>
            <p className="text-[#0a0a0a]/60 text-[16px] leading-[1.8] mt-10 text-justify">
              Our team combines{" "}
              <span className="font-bold text-[#090909]/80">strategy</span>,{" "}
              <span className="font-bold text-[#090909]/80">creativity</span>,
              and{" "}
              <span className="font-bold text-[#090909]/80">
                cutting-edge technology
              </span>{" "}
              to deliver impactful <br className="hidden lg:block" /> solutions
              across{" "}
              <span className="font-bold text-[#090909]/80">
                social media marketing,
              </span>
              <span className="font-bold text-[#090909]/80">
                branding & visual identity,{" "}
              </span>{" "}
              <span className="font-bold text-[#090909]/80">
                content creation,
              </span>{" "}
              <span className="font-bold text-[#090909]/80">
                {" "}
                AI <br className="hidden lg:block" />
                integration,
              </span>{" "}
              <span className="font-bold text-[#090909]/80">
                paid advertising,
              </span>{" "}
              and{" "}
              <span className="font-bold text-[#090909]/80">
                growth marketing & community building
              </span>{" "}
              . Every campaign and project <br className="hidden lg:block" />
              is designed to elevate your brand, engage your audience, and
              generate measurable results.
            </p>
          </motion.div>
        </div>
      </div>

      <FlexCardsRow />
    </div>
  );
}
