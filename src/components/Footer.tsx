import React from 'react';
import { Instagram, MessageCircle, ArrowUp } from 'lucide-react';
import { DOCTOR_INFO, getWhatsAppUrl } from '../data/siteData';

export const Footer: React.FC = () => {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer className="bg-[#2C221E] text-[#FAF8F5] pt-16 pb-12 border-t border-[#D8B86A]/30 relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        <div className="grid grid-cols-1 md:grid-cols-12 gap-12 pb-12 border-b border-[#FAF8F5]/10">
          
          {/* Brand Info */}
          <div className="md:col-span-5 space-y-4">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-full bg-[#D8B86A] text-[#2C221E] font-serif font-bold text-xl flex items-center justify-center">
                N
              </div>
              <div>
                <span className="font-serif text-xl font-bold tracking-wider text-white block">
                  {DOCTOR_INFO.name.toUpperCase()}
                </span>
                <span className="text-xs uppercase tracking-widest text-[#D8B86A]">
                  {DOCTOR_INFO.role} • {DOCTOR_INFO.crbm}
                </span>
              </div>
            </div>

            <blockquote className="font-serif italic text-base text-[#D6C3A5] max-w-md pt-2">
              "{DOCTOR_INFO.mainQuote}"
            </blockquote>

            <p className="text-xs text-[#C9B28F] leading-relaxed">
              Especialista em Estética Facial, Corporal e Capilar. Mentora e Professora. Atendimento exclusivo em Santana, São Paulo.
            </p>
          </div>

          {/* Quick Links */}
          <div className="md:col-span-3 space-y-3">
            <h4 className="text-xs font-bold uppercase tracking-widest text-[#D8B86A]">
              Navegação
            </h4>
            <ul className="space-y-2 text-xs text-[#EFE1C9]">
              <li>
                <a href="#inicio" className="hover:text-[#D8B86A] transition-colors">Início</a>
              </li>
              <li>
                <a href="#sobre" className="hover:text-[#D8B86A] transition-colors">Sobre a Dra. Nayara</a>
              </li>
              <li>
                <a href="#especialidades" className="hover:text-[#D8B86A] transition-colors">Especialidades</a>
              </li>
              <li>
                <a href="#tratamentos" className="hover:text-[#D8B86A] transition-colors">Tratamentos Biomédicos</a>
              </li>
              <li>
                <a href="#mentoria" className="hover:text-[#D8B86A] transition-colors">Mentoria & Professora</a>
              </li>
              <li>
                <a href="#contato" className="hover:text-[#D8B86A] transition-colors">Localização & Contato</a>
              </li>
            </ul>
          </div>

          {/* Location & Social */}
          <div className="md:col-span-4 space-y-4">
            <h4 className="text-xs font-bold uppercase tracking-widest text-[#D8B86A]">
              Atendimento em Santana
            </h4>
            <p className="text-xs text-[#EFE1C9] leading-relaxed">
              {DOCTOR_INFO.fullAddress}<br />
              Santana • São Paulo - SP
            </p>

            <div className="pt-2 flex items-center gap-3">
              <a
                href={getWhatsAppUrl()}
                target="_blank"
                rel="noopener noreferrer"
                className="w-9 h-9 rounded-full bg-[#D8B86A] text-[#2C221E] flex items-center justify-center hover:bg-[#E2C982] transition-colors shadow-sm"
                aria-label="WhatsApp"
              >
                <MessageCircle className="w-4 h-4" />
              </a>

              <a
                href={DOCTOR_INFO.instagramUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="w-9 h-9 rounded-full bg-[#FAF8F5]/10 text-[#D8B86A] flex items-center justify-center hover:bg-[#D8B86A] hover:text-[#2C221E] transition-colors border border-[#D8B86A]/30"
                aria-label="Instagram"
              >
                <Instagram className="w-4 h-4" />
              </a>
            </div>
          </div>

        </div>

        {/* Bottom Rights */}
        <div className="pt-8 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-[#C9B28F]">
          <p>
            © {new Date().getFullYear()} Dra. Nayara Magalhães • Todos os direitos reservados. {DOCTOR_INFO.crbm}.
          </p>

          <button
            onClick={scrollToTop}
            className="inline-flex items-center gap-2 text-xs text-[#D8B86A] hover:text-white transition-colors"
          >
            <span>Voltar ao topo</span>
            <div className="w-7 h-7 rounded-full bg-[#FAF8F5]/10 flex items-center justify-center border border-[#D8B86A]/30">
              <ArrowUp className="w-3.5 h-3.5" />
            </div>
          </button>
        </div>

      </div>
    </footer>
  );
};
