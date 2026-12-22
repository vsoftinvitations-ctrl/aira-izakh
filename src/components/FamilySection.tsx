import React from "react";
import { motion } from "framer-motion";
import { weddingData } from "../data/weddingData";

export const FamilySection: React.FC = () => {
  const hasFather = Boolean(weddingData.family.father.trim());
  const hasMother = Boolean(weddingData.family.mother.trim());
  const hasParents = hasFather || hasMother;

  return (
    <section id="family" className="relative py-20 px-4 bg-[#F5EFEB] overflow-hidden">
      {/* Background Watermark / Shade Image */}
      <div className="absolute inset-0 z-0 pointer-events-none overflow-hidden">
        <img
          src="/images/image copy 4.png"
          alt="Family Blessings Background Shade"
          className="w-full h-full object-cover object-top opacity-60 filter contrast-105 brightness-105"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-[#F5EFEB]/20 via-[#F5EFEB]/25 to-[#F5EFEB]/65" />
      </div>

      <div className="relative z-10 max-w-4xl mx-auto text-center">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="mb-14"
        >
          <p className="text-xs tracking-[0.3em] text-[#C5A059] font-medium uppercase mb-2">
            Parents &amp; Family Blessings
          </p>
          <h2 className="font-serif text-3xl sm:text-4xl text-[#3A2E2B] font-semibold tracking-wide">
            WITH HEARTS FILLED WITH JOY AND GRATITUDE
          </h2>
          <div className="w-16 h-[1px] bg-[#C5A059] mx-auto mt-4" />
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8, delay: 0.2 }}
          className="paper-card max-w-xl mx-auto p-8 sm:p-10 rounded-sm text-center border border-[#C5A059]/30 relative"
        >
          <p className="text-xs tracking-[0.2em] text-[#C5A059] font-medium uppercase mb-4">
            Beloved Little Ones
          </p>
          <h3 className="font-serif text-2xl sm:text-3xl text-[#3A2E2B] font-medium leading-snug">
            {weddingData.couple.groom}
          </h3>
          <p className="font-script text-2xl text-[#C5A059] my-1">&amp;</p>
          <h3 className="font-serif text-2xl sm:text-3xl text-[#3A2E2B] font-medium leading-snug">
            {weddingData.couple.bride}
          </h3>

          {hasParents && (
            <div className="mt-6 pt-5 border-t border-[#C5A059]/25">
              <p className="text-[11px] tracking-[0.2em] text-[#C5A059] font-medium uppercase mb-2">
                Lovingly Invited By Parents
              </p>
              <p className="font-serif text-lg sm:text-xl text-[#3A2E2B] font-medium">
                {[weddingData.family.father, weddingData.family.mother].filter(Boolean).join(" & ")}
              </p>
            </div>
          )}
        </motion.div>
      </div>
    </section>
  );
};
