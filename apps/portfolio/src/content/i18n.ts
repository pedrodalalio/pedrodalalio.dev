// Idiomas do site. Português fica na raiz (/), inglês em /en, com os
// endereços traduzidos. Este arquivo serve tanto ao servidor quanto ao
// navegador, então só tem dados e funções puras.

export type Locale = "pt" | "en";

export const htmlLang: Record<Locale, string> = { pt: "pt-BR", en: "en" };
export const ogLocale: Record<Locale, string> = { pt: "pt_BR", en: "en_US" };
export const numberLocale: Record<Locale, string> = { pt: "pt-BR", en: "en-US" };

const bases = {
  pt: { home: "/", experience: "/experiencia", projects: "/projetos" },
  en: { home: "/en", experience: "/en/experience", projects: "/en/projects" },
};

export function paths(locale: Locale) {
  const b = bases[locale];
  return { ...b, project: (slug: string) => `${b.projects}/${slug}` };
}

export function localeOf(pathname: string): Locale {
  return pathname === "/en" || pathname.startsWith("/en/") ? "en" : "pt";
}

// O mesmo lugar no outro idioma: /projetos/x <-> /en/projects/x
export function translatePath(pathname: string, to: Locale) {
  const from = bases[localeOf(pathname)];
  const dest = bases[to];
  for (const key of ["experience", "projects"] as const) {
    if (pathname === from[key] || pathname.startsWith(`${from[key]}/`)) {
      return dest[key] + pathname.slice(from[key].length);
    }
  }
  return dest.home;
}

// Metadados de idioma de uma página: endereço canônico e a versão na outra língua.
export function alternates(locale: Locale, path: (l: Locale) => string) {
  return {
    canonical: path(locale),
    languages: { "pt-BR": path("pt"), en: path("en"), "x-default": path("pt") },
  };
}

const pt = {
  nav: {
    label: "Principal",
    projects: "Projetos",
    experience: "Experiência",
    contact: "Contato",
    switchTo: "EN",
    switchLabel: "Read in English",
  },
  newTab: "(abre em outra aba)",
  home: {
    lede: "Trabalho na GetZip construindo sistemas internos e produtos com Node.js, React e PostgreSQL. Boa parte do meu trabalho é automatizar o que antes era feito à mão.",
    viewExperience: "Ver experiência",
    personalProjects: "Projetos pessoais",
    now: "Agora",
    nowText:
      "Lançando um CRM que desenvolvi do zero na GetZip, para a base de cerca de 2.000 clientes ativos da empresa.",
    experience: "Experiência",
    fullResume: "Currículo completo",
    seeAll: "Ver todos",
  },
  hero: {
    mouse: "Role a página, passe o mouse ou clique",
    touch: "Role a página ou toque aqui",
  },
  experience: {
    title: "Experiência",
    description: "Experiência profissional, formação e competências.",
    lede: "3 anos construindo e mantendo aplicações web em produção, com foco em Node.js, React e PHP/Laravel. Também cuido de CI/CD com Jenkins e Docker e de deploy em servidores Linux.",
    extraLabel: "Formação e competências",
    education: "Formação",
    languages: "Idiomas",
    skills: "Competências",
  },
  projects: {
    title: "Projetos",
    description: "Projetos pessoais: o que construo por conta própria.",
    lede: "O que construo por conta própria, fora do trabalho.",
    empty: "Os primeiros entram aqui em breve; por enquanto, o código está no GitHub.",
    atWork: "O que faço nas empresas está em",
    studies: "Outros estudos",
    viewProject: "Ver projeto",
    more: "Mais no GitHub",
    moreText: "Estudos, experimentos e o código de todos os projetos.",
    open: "Abrir",
  },
  project: {
    back: "Todos os projetos",
    features: "O que faz",
    decisions: "Decisões técnicas",
    stack: "Stack",
    others: "Outros projetos",
    prev: "Anterior",
    next: "Próximo",
  },
  footer: {
    title: "Contato",
    lead: "Aberto a novas oportunidades. Me chama por e-mail ou LinkedIn.",
  },
  notFound: {
    title: "Página não encontrada",
    text: "O endereço pode ter mudado ou estar digitado errado. Daqui você volta para o início ou vê a experiência.",
    home: "Ir para o início",
    experience: "Ver experiência",
  },
};

const en: typeof pt = {
  nav: {
    label: "Main",
    projects: "Projects",
    experience: "Experience",
    contact: "Contact",
    switchTo: "PT",
    switchLabel: "Ver em português",
  },
  newTab: "(opens in a new tab)",
  home: {
    lede: "I work at GetZip building internal systems and products with Node.js, React and PostgreSQL. A good part of my work is automating what used to be done by hand.",
    viewExperience: "View experience",
    personalProjects: "Personal projects",
    now: "Now",
    nowText:
      "Launching a CRM I built from scratch at GetZip, for the company's base of around 2,000 active customers.",
    experience: "Experience",
    fullResume: "Full résumé",
    seeAll: "See all",
  },
  hero: {
    mouse: "Scroll, hover or click",
    touch: "Scroll or tap here",
  },
  experience: {
    title: "Experience",
    description: "Work experience, education and skills.",
    lede: "3 years building and maintaining web applications in production, focused on Node.js, React and PHP/Laravel. I also handle CI/CD with Jenkins and Docker and deployment to Linux servers.",
    extraLabel: "Education and skills",
    education: "Education",
    languages: "Languages",
    skills: "Skills",
  },
  projects: {
    title: "Projects",
    description: "Personal projects: what I build on my own.",
    lede: "What I build on my own, outside of work.",
    empty: "The first ones will be here soon; for now, the code is on GitHub.",
    atWork: "What I do at companies is under",
    studies: "Other studies",
    viewProject: "View project",
    more: "More on GitHub",
    moreText: "Studies, experiments and the code for every project.",
    open: "Open",
  },
  project: {
    back: "All projects",
    features: "What it does",
    decisions: "Technical decisions",
    stack: "Stack",
    others: "Other projects",
    prev: "Previous",
    next: "Next",
  },
  footer: {
    title: "Contact",
    lead: "Open to new opportunities. Reach me by email or LinkedIn.",
  },
  notFound: {
    title: "Page not found",
    text: "The address may have changed or been mistyped. From here you can go back to the start or see my experience.",
    home: "Go to home",
    experience: "View experience",
  },
};

export const dict: Record<Locale, typeof pt> = { pt, en };
