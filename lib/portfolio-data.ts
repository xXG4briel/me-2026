import type { StaticImageData } from "next/image";
import riffRushImage from "@/assets/projects/riff-rush.jpg";

export type Lang = "en" | "pt";
export type Bilingual<T> = { en: T; pt: T };

// ─── Personal Info ────────────────────────────────────────────────────────────
export const personal = {
  name: "Gabriel Nicodemus",
  resumeUrl: "/me-2026/resume.pdf",
  resumeFileName: "Gabriel-Nicodemus-CV.pdf",
  social: {
    github: "https://github.com/xXG4briel",
    linkedin: "https://www.linkedin.com/in/gabriel-nicodemus",
    twitter: "https://x.com",
  },
};

// ─── UI Strings ───────────────────────────────────────────────────────────────
export const ui: Bilingual<{
  role: string;
  tagline: string;
  navLabel: string;
  openMenu: string;
  closeMenu: string;
  viewResume: string;
  downloadResume: string;
  footer: string;
  langToggle: string;
  viewCode: string;
  viewSite: string;
  copyContext: string;
  contextCopied: string;
  copyFailed: string;
  copyContextHint: string;
}> = {
  en: {
    role: "Senior Software Engineer",
    tagline:
      "I build scalable microservices and full-stack solutions with .NET, Node.js and AWS.",
    navLabel: "Main navigation",
    openMenu: "Open menu",
    closeMenu: "Close menu",
    viewResume: "View full resume",
    downloadResume: "Download resume",
    footer: "Built with Next.js, Tailwind CSS and SCSS.",
    langToggle: "PT",
    viewCode: "View code",
    viewSite: "View site",
    copyContext: "Copy context",
    contextCopied: "Copied!",
    copyFailed: "Couldn't copy",
    copyContextHint: "Copy a prompt to paste into any AI and learn about this project",
  },
  pt: {
    role: "Engenheiro de Software Sênior",
    tagline:
      "Construo microsserviços escaláveis e soluções full stack com .NET, Node.js e AWS.",
    navLabel: "Navegação principal",
    openMenu: "Abrir menu",
    closeMenu: "Fechar menu",
    viewResume: "Ver currículo completo",
    downloadResume: "Baixar currículo",
    footer: "Desenvolvido com Next.js, Tailwind CSS e SCSS.",
    langToggle: "EN",
    viewCode: "Ver código",
    viewSite: "Ver site",
    copyContext: "Copiar contexto",
    contextCopied: "Copiado!",
    copyFailed: "Não foi possível copiar",
    copyContextHint: "Copie um prompt para colar em qualquer IA e entender este projeto",
  },
};

// ─── About ────────────────────────────────────────────────────────────────────
export type Paragraph = {
  before?: string;
  highlight?: string;
  after?: string;
};

export const about: Bilingual<Paragraph[]> = {
  en: [
    {
      before: "I'm a senior software engineer with almost 6 years of experience building ",
      highlight: "scalable microservices and full-stack solutions",
      after:
        " with .NET, Node.js and AWS, from the API to the React interface.",
    },
    {
      before: "Most recently, at ",
      highlight: "BTG Pactual",
      after:
        ", I automated payment and settlement systems, moving manual processes to real-time transaction processing.",
    },
    {
      before: "Outside of work, I contribute to ",
      highlight: "open source projects",
      after:
        ", write about web development, and explore tools that can improve engineering team workflows.",
    },
  ],
  pt: [
    {
      before: "Sou engenheiro de software sênior, com quase 6 anos de experiência construindo ",
      highlight: "microsserviços escaláveis e soluções full stack",
      after:
        " com .NET, Node.js e AWS, da API à interface em React.",
    },
    {
      before: "Mais recentemente, no ",
      highlight: "BTG Pactual",
      after:
        ", automatizei sistemas de pagamento e liquidação, levando processos manuais ao processamento de transações em tempo real.",
    },
    {
      before: "Fora do trabalho, contribuo para ",
      highlight: "projetos open source",
      after:
        ", escrevo sobre desenvolvimento web e exploro ferramentas que possam melhorar o fluxo de trabalho de times de engenharia.",
    },
  ],
};

// ─── Experience ───────────────────────────────────────────────────────────────
export type Experience = {
  period: Bilingual<string>;
  role: Bilingual<string>;
  company: string;
  companyUrl?: string;
  description: Bilingual<string>;
  tags: string[];
};

