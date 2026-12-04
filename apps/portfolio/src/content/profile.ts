// Conteúdo do portfolio, a partir do currículo.
// O telefone fica de fora de propósito: o site é público.

export const profile = {
  site: "https://pedrodalalio.dev",
  name: "Pedro Dalalio",
  fullName: "Pedro Henrique de Oliveira Dalalio",
  role: "Desenvolvedor full stack",
  location: "São João da Boa Vista, SP",
  summary:
    "3 anos construindo e mantendo aplicações web em produção, com Node.js, React e PHP/Laravel. Do banco de dados ao deploy.",
  email: "pedrodalalio13@gmail.com",
  github: "https://github.com/pedrodalalio",
  linkedin: "https://www.linkedin.com/in/pedro-dalalio/",
};

export type Job = {
  slug: string;
  company: string;
  role: string;
  period: string;
  location: string;
  points: string[];
  stack: string[];
};

export const experience: Job[] = [
  {
    slug: "getzip",
    company: "GetZip",
    role: "Desenvolvedor full stack",
    period: "Mai 2024 – hoje",
    location: "São João da Boa Vista",
    points: [
      "Contratado para migrar a plataforma legada para uma nova arquitetura, desenvolvida do zero.",
      "Desenvolvimento completo do backoffice de gestão de clientes, usado pelas equipes administrativa e de vendas.",
      "Integração com a ClickSign: cadastro de clientes e coleta de assinaturas, antes manuais, passaram a ser automáticos.",
      "Módulo de comissões dos vendedores no lugar do controle em Excel.",
      "CRM desenvolvido do zero como novo produto, em lançamento para cerca de 2.000 clientes ativos.",
      "Pipelines de CI/CD com Jenkins em Ubuntu. Referência técnica de um estagiário, com code review.",
    ],
    stack: ["Node.js", "React", "PostgreSQL", "Jenkins", "Docker"],
  },
  {
    slug: "hubcontrol",
    company: "HubControl",
    role: "Desenvolvedor júnior full stack",
    period: "Jul 2023 – Abr 2024",
    location: "São João da Boa Vista",
    points: [
      "Autenticação de dois fatores do sistema, com verificação por e-mail e aplicativo autenticador.",
      "Desenvolvimento e manutenção de sistemas web em PHP e MySQL, numa equipe de 6 desenvolvedores.",
    ],
    stack: ["PHP", "MySQL"],
  },
  {
    slug: "unifae",
    company: "UNIFAE (Soft Jr)",
    role: "Estagiário de desenvolvimento",
    period: "Out 2022 – Jul 2023",
    location: "São João da Boa Vista",
    points: [
      "Aplicações web em Laravel, num programa de estágio acadêmico de engenharia de software.",
      "Projetos construídos do zero sob orientação, com foco em fundamentos de back-end e boas práticas.",
    ],
    stack: ["PHP", "Laravel"],
  },
];

export const education = "Engenharia de Software, UNIFAE (2025)";

export const languages = [{ name: "Inglês", level: "Intermediário, leitura e escrita fluentes" }];

export const skills = {
  "Front-end": ["TypeScript", "React", "Next.js", "HTML e CSS"],
  "Back-end": ["Node.js", "NestJS", "PHP", "Laravel", "CakePHP", "APIs REST"],
  Dados: ["PostgreSQL", "MySQL", "MongoDB"],
  Infra: ["Docker", "Jenkins", "Linux (Ubuntu)", "Git e GitHub"],
  Testes: ["Jest", "Vitest"],
  Processo: ["Kanban", "Scrum"],
};
