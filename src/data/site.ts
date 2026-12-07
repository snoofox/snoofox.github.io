export const SITE = {
  title: "Ashwin",
  description:
    "I turn coffee into code, use tabs over spaces, and never broke production.",
  url: "https://snoofox.github.io",
  avatar: "https://i.imgur.com/QBAvwJh.jpeg",
  email: "kash62029@gmail.com",
  github: "snoofox",
  telegram: "snoofox",
  buymeacoffee: "shoto",
} as const;

export interface SocialLink {
  name: string;
  href: string;
  hoverColor: string;
  key: "email" | "github" | "telegram" | "buymeacoffee";
}

export const SOCIAL_LINKS: SocialLink[] = [
  {
    name: "Email",
    href: `mailto:${SITE.email}`,
    hoverColor: "#db4437",
    key: "email",
  },
  {
    name: "GitHub",
    href: `https://github.com/${SITE.github}`,
    hoverColor: "#6e5494",
    key: "github",
  },
  {
    name: "Telegram",
    href: `https://t.me/${SITE.telegram}`,
    hoverColor: "#26a5e4",
    key: "telegram",
  },
  {
    name: "Buy Me a Coffee",
    href: `https://buymeacoffee.com/${SITE.buymeacoffee}`,
    hoverColor: "#d97706",
    key: "buymeacoffee",
  },
];

export const STACK_GROUPS = [
  {
    label: "Languages",
    items: ["Go", "TypeScript", "JavaScript", "Python", "SQL", "HTML / CSS"],
  },
  {
    label: "Backend & Data",
    items: [
      "Gin",
      "Hono",
      "FastAPI",
      "Django",
      "PostgreSQL",
      "pgvector",
      "SQLite",
      "MinIO / S3",
      "Docker",
    ],
  },
  {
    label: "Frontend & Mobile",
    items: ["Astro", "React", "Next.js", "Expo / React Native", "RxJS", "Tailwind CSS"],
  },
  {
    label: "AI & Infra",
    items: ["ONNX Runtime", "ZeroMQ", "Mastra", "OpenRouter", "Cloudflare Workers", "GitHub Actions"],
  },
];

export const TIMELINE = [
  {
    period: "Present",
    title: "Lead Frontend Developer",
    subtitle: "Trading Application",
    description:
      "Leading frontend development for a trading application.",
  },
  {
    period: "2021 – 2024",
    title: "B.Sc. in Computer Science",
    subtitle: "University of Mumbai",
    description:
      "Completed a B.Sc. in Computer Science at Mumbai University, studying programming, data structures, algorithms, and software development.",
  },
];
