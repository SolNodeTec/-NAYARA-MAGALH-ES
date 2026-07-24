import React, { useState } from 'react';
import { Sparkles, ArrowUpRight, Filter, ChevronRight, Check } from 'lucide-react';
import { TREATMENTS, getWhatsAppUrl } from '../data/siteData';
import { Treatment } from '../types';
import { TreatmentDetailModal } from './TreatmentDetailModal';

export const TreatmentsSection: React.FC = () => {
  const [selectedCategory, setSelectedCategory] = useState<string>('all');
  const [activeModalTreatment, setActiveModalTreatment] = useState<Treatment | null>(null);

  const categories = [
    { id: 'all', label: 'Todos os Tratamentos' },
    { id: 'facial', label: 'Estética Facial' },
    { id: 'corporal', label: 'Estética Corporal' },
    { id: 'capilar', label: 'Estética Capilar' },
  ];

  const filteredTreatments = selectedCategory === 'all'
    ? TREATMENTS
    : TREATMENTS.filter((t) => t.category === selectedCategory);

  return (
    <section id="tratamentos" className="py-20 md:py-28 bg-[#F7F1E6]/40 relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-12">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-[#F3E9D7] border border-[#D8B86A]/40 text-xs font-medium text-[#7A5B1E] uppercase tracking-widest mb-4">
            <Sparkles className="w-3.5 h-3.5 text-[#D8B86A]" />
            <span>Procedimentos Biomédicos</span>
          </div>
          <h2 className="font-serif text-3xl sm:text-4xl md:text-5xl font-bold text-[#2C221E] leading-tight">
            Tratamentos pensados para você.
          </h2>
          <p className="mt-4 text-base sm:text-lg text-[#5A4A40] leading-relaxed">
            Cada protocolo é desenvolvido considerando as características, necessidades e objetivos individuais de cada pessoa.
          </p>
        </div>

        {/* Filter Buttons */}
        <div className="flex flex-wrap items-center justify-center gap-2.5 mb-12">
          {categories.map((cat) => (
            <button
              key={cat.id}
              onClick={() => setSelectedCategory(cat.id)}
              className={`px-5 py-2.5 rounded-full text-xs uppercase tracking-wider font-semibold transition-all duration-300 ${
                selectedCategory === cat.id
                  ? 'bg-[#2C221E] text-[#FAF8F5] shadow-md shadow-[#2C221E]/10'
                  : 'bg-white text-[#5A4A40] border border-[#E2C982]/30 hover:bg-[#F3E9D7] hover:text-[#2C221E]'
              }`}
            >
              {cat.label}
            </button>
          ))}
        </div>

        {/* Treatments Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredTreatments.map((treatment) => (
            <div
              key={treatment.id}
              className="rounded-3xl bg-white border border-[#E2C982]/30 p-6 sm:p-8 flex flex-col justify-between hover:shadow-xl hover:shadow-[#D8B86A]/10 hover:border-[#D8B86A] transition-all duration-300 group"
            >
              <div>
                {/* Header Category Tag */}
                <div className="flex items-center justify-between mb-4">
                  <span className="text-[10px] uppercase tracking-widest font-bold px-3 py-1 rounded-full bg-[#F3E9D7] text-[#7A5B1E] border border-[#D8B86A]/20">
                    {treatment.categoryLabel}
                  </span>
                  <span className="w-8 h-8 rounded-full bg-[#FAF8F5] border border-[#E2C982]/30 flex items-center justify-center text-[#9E7A2E] group-hover:bg-[#E2C982] group-hover:text-white transition-colors">
                    <ArrowUpRight className="w-4 h-4" />
                  </span>
                </div>

                {/* Treatment Title */}
                <h3 className="font-serif text-xl sm:text-2xl font-bold text-[#2C221E] mb-3 group-hover:text-[#9E7A2E] transition-colors">
                  {treatment.title}
                </h3>

                {/* Short Description */}
                <p className="text-xs sm:text-sm text-[#5A4A40] leading-relaxed mb-6">
                  {treatment.shortDescription}
                </p>

                {/* Benefits List Preview */}
                <div className="space-y-2 mb-6 pt-4 border-t border-[#F0E6D6]">
                  {treatment.benefits.slice(0, 3).map((b, i) => (
                    <div key={i} className="flex items-center gap-2 text-xs text-[#4A3B32]">
                      <div className="w-1.5 h-1.5 rounded-full bg-[#D8B86A]"></div>
                      <span className="truncate">{b}</span>
                    </div>
                  ))}
                </div>
              </div>

              {/* Bottom Action Area */}
              <div className="pt-4 border-t border-[#F0E6D6] flex items-center justify-between gap-2">
                <button
                  onClick={() => setActiveModalTreatment(treatment)}
                  className="text-xs font-bold uppercase tracking-wider text-[#2C221E] hover:text-[#9E7A2E] flex items-center gap-1 group-hover:translate-x-1 transition-all"
                >
                  <span>Saber Mais</span>
                  <ChevronRight className="w-4 h-4 text-[#D8B86A]" />
                </button>

                <a
                  href={getWhatsAppUrl(`Olá Dra. Nayara! Gostaria de consultar informações sobre o protocolo de ${treatment.title}.`)}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-[11px] font-semibold text-[#7A5B1E] hover:underline"
                >
                  Avaliação
                </a>
              </div>

            </div>
          ))}
        </div>

        {/* Custom Treatment Banner Request */}
        <div className="mt-16 rounded-3xl bg-gradient-to-r from-[#F3E9D7] via-[#FAF8F5] to-[#E2C982]/30 border border-[#D8B86A]/40 p-8 sm:p-10 text-center max-w-4xl mx-auto shadow-sm">
          <h3 className="font-serif text-2xl font-bold text-[#2C221E] mb-2">
            Não encontrou o tratamento que procura?
          </h3>
          <p className="text-sm text-[#5A4A40] max-w-xl mx-auto mb-6">
            A Dra. Nayara realiza avaliações biomédicas completas para identificar e estruturar o protocolo sob medida adequado às suas necessidades específicas.
          </p>
          <a
            href={getWhatsAppUrl("Olá Dra. Nayara! Gostaria de realizar uma avaliação para um tratamento personalizado.")}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 px-8 py-3.5 rounded-full bg-[#2C221E] text-white text-xs font-semibold uppercase tracking-wider hover:bg-[#4A3B32] transition-all shadow-md"
          >
            <span>Conversar Diretamente no WhatsApp</span>
          </a>
        </div>

      </div>

      {/* Modal detail */}
      <TreatmentDetailModal
        treatment={activeModalTreatment}
        onClose={() => setActiveModalTreatment(null)}
      />
    </section>
  );
};
