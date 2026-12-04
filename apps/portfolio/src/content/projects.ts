// Projetos pessoais: o que construo por conta própria.
// Conteúdo tirado dos READMEs dos repositórios públicos no GitHub.
// Para adicionar um projeto, inclua um item aqui (com o texto nas duas línguas)
// e um visual em components/site/visuals com o mesmo slug, registrado em
// ProjectVisual.tsx.

import type { Locale } from "./i18n";

export type Project = {
  slug: string;
  title: string;
  summary: string;
  year: string;
  status?: string;
  features: string[];
  decisions?: string[];
  stack: string[];
  links: { label: string; href: string }[];
};

type Text = Pick<Project, "summary" | "features" | "decisions">;
type Entry = Pick<Project, "slug" | "title" | "year" | "stack"> & {
  study?: boolean;
  demo?: string;
  repo: string;
} & Record<Locale, Text>;

const gh = (repo: string) => `https://github.com/pedrodalalio/${repo}`;

const entries: Entry[] = [
  {
    slug: "pr-tracker",
    title: "PR-Tracker",
    year: "2025–2026",
    stack: [
      "React",
      "TypeScript",
      "Vite",
      "TanStack Query",
      "Dexie",
      "Fastify",
      "Prisma",
      "PostgreSQL",
      "Playwright",
    ],
    demo: "https://pr-tracker-ecru.vercel.app",
    repo: gh("PR-Tracker"),
    pt: {
      summary:
        "App de acompanhamento de treino que funciona sem internet e sincroniza quando a conexão volta.",
      features: [
        "Treinos com séries, repetições e carga, templates reutilizáveis e indicação de progressão entre sessões.",
        "Calendário com heatmap de frequência, sequência de dias treinando e metas semanais.",
        "Peso e bioimpedância com gráfico de evolução; corridas importadas do Strava, com o trajeto no mapa.",
        "Relatórios com tendências, recordes pessoais e resumo mensal.",
        "Conta com verificação de e-mail, recuperação de senha, audit log e exportação de dados (LGPD).",
      ],
      decisions: [
        "Offline-first: os dados ficam no IndexedDB (Dexie) e sincronizam sozinhos quando a conexão volta.",
        "Instalável no celular como app (PWA).",
        "Access token JWT com refresh token em cookie HttpOnly e rotação.",
        "Testes unitários e de integração com Vitest e e2e com Playwright, incluindo a sincronização offline.",
      ],
    },
    en: {
      summary: "Workout tracking app that works offline and syncs when the connection comes back.",
      features: [
        "Workouts with sets, reps and load, reusable templates and progression hints between sessions.",
        "Calendar with a frequency heatmap, training streaks and weekly goals.",
        "Body weight and bioimpedance with progress charts; runs imported from Strava, with the route on a map.",
        "Reports with trends, personal records and a monthly summary.",
        "Accounts with email verification, password recovery, audit log and data export (LGPD, Brazil's data protection law).",
      ],
      decisions: [
        "Offline-first: data lives in IndexedDB (Dexie) and syncs on its own when the connection returns.",
        "Installable on the phone as an app (PWA).",
        "JWT access token with a rotating refresh token in an HttpOnly cookie.",
        "Unit and integration tests with Vitest and e2e tests with Playwright, including offline sync.",
      ],
    },
  },
  {
    slug: "myfinances",
    title: "MyFinances",
    year: "2025–2026",
    stack: [
      "React",
      "TypeScript",
      "Vite",
      "Tailwind",
      "Fastify",
      "Prisma",
      "PostgreSQL",
      "Zod",
      "Vitest",
    ],
    demo: "https://my-finances-indol.vercel.app",
    repo: gh("MyFinances"),
    pt: {
      summary:
        "Finanças pessoais organizadas por mês: despesas, receitas, cartão, investimentos e impostos, com fechamento automático de saldo.",
      features: [
        "Dashboard do mês com saldo, renda contra despesas e distribuição por categoria.",
        "Compra parcelada no cartão gera as parcelas mês a mês: dá para ver quanto da fatura futura já está comprometido.",
        "Carteira com ações, FIIs, ETFs, cripto, Tesouro, CDB e outros, com histórico de rendimento.",
        "Impostos brasileiros (MEI, IRPF, IPVA, IPTU e outros) com frequência e vencimento.",
        "Importação de extrato com detecção de duplicatas e revisão antes de confirmar.",
      ],
      decisions: [
        "Camadas separadas: controllers só cuidam de HTTP, services da regra de negócio, repositories isolam o Prisma.",
        "O mesmo schema Zod valida a requisição no backend e o formulário no frontend.",
        "Rendimento de investimentos guardado em snapshots, em vez de sobrescrever, para ter evolução real.",
        "Mês fechado vira histórico imutável e o saldo final passa sozinho para o mês seguinte.",
      ],
    },
    en: {
      summary:
        "Personal finances organized by month: expenses, income, credit card, investments and taxes, with automatic balance closing.",
      features: [
        "Monthly dashboard with balance, income versus expenses and a breakdown by category.",
        "A credit card purchase in installments generates each month's charge, so you can see how much of future bills is already committed.",
        "Portfolio with stocks, real estate funds, ETFs, crypto, government bonds, CDBs and more, with return history.",
        "Brazilian taxes (MEI, IRPF, IPVA, IPTU and others) with frequency and due dates.",
        "Bank statement import with duplicate detection and a review step before confirming.",
      ],
      decisions: [
        "Separate layers: controllers handle only HTTP, services hold the business rules, repositories isolate Prisma.",
        "The same Zod schema validates the request on the backend and the form on the frontend.",
        "Investment returns stored as snapshots instead of being overwritten, to keep a real history.",
        "A closed month becomes immutable history and its final balance carries over to the next month on its own.",
      ],
    },
  },
  {
    slug: "many-ais",
    title: "many-ais",
    year: "2026",
    stack: ["Node.js", "Express", "SSE", "SQLite", "React", "Vite", "Tailwind"],
    repo: gh("multiple-ai"),
    pt: {
      summary:
        "Um painel de IAs: você pergunta uma vez, vários modelos respondem em paralelo, criticam as respostas uns dos outros e um agregador consolida tudo.",
      features: [
        "Vários modelos (Google, Groq, Mistral) respondendo ao mesmo tempo, com streaming.",
        "Rodada de crítica: cada modelo lê as outras respostas e revisa a sua.",
        "Um agregador junta tudo numa resposta final.",
        "Histórico de conversas salvo em SQLite.",
      ],
      decisions: [
        "Cada pergunta é roteada por regex para um de três modos, do mais barato (uma chamada) ao painel completo; nenhuma chamada de LLM só para decidir.",
        "Depois dos rascunhos, mede a similaridade entre as respostas: se já concordam, pula a crítica e economiza tokens.",
        "O turno inteiro é transmitido por SSE, com retry por modelo e heartbeat.",
        "Funciona com uma única API key: modelos sem chave somem da lista sozinhos.",
      ],
    },
    en: {
      summary:
        "An AI panel: you ask once, several models answer in parallel, critique each other's answers and an aggregator consolidates everything.",
      features: [
        "Several models (Google, Groq, Mistral) answering at the same time, with streaming.",
        "Critique round: each model reads the other answers and revises its own.",
        "An aggregator combines everything into a final answer.",
        "Conversation history saved in SQLite.",
      ],
      decisions: [
        "Each question is routed by regex to one of three modes, from the cheapest (a single call) to the full panel; no LLM call just to decide.",
        "After the drafts, it measures how similar the answers are: if they already agree, it skips the critique and saves tokens.",
        "The whole turn is streamed over SSE, with per-model retries and a heartbeat.",
        "Works with a single API key: models without a key drop off the list on their own.",
      ],
    },
  },
  {
    slug: "nest-forum",
    title: "Nest Forum",
    year: "2025",
    study: true,
    stack: ["NestJS", "TypeScript", "Prisma", "PostgreSQL", "Docker", "Vitest"],
    repo: gh("Nest-Forum"),
    pt: {
      summary:
        "Backend de um fórum de perguntas e respostas, no estilo Stack Overflow, construído com DDD e Clean Architecture.",
      features: [
        "Registro e login com JWT, senhas com BCrypt.",
        "Perguntas, respostas e comentários, com anexos.",
        "Votos em respostas e escolha da melhor resposta.",
      ],
      decisions: [
        "Domain-Driven Design: as regras do fórum ficam no domínio, sem depender de framework.",
        "Clean Architecture: NestJS e Prisma ficam nas bordas e podem ser trocados.",
        "Testes automatizados com Vitest, unitários e e2e.",
      ],
    },
    en: {
      summary:
        "Backend for a Q&A forum in the style of Stack Overflow, built with DDD and Clean Architecture.",
      features: [
        "Sign-up and login with JWT, passwords hashed with BCrypt.",
        "Questions, answers and comments, with attachments.",
        "Votes on answers and choosing the best answer.",
      ],
      decisions: [
        "Domain-Driven Design: the forum's rules live in the domain, independent of any framework.",
        "Clean Architecture: NestJS and Prisma sit at the edges and can be swapped out.",
        "Automated tests with Vitest, unit and e2e.",
      ],
    },
  },
  {
    slug: "food-explorer",
    title: "Food Explorer",
    year: "2024–2025",
    study: true,
    stack: ["React", "Vite", "Styled Components", "Node.js", "Express", "Knex", "SQLite"],
    demo: "https://food-explorer-pedrodalalio.netlify.app",
    repo: gh("Food-Explorer"),
    pt: {
      summary:
        "Sistema de pedidos para um restaurante, com área do cliente e painel do administrador.",
      features: [
        "Cliente cria conta, vê o cardápio, monta o pedido e acompanha o status.",
        "Administrador cadastra, edita e remove pratos e gerencia os pedidos.",
        "Upload de imagens dos pratos.",
      ],
    },
    en: {
      summary: "Ordering system for a restaurant, with a customer area and an admin panel.",
      features: [
        "Customers create an account, browse the menu, place an order and follow its status.",
        "Admins add, edit and remove dishes and manage orders.",
        "Image upload for dishes.",
      ],
    },
  },
];

