import React from 'react';
import { Sparkles, Ear, SlidersHorizontal, Heart, CheckCircle2 } from 'lucide-react';
import { PILARS, getWhatsAppUrl } from '../data/siteData';

export const PersonalizedCareSection: React.FC = () => {
  const getPillarIcon = (num: string) => {
    switch (num) {
      case '01':
        return <Ear className="w-6 h-6 text-[#D8B86A]" />;
      case '02':
        return <SlidersHorizontal className="w-6 h-6 text-[#D8B86A]" />;
      case '03':
      default:
        return <Heart className="w-6 h-6 text-[#D8B86A]" />;
    }
  };

  return (
    <section id="atendimento" className="py-20 md:py-28 bg-[#FAF8F5] relative overflow-hidden">
      
      {/* Decorative Blur Spheres */}
      <div className="absolute top-1/2 -left-20 w-96 h-96 bg-[#F3E9D7] rounded-full blur-3xl pointer-events-none"></div>
      <div className="absolute bottom-10 right-10 w-80 h-80 bg-[#E2C982]/15 rounded-full blur-3xl pointer-events-none"></div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-[#F3E9D7] border border-[#D8B86A]/40 text-xs font-medium text-[#7A5B1E] uppercase tracking-widest mb-4">
            <Sparkles className="w-3.5 h-3.5 text-[#D8B86A]" />
            <span>Atendimento Exclusivo</span>
          </div>
          <h2 className="font-serif text-3xl sm:text-4xl md:text-5xl font-bold text-[#2C221E] leading-tight">
            Cada pessoa é única.<br />
            <span className="italic text-[#9E7A2E]">Seu cuidado também deve ser.</span>
          </h2>
          <p className="mt-4 text-base sm:text-lg text-[#5A4A40] leading-relaxed">
            Um atendimento personalizado começa com escuta, compreensão e atenção aos detalhes. Cada protocolo deve respeitar a individualidade, os objetivos e as necessidades de quem está sendo atendido.
          </p>
        </div>

        {/* 3 Pillars Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-16">
          {PILARS.map((pilar) => (
            <div
              key={pilar.number}
              className="rounded-3xl bg-gradient-to-b from-white to-[#F8F3EC] border border-[#E2C982]/35 p-8 sm:p-10 relative shadow-lg shadow-[#D8B86A]/5 hover:shadow-xl hover:border-[#D8B86A] transition-all duration-300 group"
            >
              {/* Pillar Number watermark */}
              <span className="font-serif font-bold text-6xl text-[#D8B86A]/20 absolute top-6 right-8 pointer-events-none group-hover:text-[#D8B86A]/30 transition-colors">
                {pilar.number}
              </span>

              {/* Icon Container */}
              <div className="w-14 h-14 rounded-2xl bg-[#F3E9D7] border border-[#D8B86A]/40 flex items-center justify-center mb-6 shadow-sm group-hover:bg-[#D8B86A] group-hover:text-white transition-colors">
                {getPillarIcon(pilar.number)}
              </div>

              {/* Title */}
              <span className="text-xs uppercase tracking-widest font-bold text-[#9E7A2E] block mb-1">
                Pilar {pilar.number}
              </span>
              <h3 className="font-serif text-2xl font-bold text-[#2C221E] mb-3">
                {pilar.title}
              </h3>

              {/* Description */}
              <p className="text-sm text-[#5A4A40] leading-relaxed">
                {pilar.description}
              </p>
            </div>
          ))}
        </div>

        {/* Experience Quote Highlight */}
        <div className="max-w-4xl mx-auto rounded-3xl bg-[#2C221E] text-white p-8 sm:p-12 text-center relative overflow-hidden shadow-2xl">
          <div className="absolute -top-10 -right-10 w-40 h-40 bg-[#D8B86A]/20 rounded-full blur-2xl"></div>
          <p className="font-serif text-xl sm:text-2xl font-medium italic text-[#FAF8F5] leading-relaxed mb-6">
            "A verdadeira estética é aquela que acolhe, harmoniza e eleva a autoestima sem transformar quem você é."
          </p>
          <div className="inline-flex items-center gap-2 text-xs uppercase tracking-widest text-[#D8B86A] font-semibold">
            <span>Dra. Nayara Magalhães</span>
            <span>•</span>
            <span>Santana • São Paulo</span>
          </div>
        </div>

      </div>
    </section>
  );
};
