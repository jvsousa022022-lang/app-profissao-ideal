export interface Question {
  id: number;
  question: string;
  options: {
    text: string;
    scores: {
      creative: number;
      analytical: number;
      social: number;
      practical: number;
      leadership: number;
    };
  }[];
}

export interface CareerProfile {
  id: string;
  title: string;
  description: string;
  strengths: string[];
  challenges: string[];
  careers: string[];
  courses: string[];
  matchPercentage?: number;
}

export const questions: Question[] = [
  {
    id: 1,
    question: "Como você prefere passar seu tempo livre?",
    options: [
      {
        text: "Criando algo novo (arte, música, escrita)",
        scores: { creative: 3, analytical: 0, social: 1, practical: 0, leadership: 1 }
      },
      {
        text: "Resolvendo quebra-cabeças ou problemas complexos",
        scores: { creative: 1, analytical: 3, social: 0, practical: 1, leadership: 1 }
      },
      {
        text: "Conversando e saindo com amigos",
        scores: { creative: 1, analytical: 0, social: 3, practical: 1, leadership: 2 }
      },
      {
        text: "Organizando e planejando atividades",
        scores: { creative: 0, analytical: 1, social: 1, practical: 3, leadership: 2 }
      }
    ]
  },
  {
    id: 2,
    question: "Qual ambiente de trabalho mais te atrai?",
    options: [
      {
        text: "Estúdio criativo ou espaço artístico",
        scores: { creative: 3, analytical: 0, social: 1, practical: 0, leadership: 1 }
      },
      {
        text: "Laboratório ou escritório técnico",
        scores: { creative: 0, analytical: 3, social: 0, practical: 2, leadership: 1 }
      },
      {
        text: "Espaço colaborativo com muitas pessoas",
        scores: { creative: 1, analytical: 1, social: 3, practical: 1, leadership: 2 }
      },
      {
        text: "Escritório organizado e estruturado",
        scores: { creative: 0, analytical: 2, social: 1, practical: 3, leadership: 2 }
      }
    ]
  },
  {
    id: 3,
    question: "Como você toma decisões importantes?",
    options: [
      {
        text: "Sigo minha intuição e criatividade",
        scores: { creative: 3, analytical: 0, social: 1, practical: 0, leadership: 1 }
      },
      {
        text: "Analiso dados e evidências cuidadosamente",
        scores: { creative: 0, analytical: 3, social: 0, practical: 2, leadership: 1 }
      },
      {
        text: "Consulto outras pessoas e busco consenso",
        scores: { creative: 1, analytical: 1, social: 3, practical: 1, leadership: 1 }
      },
      {
        text: "Avalio prós e contras de forma prática",
        scores: { creative: 0, analytical: 2, social: 1, practical: 3, leadership: 2 }
      }
    ]
  },
  {
    id: 4,
    question: "O que mais te motiva no trabalho?",
    options: [
      {
        text: "Expressar minha criatividade e originalidade",
        scores: { creative: 3, analytical: 0, social: 1, practical: 0, leadership: 1 }
      },
      {
        text: "Resolver problemas complexos e desafiadores",
        scores: { creative: 1, analytical: 3, social: 0, practical: 2, leadership: 1 }
      },
      {
        text: "Ajudar e impactar positivamente outras pessoas",
        scores: { creative: 1, analytical: 0, social: 3, practical: 1, leadership: 2 }
      },
      {
        text: "Alcançar resultados concretos e mensuráveis",
        scores: { creative: 0, analytical: 1, social: 1, practical: 3, leadership: 2 }
      }
    ]
  },
  {
    id: 5,
    question: "Como você prefere trabalhar em equipe?",
    options: [
      {
        text: "Contribuindo com ideias inovadoras e criativas",
        scores: { creative: 3, analytical: 1, social: 2, practical: 0, leadership: 1 }
      },
      {
        text: "Fornecendo análises técnicas e soluções",
        scores: { creative: 0, analytical: 3, social: 1, practical: 2, leadership: 1 }
      },
      {
        text: "Facilitando comunicação e colaboração",
        scores: { creative: 1, analytical: 1, social: 3, practical: 1, leadership: 2 }
      },
      {
        text: "Liderando e coordenando as atividades",
        scores: { creative: 1, analytical: 1, social: 2, practical: 2, leadership: 3 }
      }
    ]
  },
  {
    id: 6,
    question: "Qual tipo de desafio mais te estimula?",
    options: [
      {
        text: "Criar algo único que nunca existiu antes",
        scores: { creative: 3, analytical: 1, social: 0, practical: 0, leadership: 1 }
      },
      {
        text: "Descobrir como algo funciona ou por que falha",
        scores: { creative: 1, analytical: 3, social: 0, practical: 2, leadership: 1 }
      },
      {
        text: "Conectar pessoas e construir relacionamentos",
        scores: { creative: 1, analytical: 0, social: 3, practical: 1, leadership: 2 }
      },
      {
        text: "Otimizar processos e aumentar eficiência",
        scores: { creative: 0, analytical: 2, social: 1, practical: 3, leadership: 2 }
      }
    ]
  },
  {
    id: 7,
    question: "Como você lida com pressão e prazos?",
    options: [
      {
        text: "Uso a pressão como combustível para criar",
        scores: { creative: 3, analytical: 1, social: 1, practical: 1, leadership: 2 }
      },
      {
        text: "Planejo metodicamente para evitar estresse",
        scores: { creative: 0, analytical: 3, social: 1, practical: 3, leadership: 1 }
      },
      {
        text: "Busco apoio da equipe e divido responsabilidades",
        scores: { creative: 1, analytical: 1, social: 3, practical: 2, leadership: 1 }
      },
      {
        text: "Assumo controle e organizo tudo eficientemente",
        scores: { creative: 1, analytical: 2, social: 1, practical: 3, leadership: 3 }
      }
    ]
  },
  {
    id: 8,
    question: "O que você considera mais importante em uma carreira?",
    options: [
      {
        text: "Liberdade para expressar criatividade",
        scores: { creative: 3, analytical: 0, social: 1, practical: 0, leadership: 1 }
      },
      {
        text: "Oportunidades de aprendizado contínuo",
        scores: { creative: 1, analytical: 3, social: 1, practical: 2, leadership: 1 }
      },
      {
        text: "Impacto positivo na vida das pessoas",
        scores: { creative: 1, analytical: 0, social: 3, practical: 1, leadership: 2 }
      },
      {
        text: "Estabilidade e crescimento profissional",
        scores: { creative: 0, analytical: 1, social: 1, practical: 3, leadership: 2 }
      }
    ]
  },
  {
    id: 9,
    question: "Como você prefere comunicar suas ideias?",
    options: [
      {
        text: "Através de apresentações visuais e criativas",
        scores: { creative: 3, analytical: 1, social: 2, practical: 1, leadership: 2 }
      },
      {
        text: "Com dados, gráficos e evidências concretas",
        scores: { creative: 0, analytical: 3, social: 1, practical: 2, leadership: 1 }
      },
      {
        text: "Em conversas e discussões em grupo",
        scores: { creative: 1, analytical: 1, social: 3, practical: 1, leadership: 2 }
      },
      {
        text: "Através de relatórios estruturados e claros",
        scores: { creative: 0, analytical: 2, social: 1, practical: 3, leadership: 2 }
      }
    ]
  },
  {
    id: 10,
    question: "Qual atividade você faria voluntariamente?",
    options: [
      {
        text: "Ensinar arte ou organizar eventos culturais",
        scores: { creative: 3, analytical: 0, social: 2, practical: 1, leadership: 1 }
      },
      {
        text: "Ajudar em pesquisas científicas ou tecnológicas",
        scores: { creative: 1, analytical: 3, social: 1, practical: 2, leadership: 1 }
      },
      {
        text: "Trabalhar com crianças ou pessoas necessitadas",
        scores: { creative: 1, analytical: 0, social: 3, practical: 1, leadership: 2 }
      },
      {
        text: "Organizar campanhas ou gerenciar projetos",
        scores: { creative: 1, analytical: 1, social: 2, practical: 3, leadership: 3 }
      }
    ]
  },
  {
    id: 11,
    question: "Como você se sente trabalhando com detalhes?",
    options: [
      {
        text: "Prefiro o panorama geral, detalhes me limitam",
        scores: { creative: 3, analytical: 0, social: 2, practical: 0, leadership: 2 }
      },
      {
        text: "Adoro analisar cada detalhe minuciosamente",
        scores: { creative: 0, analytical: 3, social: 0, practical: 3, leadership: 1 }
      },
      {
        text: "Gosto quando os detalhes envolvem pessoas",
        scores: { creative: 1, analytical: 1, social: 3, practical: 2, leadership: 1 }
      },
      {
        text: "Detalhes são importantes para o sucesso",
        scores: { creative: 0, analytical: 2, social: 1, practical: 3, leadership: 2 }
      }
    ]
  },
  {
    id: 12,
    question: "Qual tipo de reconhecimento mais valoriza?",
    options: [
      {
        text: "Reconhecimento pela originalidade e inovação",
        scores: { creative: 3, analytical: 1, social: 1, practical: 0, leadership: 2 }
      },
      {
        text: "Respeito pela expertise técnica e conhecimento",
        scores: { creative: 0, analytical: 3, social: 1, practical: 2, leadership: 1 }
      },
      {
        text: "Gratidão por ajudar e impactar vidas",
        scores: { creative: 1, analytical: 0, social: 3, practical: 1, leadership: 2 }
      },
      {
        text: "Reconhecimento por resultados e liderança",
        scores: { creative: 1, analytical: 1, social: 2, practical: 3, leadership: 3 }
      }
    ]
  },
  {
    id: 13,
    question: "Como você prefere aprender coisas novas?",
    options: [
      {
        text: "Experimentando e criando na prática",
        scores: { creative: 3, analytical: 1, social: 1, practical: 2, leadership: 1 }
      },
      {
        text: "Estudando teoria e pesquisando profundamente",
        scores: { creative: 0, analytical: 3, social: 0, practical: 2, leadership: 1 }
      },
      {
        text: "Conversando e aprendendo com outras pessoas",
        scores: { creative: 1, analytical: 1, social: 3, practical: 1, leadership: 2 }
      },
      {
        text: "Através de cursos estruturados e práticos",
        scores: { creative: 0, analytical: 2, social: 1, practical: 3, leadership: 2 }
      }
    ]
  },
  {
    id: 14,
    question: "Qual ambiente de trabalho evitaria?",
    options: [
      {
        text: "Ambiente muito rígido e sem espaço para criatividade",
        scores: { creative: 3, analytical: 1, social: 1, practical: 0, leadership: 1 }
      },
      {
        text: "Lugar com pouco rigor técnico e científico",
        scores: { creative: 0, analytical: 3, social: 1, practical: 2, leadership: 1 }
      },
      {
        text: "Ambiente competitivo e individualista",
        scores: { creative: 1, analytical: 1, social: 3, practical: 1, leadership: 1 }
      },
      {
        text: "Local desorganizado e sem processos claros",
        scores: { creative: 1, analytical: 2, social: 1, practical: 3, leadership: 2 }
      }
    ]
  },
  {
    id: 15,
    question: "Como você se vê daqui a 10 anos?",
    options: [
      {
        text: "Criando obras ou projetos que inspirem pessoas",
        scores: { creative: 3, analytical: 0, social: 2, practical: 1, leadership: 2 }
      },
      {
        text: "Sendo referência técnica na minha área",
        scores: { creative: 1, analytical: 3, social: 1, practical: 2, leadership: 1 }
      },
      {
        text: "Liderando equipes e desenvolvendo pessoas",
        scores: { creative: 1, analytical: 1, social: 3, practical: 2, leadership: 3 }
      },
      {
        text: "Dirigindo minha própria empresa ou negócio",
        scores: { creative: 2, analytical: 2, social: 2, practical: 3, leadership: 3 }
      }
    ]
  },
  {
    id: 16,
    question: "O que mais te frustra no trabalho?",
    options: [
      {
        text: "Falta de liberdade para inovar e criar",
        scores: { creative: 3, analytical: 1, social: 1, practical: 0, leadership: 2 }
      },
      {
        text: "Decisões tomadas sem base em dados",
        scores: { creative: 0, analytical: 3, social: 1, practical: 2, leadership: 1 }
      },
      {
        text: "Conflitos e falta de colaboração",
        scores: { creative: 1, analytical: 1, social: 3, practical: 1, leadership: 2 }
      },
      {
        text: "Ineficiência e desperdício de recursos",
        scores: { creative: 1, analytical: 2, social: 1, practical: 3, leadership: 2 }
      }
    ]
  },
  {
    id: 17,
    question: "Qual habilidade gostaria de desenvolver mais?",
    options: [
      {
        text: "Expressão artística e pensamento inovador",
        scores: { creative: 3, analytical: 0, social: 1, practical: 0, leadership: 1 }
      },
      {
        text: "Análise de dados e pensamento crítico",
        scores: { creative: 0, analytical: 3, social: 0, practical: 2, leadership: 1 }
      },
      {
        text: "Comunicação e inteligência emocional",
        scores: { creative: 1, analytical: 1, social: 3, practical: 1, leadership: 2 }
      },
      {
        text: "Gestão de projetos e liderança",
        scores: { creative: 1, analytical: 2, social: 2, practical: 3, leadership: 3 }
      }
    ]
  },
  {
    id: 18,
    question: "Como você reage a mudanças inesperadas?",
    options: [
      {
        text: "Vejo como oportunidade para criar algo novo",
        scores: { creative: 3, analytical: 1, social: 1, practical: 1, leadership: 2 }
      },
      {
        text: "Analiso cuidadosamente antes de me adaptar",
        scores: { creative: 0, analytical: 3, social: 1, practical: 2, leadership: 1 }
      },
      {
        text: "Busco apoio da equipe para enfrentar juntos",
        scores: { creative: 1, analytical: 1, social: 3, practical: 1, leadership: 2 }
      },
      {
        text: "Reorganizo rapidamente para manter eficiência",
        scores: { creative: 1, analytical: 2, social: 1, practical: 3, leadership: 3 }
      }
    ]
  },
  {
    id: 19,
    question: "Qual tipo de projeto mais te empolgaria?",
    options: [
      {
        text: "Desenvolver uma campanha publicitária criativa",
        scores: { creative: 3, analytical: 1, social: 2, practical: 1, leadership: 2 }
      },
      {
        text: "Pesquisar uma nova tecnologia ou descoberta",
        scores: { creative: 1, analytical: 3, social: 0, practical: 2, leadership: 1 }
      },
      {
        text: "Organizar um evento para conectar pessoas",
        scores: { creative: 2, analytical: 1, social: 3, practical: 2, leadership: 2 }
      },
      {
        text: "Implementar um sistema para melhorar processos",
        scores: { creative: 1, analytical: 2, social: 1, practical: 3, leadership: 2 }
      }
    ]
  },
  {
    id: 20,
    question: "Como você define sucesso profissional?",
    options: [
      {
        text: "Criar algo que seja lembrado e admirado",
        scores: { creative: 3, analytical: 0, social: 1, practical: 1, leadership: 2 }
      },
      {
        text: "Contribuir para avanços científicos ou técnicos",
        scores: { creative: 1, analytical: 3, social: 1, practical: 2, leadership: 1 }
      },
      {
        text: "Fazer diferença positiva na vida das pessoas",
        scores: { creative: 1, analytical: 0, social: 3, practical: 1, leadership: 2 }
      },
      {
        text: "Alcançar posições de liderança e influência",
        scores: { creative: 1, analytical: 1, social: 2, practical: 3, leadership: 3 }
      }
    ]
  },
  {
    id: 21,
    question: "Qual atividade faria mesmo sem ser pago?",
    options: [
      {
        text: "Criar arte, música ou conteúdo original",
        scores: { creative: 3, analytical: 0, social: 1, practical: 0, leadership: 1 }
      },
      {
        text: "Pesquisar e descobrir como as coisas funcionam",
        scores: { creative: 1, analytical: 3, social: 0, practical: 2, leadership: 1 }
      },
      {
        text: "Ajudar pessoas a resolverem seus problemas",
        scores: { creative: 1, analytical: 1, social: 3, practical: 1, leadership: 2 }
      },
      {
        text: "Organizar e liderar projetos comunitários",
        scores: { creative: 1, analytical: 1, social: 2, practical: 3, leadership: 3 }
      }
    ]
  },
  {
    id: 22,
    question: "Como você prefere receber feedback?",
    options: [
      {
        text: "Focado na originalidade e impacto criativo",
        scores: { creative: 3, analytical: 1, social: 1, practical: 1, leadership: 1 }
      },
      {
        text: "Baseado em dados e critérios objetivos",
        scores: { creative: 0, analytical: 3, social: 1, practical: 2, leadership: 1 }
      },
      {
        text: "De forma empática e construtiva",
        scores: { creative: 1, analytical: 1, social: 3, practical: 1, leadership: 2 }
      },
      {
        text: "Direto ao ponto, focado em resultados",
        scores: { creative: 1, analytical: 2, social: 1, practical: 3, leadership: 2 }
      }
    ]
  },
  {
    id: 23,
    question: "Qual seria seu trabalho dos sonhos?",
    options: [
      {
        text: "Diretor criativo em uma agência inovadora",
        scores: { creative: 3, analytical: 1, social: 2, practical: 1, leadership: 3 }
      },
      {
        text: "Cientista pesquisador em laboratório avançado",
        scores: { creative: 1, analytical: 3, social: 0, practical: 2, leadership: 1 }
      },
      {
        text: "Psicólogo ou coach ajudando pessoas",
        scores: { creative: 1, analytical: 1, social: 3, practical: 1, leadership: 2 }
      },
      {
        text: "CEO de uma empresa em crescimento",
        scores: { creative: 2, analytical: 2, social: 2, practical: 3, leadership: 3 }
      }
    ]
  },
  {
    id: 24,
    question: "Como você lida com rotina no trabalho?",
    options: [
      {
        text: "Preciso de variedade e novos desafios criativos",
        scores: { creative: 3, analytical: 1, social: 1, practical: 0, leadership: 2 }
      },
      {
        text: "Gosto de rotinas que me permitem aprofundar conhecimento",
        scores: { creative: 0, analytical: 3, social: 1, practical: 3, leadership: 1 }
      },
      {
        text: "Prefiro rotinas que envolvam interação com pessoas",
        scores: { creative: 1, analytical: 1, social: 3, practical: 2, leadership: 2 }
      },
      {
        text: "Rotinas organizadas me ajudam a ser mais eficiente",
        scores: { creative: 0, analytical: 2, social: 1, practical: 3, leadership: 2 }
      }
    ]
  },
  {
    id: 25,
    question: "O que mais te orgulharia ao final da carreira?",
    options: [
      {
        text: "Ter criado algo único que inspirou gerações",
        scores: { creative: 3, analytical: 0, social: 2, practical: 1, leadership: 2 }
      },
      {
        text: "Ter contribuído para avanços importantes na ciência",
        scores: { creative: 1, analytical: 3, social: 1, practical: 2, leadership: 1 }
      },
      {
        text: "Ter transformado positivamente muitas vidas",
        scores: { creative: 1, analytical: 0, social: 3, practical: 1, leadership: 2 }
      },
      {
        text: "Ter construído algo duradouro e bem-sucedido",
        scores: { creative: 1, analytical: 2, social: 2, practical: 3, leadership: 3 }
      }
    ]
  }
];

