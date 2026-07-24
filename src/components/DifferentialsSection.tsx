import React from 'react';
import { Sparkles, UserCheck, Crown, Heart, ShieldCheck, Award } from 'lucide-react';
import { DIFFERENTIALS } from '../data/siteData';

export const DifferentialsSection: React.FC = () => {
  const getDifferentialIcon = (iconName: string) => {
    switch (iconName) {
      case 'UserCheck':
        return <UserCheck className="w-6 h-6 text-[#D8B86A]" />;
      case 'Crown':
        return <Crown className="w-6 h-6 text-[#D8B86A]" />;
      case 'Heart':
        return <Heart className="w-6 h-6 text-[#D8B86A]" />;
      case 'ShieldCheck':
        return <ShieldCheck className="w-6 h-6 text-[#D8B86A]" />;
      case 'Award':
      default:
        return <Award className="w-6 h-6 text-[#D8B86A]" />;
    }
  };

  return (
    <section className="py-20 md:py-28 bg-[#FAF8F5] relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-[#F3E9D7] border border-[#D8B86A]/40 text-xs font-medium text-[#7A5B1E] uppercase tracking-widest mb-4">
            <Sparkles className="w-3.5 h-3.5 text-[#D8B86A]" />
            <span>Nossos Valores & Pilares</span>
          </div>
          <h2 className="font-serif text-3xl sm:text-4xl md:text-5xl font-bold text-[#2C221E] leading-tight">
            Uma experiência pensada para você.
          </h2>
          <p className="mt-4 text-base sm:text-lg text-[#5A4A40]">
            Atuação pautada na responsabilidade biomédica, exclusividade e no respeito constante à sua individualidade.
          </p>
        </div>

        {/* 5 Differentials Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {DIFFERENTIALS.map((diff) => (
            <div
              key={diff.id}
              className="rounded-3xl bg-white border border-[#E2C982]/30 p-8 shadow-sm hover:shadow-xl hover:border-[#D8B86A] transition-all duration-300 group flex flex-col justify-between"
            >
              <div>
                {/* Icon */}
                <div className="w-12 h-12 rounded-2xl bg-[#F3E9D7] border border-[#D8B86A]/30 flex items-center justify-center mb-6 group-hover:bg-[#E2C982] group-hover:text-white transition-colors">
                  {getDifferentialIcon(diff.iconName)}
                </div>

                {/* Title */}
                <h3 className="font-serif text-xl font-bold text-[#2C221E] mb-3 group-hover:text-[#9E7A2E] transition-colors">
                  {diff.title}
                </h3>

                {/* Description */}
                <p className="text-sm text-[#5A4A40] leading-relaxed">
                  {diff.description}
                </p>
              </div>

              {/* Bottom decorative bar */}
              <div className="w-12 h-0.5 bg-[#D8B86A]/40 mt-6 group-hover:w-full transition-all duration-500"></div>
            </div>
          ))}

          {/* 6th Card: Santana Location Highlight */}
          <div className="rounded-3xl bg-gradient-to-br from-[#F3E9D7] to-[#E2C982]/40 border border-[#D8B86A]/50 p-8 shadow-sm flex flex-col justify-between">
            <div>
              <div className="w-12 h-12 rounded-2xl bg-white flex items-center justify-center mb-6 text-[#9E7A2E] shadow-sm">
                <Sparkles className="w-6 h-6 text-[#D8B86A]" />
              </div>
              <span className="text-[10px] font-bold uppercase tracking-widest text-[#7A5B1E] block mb-1">
                Localização Nobre
              </span>
              <h3 className="font-serif text-xl font-bold text-[#2C221E] mb-2">
                Santana • São Paulo
              </h3>
              <p className="text-sm text-[#5C4933] leading-relaxed">
                Fácil acesso na Zona Norte de SP, ambiente tranquilo, privativo e projetado para seu bem-estar completo.
              </p>
            </div>
            <div className="mt-6">
              <span className="text-xs font-bold text-[#2C221E] font-mono">CRBM 41169</span>
            </div>
          </div>

        </div>

      </div>
    </section>
  );
};
