import React from 'react';
import { Sparkles } from 'lucide-react';

export const ImpactQuoteSection: React.FC = () => {
  return (
    <section className="py-20 md:py-28 bg-gradient-to-b from-[#F7F1E6] via-[#F3E9D7] to-[#FAF8F5] relative overflow-hidden text-center border-y border-[#E2C982]/30">
      
      {/* Subtle Background Circles */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[500px] h-[500px] rounded-full border border-[#D8B86A]/20 pointer-events-none"></div>
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[700px] h-[700px] rounded-full border border-[#E2C982]/10 pointer-events-none"></div>

      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Subtle Icon */}
        <div className="w-12 h-12 mx-auto rounded-full bg-white border border-[#D8B86A]/40 flex items-center justify-center text-[#9E7A2E] mb-6 shadow-sm">
          <Sparkles className="w-5 h-5 text-[#D8B86A]" />
        </div>

        {/* Primary Quote */}
        <h2 className="font-serif text-3xl sm:text-5xl md:text-6xl font-bold text-[#2C221E] tracking-tight leading-tight">
          "Seja o seu próprio padrão de beleza."
        </h2>

        {/* Secondary Word */}
        <p className="mt-4 font-serif text-3xl sm:text-4xl md:text-5xl italic font-semibold text-[#9E7A2E]">
          Harmonize-se.
        </p>

        {/* Decorative Line */}
        <div className="w-24 h-0.5 bg-gradient-to-r from-transparent via-[#D8B86A] to-transparent mx-auto mt-8 mb-4"></div>

        <p className="text-xs uppercase tracking-widest text-[#7A6248] font-mono">
          Dra. Nayara Magalhães • Biomédica Esteta
        </p>

      </div>
    </section>
  );
};
