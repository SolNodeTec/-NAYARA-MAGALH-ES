import { Treatment, Specialty, Pillar, Differential, GalleryItem, MentorshipPillar } from '../types';

import heroPortraitImg from '../assets/images/dra_nayara_hero_portrait_framed_1784900158823.jpg';
import aboutClinicImg from '../assets/images/dra_nayara_about_clinic_1784899613430.jpg';
import facialCareImg from '../assets/images/facial_aesthetic_care_1784899625400.jpg';
import capillaryCareImg from '../assets/images/capillary_therapy_1784899643054.jpg';
import mentorshipImg from '../assets/images/mentorship_teaching_1784899657225.jpg';

export const DOCTOR_INFO = {
  name: "Dra. Nayara Magalhães",
  role: "Biomédica Esteta",
  specialties: "Especialista em Estética Facial, Corporal e Capilar",
  crbm: "CRBM 41169",
  badges: ["Mentora e Professora", "CRBM 41169", "Santana • São Paulo"],
  location: "Santana • São Paulo",
  fullAddress: "Rua Voluntários da Pátria, Santana — São Paulo, SP",
  mainQuote: "Uma experiência pensada para revelar sua melhor versão.",
  positioningQuote: "Seja o seu próprio padrão de beleza, harmonize-se!",
  heroText: "Atendimento personalizado e exclusivo para valorizar sua beleza, cuidar do seu bem-estar e respeitar a sua individualidade.",
  whatsappNumber: "5511999999999", // Editable default number
  instagramHandle: "@dranayaramagalhaes",
  instagramUrl: "https://instagram.com",
};

export function getWhatsAppUrl(message?: string): string {
  const defaultMsg = "Olá, Dra. Nayara! Gostaria de agendar uma consulta de avaliação personalizada.";
  const encodedMsg = encodeURIComponent(message || defaultMsg);
  return `https://wa.me/${DOCTOR_INFO.whatsappNumber}?text=${encodedMsg}`;
}

export const SPECIALTIES: Specialty[] = [
  {
    id: "facial",
    title: "ESTÉTICA FACIAL",
    category: "facial",
    summary: "Tratamentos personalizados voltados ao cuidado, equilíbrio e valorização da beleza facial.",
    description: "Cada anatomia facial carrega traços únicos que merecem ser respeitados e sutilmente realçados. Através de diagnósticos minuciosos e associação de técnicas biomédicas avançadas, os tratamentos faciais restauram a firmeza, o contorno, o viço e a harmonização natural da pele.",
    highlights: [
      "Gerenciamento de Envelhecimento Natural",
      "Estímulo de Colágeno Biomédico",
      "Harmonização Natural & Sutil",
      "Hidratação e Revitalização Profunda"
    ],
    imageUrl: facialCareImg,
  },
  {
    id: "corporal",
    title: "ESTÉTICA CORPORAL",
    category: "corporal",
    summary: "Protocolos pensados de acordo com os objetivos e necessidades de cada pessoa.",
    description: "A estética corporal vai além da aparência: trata da autoconfiança e do bem-estar diário. Com protocolos exclusivos e personalizados para flacidez, gordura localizada, textura e firmeza tecidual, cuidamos das suas curvas com máxima segurança e ética.",
    highlights: [
      "Melhora do Contorno Teórico e Tecidual",
      "Tratamento Integrado de Flacidez",
      "Bioestímulo Corporal de Alta Precisão",
      "Protocolos de Bem-Estar e Redução"
    ],
    imageUrl: aboutClinicImg,
  },
  {
    id: "capilar",
    title: "ESTÉTICA CAPILAR",
    category: "capilar",
    summary: "Cuidados personalizados voltados à saúde e ao bem-estar dos cabelos e do couro cabeludo.",
    description: "A saúde dos fios e do couro cabeludo é fundamental para a autoestima e moldura do rosto. Nossos protocolos capilares associam tecnologia biomédica, ativos específicos e terapias direcionadas para fortalecimento, crescimento e vitalidade dos fios.",
    highlights: [
      "Avaliação Biomédica do Couro Cabeludo",
      "Estimulação de Crescimento & Densidade",
      "Fortalecimento e Redução de Queda",
      "Nutrição e Saúde do Folículo Piloso"
    ],
    imageUrl: capillaryCareImg,
  },
];

