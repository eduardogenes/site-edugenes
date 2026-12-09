/* ============================================================
   Fonte ÚNICA de conteúdo + i18n (PT/EN) — dados reais do CV
   de Eduardo Genes.

   Build: os componentes Astro pré-renderizam o PT daqui (SEO,
   no-JS e zero flash de conteúdo divergente).
   Cliente: index.astro serializa estes mesmos objetos em
   window.* — o motor portfolio-v2.js só re-renderiza na troca
   de idioma. Tipos em src/types/global.d.ts.
   ============================================================ */

export const FEATURED: FeaturedProject[] = [
  {
    id: 'tron',
    badge: { pt: 'EdTech · via IMTS Group', en: 'EdTech · via IMTS Group' },
    title: { pt: 'Método TRON · hub do aluno', en: 'Método TRON · student hub' },
    desc: {
      pt: 'Plataforma de ensino whitelabel com 13 instâncias: cada escola ou secretaria tem a própria. Sou o maior contribuidor do hub do aluno desde o quarto dia do projeto, com 36% dos commits: autenticação, player de vídeo, áudio e PDF, quiz, fórum, design system e páginas de LGPD. Em dezembro de 2026, fiz o login com mascote animado em Rive para cada instância, e tokens de contraste gerados a partir da cor da marca.',
      en: "A white-label learning platform with 13 instances, one per school or education department. I've been the top contributor to the student hub since the project's fourth day, with 36% of its commits: auth, video/audio/PDF player, quizzes, forum, design system and data-privacy pages. In December 2026 I added a per-tenant login with an animated Rive mascot, and contrast tokens generated from each brand color.",
    },
    metric: { pt: '↗ via IMTS Group', en: '↗ via IMTS Group' },
    tags: ['Angular 20', 'TypeScript', 'PrimeNG', 'Tailwind 4', 'Rive', 'Nx'],
    links: [{ kind: 'private' }],
    note: 'nda',
    slot: 'shot-tron',
    shot: false, // sem print: usa o placeholder direto (evita o 404)
    placeholderText: { pt: 'Print da plataforma', en: 'Platform screenshot' },
  },
  {
    id: 'viagens',
    badge: { pt: 'Sistema interno · em uso', en: 'Internal system · in use' },
    title: { pt: 'Módulo de Viagens', en: 'Travel module' },
    desc: {
      pt: 'Módulo de um sistema de gestão interno, em uso pelo setor de viagens desde outubro de 2026. Cobre a viagem inteira: solicitação em kanban, cotação, aprovação, pagamento e prestação de contas, com leitura de comprovante por IA, acerto separado de diária e combustível e viagem ao exterior. Fiz 140 dos ~230 commits do módulo e fechei as regras com o Financeiro. No mesmo sistema, reestruturei as classes-base de listagem e formulário herdadas por 198 páginas.',
      en: "A module of an internal management system, used by the travel team since October 2026. It covers the whole trip: kanban requests, quotes, approval, payment and expense reports, with AI receipt reading, separate per-diem and fuel settlement, and international travel. I wrote 140 of the module's ~230 commits and settled the rules with Finance. In the same system I restructured the base list and form classes that 198 pages inherit.",
    },
    metric: null,
    tags: ['Angular 17', 'PrimeNG', 'Node', 'Express', 'TypeORM', 'PostgreSQL', 'Jest'],
    links: [{ kind: 'private' }],
    note: 'internal',
    slot: 'shot-viagens',
    shot: false, // sem print: nada de tela real do sistema interno
  },
  {
    id: 'mulheres',
    badge: { pt: 'Cliente · no ar para a equipe', en: 'Client · live for the team' },
    title: 'Mulheres Antes de Tudo',
    desc: {
      pt: 'PWA de comunidade por assinatura, feito para uma cliente. Conduzi agentes de código com 61 decisões de arquitetura registradas e 304 testes; o CI roda Playwright em Chromium e WebKit, testes de segurança no banco e restauração de backup. Aguentou 100 usuárias simultâneas sem erro, e o p95 caiu de 1,42 s para 0,66 s. No ar para a equipe da cliente desde dezembro de 2026, com cadastro ainda fechado ao público.',
      en: "A subscription community PWA built for a client. I directed coding agents through 61 recorded architecture decisions and 304 tests; CI runs Playwright on Chromium and WebKit, database security tests and backup restores. It held 100 concurrent users with zero errors, and p95 dropped from 1.42 s to 0.66 s. Live for the client's team since December 2026, with sign-up still closed to the public.",
    },
    metric: null,
    tags: ['Next.js', 'React', 'Supabase (RLS, MFA)', 'Drizzle', 'Playwright', 'k6', 'Docker', 'Sentry'],
    links: [{ kind: 'private' }],
    note: 'client',
    slot: 'shot-mulheres',
    shot: false, // sem print: usa o placeholder direto (evita o 404)
    placeholderText: { pt: 'Print do app', en: 'App screenshot' },
  },
  {
    id: 'wviana',
    badge: { pt: 'Cliente real', en: 'Real client' },
    title: 'W.VIANA Arquitetura',
    desc: {
      pt: 'Site e painel para um escritório de arquitetura e interiores. A equipe publica os projetos pelo painel, com login Google por papel, convites e histórico de alterações com diff; publicar atualiza o site na hora, sem novo deploy. Imagens em WebP com BlurHash, contatos com rate-limit e backup semanal automático do banco e dos arquivos.',
      en: 'Website and admin panel for an architecture and interiors studio. The team publishes projects from the panel, with role-based Google sign-in, invites and a change history with diffs; publishing updates the site instantly, no redeploy. WebP images with BlurHash, rate-limited lead capture and automated weekly backups of the database and files.',
    },
    metric: { pt: '↗ Em produção · wvianaarquitetura.com.br', en: '↗ Live · wvianaarquitetura.com.br' },
    tags: ['Next.js', 'TypeScript', 'Supabase', 'Tailwind', 'Vercel', 'GitHub Actions'],
    links: [
      { kind: 'live', label: { pt: 'Ver site', en: 'View site' }, href: 'https://wvianaarquitetura.com.br' },
      { kind: 'private' },
    ],
    slot: 'shot-wviana',
  },
  {
    id: 'fivo',
    badge: { pt: 'via IMTS Group · no ar', en: 'via IMTS Group · live' },
    title: 'Cardápio FIVØ',
    desc: {
      pt: 'Cardápio digital no ar, com modelos em 3D e realidade aumentada. Sou um dos 15 autores do projeto, e a minha parte é a que o cliente sente: repaginei o visual, reduzi os PDFs do cardápio de 25 MB para 3–4 MB sem perder nitidez em tela retina e fiz o cadastro no programa de fidelidade pelo WhatsApp, com cartão de membro e QR Code, testado em Safari, Chrome e Firefox de celular.',
      en: "A live digital menu with 3D models and augmented reality. I'm one of 15 contributors, and my part is what guests actually touch: a visual refresh, menu PDFs cut from 25 MB to 3–4 MB while staying sharp on retina screens, and loyalty sign-up via WhatsApp with a member card and QR code, tested on mobile Safari, Chrome and Firefox.",
    },
    metric: { pt: '↗ No ar · cardapio.fivo.digital', en: '↗ Live · cardapio.fivo.digital' },
    tags: ['Angular 18', 'model-viewer (3D/AR)', 'pdf.js', 'StPageFlip'],
    links: [{ kind: 'live', label: { pt: 'Ver site', en: 'View site' }, href: 'https://cardapio.fivo.digital' }],
    slot: 'shot-fivo',
    shot: false, // sem print por enquanto: usa o placeholder direto
  },
  {
    id: 'lastro',
    badge: { pt: 'Projeto próprio', en: 'Own project' },
    title: 'Lastro',
    desc: {
      pt: 'App próprio de registro de treino e alimentação que funciona offline (PWA). Tem servidor MCP próprio com OAuth, que conecta o app a assistentes de IA, e estimativa de pose com MediaPipe rodando no navegador. 1.735 testes e 792 commits; o Codex implementa, o Claude revisa, e a arquitetura e o que entra são decisão minha.',
      en: 'My own offline-first PWA for logging training and meals. It has a custom MCP server with OAuth that connects the app to AI assistants, and in-browser pose estimation with MediaPipe. 1,735 tests and 792 commits; Codex implements, Claude reviews, and the architecture and what ships are my call.',
    },
    metric: null,
    tags: ['Preact', 'Vite', 'TypeScript', 'Supabase (RLS)', 'MCP', 'OAuth', 'MediaPipe'],
    links: [{ kind: 'private' }],
    slot: 'shot-lastro',
    shot: false, // sem print até haver uma tela sem nenhum dado pessoal
  },
  {
    id: 'edugenes',
    badge: { pt: 'Em produção', en: 'In production' },
    title: 'egenes.dev',
    desc: {
      pt: 'Este portfólio na identidade «Documento»: Astro 6 + TypeScript, motion design calibrado à mão, i18n PT/EN, SEO técnico e analytics cookieless. Publicado com domínio próprio.',
      en: 'This portfolio in the «Documento» identity: Astro 6 + TypeScript, hand-tuned motion design, PT/EN i18n, technical SEO and cookieless analytics. Shipped on its own domain.',
    },
    metric: { pt: '↗ Em produção · egenes.dev', en: '↗ Live · egenes.dev' },
    tags: ['Astro', 'TypeScript', 'Motion', 'Vercel', 'Umami', 'i18n'],
    links: [
      { kind: 'live', label: { pt: 'Ver site', en: 'View site' }, href: 'https://egenes.dev' },
      { kind: 'code', label: { pt: 'Código', en: 'Code' }, href: 'https://github.com/eduardogenes/site-edugenes' },
    ],
    slot: 'shot-edugenes',
    shot: false, // sem print ainda: usa o placeholder direto (evita o 404)
  },
  {
    id: 'garimpeiro',
    badge: { pt: 'Open source', en: 'Open source' },
    title: 'Garimpeiro Genes',
    desc: {
      pt: 'Plataforma que transforma planilhas CSV complexas de imóveis em interface interativa: parsing robusto, filtros avançados, favoritos, páginas de detalhe e visualização totalmente responsiva.',
      en: 'A platform that turns messy real-estate CSV spreadsheets into an interactive interface: robust parsing, advanced filters, favorites, detail pages and a fully responsive view.',
    },
    metric: null,
    tags: ['Next.js', 'React', 'TypeScript', 'Tailwind', 'Shadcn/UI', 'Context API'],
    links: [
      { kind: 'live', label: { pt: 'Ver site', en: 'View site' }, href: 'https://geneseek.vercel.app' },
      { kind: 'code', label: { pt: 'Código', en: 'Code' }, href: 'https://github.com/eduardogenes/geneseek' },
    ],
    slot: 'shot-garimpeiro',
  },
];

