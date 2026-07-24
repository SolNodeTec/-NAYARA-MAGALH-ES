import React from 'react';
import { Sparkles, MapPin, Phone, MessageCircle, Instagram, Mail, Clock, Navigation, ExternalLink } from 'lucide-react';
import { DOCTOR_INFO, getWhatsAppUrl } from '../data/siteData';

export const ContactLocationSection: React.FC = () => {
  return (
    <section id="contato" className="py-20 md:py-28 bg-[#FAF8F5] relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-[#F3E9D7] border border-[#D8B86A]/40 text-xs font-medium text-[#7A5B1E] uppercase tracking-widest mb-4">
            <Sparkles className="w-3.5 h-3.5 text-[#D8B86A]" />
            <span>Localização & Contato</span>
          </div>
          <h2 className="font-serif text-3xl sm:text-4xl md:text-5xl font-bold text-[#2C221E] leading-tight">
            Venha nos conhecer em Santana.
          </h2>
          <p className="mt-4 text-base sm:text-lg text-[#5A4A40]">
            Atendimento exclusivo com hora marcada em um ambiente reservado e acolhedor na Zona Norte de São Paulo.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          
          {/* LEFT: DOCTOR INFO & CONTACT METHODS CARD */}
          <div className="lg:col-span-5 rounded-3xl bg-white border border-[#E2C982]/35 p-8 shadow-xl space-y-8">
            
            {/* Professional Card Header */}
            <div className="pb-6 border-b border-[#E2C982]/20">
              <span className="text-xs uppercase tracking-widest text-[#9E7A2E] font-bold block mb-1">
                Atendimento Profissional
              </span>
              <h3 className="font-serif text-2xl font-bold text-[#2C221E]">
                {DOCTOR_INFO.name}
              </h3>
              <p className="text-sm font-medium text-[#7A6248] mt-0.5">
                {DOCTOR_INFO.role} • {DOCTOR_INFO.crbm}
              </p>
              <p className="text-xs text-[#6B5748] italic mt-1">
                Mentora e Professora
              </p>
            </div>

            {/* Address & Hours */}
            <div className="space-y-4">
              <div className="flex items-start gap-3.5">
                <div className="w-9 h-9 rounded-xl bg-[#F3E9D7] flex items-center justify-center text-[#9E7A2E] shrink-0 mt-0.5">
                  <MapPin className="w-5 h-5" />
                </div>
                <div>
                  <h4 className="text-xs font-bold text-[#2C221E] uppercase tracking-wider">
                    Endereço & Bairro
                  </h4>
                  <p className="text-sm text-[#4A3B32] font-medium mt-0.5">
                    {DOCTOR_INFO.fullAddress}
                  </p>
                  <p className="text-xs text-[#7A6248]">
                    Zona Norte • São Paulo - SP
                  </p>
                </div>
              </div>

              <div className="flex items-start gap-3.5">
                <div className="w-9 h-9 rounded-xl bg-[#F3E9D7] flex items-center justify-center text-[#9E7A2E] shrink-0 mt-0.5">
                  <Clock className="w-5 h-5" />
                </div>
                <div>
                  <h4 className="text-xs font-bold text-[#2C221E] uppercase tracking-wider">
                    Horário de Atendimento
                  </h4>
                  <p className="text-sm text-[#4A3B32] font-medium mt-0.5">
                    Segunda a Sexta: 08h às 19h
                  </p>
                  <p className="text-xs text-[#7A6248]">
                    Sábados: Atendimento mediante agendamento prévio
                  </p>
                </div>
              </div>
            </div>

            {/* Direct Contact Buttons */}
            <div className="pt-4 border-t border-[#E2C982]/20 space-y-3">
              <a
                href={getWhatsAppUrl("Olá Dra. Nayara! Gostaria de agendar uma consulta de avaliação.")}
                target="_blank"
                rel="noopener noreferrer"
                className="w-full py-3.5 px-6 rounded-full bg-gradient-to-r from-[#D8B86A] to-[#CFAE58] text-[#2C221E] font-bold text-xs uppercase tracking-wider hover:from-[#CFAE58] hover:to-[#B89542] transition-all shadow-md flex items-center justify-center gap-2.5"
              >
                <MessageCircle className="w-4 h-4" />
                <span>Agendar no WhatsApp</span>
              </a>

              <a
                href={DOCTOR_INFO.instagramUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="w-full py-3 px-6 rounded-full bg-[#FAF8F5] border border-[#E2C982]/40 text-[#2C221E] font-semibold text-xs uppercase tracking-wider hover:bg-[#F3E9D7] transition-all flex items-center justify-center gap-2.5"
              >
                <Instagram className="w-4 h-4 text-[#D8B86A]" />
                <span>Instagram: {DOCTOR_INFO.instagramHandle}</span>
              </a>
            </div>

            {/* CRBM Footer Note */}
            <div className="p-3.5 rounded-xl bg-[#FAF8F5] border border-[#E2C982]/20 text-[11px] text-[#7A6248] text-center">
              Atendimento seguro em conformidade com as diretrizes do Conselho Regional de Biomedicina ({DOCTOR_INFO.crbm}).
            </div>

          </div>

          {/* RIGHT: MAP & HOW TO GET THERE CARD */}
          <div className="lg:col-span-7 rounded-3xl bg-white border border-[#E2C982]/35 p-8 shadow-xl space-y-6">
            
            <div className="flex items-center justify-between">
              <div>
                <span className="text-xs uppercase tracking-widest text-[#9E7A2E] font-bold block mb-1">
                  Localização Privilegiada
                </span>
                <h3 className="font-serif text-2xl font-bold text-[#2C221E]">
                  Santana • Zona Norte SP
                </h3>
              </div>

              <a
                href="https://maps.google.com/?q=Santana+Sao+Paulo+SP"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 px-4 py-2 rounded-full bg-[#F3E9D7] text-[#5C4933] text-xs font-semibold hover:bg-[#E2C982] hover:text-[#2C221E] transition-colors"
              >
                <Navigation className="w-3.5 h-3.5 text-[#9E7A2E]" />
                <span>Como Chegar</span>
                <ExternalLink className="w-3 h-3 ml-0.5" />
              </a>
            </div>

            {/* Interactive Custom Map Representation */}
            <div className="relative rounded-2xl overflow-hidden border border-[#E2C982]/40 h-80 bg-[#F3E9D7]/40 flex flex-col justify-between p-6">
              
              {/* Map background styling with landmarks */}
              <div className="absolute inset-0 bg-[radial-gradient(#D8B86A_1px,transparent_1px)] [background-size:16px_16px] opacity-30 pointer-events-none"></div>

              {/* Map Pins overlay */}
              <div className="relative z-10 flex flex-col items-center justify-center h-full text-center space-y-3">
                <div className="w-14 h-14 rounded-full bg-[#2C221E] text-[#D8B86A] flex items-center justify-center shadow-xl border-2 border-[#D8B86A]">
                  <MapPin className="w-7 h-7" />
                </div>
                <div className="bg-white/95 backdrop-blur-md px-5 py-3 rounded-2xl border border-[#D8B86A]/40 shadow-md">
                  <span className="font-serif text-lg font-bold text-[#2C221E] block">
                    Consultório Dra. Nayara Magalhães
                  </span>
                  <span className="text-xs text-[#7A6248]">
                    Santana • Próximo ao Metrô Santana & Vl. Guilherme
                  </span>
                </div>
              </div>

              {/* Map Action Banner at bottom */}
              <div className="relative z-10 flex items-center justify-between bg-white/90 backdrop-blur-md p-3 rounded-xl border border-[#E2C982]/30 text-xs text-[#4A3B32]">
                <span>📍 Estacionamento no local e fácil acesso por vias principais.</span>
                <a
                  href="https://maps.google.com/?q=Santana+Sao+Paulo+SP"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="font-bold text-[#9E7A2E] hover:underline"
                >
                  Abrir no Waze / Google Maps
                </a>
              </div>

            </div>

            {/* Arrival tips */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-2 text-xs text-[#5A4A40]">
              <div className="p-3 rounded-xl bg-[#FAF8F5] border border-[#E2C982]/20">
                <strong className="text-[#2C221E] block mb-0.5">🚇 Transporte Público:</strong>
                Fácil acesso a partir das estações de metrô Santana e Carandiru (Linha Azul).
              </div>
              <div className="p-3 rounded-xl bg-[#FAF8F5] border border-[#E2C982]/20">
                <strong className="text-[#2C221E] block mb-0.5">🚗 De Carro:</strong>
                Próximo às Avenidas Voluntários da Pátria, Braz Leme e Marginal Tietê.
              </div>
            </div>

          </div>

        </div>

      </div>
    </section>
  );
};