export const TREATMENTS: Treatment[] = [
  // Facial
  {
    id: "bioestimuladores-colageno",
    title: "Bioestimuladores de Colágeno",
    category: "facial",
    categoryLabel: "Estética Facial",
    shortDescription: "Substâncias biomédicas que estimulam a produção natural do seu próprio colágeno, promovendo firmeza e elasticidade sustentada.",
    fullDescription: "Com o passar dos anos, a produção natural de colágeno diminui. O tratamento com bioestimuladores atua na derme profunda, estimulando a neocolagênese de forma progressiva. O resultado é um rejuvenescimento gradual, natural e sem efeito artificial.",
    benefits: [
      "Firmeza e melhora na densidade da pele",
      "Recuperação do viço e viço facial",
      "Efeito rejuvenescedor natural e contínuo",
      "Prevenção do envelhecimento precoce"
    ],
    recommendedFor: [
      "Perda de firmeza facial",
      "Sinais incipientes ou moderados de flacidez",
      "Pacientes que buscam naturalidade sem volume excessivo"
    ],
    duration: "Avaliação personalizada",
    iconName: "Sparkles"
  },
  {
    id: "preenchimento-acido-hialuronico",
    title: "Preenchimento com Ácido Hialurônico",
    category: "facial",
    categoryLabel: "Estética Facial",
    shortDescription: "Restauração de contornos, estruturas e hidratação profunda em pontos estratégicos da face.",
    fullDescription: "O preenchimento com ácido hialurônico visa repor a perda de sustentação óssea e gordurosa com extrema delicadeza. É indicado para áreas como olheiras, malar, sulcos nasogenianos e lábios, promovendo simetria e harmonia.",
    benefits: [
      "Sustentação estrutural do terço médio e inferior",
      "Harmonização sutil do contorno mandibular e mento",
      "Hidratação e definição labial com respeito à anatomia",
      "Melhora do aspecto de olheiras fundas"
    ],
    recommendedFor: [
      "Perda de volume em pontos-chave",
      "Desejo de definição labial delicada",
      "Harmonização sutil respeitando a identidade do paciente"
    ],
    duration: "Sessão individualizada",
    iconName: "Maximize2"
  },
  {
    id: "gerenciamento-pele-rejuvenescimento",
    title: "Gerenciamento de Pele e Rejuvenescimento",
    category: "facial",
    categoryLabel: "Estética Facial",
    shortDescription: "Protocolos integrados de peeling, microagulhamento e drug delivery para renovação celular.",
    fullDescription: "Um plano contínuo e inteligente de saúde cutânea que trata textura, manchas, poros dilatados e linhas finas através da combinação personalizada de peelings químicos, ativos biocompatíveis e estímulos mecânicos leves.",
    benefits: [
      "Unificação do tom da pele",
      "Aumento do viço e luminosidade",
      "Redução de poros e melhora da textura",
      "Estímulo à renovação epidérmica saudável"
    ],
    recommendedFor: [
      "Peles opacas, com hipercromias ou rugas finas",
      "Manutenção da saúde e vitalidade da pele"
    ],
    duration: "Protocolo sob medida",
    iconName: "Feather"
  },
  {
    id: "toxina-botulinica",
    title: "Aplicação Preventiva e Suavizadora",
    category: "facial",
    categoryLabel: "Estética Facial",
    shortDescription: "Suavização de mímicas faciais de expressão mantendo a leveza do olhar e a naturalidade dos sorrisos.",
    fullDescription: "Procedimento consagrado para prevenir a formação de sulcos profundos e relaxar suavemente a musculatura hiperativa da testa, glabela e redor dos olhos, garantindo um visual descansado e rejuvenescido.",
    benefits: [
      "Prevenção de rugas estáticas e marcas profundas",
      "Aspecto sereno, descansado e iluminado",
      "Preservação da expressividade natural",
      "Suavização das linhas da testa e pés de galinha"
    ],
    recommendedFor: [
      "Linhas dinâmicas de expressão",
      "Prevenção no gerenciamento do envelhecimento"
    ],
    duration: "Aplicação rápida com acompanhamento",
    iconName: "Smile"
  },

  // Corporal
  {
    id: "bioestimulo-corporal-firmeza",
    title: "Bioestímulo Corporal de Firmeza",
    category: "corporal",
    categoryLabel: "Estética Corporal",
    shortDescription: "Tratamento focado na melhora da qualidade da pele do corpo em regiões estratégicas como abdômen, coxas e braços.",
    fullDescription: "Protocolos desenvolvidos para estimular o colágeno corporal, tratando a flacidez decorrente do envelhecimento, oscilações de peso ou pós-gestação, promovendo mais firmeza e textura uniforme.",
    benefits: [
      "Aumento da firmeza da pele corporal",
      "Redução da flacidez tissular em áreas críticas",
      "Melhora da textura e rigidez da pele",
      "Estímulo prolongado ao colágeno"
    ],
    recommendedFor: [
      "Flacidez no abdômen, braços, glúteos ou coxas",
      "Recuperação pós-emagrecimento"
    ],
    duration: "Plano em sessões",
    iconName: "Activity"
  },
  {
    id: "protocolos-remodelacao-contorno",
    title: "Protocolos de Remodelação e Contorno",
    category: "corporal",
    categoryLabel: "Estética Corporal",
    shortDescription: "Associação de ativos biomédicos e massagens ativas para redução localizada e melhora da circulação.",
    fullDescription: "Combinação personalizada de tratamentos invasivos mínimos e tecnologias para atuar no tecido adiposo localizado e na estase linfática, promovendo melhora do contorno e da retenção hídrica.",
    benefits: [
      "Auxílio na redução de gordura localizada persistente",
      "Estímulo à drenagem e eliminação de líquidos",
      "Melhora do aspecto da celulite e relevo cutâneo",
      "Definição das linhas do corpo"
    ],
    recommendedFor: [
      "Gordura localizada resistente",
      "Retenção de líquidos e celulite"
    ],
    duration: "Personalizado na avaliação",
    iconName: "Compass"
  },

  // Capilar
  {
    id: "terapia-capilar-avancada",
    title: "Terapia Capilar Biomédica Avançada",
    category: "capilar",
    categoryLabel: "Estética Capilar",
    shortDescription: "Infiltração de fatores de crescimento, aminoácidos e vitaminas diretamente na derme capilar.",
    fullDescription: "Procedimento biomédico especializado para nutrir o bulbo capilar diretamente, revertendo processos de miniaturização do fio e estimulando a fase anágena (crescimento ativo).",
    benefits: [
      "Estímulo direto ao crescimento de novos fios",
      "Aumento da espessura e resistência da haste capilar",
      "Redução visível da queda de cabelo",
      "Fortalecimento da saúde do couro cabeludo"
    ],
    recommendedFor: [
      "Queda de cabelo excessiva (Eflúvio telógeno)",
      "Afinamento de fios e perda de densidade",
      "Manutenção e revitalização capilar"
    ],
    duration: "Ciclo de sessões direcionado",
    iconName: "Zap"
  },
  {
    id: "protocolo-revitalizacao-couro-cabeludo",
    title: "Protocolo de Detox e Revitalização do Couro Cabeludo",
    category: "capilar",
    categoryLabel: "Estética Capilar",
    shortDescription: "Higienização profunda, desobstrução folicular e fototerapia capilar.",
    fullDescription: "Preparação essencial para o couro cabeludo, removendo resíduos, regulando a oleosidade e restabelecendo o microbioma capilar para que o cabelo cresça forte e saudável.",
    benefits: [
      "Controle da oleosidade e descamação",
      "Desobstrução dos ostios foliculares",
      "Melhora da oxigenação local",
      "Efeito calmante e reequilibrante"
    ],
    recommendedFor: [
      "Couro cabeludo oleoso ou sensível",
      "Preparação para terapias biomédicas capilares"
    ],
    duration: "Sessão purificante",
    iconName: "Sun"
  }
];