/* id e slot explícitos (antes vinham do índice: quem ficasse em 1º herdava
   o id/print de outro projeto) */
export const SECONDARY: SecondaryProject[] = [
  {
    id: 'orc',
    slot: 'shot-orc',
    title: { pt: 'Sistema de Orçamentos', en: 'Quote System' },
    desc: {
      pt: 'Ferramenta interna para orçamentos de hospedagem (Nano Hotéis / Moriá Eco Lodge), com cálculo automático de diárias.',
      en: 'Internal tool for lodging quotes (Nano Hotéis / Moriá Eco Lodge), with automatic nightly-rate calculation.',
    },
    tags: ['JavaScript', 'HTML5', 'CSS3'],
    links: [
      { kind: 'live', label: { pt: 'Ver site', en: 'View site' }, href: 'https://orcamento-nano.vercel.app' },
      { kind: 'code', label: { pt: 'Código', en: 'Code' }, href: 'https://github.com/eduardogenes/orcamento-nano' },
    ],
  },
];

export const EXPERIENCE: ExperienceEntry[] = [
  {
    whenL: { pt: '08/2025 — Atual', en: '08/2025 — Present' },
    role: { pt: 'Desenvolvedor Full Stack Trainee', en: 'Full Stack Developer (Trainee)' },
    org: 'IMTS Group',
    desc: {
      pt: 'Software house. Fiz a maior parte do módulo de Viagens do sistema de gestão interno, em produção desde out/2026, e sou o 5º maior contribuidor desse sistema entre ~28 pessoas, com 82 migrations e 148 testes. No Método TRON, sou o maior contribuidor do hub do aluno. Angular, TypeScript, Node e Postgres, com agentes de código sob minha revisão.',
      en: "Software house. I built most of the Travel module of the internal management system, live since Oct 2026, and I'm its 5th-largest of ~28 contributors, with 82 migrations and 148 tests. On Método TRON I'm the top contributor to the student hub. Angular, TypeScript, Node and Postgres, with coding agents under my review.",
    },
    tag: { pt: 'Atual', en: 'Current' },
  },
  {
    whenL: { pt: '03/2026 — Atual', en: '03/2026 — Present' },
    role: { pt: 'Desenvolvedor Web Freelance', en: 'Freelance Web Developer' },
    org: { pt: 'egenes · clientes', en: 'egenes · clients' },
    desc: {
      pt: 'Sistemas para clientes, do banco ao deploy: a comunidade por assinatura Mulheres Antes de Tudo, com 304 testes e teste de carga, no ar para a equipe da cliente, e o site com painel da W.VIANA Arquitetura. Conduzo agentes de código; arquitetura, revisão, testes e deploy são meus.',
      en: "Systems for clients, from database to deployment: the Mulheres Antes de Tudo subscription community, with 304 tests and load testing, live for the client's team, and the website and admin panel for W.VIANA Arquitetura. I direct coding agents; architecture, review, testing and deployment are mine.",
    },
    tag: null,
  },
  {
    whenL: { pt: '2026 — Atual', en: '2026 — Present' },
    role: { pt: 'Instrutor de programação', en: 'Programming Instructor' },
    org: 'CodeLab Social',
    desc: {
      pt: 'Aulas presenciais de front-end e de Node.js com Express para uma turma de iniciantes. Planejo o curso e produzo slides, desafios e o material do professor.',
      en: 'In-person front-end and Node.js/Express classes for beginners. I plan the course and write the slides, challenges and teacher guides.',
    },
    tag: null,
  },
  {
    whenL: { pt: '03/2023 — 11/2024', en: '03/2023 — 11/2024' },
    role: { pt: 'Analista de Gestão de Receitas', en: 'Revenue Management Analyst' },
    org: 'Nano Hotéis',
    desc: {
      pt: 'Gestão de receitas de uma rede de hotéis. Fiz a ferramenta interna de orçamento de hospedagem, meu primeiro código em uso real, e mantive o site da rede.',
      en: 'Revenue management for a hotel group. I built the internal lodging-quote tool, my first code in real use, and maintained the group\'s website.',
    },
    tag: null,
  },
  {
    whenL: { pt: '02/2020 — 01/2023', en: '02/2020 — 01/2023' },
    role: { pt: 'Articulador Fiscal', en: 'Fiscal Coordinator' },
    org: { pt: 'Casa Civil / COPOL · Governo do Ceará', en: 'Casa Civil / COPOL · Ceará State Government' },
    desc: {
      pt: 'Auditorias, organização documental e relatórios técnicos.',
      en: 'Audits, document management and technical reports.',
    },
    tag: null,
  },
];

