// Conteúdo do portfolio, a partir do currículo, em português e inglês.
// O telefone fica de fora de propósito: o site é público.

import type { Locale } from "./i18n";

const base = {
  site: "https://pedrodalalio.dev",
  name: "Pedro Dalalio",
  fullName: "Pedro Henrique de Oliveira Dalalio",
  email: "pedrodalalio13@gmail.com",
  github: "https://github.com/pedrodalalio",
  linkedin: "https://www.linkedin.com/in/pedro-dalalio/",
};

const localized = {
  pt: {
    role: "Desenvolvedor full stack",
    location: "São João da Boa Vista, SP",
    summary:
      "3 anos construindo e mantendo aplicações web em produção, com Node.js, React e PHP/Laravel. Do banco de dados ao deploy.",
  },
  en: {
    role: "Full stack developer",
    location: "São João da Boa Vista, Brazil",
    summary:
      "3 years building and maintaining web applications in production, with Node.js, React and PHP/Laravel. From the database to deployment.",
  },
};

// Dados que não mudam com o idioma (nome, links). Use getProfile para os textos.
export const profile = base;

export function getProfile(locale: Locale) {
  return { ...base, ...localized[locale] };
}

export type Job = {
  slug: string;
  company: string;
  role: string;
  period: string;
  location: string;
  points: string[];
  stack: string[];
};

type JobText = Pick<Job, "role" | "period" | "points">;

const jobs: (Pick<Job, "slug" | "company" | "location" | "stack"> & Record<Locale, JobText>)[] = [
  {
    slug: "getzip",
    company: "GetZip",
    location: "São João da Boa Vista",
    stack: ["Node.js", "React", "PostgreSQL", "Jenkins", "Docker"],
    pt: {
      role: "Desenvolvedor full stack",
      period: "Mai 2024 – hoje",
      points: [
        "Contratado para migrar a plataforma legada para uma nova arquitetura, desenvolvida do zero.",
        "Desenvolvimento completo do backoffice de gestão de clientes, usado pelas equipes administrativa e de vendas.",
        "Integração com a ClickSign: cadastro de clientes e coleta de assinaturas, antes manuais, passaram a ser automáticos.",
        "Módulo de comissões dos vendedores no lugar do controle em Excel.",
        "CRM desenvolvido do zero como novo produto, em lançamento para cerca de 2.000 clientes ativos.",
        "Pipelines de CI/CD com Jenkins em Ubuntu. Referência técnica de um estagiário, com code review.",
      ],
    },
    en: {
      role: "Full stack developer",
      period: "May 2024 – present",
      points: [
        "Hired to migrate the legacy platform to a new architecture, built from scratch.",
        "Built the customer management back office end to end, used by the admin and sales teams.",
        "ClickSign integration: customer onboarding and signature collection, previously manual, became automatic.",
        "Sales commission module replacing the spreadsheet-based process.",
        "CRM built from scratch as a new product, launching to around 2,000 active customers.",
        "CI/CD pipelines with Jenkins on Ubuntu. Technical mentor for an intern, including code review.",
      ],
    },
  },
  {
    slug: "hubcontrol",
    company: "HubControl",
    location: "São João da Boa Vista",
    stack: ["PHP", "MySQL"],
    pt: {
      role: "Desenvolvedor júnior full stack",
      period: "Jul 2023 – Abr 2024",
      points: [
        "Autenticação de dois fatores do sistema, com verificação por e-mail e aplicativo autenticador.",
        "Desenvolvimento e manutenção de sistemas web em PHP e MySQL, numa equipe de 6 desenvolvedores.",
      ],
    },
    en: {
      role: "Junior full stack developer",
      period: "Jul 2023 – Apr 2024",
      points: [
        "Two-factor authentication for the system, with email and authenticator app verification.",
        "Built and maintained PHP and MySQL web systems on a team of 6 developers.",
      ],
    },
  },
  {
    slug: "unifae",
    company: "UNIFAE (Soft Jr)",
    location: "São João da Boa Vista",
    stack: ["PHP", "Laravel"],
    pt: {
      role: "Estagiário de desenvolvimento",
      period: "Out 2022 – Jul 2023",
      points: [
        "Aplicações web em Laravel, num programa de estágio acadêmico de engenharia de software.",
        "Projetos construídos do zero sob orientação, com foco em fundamentos de back-end e boas práticas.",
      ],
    },
    en: {
      role: "Software development intern",
      period: "Oct 2022 – Jul 2023",
      points: [
        "Laravel web applications in an academic software engineering internship program.",
        "Projects built from scratch under supervision, focused on back-end fundamentals and good practices.",
      ],
    },
  },
];

export function getExperience(locale: Locale): Job[] {
  return jobs.map(({ pt, en, ...job }) => ({ ...job, ...(locale === "pt" ? pt : en) }));
}

const resume = {
  pt: {
    education: "Engenharia de Software, UNIFAE (2025)",
    languages: [{ name: "Inglês", level: "Intermediário, leitura e escrita fluentes" }],
    skills: {
      "Front-end": ["TypeScript", "React", "Next.js", "HTML e CSS"],
      "Back-end": ["Node.js", "NestJS", "PHP", "Laravel", "CakePHP", "APIs REST"],
      Dados: ["PostgreSQL", "MySQL", "MongoDB"],
      Infra: ["Docker", "Jenkins", "Linux (Ubuntu)", "Git e GitHub"],
      Testes: ["Jest", "Vitest"],
      Processo: ["Kanban", "Scrum"],
    } as Record<string, string[]>,
  },
  en: {
    education: "Software Engineering, UNIFAE (2025)",
    languages: [
      { name: "Portuguese", level: "Native" },
      { name: "English", level: "Intermediate, fluent reading and writing" },
    ],
    skills: {
      "Front-end": ["TypeScript", "React", "Next.js", "HTML and CSS"],
      "Back-end": ["Node.js", "NestJS", "PHP", "Laravel", "CakePHP", "REST APIs"],
      Data: ["PostgreSQL", "MySQL", "MongoDB"],
      Infrastructure: ["Docker", "Jenkins", "Linux (Ubuntu)", "Git and GitHub"],
      Testing: ["Jest", "Vitest"],
      Process: ["Kanban", "Scrum"],
    } as Record<string, string[]>,
  },
};

export function getResume(locale: Locale) {
  return resume[locale];
}
