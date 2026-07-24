import React, { useState } from 'react';
import { Sparkles, MessageCircle, ArrowRight, RefreshCw, CheckCircle2 } from 'lucide-react';
import { getWhatsAppUrl } from '../data/siteData';

export const TreatmentQuizSection: React.FC = () => {
  const [area, setArea] = useState<string>('');
  const [goal, setGoal] = useState<string>('');
  const [step, setStep] = useState<number>(1);

  const resetQuiz = () => {
    setArea('');
    setGoal('');
    setStep(1);
  };

  const getRecommendation = () => {
    if (area === 'facial') {
      if (goal === 'firmeza') return { title: 'Bioestimuladores de Colágeno', desc: 'Ideal para devolver a estrutura, densidade e sustentação natural da pele do rosto.' };
      if (goal === 'rejuvenescimento') return { title: 'Preenchimento & Toxina Suavizadora', desc: 'Combinação refinada para suavizar marcas de expressão e devolver o contorno natural.' };
      return { title: 'Gerenciamento de Pele e Peelings Biomédicos', desc: 'Restauração do viço, uniformização da textura e hidratação profunda.' };
    }
    if (area === 'corporal') {
      if (goal === 'firmeza') return { title: 'Bioestímulo Corporal de Firmeza', desc: 'Atuação na flacidez tissular em áreas como abdômen, coxas e braços.' };
      return { title: 'Protocolos de Remodelação e Contorno', desc: 'Combinação biomédica direcionada para gordura localizada e contorno corporal.' };
    }
    // Capilar
    if (goal === 'queda') return { title: 'Terapia Capilar Biomédica Avançada', desc: 'Infiltração de ativos e fatores de crescimento diretamente no bulbo para conter a queda.' };
    return { title: 'Detox e Revitalização do Couro Cabeludo', desc: 'Reequilíbrio da oleosidade e fortalecimento dos folículos capilares.' };
  };

  const rec = getRecommendation();
  const whatsappCustomMsg = `Olá Dra. Nayara! Realizei o Guia do Site e gostaria de agendar uma avaliação para o protocolo de ${rec.title} (Área: ${area.toUpperCase()}, Objetivo: ${goal.toUpperCase()}).`;

  return (
    <section className="py-16 bg-[#F7F1E6]/60 relative">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        
        <div className="rounded-3xl bg-white border border-[#E2C982]/40 p-8 sm:p-12 shadow-xl relative overflow-hidden">
          
          {/* Header */}
          <div className="text-center max-w-2xl mx-auto mb-8">
            <div className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full bg-[#F3E9D7] text-[#7A5B1E] text-xs font-bold uppercase tracking-wider mb-3">
              <Sparkles className="w-3.5 h-3.5 text-[#D8B86A]" />
              <span>Guia de Orientação Rápida</span>
            </div>
            <h3 className="font-serif text-2xl sm:text-3xl font-bold text-[#2C221E]">
              Descubra o Protocolo Mais Indicado Para Você
            </h3>
            <p className="text-xs sm:text-sm text-[#5A4A40] mt-2">
              Responda a 2 perguntas simples para receber uma recomendação inicial personalizada.
            </p>
          </div>

          {/* STEP 1: SELECT AREA */}
          {step === 1 && (
            <div className="space-y-6">
              <h4 className="text-xs font-bold text-[#2C221E] uppercase tracking-wider text-center">
                1. Qual área você deseja cuidar prioritariamente?
              </h4>

              <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                {[
                  { id: 'facial', title: 'Estética Facial', desc: 'Contornos, rugas, firmeza, hidratação' },
                  { id: 'corporal', title: 'Estética Corporal', desc: 'Flacidez, contorno e textura corporal' },
                  { id: 'capilar', title: 'Estética Capilar', desc: 'Queda de cabelo e saúde do couro' },
                ].map((item) => (
                  <button
                    key={item.id}
                    onClick={() => {
                      setArea(item.id);
                      setStep(2);
                    }}
                    className={`p-5 rounded-2xl text-center border transition-all ${
                      area === item.id
                        ? 'bg-[#F3E9D7] border-[#D8B86A] text-[#2C221E] shadow-md'
                        : 'bg-[#FAF8F5] border-[#E2C982]/30 hover:bg-[#F3E9D7]/50 text-[#3A2E2B]'
                    }`}
                  >
                    <span className="font-serif text-lg font-bold block text-[#2C221E]">
                      {item.title}
                    </span>
                    <span className="text-[11px] text-[#6B5748] mt-1 block">
                      {item.desc}
                    </span>
                  </button>
                ))}
              </div>
            </div>
          )}

          {/* STEP 2: SELECT GOAL */}
          {step === 2 && (
            <div className="space-y-6">
              <h4 className="text-xs font-bold text-[#2C221E] uppercase tracking-wider text-center">
                2. Qual o seu principal objetivo com o tratamento?
              </h4>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                {area === 'facial' && [
                  { id: 'firmeza', label: 'Estimular Colágeno e Firmeza' },
                  { id: 'rejuvenescimento', label: 'Harmonização e Suavização de Expressão' },
                  { id: 'textura', label: 'Melhorar Viço, Manchas e Hidratação' },
                ].map((g) => (
                  <button
                    key={g.id}
                    onClick={() => {
                      setGoal(g.id);
                      setStep(3);
                    }}
                    className="p-4 rounded-xl bg-[#FAF8F5] border border-[#E2C982]/30 hover:bg-[#F3E9D7] text-left text-xs font-bold text-[#2C221E]"
                  >
                    {g.label}
                  </button>
                ))}

                {area === 'corporal' && [
                  { id: 'firmeza', label: 'Tratar Flacidez no Corpo' },
                  { id: 'contorno', label: 'Remodelação e Redução Localizada' },
                ].map((g) => (
                  <button
                    key={g.id}
                    onClick={() => {
                      setGoal(g.id);
                      setStep(3);
                    }}
                    className="p-4 rounded-xl bg-[#FAF8F5] border border-[#E2C982]/30 hover:bg-[#F3E9D7] text-left text-xs font-bold text-[#2C221E]"
                  >
                    {g.label}
                  </button>
                ))}

                {area === 'capilar' && [
                  { id: 'queda', label: 'Reduzir Queda e Estimular Crescimento' },
                  { id: 'revitalizacao', label: 'Saúde, Brilho e Detox do Couro Cabeludo' },
                ].map((g) => (
                  <button
                    key={g.id}
                    onClick={() => {
                      setGoal(g.id);
                      setStep(3);
                    }}
                    className="p-4 rounded-xl bg-[#FAF8F5] border border-[#E2C982]/30 hover:bg-[#F3E9D7] text-left text-xs font-bold text-[#2C221E]"
                  >
                    {g.label}
                  </button>
                ))}
              </div>

              <div className="text-center pt-2">
                <button
                  onClick={() => setStep(1)}
                  className="text-xs text-[#7A6248] hover:underline"
                >
                  ← Voltar para seleção de área
                </button>
              </div>
            </div>
          )}

          {/* STEP 3: RESULT */}
          {step === 3 && (
            <div className="text-center space-y-6 animate-fadeIn">
              <div className="w-12 h-12 mx-auto rounded-full bg-[#F3E9D7] border border-[#D8B86A]/40 flex items-center justify-center text-[#9E7A2E]">
                <CheckCircle2 className="w-6 h-6 text-[#D8B86A]" />
              </div>

              <div>
                <span className="text-[10px] font-bold uppercase tracking-widest text-[#9E7A2E]">
                  Recomendação Biomédica Sugerida
                </span>
                <h4 className="font-serif text-2xl font-bold text-[#2C221E] mt-1">
                  {rec.title}
                </h4>
                <p className="text-sm text-[#5A4A40] max-w-md mx-auto mt-2">
                  {rec.desc}
                </p>
              </div>

              <div className="pt-4 flex flex-col sm:flex-row items-center justify-center gap-4">
                <a
                  href={getWhatsAppUrl(whatsappCustomMsg)}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-full sm:w-auto px-7 py-3 rounded-full bg-gradient-to-r from-[#D8B86A] to-[#CFAE58] text-[#2C221E] font-bold text-xs uppercase tracking-wider hover:from-[#CFAE58] hover:to-[#B89542] transition-all shadow-md flex items-center justify-center gap-2"
                >
                  <MessageCircle className="w-4 h-4" />
                  <span>Enviar Resultado para Agendamento</span>
                </a>

                <button
                  onClick={resetQuiz}
                  className="inline-flex items-center gap-1.5 text-xs text-[#7A6248] hover:text-[#2C221E] underline"
                >
                  <RefreshCw className="w-3.5 h-3.5" />
                  <span>Refazer Simulação</span>
                </button>
              </div>
            </div>
          )}

        </div>

      </div>
    </section>
  );
};