export const PILARS: Pillar[] = [
  {
    number: "01",
    title: "ESCUTA",
    description: "Entender suas necessidades, histórias e objetivos com paciência e atenção genuína aos detalhes."
  },
  {
    number: "02",
    title: "PERSONALIZAÇÃO",
    description: "Construir uma experiência e um plano de cuidados sob medida pensados exclusivamente para você."
  },
  {
    number: "03",
    title: "CUIDADO",
    description: "Acompanhar cada etapa do procedimento e do pós-atendimento com comprometimento, carinho e ética."
  }
];

export const DIFFERENTIALS: Differential[] = [
  {
    id: "1",
    title: "ATENDIMENTO PERSONALIZADO",
    description: "Cada pessoa possui necessidades, anatomia e objetivos diferentes. Nossos planos são totalmente individuais.",
    iconName: "UserCheck"
  },
  {
    id: "2",
    title: "EXCLUSIVIDADE",
    description: "Ambiente reservado e horários espaçados para que você tenha uma experiência tranquila, acolhedora e privativa.",
    iconName: "Crown"
  },
  {
    id: "3",
    title: "HUMANIZAÇÃO",
    description: "Cuidado, escuta ativa e empatia em cada momento da sua jornada estética.",
    iconName: "Heart"
  },
  {
    id: "4",
    title: "ÉTICA",
    description: "Uma atuação pautada pelo compromisso, transparência nas indicações e responsabilidade biomédica.",
    iconName: "ShieldCheck"
  },
  {
    id: "5",
    title: "EXCELÊNCIA",
    description: "Busca constante pela atualização técnica, produtos de alta biocompatibilidade e qualidade em cada detalhe.",
    iconName: "Award"
  }
];

