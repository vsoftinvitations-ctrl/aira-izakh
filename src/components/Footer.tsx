import React from "react";
import { weddingData } from "../data/weddingData";

export const Footer: React.FC = () => {
  return (
    <footer className="py-16 px-4 bg-[#FAF7F2] border-t border-[#C5A059]/30 text-center">
      <div className="max-w-xl mx-auto space-y-4">
        <div className="font-britani text-[#3A2E2B] py-2 flex flex-col items-center justify-center">
          <h2 className="font-britani text-3xl sm:text-5xl font-normal leading-snug py-0.5">
            {weddingData.couple.groom}
          </h2>
          <span className="font-britani text-2xl sm:text-4xl text-[#C5A059] my-1 font-normal">
            &amp;
          </span>
          <h2 className="font-britani text-3xl sm:text-5xl font-normal leading-snug py-0.5">
            {weddingData.couple.bride}
          </h2>
        </div>

        <p className="font-serif text-sm tracking-widest text-[#3A2E2B] font-medium">
          {weddingData.wedding.date.toUpperCase()}
        </p>

        <p className="font-britani text-xl sm:text-2xl text-[#C5A059] font-normal pt-2 leading-relaxed">
          <span className="whitespace-nowrap">“Two little souls, blessed in Christ,</span>{" "}
          <span className="whitespace-nowrap">beginning a journey of faith.”</span>
        </p>

        <div className="w-12 h-[1px] bg-[#C5A059]/40 mx-auto mt-6" />
        
        <p className="text-[10px] text-[#5C534E]/70 uppercase tracking-widest pt-4">
          {weddingData.wedding.venue} • {weddingData.wedding.location}
        </p>
      </div>
    </footer>
  );
};