export const EDUCATION: CredItem[] = [
  {
    main: { pt: 'Análise e Desenvolvimento de Sistemas', en: 'Systems Analysis & Development' },
    sub: { pt: 'Universidade Estácio de Sá · Fortaleza · CR 9,63/10', en: 'Estácio de Sá University · Fortaleza · GPA 9.63/10' },
    year: { pt: 'jul/2026', en: 'Jul 2026' },
  },
];

export const CERTS: CredItem[] = [
  { main: 'AWS re/Start Graduate', sub: { pt: 'Amazon Web Services · Escola da Nuvem', en: 'Amazon Web Services · Escola da Nuvem' }, year: '2025' },
  { main: 'Curso.dev', sub: { pt: 'Desenvolvimento de Software · Filipe Deschamps', en: 'Software Development · Filipe Deschamps' }, year: '2025' },
  { main: 'DevOps', sub: { pt: 'Atlântico Avanti', en: 'Atlântico Avanti' }, year: '2023' },
  { main: { pt: 'Desenvolvimento Web Full-Stack', en: 'Full-Stack Web Development' }, sub: { pt: 'Digital College', en: 'Digital College' }, year: '2022' },
];

/* meta por projeto no índice (tipo + ano) */
export const WMETA: Record<string, { ty: Localized; yr: string }> = {
  tron: { ty: { pt: 'edtech · via IMTS Group', en: 'edtech · via IMTS Group' }, yr: '2025–26' },
  viagens: { ty: { pt: 'sistema interno · em uso', en: 'internal system · in use' }, yr: '2026' },
  mulheres: { ty: { pt: 'cliente · no ar para a equipe', en: 'client · live for the team' }, yr: '2026' },
  wviana: { ty: { pt: 'cliente real · no ar', en: 'real client · live' }, yr: '2026' },
  fivo: { ty: { pt: 'via IMTS Group · no ar', en: 'via IMTS Group · live' }, yr: '2026' },
  lastro: { ty: { pt: 'projeto próprio', en: 'own project' }, yr: '2026' },
  edugenes: { ty: { pt: 'portfólio · no ar', en: 'portfolio · live' }, yr: '2026' },
  garimpeiro: { ty: { pt: 'open source', en: 'open source' }, yr: '2025' },
  orc: { ty: { pt: 'ferramenta interna', en: 'internal tool' }, yr: '2023' },
};