export const experiences: Experience[] = [
  {
    period: { en: "2024 — 2026", pt: "2024 — 2026" },
    role: { en: "Senior Software Engineer", pt: "Engenheiro de Software Sênior" },
    company: "BTG Pactual",
    companyUrl: "https://www.btgpactual.com",
    description: {
      en: "Architected and automated payment and settlement workflows, cutting settlement from daily delays to D+0/D+1. Built an API-driven auction platform for ~150K monthly consortium quotas and a reusable LLM-powered document processing service.",
      pt: "Arquitetei e automatizei fluxos de pagamento e liquidação, reduzindo a liquidação de atrasos diários para D+0/D+1. Construí uma plataforma de leilões via API para ~150 mil cotas de consórcio por mês e um serviço reutilizável de processamento de documentos com LLM.",
    },
    tags: ["C#", ".NET", "Node.js", "AWS", "Azure DevOps", "Docker", "Kubernetes", "React", "OpenAI API"],
  },
  {
    period: { en: "2023 — 2024", pt: "2023 — 2024" },
    role: { en: "Software Engineer", pt: "Engenheiro de Software" },
    company: "Grupo Skill",
    companyUrl: "http://gruposkill.com.br/",
    description: {
      en: "Developed microservices consuming banking APIs, processing ~300K monthly requests for enterprise clients. Raised automated test coverage on core financial services from 0% to ~30% and integrated multi-factor authentication across the web platform.",
      pt: "Desenvolvi microsserviços que consomem APIs bancárias, processando ~300 mil requisições mensais para clientes corporativos. Elevei a cobertura de testes automatizados dos principais serviços financeiros de 0% para ~30% e integrei autenticação multifator na plataforma web.",
    },
    tags: ["Node.js", "NestJS", "RabbitMQ", "Redis", "PostgreSQL", "Kubernetes", "Docker", ".NET", "React"],
  },
  {
    period: { en: "2021 — 2023", pt: "2021 — 2023" },
    role: { en: "Software Engineer", pt: "Engenheiro de Software" },
    company: "APP Project",
    companyUrl: "http://appproject.com.br/",
    description: {
      en: "Developed a full-stack mental health platform for corporate wellness programs and a local advertising platform reaching ~200 businesses across the São Paulo region. Published and maintained 4+ mobile apps on Google Play.",
      pt: "Desenvolvi uma plataforma full stack de saúde mental para programas corporativos de bem-estar e uma plataforma de anúncios locais que alcançou ~200 empresas na região de São Paulo. Publiquei e mantive mais de 4 aplicativos móveis na Google Play.",
    },
    tags: ["C#", ".NET Framework", "ASP.NET", "Ionic", "Angular", "MySQL"],
  },
];

// ─── Personal Projects ────────────────────────────────────────────────────────
export type PersonalProject = {
  title: string;
  description: Bilingual<string>;
  tags: string[];
  codeUrl: string;
  siteUrl: string;
  image: StaticImageData;
  imageAlt: Bilingual<string>;
  /** Self-contained prompt visitors can paste into an LLM to learn about the project. */
  llmContext: Bilingual<string>;
};

export const personalProjects: PersonalProject[] = [
  {
    title: "Riff Rush",
    description: {
      en: "A free, open-source guitar rhythm game that runs in the browser. Play with a keyboard, gamepad or guitar controller, bring your own songs and duel a friend online.",
      pt: "Um jogo de ritmo de guitarra gratuito e open source que roda no navegador. Jogue com teclado, gamepad ou controle de guitarra, use suas próprias músicas e duele com um amigo online.",
    },
    tags: ["TypeScript", "Vite", "PixiJS", "three.js", "Web Audio API", "WebRTC", "Vitest"],
    codeUrl: "https://github.com/xXG4briel/riff-rush",
    siteUrl: "https://xxg4briel.github.io/riff-rush/",
    image: riffRushImage,
    imageAlt: {
      en: "Riff Rush gameplay: the note highway with a 3D band on stage behind it",
      pt: "Riff Rush em jogo: a pista de notas com uma banda 3D no palco ao fundo",
    },
    llmContext: {
      en: `Explain this project to me in simple terms: what it is and how it works.

Riff Rush is a free, open-source guitar rhythm game that runs in the browser. Players use their own songs and can duel a friend online. Built with TypeScript, PixiJS, three.js, Web Audio API and WebRTC.

Code: https://github.com/xXG4briel/riff-rush
Site: https://xxg4briel.github.io/riff-rush/`,
      pt: `Me explique este projeto de forma simples: o que é e como funciona.

Riff Rush é um jogo de ritmo de guitarra gratuito e open source que roda no navegador. O jogador usa as próprias músicas e pode duelar com um amigo online. Feito com TypeScript, PixiJS, three.js, Web Audio API e WebRTC.

Código: https://github.com/xXG4briel/riff-rush
Site: https://xxg4briel.github.io/riff-rush/`,
    },
  },
];