const labels = {
  pt: { demo: "Abrir demo", code: "Código no GitHub", study: "Estudo" },
  en: { demo: "Open demo", code: "Code on GitHub", study: "Study" },
};

export function getProjects(locale: Locale): Project[] {
  const l = labels[locale];
  return entries.map(({ pt, en, study, demo, repo, ...rest }) => ({
    ...rest,
    ...(locale === "pt" ? pt : en),
    status: study ? l.study : undefined,
    links: [...(demo ? [{ label: l.demo, href: demo }] : []), { label: l.code, href: repo }],
  }));
}

export const projectSlugs = entries.map((e) => e.slug);

export function getProject(locale: Locale, slug: string) {
  return getProjects(locale).find((p) => p.slug === slug);
}

// Repositórios menores: aparecem só como link na página de projetos.
const studyList = [
  {
    title: "RocketMovie",
    href: gh("rocket-movie"),
    pt: "Resenhas de filmes com React e Node.js.",
    en: "Movie reviews with React and Node.js.",
  },
  {
    title: "chess-game-report",
    href: gh("chess-game-report"),
    pt: "Experimento com chess.js e Express.",
    en: "Experiment with chess.js and Express.",
  },
];

export function getStudies(locale: Locale) {
  return studyList.map((s) => ({ title: s.title, href: s.href, summary: s[locale] }));
}