/* dicionário i18n dos templates (data-i18n) e do motor */
export const S: Record<'pt' | 'en', Record<string, string>> = {
  pt: {
    'm.doc': 'Portfólio — rev. 03 / 2026',
    'm.now': 'agora, hora local',
    'm.stamp': 'em produção',
    'm.tail': 'Desenvolvedor full stack com ofício de front-end: construo o produto inteiro, do dado à tela, com interfaces rápidas e bem acabadas. Hoje na IMTS Group.',
    'm.since': 'escrevendo interfaces desde 2022',
    'toc.1': 'Trabalhos', 'toc.1n': '9 fichas',
    'toc.2': 'Trajetória', 'toc.2n': '5 períodos',
    'toc.3': 'Sobre', 'toc.3n': '1 pessoa',
    'toc.4': 'Contato', 'toc.4n': '4 canais',
    'w.note': 'Clique numa linha para abrir a ficha do projeto.',
    'x.note': 'Primeiro código em produção: dentro de um hotel, em 2023. Daí pra cá, produto.',
    'x.edu': 'Formação', 'x.cert': 'Certificações & cursos',
    'a.cap': 'Fortaleza, 2026',
    'c.lead': 'Sem formulário: mensagem boa não merece morrer num inbox de formulário. Me escreve direto:',
    'c.phone': 'Telefone',
    'c.cv': 'versão pra imprimir →',
    'f.colo': '// Tipografia: Archivo & Newsreader · Nada de template, nada clonado: cada detalhe foi uma escolha · Rev. 03, dezembro de 2026 · Fortaleza',
    'f.metrics': 'métricas anônimas e sem cookies (Umami); nenhum dado pessoal é coletado',
    'f.top': '↑ voltar ao topo',
    'f.sig': 'Código com DNA de quem usa.',
    'w.live': 'ver no ar ↗', 'w.code': 'código ↗', 'w.private': 'código privado',
    'w.nda': 'Produto comercial. Demonstro com prazer numa conversa.',
    'w.internal': 'Sistema interno, sem acesso público. Conto os detalhes numa conversa.',
    'w.client': 'Projeto de cliente, ainda fechado ao público. Mostro numa conversa.',
    'w.shot': 'Print do projeto: arraste aqui',
  },
  en: {
    'm.doc': 'Portfolio — rev. 03 / 2026',
    'm.now': 'now, local time',
    'm.stamp': 'in production',
    'm.tail': 'Full stack developer, front-end by craft: I build the whole product, from data to screen, with fast, carefully finished interfaces. Currently at IMTS Group.',
    'm.since': 'writing interfaces since 2022',
    'toc.1': 'Work', 'toc.1n': '9 entries',
    'toc.2': 'Track record', 'toc.2n': '5 chapters',
    'toc.3': 'About', 'toc.3n': '1 person',
    'toc.4': 'Contact', 'toc.4n': '4 channels',
    'w.note': 'Click a row to open the project file.',
    'x.note': 'First code in production: inside a hotel, in 2023. Product ever since.',
    'x.edu': 'Education', 'x.cert': 'Certifications & courses',
    'a.cap': 'Fortaleza, 2026',
    'c.lead': "No contact form: good messages shouldn't die in a form inbox. Write me directly:",
    'c.phone': 'Phone',
    'c.cv': 'print-ready version →',
    'f.colo': '// Type: Archivo & Newsreader · No template, nothing cloned: every detail was a choice · Rev. 03, December 2026 · Fortaleza',
    'f.metrics': 'anonymous, cookie-free metrics (Umami); no personal data is collected',
    'f.top': '↑ back to top',
    'f.sig': 'Code with the DNA of its users.',
    'w.live': 'see it live ↗', 'w.code': 'source ↗', 'w.private': 'private code',
    'w.nda': 'Commercial product. Happy to demo it in a call.',
    'w.internal': 'Internal system, not public. Happy to walk you through it.',
    'w.client': 'Client project, not yet open to the public. Happy to show it in a call.',
    'w.shot': 'Project screenshot: drop it here',
  },
};

