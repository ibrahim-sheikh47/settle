"use client";
import { motion, AnimatePresence } from "framer-motion";
import { PlusCircle } from "lucide-react";
import FlexCardsRow from "./FlexCardsRow";

export default function Section6() {
  return (
    <div>
      <div className="mt-30 max-w-[90rem] overflow-hidden mx-auto relative z-10 flex items-start">
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className=" text-[#090909] px-4 py-2 rounded-full flex items-center gap-2 text-[16px] font-medium"
        >
          <PlusCircle color="white" fill="black" />
          About us
        </motion.div>
        <div className="text-start flex flex-col ml-40 gap-5">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
          >
            <h2 className="text-xl font-bold">
              Settle <span className="text-sm align-super">®</span>
            </h2>
          </motion.div>
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className=""
          >
            <p className="text-6xl font-bold text-[#090909] leading-[1.1] tracking-[-0.02em]">
              How we launch{" "}
              <span className="text-[#737373]">
                websites and
                <br /> marketing campaigns.
              </span>
            </p>
            <p className="text-[#0a0a0a]/60 text-[16px] leading-[1.2] mt-10">
              See how our team combines creativity, technology, <br /> and
              strategy to build powerful digital solutions.
            </p>
          </motion.div>
        </div>
      </div>

      <FlexCardsRow />
    </div>
  );
}
