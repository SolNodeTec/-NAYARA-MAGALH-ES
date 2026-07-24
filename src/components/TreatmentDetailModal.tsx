import React from 'react';
import { X, MessageCircle, CheckCircle2, ShieldCheck, Clock, Sparkles } from 'lucide-react';
import { Treatment } from '../types';
import { getWhatsAppUrl } from '../data/siteData';

interface TreatmentDetailModalProps {
  treatment: Treatment | null;
  onClose: () => void;
}

export const TreatmentDetailModal: React.FC<TreatmentDetailModalProps> = ({ treatment, onClose }) => {
  if (!treatment) return null;

  const whatsappMessage = `Olá, Dra. Nayara! Gostaria de saber mais informações e agendar uma avaliação para o procedimento de ${treatment.title}.`;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/50 backdrop-blur-sm animate-fadeIn">
      <div 
        className="bg-[#FAF8F5] rounded-3xl max-w-2xl w-full max-h-[90vh] overflow-y-auto border border-[#E2C982]/40 shadow-2xl p-6 sm:p-8 relative"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Close Button */}
        <button
          onClick={onClose}
          className="absolute top-5 right-5 p-2 rounded-full bg-[#F3E9D7] text-[#4A3B32] hover:bg-[#E2C982] hover:text-[#2C221E] transition-colors"
          aria-label="Fechar"
        >
          <X className="w-5 h-5" />
        </button>

        {/* Category Tag */}
        <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-[#F3E9D7] text-[#7A5B1E] text-xs font-bold uppercase tracking-wider mb-4 border border-[#D8B86A]/30">
          <Sparkles className="w-3.5 h-3.5 text-[#D8B86A]" />
          <span>{treatment.categoryLabel}</span>
        </div>

        {/* Title */}
        <h3 className="font-serif text-2xl sm:text-3xl font-bold text-[#2C221E] mb-3">
          {treatment.title}
        </h3>

        {/* Short Description */}
        <p className="text-sm sm:text-base text-[#5A4A40] italic font-medium mb-6 pb-4 border-b border-[#E2C982]/20">
          "{treatment.shortDescription}"
        </p>

        {/* Full Detailed Description */}
        <div className="space-y-4 mb-6">
          <h4 className="text-xs font-bold text-[#2C221E] uppercase tracking-wider">
            Sobre o Protocolo Biomédico:
          </h4>
          <p className="text-sm text-[#4A3B32] leading-relaxed">
            {treatment.fullDescription}
          </p>
        </div>

        {/* Benefits */}
        <div className="mb-6">
          <h4 className="text-xs font-bold text-[#2C221E] uppercase tracking-wider mb-3">
            Principais Benefícios:
          </h4>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
            {treatment.benefits.map((benefit, idx) => (
              <div key={idx} className="flex items-start gap-2.5 p-2.5 rounded-xl bg-white border border-[#E2C982]/25">
                <CheckCircle2 className="w-4 h-4 text-[#D8B86A] shrink-0 mt-0.5" />
                <span className="text-xs text-[#3A2E2B] font-medium">{benefit}</span>
              </div>
            ))}
          </div>
        </div>

        {/* Recommended For */}
        <div className="mb-6">
          <h4 className="text-xs font-bold text-[#2C221E] uppercase tracking-wider mb-2">
            Indicado Para:
          </h4>
          <ul className="list-disc list-inside text-xs text-[#5A4A40] space-y-1">
            {treatment.recommendedFor.map((rec, idx) => (
              <li key={idx}>{rec}</li>
            ))}
          </ul>
        </div>

        {/* Notice on Ethical Practice */}
        <div className="p-3.5 rounded-xl bg-[#F3E9D7]/60 border border-[#D8B86A]/30 mb-6 flex items-center gap-3">
          <ShieldCheck className="w-5 h-5 text-[#9E7A2E] shrink-0" />
          <p className="text-[11px] text-[#5C4933] leading-tight">
            <strong>Nota Profissional:</strong> Cada organismo reage de forma singular. A indicação final é realizada após minuciosa avaliação individual com a Dra. Nayara Magalhães.
          </p>
        </div>

        {/* Actions */}
        <div className="flex flex-col sm:flex-row items-center justify-between gap-3 pt-2 border-t border-[#E2C982]/20">
          <button
            onClick={onClose}
            className="w-full sm:w-auto px-5 py-2.5 rounded-full border border-[#D6C3A5] text-[#4A3B32] text-xs font-medium uppercase tracking-wider hover:bg-[#F3E9D7] transition-colors"
          >
            Fechar
          </button>

          <a
            href={getWhatsAppUrl(whatsappMessage)}
            target="_blank"
            rel="noopener noreferrer"
            className="w-full sm:w-auto px-6 py-3 rounded-full bg-gradient-to-r from-[#D8B86A] to-[#CFAE58] text-[#2C221E] font-semibold text-xs uppercase tracking-wider hover:from-[#CFAE58] hover:to-[#B89542] transition-all shadow-md flex items-center justify-center gap-2"
          >
            <MessageCircle className="w-4 h-4" />
            <span>Agendar Avaliação Deste Tratamento</span>
          </a>
        </div>

      </div>
    </div>
  );
};