/* parágrafos do Sobre (a voz difere da v1 — mantidos aqui, fora do CV) */
export const ABOUT: Record<'pt' | 'en', string[]> = {
  pt: [
    'Construo o produto inteiro, do dado à tela, mas é na tela que eu me demoro: motion calibrado à mão, performance, acabamento. A pessoa do outro lado está com pressa, e interface boa é a que respeita isso.',
    'Hoje sou full stack na IMTS Group, uma software house. <span class="red">Levo módulos do requisito à produção</span>: o de Viagens de um sistema de gestão está em uso desde outubro de 2026, e no hub do aluno de uma plataforma de ensino sou o maior contribuidor. Angular e React com TypeScript na tela, Node e Postgres por trás, com migrations e testes. Conduzo o desenvolvimento com agentes de código; arquitetura, revisão, testes e deploy são meus.',
    'Também dou aulas de front-end e de Node.js para iniciantes no CodeLab Social. Formado em Análise e Desenvolvimento de Sistemas (2026). Inglês C1: leio documentação, escrevo, converso. Trabalho remoto, híbrido ou presencial a partir de Fortaleza, e mudo de cidade se a vaga pedir.',
  ],
  en: [
    'I build the whole product, from data to screen, but the screen is where I take my time: hand-tuned motion, performance, finish. The person on the other side is in a hurry, and a good interface respects that.',
    "Today I'm a full stack developer at IMTS Group, a software house. <span class=\"red\">I take modules from requirements to production</span>: the Travel module of a management system has been in use since October 2026, and I'm the top contributor to a learning platform's student hub. Angular and React with TypeScript on screen, Node and Postgres behind it, with migrations and tests. I develop by directing coding agents; architecture, review, testing and deployment are mine.",
    'I also teach front-end and Node.js to beginners at CodeLab Social. Degree in Systems Analysis & Development (2026). English at C1: I read docs, write and hold a conversation. Remote, hybrid or on-site from Fortaleza, and open to relocating for the right role.',
  ],
};

export const STACKLINE: Record<'pt' | 'en', string> = {
  pt: '<b>Caixa de ferramentas:</b> Angular · React · Next.js · TypeScript · Tailwind · SCSS · Node · Express · PostgreSQL · Supabase · Jest · Playwright · Docker · Claude Code · Codex · AWS. O resto se aprende.',
  en: '<b>Toolbox:</b> Angular · React · Next.js · TypeScript · Tailwind · SCSS · Node · Express · PostgreSQL · Supabase · Jest · Playwright · Docker · Claude Code · Codex · AWS. The rest can be learned.',
};

/** Resolve um Localized para PT (render de build). */
export function pt<T>(v: Localized<T> | null | undefined): T {
  if (v && typeof v === 'object' && !Array.isArray(v) && 'pt' in (v as object)) {
    return (v as { pt: T }).pt;
  }
  return v as T;
}

/** Atalho pro dicionário PT (render de build). */
export const t = (k: string): string => S.pt[k] ?? k;
