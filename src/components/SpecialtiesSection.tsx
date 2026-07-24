import React, { useState } from 'react';
import { Sparkles, ArrowRight, CheckCircle2, ChevronRight } from 'lucide-react';
import { SPECIALTIES, getWhatsAppUrl } from '../data/siteData';
import { Specialty } from '../types';

export const SpecialtiesSection: React.FC = () => {
  const [activeTab, setActiveTab] = useState<string>('facial');

  const activeSpecialty = SPECIALTIES.find((s) => s.id === activeTab) || SPECIALTIES[0];

  return (
    <section id="especialidades" className="py-20 md:py-28 bg-[#FAF8F5] relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-[#F3E9D7] border border-[#D8B86A]/40 text-xs font-medium text-[#7A5B1E] uppercase tracking-widest mb-4">
            <Sparkles className="w-3.5 h-3.5 text-[#D8B86A]" />
            <span>Áreas de Atuação</span>
          </div>
          <h2 className="font-serif text-3xl sm:text-4xl md:text-5xl font-bold text-[#2C221E] leading-tight">
            Beleza, cuidado e conhecimento em diferentes dimensões.
          </h2>
          <p className="mt-4 text-base sm:text-lg text-[#5A4A40]">
            Conheça as três especialidades fundamentais tratadas com rigor biomédico, técnica refinada e máxima personalização.
          </p>
        </div>

        {/* Specialty Selector Tabs */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-12">
          {SPECIALTIES.map((spec) => {
            const isActive = activeTab === spec.id;
            return (
              <button
                key={spec.id}
                onClick={() => setActiveTab(spec.id)}
                className={`p-6 rounded-2xl text-left transition-all duration-300 relative border ${
                  isActive
                    ? 'bg-[#FFFFFF] border-[#D8B86A] shadow-xl shadow-[#D8B86A]/10 -translate-y-1'
                    : 'bg-[#F8F3EC]/70 border-[#E2C982]/20 hover:bg-[#FFFFFF] hover:border-[#D8B86A]/50'
                }`}
              >
                {/* Active indicator dot */}
                {isActive && (
                  <div className="absolute top-4 right-4 w-3 h-3 rounded-full bg-[#D8B86A] shadow-sm"></div>
                )}
                <span className="block text-xs uppercase tracking-widest font-bold text-[#9E7A2E] mb-1">
                  Especialidade
                </span>
                <h3 className="font-serif text-xl font-bold text-[#2C221E] mb-2">
                  {spec.title}
                </h3>
                <p className="text-xs text-[#6B5748] line-clamp-2 leading-relaxed">
                  {spec.summary}
                </p>
                <div className="mt-4 inline-flex items-center gap-1 text-xs font-semibold text-[#2C221E] group">
                  <span>Ver detalhes</span>
                  <ChevronRight className={`w-4 h-4 text-[#D8B86A] transition-transform ${isActive ? 'translate-x-1' : ''}`} />
                </div>
              </button>
            );
          })}
        </div>

        {/* Selected Specialty Detailed Display */}
        <div className="rounded-3xl bg-white border border-[#E2C982]/35 shadow-2xl overflow-hidden">
          <div className="grid grid-cols-1 lg:grid-cols-12">
            
            {/* Image Side */}
            <div className="lg:col-span-5 relative min-h-[300px] lg:min-h-[480px]">
              <img
                src={activeSpecialty.imageUrl}
                alt={activeSpecialty.title}
                className="w-full h-full object-cover"
                referrerPolicy="no-referrer"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#2C221E]/60 via-transparent to-transparent"></div>
              <div className="absolute bottom-6 left-6 right-6 text-white">
                <span className="text-xs uppercase tracking-widest text-[#E2C982] font-semibold">
                  Atendimento Biomédico
                </span>
                <h4 className="font-serif text-2xl font-bold text-white">
                  {activeSpecialty.title}
                </h4>
              </div>
            </div>

            {/* Content Side */}
            <div className="lg:col-span-7 p-8 sm:p-12 flex flex-col justify-between space-y-6">
              <div>
                <div className="inline-block px-3 py-1 rounded-full bg-[#F3E9D7] text-[#5C4933] text-xs font-bold uppercase tracking-wider mb-3">
                  Protocolo Exclusivo
                </div>
                <h3 className="font-serif text-2xl sm:text-3xl font-bold text-[#2C221E] mb-4">
                  {activeSpecialty.title}
                </h3>
                <p className="text-base text-[#4A3B32] leading-relaxed mb-6">
                  {activeSpecialty.description}
                </p>

                <h4 className="text-xs font-bold text-[#2C221E] uppercase tracking-wider mb-3">
                  Diferenciais do Tratamento:
                </h4>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 mb-6">
                  {activeSpecialty.highlights.map((highlight, idx) => (
                    <div key={idx} className="flex items-center gap-2.5 p-2.5 rounded-xl bg-[#FAF8F5] border border-[#E2C982]/20">
                      <CheckCircle2 className="w-4 h-4 text-[#D8B86A] shrink-0" />
                      <span className="text-xs font-medium text-[#3A2E2B]">{highlight}</span>
                    </div>
                  ))}
                </div>
              </div>

              {/* Action Button */}
              <div className="pt-4 border-t border-[#E2C982]/20 flex flex-col sm:flex-row items-center justify-between gap-4">
                <a
                  href="#tratamentos"
                  className="w-full sm:w-auto px-6 py-3.5 rounded-full bg-[#2C221E] text-white font-medium text-xs uppercase tracking-wider hover:bg-[#4A3B32] transition-all flex items-center justify-center gap-2"
                >
                  <span>Ver Todos os Tratamentos</span>
                  <ArrowRight className="w-4 h-4 text-[#D8B86A]" />
                </a>

                <a
                  href={getWhatsAppUrl(`Olá Dra. Nayara! Gostaria de tirar dúvidas sobre a área de ${activeSpecialty.title}.`)}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-full sm:w-auto text-xs font-semibold text-[#9E7A2E] hover:text-[#2C221E] underline underline-offset-4 text-center"
                >
                  Agendar Avaliação para {activeSpecialty.title}
                </a>
              </div>

            </div>

          </div>
        </div>

      </div>
    </section>
  );
};
