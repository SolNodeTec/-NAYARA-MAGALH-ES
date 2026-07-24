import React from 'react';
import { Sparkles, GraduationCap, BookOpen, Users, Award, ChevronRight, MessageCircle } from 'lucide-react';
import { MENTORSHIP_PILLARS, getWhatsAppUrl } from '../data/siteData';
import mentorshipImg from '../assets/images/mentorship_teaching_1784899657225.jpg';

export const MentorshipSection: React.FC = () => {
  return (
    <section id="mentoria" className="py-20 md:py-28 bg-[#F7F1E6]/50 relative overflow-hidden">
      
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center">
          
          {/* LEFT: TEXT CONTENT */}
          <div className="lg:col-span-7 space-y-6">
            
            {/* Tagline */}
            <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-[#F3E9D7] border border-[#D8B86A]/40 text-xs font-medium text-[#7A5B1E] uppercase tracking-widest">
              <GraduationCap className="w-4 h-4 text-[#D8B86A]" />
              <span>Atuação Acadêmica & Educacional</span>
            </div>

            {/* Section Title */}
            <h2 className="font-serif text-3xl sm:text-4xl md:text-5xl font-bold text-[#2C221E] leading-tight">
              Conhecimento que também transforma.
            </h2>

            {/* Intro text */}
            <p className="text-base sm:text-lg text-[#4A3B32] font-normal leading-relaxed">
              Além da atuação na estética, Dra. Nayara Magalhães também compartilha conhecimento como mentora e professora. Através da experiência, do ensino e da troca, acredita que o conhecimento pode abrir novos caminhos e transformar trajetórias profissionais com ética, segurança e responsabilidade.
            </p>

            {/* Pillars Cards */}
            <div className="space-y-4 pt-2">
              {MENTORSHIP_PILLARS.map((pillar, idx) => (
                <div 
                  key={idx}
                  className="p-5 rounded-2xl bg-white border border-[#E2C982]/30 shadow-sm hover:shadow-md transition-all flex items-start gap-4"
                >
                  <div className="w-10 h-10 rounded-xl bg-[#F3E9D7] border border-[#D8B86A]/30 flex items-center justify-center text-[#9E7A2E] shrink-0 mt-0.5">
                    <BookOpen className="w-5 h-5" />
                  </div>
                  <div>
                    <span className="text-[10px] font-bold uppercase tracking-wider text-[#9E7A2E]">
                      {pillar.targetAudience}
                    </span>
                    <h3 className="font-serif text-lg font-bold text-[#2C221E]">
                      {pillar.title}
                    </h3>
                    <p className="text-xs text-[#5A4A40] mt-1 leading-relaxed">
                      {pillar.description}
                    </p>
                  </div>
                </div>
              ))}
            </div>

            {/* Future programs indicators / Placeholders */}
            <div className="pt-2">
              <h4 className="text-xs font-bold text-[#2C221E] uppercase tracking-wider mb-3">
                Modalidades de Ensino & Capacitação:
              </h4>
              <div className="flex flex-wrap gap-2">
                {['Mentorias Individuais VIP', 'Aulas Práticas Hands-On', 'Treinamentos VIP em Santana', 'Cursos de Anatomia Aplicada', 'Conteúdos Educacionais'].map((item, i) => (
                  <span 
                    key={i} 
                    className="text-xs bg-[#F3E9D7]/80 text-[#5C4933] px-3.5 py-1.5 rounded-full border border-[#D8B86A]/30 font-medium"
                  >
                    {item}
                  </span>
                ))}
              </div>
            </div>

            {/* CTA for professionals */}
            <div className="pt-4 flex flex-col sm:flex-row items-center gap-4">
              <a
                href={getWhatsAppUrl("Olá Dra. Nayara! Sou profissional da área de estética e gostaria de receber informações sobre suas mentorias e aulas.")}
                target="_blank"
                rel="noopener noreferrer"
                className="w-full sm:w-auto px-7 py-3.5 rounded-full bg-[#2C221E] text-white font-medium text-xs uppercase tracking-wider hover:bg-[#4A3B32] transition-all flex items-center justify-center gap-2 shadow-md"
              >
                <Users className="w-4 h-4 text-[#D8B86A]" />
                <span>Informações para Profissionais</span>
              </a>
            </div>

          </div>

          {/* RIGHT: IMAGE & STATS */}
          <div className="lg:col-span-5 relative">
            <div className="relative mx-auto max-w-md lg:max-w-none">
              
              {/* Outer decorative ring */}
              <div className="absolute -inset-4 rounded-3xl border border-[#D8B86A]/30 -rotate-1"></div>

              {/* Mentorship Image */}
              <div className="relative rounded-2xl overflow-hidden shadow-2xl border-2 border-white bg-white">
                <img
                  src={mentorshipImg}
                  alt="Dra. Nayara Magalhaes em sessão de mentoria e ensino"
                  className="w-full h-[400px] sm:h-[460px] object-cover hover:scale-105 transition-transform duration-700"
                  referrerPolicy="no-referrer"
                />
                
                <div className="absolute inset-0 bg-gradient-to-t from-[#2C221E]/70 via-transparent to-transparent"></div>

                <div className="absolute bottom-6 left-6 right-6 text-white">
                  <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-[#D8B86A] text-[#2C221E] text-xs font-bold uppercase tracking-wider mb-2">
                    <Award className="w-3.5 h-3.5" />
                    <span>Mentora & Professora</span>
                  </div>
                  <h4 className="font-serif text-2xl font-bold text-white">
                    Formando Profissionais Éticos
                  </h4>
                  <p className="text-xs text-white/80 mt-1">
                    Ensino pautado na anatomia humana e na estética de excelência
                  </p>
                </div>
              </div>

            </div>
          </div>

        </div>

      </div>
    </section>
  );
};
