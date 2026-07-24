import React from 'react';
import { Sparkles } from 'lucide-react';
import { DOCTOR_INFO } from '../data/siteData';

export const PositioningSection: React.FC = () => {
  return (
    <section className="py-20 md:py-28 bg-[#FAF8F5] relative overflow-hidden">
      
      {/* Decorative Light Elements */}
      <div className="absolute top-0 right-0 w-80 h-80 bg-[#F3E9D7]/60 rounded-full blur-3xl pointer-events-none"></div>
      <div className="absolute bottom-0 left-0 w-80 h-80 bg-[#E2C982]/10 rounded-full blur-3xl pointer-events-none"></div>

      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center relative z-10">
        
        <div className="p-8 sm:p-12 md:p-16 rounded-3xl bg-gradient-to-b from-[#FFFFFF] to-[#F8F3EC] border border-[#E2C982]/35 shadow-xl shadow-[#D8B86A]/5 relative">
          
          {/* Top Delicate Ornament Icon */}
          <div className="w-12 h-12 mx-auto rounded-full bg-[#F3E9D7] border border-[#D8B86A]/40 flex items-center justify-center text-[#9E7A2E] mb-6 shadow-sm">
            <Sparkles className="w-5 h-5 text-[#D8B86A]" />
          </div>

          {/* Main Positioning Phrase */}
          <h2 className="font-serif text-2xl sm:text-3xl md:text-4xl font-bold text-[#2C221E] leading-snug tracking-tight">
            "{DOCTOR_INFO.positioningQuote}"
          </h2>

          <div className="w-20 h-0.5 bg-gradient-to-r from-transparent via-[#D8B86A] to-transparent mx-auto my-8"></div>

          {/* Emotional Statement Text */}
          <div className="space-y-4 text-base sm:text-lg text-[#4A3B32] font-normal leading-relaxed max-w-2xl mx-auto">
            <p className="font-medium text-[#2C221E]">
              A beleza não precisa seguir padrões impostos.
            </p>
            <p>
              Cada pessoa possui características, histórias e objetivos inteiramente únicos.
            </p>
            <p className="italic text-[#7A6248] pt-2">
              Por isso, cada atendimento é pensado de forma individualizada, respeitando a sua identidade e buscando resultados sutis que valorizem aquilo que torna você única.
            </p>
          </div>

          {/* Doctor Signature Subtitle */}
          <div className="mt-8 pt-6 border-t border-[#E2C982]/20 inline-block">
            <span className="font-serif text-lg font-bold text-[#2C221E] block">
              Dra. Nayara Magalhães
            </span>
            <span className="text-xs uppercase tracking-widest text-[#9E7A2E]">
              Biomédica Esteta • CRBM 41169
            </span>
          </div>

        </div>

      </div>
    </section>
  );
};