export const MENTORSHIP_PILLARS: MentorshipPillar[] = [
  {
    title: "Mentorias Individuais & Personalizadas",
    description: "Acompanhamento prático e direcionado para profissionais que desejam aprimorar técnicas faciais, corporais ou capilares com segurança.",
    targetAudience: "Profissionais e Estudantes de Estética Biomédica"
  },
  {
    title: "Aulas Práticas Hands-On",
    description: "Imersão em anatomia aplicada, gerenciamento de intercorrências e segurança em procedimentos minimamente invasivos.",
    targetAudience: "Iniciantes e Avançados na Estética"
  },
  {
    title: "Gestão & Posicionamento de Carreira",
    description: "Orientação sobre postura profissional, humanização no atendimento e construção de autoridade sólida.",
    targetAudience: "Profissionais que buscam excelência no mercado"
  }
];

export const GALLERY_ITEMS: GalleryItem[] = [
  {
    id: "1",
    title: "Retrato Profissional",
    category: "Dra. Nayara Magalhães",
    imageUrl: heroPortraitImg,
    description: "Biomédica Esteta • Dedicação à beleza consciente"
  },
  {
    id: "2",
    title: "Ambiente Clínico Exclusivo",
    category: "Atendimento em Santana • SP",
    imageUrl: aboutClinicImg,
    description: "Espaço pensado para conforto, sofisticação e bem-estar"
  },
  {
    id: "3",
    title: "Cuidado Facial Dedicado",
    category: "Estética Facial",
    imageUrl: facialCareImg,
    description: "Técnicas biomédicas com respeito à naturalidade"
  },
  {
    id: "4",
    title: "Saúde e Terapia Capilar",
    category: "Estética Capilar",
    imageUrl: capillaryCareImg,
    description: "Protocolos específicos para couro cabeludo e fios"
  },
  {
    id: "5",
    title: "Mentoria e Ensino",
    category: "Professora & Mentora",
    imageUrl: mentorshipImg,
    description: "Compartilhando conhecimento com excelência e ética"
  }
];

export const ABOUT_TEXTS = {
  title: "Conhecimento, cuidado e dedicação à sua melhor versão.",
  paragraph1: "Dra. Nayara Magalhães é Biomédica Esteta, especialista em Estética Facial, Corporal e Capilar. Seu trabalho é baseado em um atendimento personalizado e exclusivo, prezando pela excelência dos serviços, pela qualidade, pela humanização, pela ética e pelo comprometimento com cada pessoa atendida.",
  paragraph2: "Mais do que realizar procedimentos, sua atuação busca compreender cada paciente de forma individualizada e oferecer uma experiência de cuidado alinhada às suas necessidades e objetivos únicos."
};
