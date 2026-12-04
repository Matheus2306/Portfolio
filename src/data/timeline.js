import { projects } from "../data.js";

const orbis = projects.find((project) => project.name === "Orbis Commerce");

export const timelineMilestones = [
  {
    id: "Formação",
    icon: "education",
    category: "Formação",
    period: "2024 - 2026",
    context: "Formação no ensino médio e técnico",
    title: "SESI · SENAI",
    subtitle: "Ensino técnico integrado ao ensino médio",
    description: "Curso técnico em Desenvolvimento de Sistemas.",
    tags: ["React", "C# / .NET", "MS SQL", "IoT", "Vite"],
    media: {
      src: "/images/timeline-edu.svg",
      alt: "Ilustração de um livro e um capelo representando a formação no ensino médio do SESI Jaú.",
      caption: "Formação no ensino médio · SESI Jahu",
    },
  },
  {
    id: "Desafio",
    icon: "Trophy",
    category: "Desafio",
    period: "2024",
    context: "Jovens Inovadores Sicredi · Sebrae",
    title: "JOVENS INOVADORES",
    subtitle: "Desafio de inovação e desenvolvimento de startups",
    description:
      "4º lugar no ranking de projetos do desafio realizado em 2024 · Equipe HealthLife.",
    tags: ["Inovação", "Desafio", "Saúde", "Tecnologia"],
    media: {
      src: "/images/timeline-healthlife.svg",
      alt: "HealthLife: ilustração de um coração com pulsação e conexões tecnológicas.",
      caption: "HealthLife · Jovens Inovadores Sicredi 2024",
    },
  },
  {
    id: "Desafio",
    icon: "Trophy",
    category: "Desafio",
    period: "2025",
    context: "Jovens Engenheiros · Unicamp",
    title: "JOVENS ENGENHEIROS",
    subtitle: "Desafio com atividades propostas por doutores da universidade",
    description:
      "5º lugar no ranking das equipes participantes do desafio realizado em 2025 · Equipe Engineer Hub.",
    tags: ["Inovação", "Desafio", "Conjunto de atividades"],
    media: {
      src: "/images/timeline-engineer-hub.svg",
      alt: "Engineer Hub: ilustração de uma engrenagem com código e conexões tecnológicas.",
      caption: "Engineer Hub · Jovens Engenheiros Unicamp 2025",
    },
  },
  {
    id: "projetos",
    icon: "code",
    category: "Projetos",
    period: "Na prática",
    context: "Desenvolvimento de aplicações",
    title: "Ideias que se tornam aplicações",
    subtitle: "Projetos pessoais",
    description:
      "Desenvolvimento de aplicações web com React e .NET, integrando interfaces, regras de negócio e dados. Cada projeto representa uma oportunidade de experimentar novas tecnologias e aprimorar minhas habilidades de desenvolvimento.",
    tags: ["React", "C# / .NET", "PostgreSQL"],
    link: { href: "#projetos", label: "Explorar meus projetos" },
    media: {
      src: orbis?.image || null,
      alt: "Representação visual do projeto Orbis Commerce.",
      caption: "Orbis Commerce · Projeto pessoal",
    },
  },
  {
    id: "formacao",
    icon: "education",
    category: "Formação",
    period: "Em andamento",
    context: "Formação acadêmica",
    title: "Gestão da Tecnologia da Informação",
    subtitle: "Fatec Jahu",
    description:
      "Minha formação integra tecnologia, gestão e modelagem de processos, ampliando minha capacidade de compreender problemas de negócio e desenvolver soluções tecnológicas alinhadas às necessidades das organizações.",
    tags: ["Tecnologia", "Gestão", "Processos"],
    media: {
      src: "/images/timeline-education.svg",
      alt: "Ilustração de um livro e um capelo representando a formação em GTI na Fatec Jahu.",
      caption: "Formação em GTI · Fatec Jahu",
    },
  },
];