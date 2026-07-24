import React from 'react';
import { MessageCircle, Sparkles, Award, MapPin, CheckCircle, ArrowDown } from 'lucide-react';
import { DOCTOR_INFO, getWhatsAppUrl } from '../data/siteData';
import heroPortraitImg from '../assets/images/dra_nayara_hero_portrait_framed_1784900158823.jpg';

export const HeroSection: React.FC = () => {
  return (
    <section id="inicio" className="relative pt-28 pb-16 md:pt-36 md:pb-24 bg-gradient-to-b from-[#F7F1E6] via-[#FAF8F5] to-[#F3E9D7]/40 overflow-hidden">
      
      {/* Decorative Subtle Background Vector Elements */}
      <div className="absolute top-12 left-10 w-72 h-72 rounded-full bg-[#E2C982]/10 blur-3xl pointer-events-none"></div>
      <div className="absolute bottom-10 right-10 w-96 h-96 rounded-full bg-[#D6C3A5]/15 blur-3xl pointer-events-none"></div>
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] rounded-full border border-[#D8B86A]/10 pointer-events-none"></div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          
          {/* COLUMN 1: CIRCULAR HERO PHOTO (Destined to be the main highlight on top on mobile and featured prominent on desktop) */}
          <div className="lg:col-span-5 order-1 lg:order-2 flex flex-col items-center justify-center">
            
            {/* The Main Circular Highlight Ring Frame */}
            <div className="relative group">
              
              {/* Outer Decorative Delicate Gold Ring Accent */}
              <div className="absolute -inset-3 rounded-full border-2 border-dashed border-[#D8B86A]/50 animate-spin-slow"></div>
              <div className="absolute -inset-6 rounded-full border border-[#E2C982]/20"></div>

              {/* Glowing Background Ring */}
              <div className="absolute inset-0 rounded-full bg-gradient-to-tr from-[#D8B86A]/30 via-[#F3E9D7] to-[#E2C982]/40 blur-md transform scale-105"></div>

              {/* The Perfectly Round Portrait Canvas */}
              <div className="relative w-64 h-64 sm:w-80 sm:h-80 md:w-96 md:h-96 rounded-full overflow-hidden border-4 border-[#FFFFFF] shadow-2xl shadow-[#D8B86A]/25 bg-[#F3E9D7]">
                <img
                  src={heroPortraitImg}
                  alt="Dra. Nayara Magalhães - Biomédica Esteta"
                  className="w-full h-full object-cover object-center"
                  referrerPolicy="no-referrer"
                />
              </div>

              {/* Floating Badge - CRBM */}
              <div className="absolute bottom-2 -left-2 sm:-left-4 bg-[#FFFFFF]/95 backdrop-blur-md px-3.5 py-2 rounded-2xl border border-[#D8B86A]/40 shadow-lg flex items-center gap-2">
                <div className="w-7 h-7 rounded-full bg-[#F3E9D7] flex items-center justify-center text-[#9E7A2E]">
                  <Award className="w-4 h-4" />
                </div>
                <div>
                  <span className="block text-[10px] text-[#7A6248] uppercase tracking-wider font-semibold">Registro Profissional</span>
                  <span className="text-xs font-bold text-[#2C221E] font-mono">{DOCTOR_INFO.crbm}</span>
                </div>
              </div>

              {/* Floating Badge - Mentora & Professora */}
              <div className="absolute top-4 -right-2 sm:-right-4 bg-[#FFFFFF]/95 backdrop-blur-md px-3.5 py-2 rounded-2xl border border-[#D8B86A]/40 shadow-lg flex items-center gap-2">
                <div className="w-7 h-7 rounded-full bg-[#E2C982]/30 flex items-center justify-center text-[#9E7A2E]">
                  <Sparkles className="w-4 h-4" />
                </div>
                <div>
                  <span className="block text-xs font-bold text-[#2C221E]">Mentora e Professora</span>
                  <span className="block text-[10px] text-[#7A6248]">Ensino & Excelência</span>
                </div>
              </div>
            </div>

            {/* Location Pill below circle */}
            <div className="mt-6 inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-[#F3E9D7]/80 border border-[#E2C982]/50 text-xs font-medium text-[#5C4933]">
              <MapPin className="w-3.5 h-3.5 text-[#9E7A2E]" />
              <span>{DOCTOR_INFO.location}</span>
            </div>
          </div>

          {/* COLUMN 2: HERO TEXT CONTENT & BRAND STATEMENT */}
          <div className="lg:col-span-7 order-2 lg:order-1 text-center lg:text-left space-y-6">
            
            {/* Top Tagline */}
            <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-[#F3E9D7] border border-[#D8B86A]/40 text-xs font-medium text-[#7A5B1E] uppercase tracking-widest shadow-sm">
              <Sparkles className="w-3.5 h-3.5 text-[#D8B86A]" />
              <span>{DOCTOR_INFO.role}</span>
            </div>

            {/* Main Headline Name */}
            <div>
              <h1 className="font-serif text-4xl sm:text-5xl md:text-6xl font-bold text-[#2C221E] tracking-tight leading-[1.15]">
                {DOCTOR_INFO.name}
              </h1>
              <p className="mt-2 text-lg sm:text-xl font-serif italic text-[#9E7A2E] font-medium">
                {DOCTOR_INFO.specialties}
              </p>
            </div>

            {/* Main Brand Quote */}
            <div className="py-2 border-y border-[#E2C982]/30 my-4">
              <blockquote className="font-serif text-xl sm:text-2xl text-[#3A2E2B] font-semibold italic leading-relaxed">
                "{DOCTOR_INFO.mainQuote}"
              </blockquote>
            </div>

            {/* Secondary Hero Intro Text */}
            <p className="text-base sm:text-lg text-[#5A4A40] max-w-2xl mx-auto lg:mx-0 font-normal leading-relaxed">
              {DOCTOR_INFO.heroText}
            </p>

            {/* Trust Points */}
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 pt-2 text-left">
              <div className="flex items-center gap-2 p-2.5 rounded-xl bg-white/60 border border-[#E2C982]/20">
                <CheckCircle className="w-4 h-4 text-[#D8B86A] shrink-0" />
                <span className="text-xs text-[#3A2E2B] font-medium">Atendimento Exclusivo</span>
              </div>
              <div className="flex items-center gap-2 p-2.5 rounded-xl bg-white/60 border border-[#E2C982]/20">
                <CheckCircle className="w-4 h-4 text-[#D8B86A] shrink-0" />
                <span className="text-xs text-[#3A2E2B] font-medium">Protocolos Humanizados</span>
              </div>
              <div className="flex items-center gap-2 p-2.5 rounded-xl bg-white/60 border border-[#E2C982]/20">
                <CheckCircle className="w-4 h-4 text-[#D8B86A] shrink-0" />
                <span className="text-xs text-[#3A2E2B] font-medium">Visão Única da Beleza</span>
              </div>
            </div>

            {/* CTAs */}
            <div className="pt-4 flex flex-col sm:flex-row items-center justify-center lg:justify-start gap-4">
              <a
                href="#tratamentos"
                className="w-full sm:w-auto px-8 py-4 rounded-full bg-[#2C221E] text-[#FAF8F5] font-medium text-xs uppercase tracking-widest hover:bg-[#4A3B32] transition-all duration-300 shadow-lg text-center flex items-center justify-center gap-2"
              >
                <span>Conheça os Tratamentos</span>
                <ArrowDown className="w-4 h-4 text-[#D8B86A]" />
              </a>

              <a
                href={getWhatsAppUrl("Olá Dra. Nayara! Gostaria de agendar uma consulta de avaliação em Santana.")}
                target="_blank"
                rel="noopener noreferrer"
                className="w-full sm:w-auto px-8 py-4 rounded-full bg-gradient-to-r from-[#D8B86A] to-[#CFAE58] text-[#2C221E] font-semibold text-xs uppercase tracking-widest hover:from-[#CFAE58] hover:to-[#B89542] transition-all duration-300 shadow-md shadow-[#D8B86A]/20 flex items-center justify-center gap-2.5"
              >
                <MessageCircle className="w-4 h-4" />
                <span>Fale Comigo</span>
              </a>
            </div>

          </div>

        </div>
      </div>
    </section>
  );
};
