export const NAV_LINKS = ["About", "Process", "Skills", "Projects", "Pricing", "Connect"];

export const PRICING_TIERS = [
  {
    name: "Basic",
    price: "3000",
    desc: "Single-tier full stack solution with one-time delivery and manual updates.",
    features: [
      "Custom UI Design",
      "Core Backend Logic",
      "One-time Deployment",
      "Manual Handover",
      "Basic Documentation"
    ],
    color: "#94a3b8",
    popular: false
  },
  {
    name: "Intermediate",
    price: "5000",
    desc: "Advanced solution with AI integration and interactive chatbot capabilities.",
    features: [
      "Everything in Basic",
      "AI Model Integration",
      "Chatbot Development",
      "Third-party API Sync",
      "Performance Tuning",
      "1 Week Support"
    ],
    color: "#0ea5e9",
    popular: true
  },
  {
    name: "Advance",
    price: "10000",
    desc: "Full-scale enterprise-ready project with detailed reports and complete support.",
    features: [
      "Everything in Intermediate",
      "Multi-modal AI Setup",
      "Full Project Reports",
      "Academic Support",
      "Priority Bug Fixes",
      "Support till Submission"
    ],
    color: "#8b5cf6",
    popular: false
  }
];

export const SKILLS = [
  { category: "Frontend", items: ["React", "Next.js", "Tailwind CSS", "HTML/CSS"] },
  { category: "Backend", items: ["Node.js", "Express", "REST APIs", "MongoDB"] },
  { category: "AI / ML", items: ["Python", "TensorFlow", "scikit-learn", "Pandas"] },
  { category: "Tools", items: ["Git", "Docker", "Postman", "Figma"] },
];

export const PROCESS = [
  {
    number: "01",
    title: "Understanding the Problem",
    desc: "Every great solution starts with clarity. I dive deep into your problem statement — asking the right questions, mapping user needs, and defining success criteria before a single line of code is written.",
    icon: "🔍",
  },
  {
    number: "02",
    title: "Choosing the Right Tech Stack",
    desc: "No one-size-fits-all. I evaluate your project's scale, timeline, and goals to recommend the most efficient, modern stack — keeping things lean, powerful, and future-proof.",
    icon: "⚙️",
  },
  {
    number: "03",
    title: "Building Stage",
    desc: "Structured sprints, clean architecture, and constant communication. I build in iterations so you always see progress — not just a final reveal after weeks of silence.",
    icon: "🏗️",
  },
  {
    number: "04",
    title: "Delivery & Handoff",
    desc: "Deployment-ready code, documentation, and a smooth handoff. Your project ships on time, works flawlessly, and is easy to maintain — because done means truly done.",
    icon: "🚀",
  },
];

export const PROJECTS = [
  {
    title: "AI Preference System",
    desc: "An intelligent system designed to understand and analyze user preferences by leveraging digital footprints, psychology models, and multimodal AI.",
    tech: ["Python", "Multimodal AI", "Psychology Models", "Data Analysis"],
    link: "https://github.com/Dev-Santo44/prefrence_system",
    live: "#",
    tag: "AI / ML",
    color: "#ef4444"
  },
  {
    title: "Smart Price Intelligence",
    desc: "A B2B platform for automated competitor price analysis and recommendation. Helps businesses track market pricing and get intelligent pricing suggestions.",
    tech: ["Python", "B2B", "Automation", "Scraping"],
    link: "https://github.com/Dev-Santo44/smart-price-intelligence",
    live: "#",
    tag: "B2B Platform",
    color: "#3b82f6"
  },
  {
    title: "Habit Tracker",
    desc: "An advanced, high-performance habit tracker designed for peak synchronization and personal optimization. Deployed on Google Cloud Run.",
    tech: ["TypeScript", "Cloud Run", "Optimization", "React"],
    link: "https://github.com/Dev-Santo44/habit-tracker",
    live: "https://habit-tracker-886740832356.us-central1.run.app/",
    tag: "Productivity",
    color: "#10b981"
  },
  {
    title: "Healthsec",
    desc: "A health-focused platform built with TypeScript. Focuses on secure health records and medical data management systems.",
    tech: ["TypeScript", "Health", "Security", "Web App"],
    link: "https://github.com/Dev-Santo44/healthsec",
    live: "#",
    tag: "HealthTech",
    color: "#ec4899"
  },
  {
    title: "Kraftspark",
    desc: "A diamond exchange platform — a specialized marketplace or trading system for buying and selling diamonds with secure transactions.",
    tech: ["JavaScript", "Marketplace", "Exchange", "Secure"],
    link: "https://github.com/Dev-Santo44/Kraftspark",
    live: "#",
    tag: "Marketplace",
    color: "#f59e0b"
  },
  {
    title: "Kiya Voice Web",
    desc: "IoT application communicating with ESP8266 motors via voice commands. Real-time destination navigation and voice control integration.",
    tech: ["JavaScript", "IoT", "Voice AI", "Firebase"],
    link: "https://github.com/Dev-Santo44/kiya-voice-web",
    live: "https://kiya-5e157.web.app/",
    tag: "IoT / AI",
    color: "#8b5cf6"
  }
];