export const careerProfiles: CareerProfile[] = [
  {
    id: "creative",
    title: "Perfil Criativo",
    description: "Você é uma pessoa altamente criativa, com forte necessidade de expressão artística e inovação. Busca liberdade para criar e impactar através da originalidade.",
    strengths: [
      "Pensamento inovador e original",
      "Capacidade de inspirar e motivar",
      "Flexibilidade e adaptabilidade",
      "Visão artística e estética apurada",
      "Habilidade para resolver problemas de forma criativa"
    ],
    challenges: [
      "Pode ter dificuldade com rotinas muito estruturadas",
      "Às vezes falta foco em detalhes práticos",
      "Pode ser impaciente com processos burocráticos",
      "Necessita de ambiente que valorize criatividade"
    ],
    careers: [
      "Designer Gráfico",
      "Diretor de Arte",
      "Arquiteto",
      "Publicitário",
      "Escritor/Roteirista",
      "Fotógrafo",
      "Diretor de Cinema",
      "Artista Visual",
      "Designer de Jogos",
      "Diretor Criativo"
    ],
    courses: [
      "Design Gráfico",
      "Arquitetura e Urbanismo",
      "Publicidade e Propaganda",
      "Cinema e Audiovisual",
      "Artes Visuais",
      "Design de Produto",
      "Comunicação Visual",
      "Design de Games"
    ]
  },
  {
    id: "analytical",
    title: "Perfil Analítico",
    description: "Você tem forte inclinação para análise, pesquisa e resolução de problemas complexos. Valoriza precisão, dados e metodologia científica.",
    strengths: [
      "Pensamento lógico e sistemático",
      "Capacidade de análise profunda",
      "Atenção aos detalhes",
      "Habilidade para trabalhar com dados",
      "Persistência na resolução de problemas"
    ],
    challenges: [
      "Pode ser perfeccionista em excesso",
      "Às vezes falta habilidade de comunicação",
      "Pode ter dificuldade com ambiguidade",
      "Necessita de tempo para tomada de decisões"
    ],
    careers: [
      "Engenheiro",
      "Cientista de Dados",
      "Pesquisador",
      "Analista de Sistemas",
      "Médico",
      "Farmacêutico",
      "Estatístico",
      "Economista",
      "Auditor",
      "Analista Financeiro"
    ],
    courses: [
      "Engenharia (todas as modalidades)",
      "Ciência da Computação",
      "Medicina",
      "Farmácia",
      "Estatística",
      "Economia",
      "Física",
      "Química",
      "Matemática",
      "Ciências Atuariais"
    ]
  },
  {
    id: "social",
    title: "Perfil Social",
    description: "Você é naturalmente voltado para pessoas, com forte desejo de ajudar, ensinar e fazer diferença na vida dos outros. Valoriza relacionamentos e impacto social.",
    strengths: [
      "Excelente habilidade de comunicação",
      "Empatia e inteligência emocional",
      "Capacidade de motivar e inspirar",
      "Habilidade para trabalhar em equipe",
      "Foco no bem-estar das pessoas"
    ],
    challenges: [
      "Pode ser muito emocional nas decisões",
      "Às vezes negligencia aspectos técnicos",
      "Pode ter dificuldade com confrontos",
      "Necessita de reconhecimento e feedback positivo"
    ],
    careers: [
      "Psicólogo",
      "Professor",
      "Assistente Social",
      "Enfermeiro",
      "Terapeuta",
      "Recursos Humanos",
      "Coach/Mentor",
      "Jornalista",
      "Relações Públicas",
      "Consultor Organizacional"
    ],
    courses: [
      "Psicologia",
      "Pedagogia",
      "Serviço Social",
      "Enfermagem",
      "Jornalismo",
      "Recursos Humanos",
      "Terapia Ocupacional",
      "Fonoaudiologia",
      "Fisioterapia",
      "Comunicação Social"
    ]
  },
  {
    id: "practical",
    title: "Perfil Prático",
    description: "Você é orientado para resultados, com foco em eficiência, organização e implementação. Valoriza estabilidade, processos claros e crescimento consistente.",
    strengths: [
      "Excelente organização e planejamento",
      "Foco em resultados e eficiência",
      "Habilidade para implementar soluções",
      "Confiabilidade e consistência",
      "Capacidade de gerenciar recursos"
    ],
    challenges: [
      "Pode ser resistente a mudanças",
      "Às vezes falta visão criativa",
      "Pode ser muito focado em processos",
      "Necessita de estrutura e clareza"
    ],
    careers: [
      "Administrador",
      "Contador",
      "Gerente de Projetos",
      "Analista de Negócios",
      "Consultor Empresarial",
      "Gerente de Operações",
      "Coordenador Logístico",
      "Supervisor de Produção",
      "Analista de Processos",
      "Gerente Comercial"
    ],
    courses: [
      "Administração",
      "Ciências Contábeis",
      "Gestão de Projetos",
      "Logística",
      "Gestão Comercial",
      "Processos Gerenciais",
      "Gestão Financeira",
      "Gestão de Recursos Humanos",
      "Gestão Pública",
      "Comércio Exterior"
    ]
  },
  {
    id: "leadership",
    title: "Perfil de Liderança",
    description: "Você tem natural inclinação para liderar, influenciar e tomar decisões estratégicas. Busca posições de responsabilidade e impacto organizacional.",
    strengths: [
      "Capacidade natural de liderança",
      "Visão estratégica e de longo prazo",
      "Habilidade para tomar decisões difíceis",
      "Capacidade de influenciar e motivar",
      "Orientação para crescimento e resultados"
    ],
    challenges: [
      "Pode ser impaciente com detalhes",
      "Às vezes falta paciência com processos lentos",
      "Pode ter dificuldade em delegar",
      "Necessita de autonomia e controle"
    ],
    careers: [
      "Empresário/CEO",
      "Diretor Executivo",
      "Gerente Geral",
      "Consultor Estratégico",
      "Político",
      "Advogado",
      "Corretor de Imóveis",
      "Vendedor Sênior",
      "Diretor Comercial",
      "Investidor"
    ],
    courses: [
      "MBA Executivo",
      "Direito",
      "Administração",
      "Relações Internacionais",
      "Ciências Políticas",
      "Gestão Estratégica",
      "Empreendedorismo",
      "Negócios Internacionais",
      "Gestão de Negócios",
      "Liderança Executiva"
    ]
  }
];

export function calculateResults(answers: number[]): CareerProfile[] {
  const scores = {
    creative: 0,
    analytical: 0,
    social: 0,
    practical: 0,
    leadership: 0
  };

  // Calcular pontuações baseadas nas respostas
  answers.forEach((answerIndex, questionIndex) => {
    if (questionIndex < questions.length && answerIndex >= 0) {
      const question = questions[questionIndex];
      const selectedOption = question.options[answerIndex];
      
      scores.creative += selectedOption.scores.creative;
      scores.analytical += selectedOption.scores.analytical;
      scores.social += selectedOption.scores.social;
      scores.practical += selectedOption.scores.practical;
      scores.leadership += selectedOption.scores.leadership;
    }
  });

  // Calcular percentuais
  const totalScore = Object.values(scores).reduce((sum, score) => sum + score, 0);
  
  const profilesWithPercentage = careerProfiles.map(profile => ({
    ...profile,
    matchPercentage: Math.round((scores[profile.id as keyof typeof scores] / totalScore) * 100)
  }));

  // Ordenar por maior compatibilidade
  return profilesWithPercentage.sort((a, b) => (b.matchPercentage || 0) - (a.matchPercentage || 0));
}