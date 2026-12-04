// Projetos pessoais: o que construo por conta própria.
// Conteúdo tirado dos READMEs dos repositórios públicos no GitHub.
// Para adicionar um projeto, inclua um item aqui e um visual em
// components/site/visuals com o mesmo slug (registrado em ProjectVisual.tsx).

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

const gh = (repo: string) => `https://github.com/pedrodalalio/${repo}`;

export const projects: Project[] = [
  {
    slug: "pr-tracker",
    title: "PR-Tracker",
    summary:
      "App de acompanhamento de treino que funciona sem internet e sincroniza quando a conexão volta.",
    year: "2025–2026",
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
    links: [
      { label: "Abrir demo", href: "https://pr-tracker-ecru.vercel.app" },
      { label: "Código no GitHub", href: gh("PR-Tracker") },
    ],
  },
  {
    slug: "myfinances",
    title: "MyFinances",
    summary:
      "Finanças pessoais organizadas por mês: despesas, receitas, cartão, investimentos e impostos, com fechamento automático de saldo.",
    year: "2025–2026",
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
    links: [
      { label: "Abrir demo", href: "https://my-finances-indol.vercel.app" },
      { label: "Código no GitHub", href: gh("MyFinances") },
    ],
  },
  {
    slug: "many-ais",
    title: "many-ais",
    summary:
      "Um painel de IAs: você pergunta uma vez, vários modelos respondem em paralelo, criticam as respostas uns dos outros e um agregador consolida tudo.",
    year: "2026",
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
    stack: ["Node.js", "Express", "SSE", "SQLite", "React", "Vite", "Tailwind"],
    links: [{ label: "Código no GitHub", href: gh("multiple-ai") }],
  },
  {
    slug: "nest-forum",
    title: "Nest Forum",
    summary:
      "Backend de um fórum de perguntas e respostas, no estilo Stack Overflow, construído com DDD e Clean Architecture.",
    year: "2025",
    status: "Estudo",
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
    stack: ["NestJS", "TypeScript", "Prisma", "PostgreSQL", "Docker", "Vitest"],
    links: [{ label: "Código no GitHub", href: gh("Nest-Forum") }],
  },
  {
    slug: "food-explorer",
    title: "Food Explorer",
    summary:
      "Sistema de pedidos para um restaurante, com área do cliente e painel do administrador.",
    year: "2024–2025",
    status: "Estudo",
    features: [
      "Cliente cria conta, vê o cardápio, monta o pedido e acompanha o status.",
      "Administrador cadastra, edita e remove pratos e gerencia os pedidos.",
      "Upload de imagens dos pratos.",
    ],
    stack: ["React", "Vite", "Styled Components", "Node.js", "Express", "Knex", "SQLite"],
    links: [
      { label: "Abrir demo", href: "https://food-explorer-pedrodalalio.netlify.app" },
      { label: "Código no GitHub", href: gh("Food-Explorer") },
    ],
  },
];

// Repositórios menores: aparecem só como link na página de projetos.
export const studies = [
  {
    title: "RocketMovie",
    summary: "Resenhas de filmes com React e Node.js.",
    href: gh("rocket-movie"),
  },
  {
    title: "chess-game-report",
    summary: "Experimento com chess.js e Express.",
    href: gh("chess-game-report"),
  },
];

export function getProject(slug: string) {
  return projects.find((p) => p.slug === slug);
}
