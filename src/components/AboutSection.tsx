import React from 'react';
import { Award, BookOpen, HeartHandshake, ShieldCheck, CheckCircle2, Sparkles } from 'lucide-react';
import { DOCTOR_INFO, ABOUT_TEXTS } from '../data/siteData';
import aboutClinicImg from '../assets/images/dra_nayara_about_clinic_1784899613430.jpg';

export const AboutSection: React.FC = () => {
  return (
    <section id="sobre" className="py-20 md:py-28 bg-[#F7F1E6]/60 relative overflow-hidden">
      
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center">
          
          {/* LEFT: IMAGE & CREDENTIAL BADGES */}
          <div className="lg:col-span-5 relative">
            <div className="relative mx-auto max-w-md lg:max-w-none">
              
              {/* Outer decorative ring */}
              <div className="absolute -inset-4 rounded-3xl border border-[#D8B86A]/40 rotate-1"></div>
              
              {/* Main Image Container */}
              <div className="relative rounded-2xl overflow-hidden shadow-2xl shadow-[#D8B86A]/15 border-2 border-white bg-white">
                <img
                  src={aboutClinicImg}
                  alt="Dra. Nayara Magalhães em seu ambiente profissional em Santana SP"
                  className="w-full h-[420px] sm:h-[480px] object-cover hover:scale-105 transition-transform duration-700"
                  referrerPolicy="no-referrer"
                />
                
                {/* Gradient overlay at bottom */}
                <div className="absolute inset-0 bg-gradient-to-t from-[#2C221E]/60 via-transparent to-transparent"></div>
                
                <div className="absolute bottom-6 left-6 right-6 text-white">
                  <span className="inline-block px-3 py-1 rounded-full bg-[#D8B86A] text-[#2C221E] text-xs font-bold uppercase tracking-wider mb-2">
                    {DOCTOR_INFO.crbm}
                  </span>
                  <p className="font-serif text-lg font-semibold text-white">
                    Espaço Exclusivo em Santana
                  </p>
                  <p className="text-xs text-white/80">
                    São Paulo • Atendimento Humanizado
                  </p>
                </div>
              </div>

              {/* Floating Badge - Mentora & Professora */}
              <div className="absolute -top-6 -right-4 sm:-right-6 bg-white p-4 rounded-2xl border border-[#E2C982]/50 shadow-xl max-w-[200px] flex items-start gap-3">
                <div className="w-10 h-10 rounded-xl bg-[#F3E9D7] flex items-center justify-center text-[#9E7A2E] shrink-0">
                  <BookOpen className="w-5 h-5" />
                </div>
                <div>
                  <span className="block text-xs font-bold text-[#2C221E]">Mentora e Professora</span>
                  <span className="block text-[11px] text-[#7A6248] leading-tight">Formação e capacitação de profissionais</span>
                </div>
              </div>

            </div>
          </div>

          {/* RIGHT: TEXT CONTENT */}
          <div className="lg:col-span-7 space-y-6">
            
            {/* Tagline */}
            <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-[#F3E9D7] border border-[#D8B86A]/40 text-xs font-medium text-[#7A5B1E] uppercase tracking-widest">
              <Sparkles className="w-3.5 h-3.5 text-[#D8B86A]" />
              <span>Sobre a Dra. Nayara</span>
            </div>

            {/* Section Title */}
            <h2 className="font-serif text-3xl sm:text-4xl md:text-5xl font-bold text-[#2C221E] leading-tight">
              {ABOUT_TEXTS.title}
            </h2>

            {/* Paragraphs */}
            <div className="space-y-4 text-base sm:text-lg text-[#4A3B32] font-normal leading-relaxed">
              <p>{ABOUT_TEXTS.paragraph1}</p>
              <p>{ABOUT_TEXTS.paragraph2}</p>
            </div>

            {/* Key Values List */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-4">
              <div className="flex items-start gap-3 p-3.5 rounded-xl bg-white/80 border border-[#E2C982]/30 shadow-sm">
                <HeartHandshake className="w-5 h-5 text-[#D8B86A] shrink-0 mt-0.5" />
                <div>
                  <h4 className="text-sm font-bold text-[#2C221E]">Atendimento Humanizado</h4>
                  <p className="text-xs text-[#6B5748]">Escuta atenta e respeito absoluto à sua individualidade.</p>
                </div>
              </div>

              <div className="flex items-start gap-3 p-3.5 rounded-xl bg-white/80 border border-[#E2C982]/30 shadow-sm">
                <ShieldCheck className="w-5 h-5 text-[#D8B86A] shrink-0 mt-0.5" />
                <div>
                  <h4 className="text-sm font-bold text-[#2C221E]">Ética & Segurança</h4>
                  <p className="text-xs text-[#6B5748]">Prática biomédica fundamentada na ciência e segurança.</p>
                </div>
              </div>

              <div className="flex items-start gap-3 p-3.5 rounded-xl bg-white/80 border border-[#E2C982]/30 shadow-sm">
                <Award className="w-5 h-5 text-[#D8B86A] shrink-0 mt-0.5" />
                <div>
                  <h4 className="text-sm font-bold text-[#2C221E]">Excelência e Qualidade</h4>
                  <p className="text-xs text-[#6B5748]">Uso de técnicas e produtos de padrão internacional.</p>
                </div>
              </div>

              <div className="flex items-start gap-3 p-3.5 rounded-xl bg-white/80 border border-[#E2C982]/30 shadow-sm">
                <BookOpen className="w-5 h-5 text-[#D8B86A] shrink-0 mt-0.5" />
                <div>
                  <h4 className="text-sm font-bold text-[#2C221E]">Mentora de Profissionais</h4>
                  <p className="text-xs text-[#6B5748]">Atualização contínua e compartilhamento de conhecimento.</p>
                </div>
              </div>
            </div>

            {/* CRBM Seal */}
            <div className="pt-2 flex items-center gap-4 text-xs text-[#7A6248] font-medium border-t border-[#E2C982]/30">
              <span className="font-mono bg-[#F3E9D7] px-3 py-1 rounded-md border border-[#D8B86A]/30 text-[#2C221E]">
                {DOCTOR_INFO.crbm}
              </span>
              <span>Conselho Regional de Biomedicina</span>
            </div>

          </div>

        </div>

      </div>
    </section>
  );
};
