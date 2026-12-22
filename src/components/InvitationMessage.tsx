import React from "react";
import { motion } from "framer-motion";
import { weddingData } from "../data/weddingData";

export const InvitationMessage: React.FC = () => {
  return (
    <section className="py-20 px-4 bg-[#FAF7F2] text-center flex justify-center">
      <motion.div
        initial={{ opacity: 0, y: 25 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 1 }}
        className="max-w-3xl mx-auto space-y-6"
      >
        <p className="text-xs tracking-[0.3em] text-[#C5A059] font-semibold uppercase">
          {weddingData.heading}
        </p>

        <div className="inline-block w-12 h-[1px] bg-[#C5A059]" />

        <div className="space-y-4">
          {weddingData.message.map((paragraph, idx) => (
            <p
              key={idx}
              className={
                idx === 0
                  ? "font-serif text-2xl sm:text-3xl text-[#3A2E2B] font-light leading-relaxed"
                  : "font-serif text-lg sm:text-xl text-[#5C534E] font-light leading-relaxed"
              }
            >
              {paragraph}
            </p>
          ))}
        </div>

        <div className="inline-block w-12 h-[1px] bg-[#C5A059]" />
      </motion.div>
    </section>
  );
};
