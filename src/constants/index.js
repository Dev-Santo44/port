export const NAV_LINKS = ["About", "Process", "Skills", "Projects", "Build With Me", "Tools", "Blog", "Connect"];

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

export const SERVICES = [
  {
    id: "web-development",
    title: "Web Development",
    desc: "Business sites, portfolios, landing pages, and dashboards — responsive and production-ready.",
    icon: "🌐",
    from: "8,000",
  },
  {
    id: "app-development",
    title: "App Development",
    desc: "Single-platform mobile or cross-platform apps with core features and a clean backend.",
    icon: "📱",
    from: "20,000",
  },
  {
    id: "web-app-combo",
    title: "Web + App Combo",
    desc: "A matching website and app built together on a shared backend — one coherent product.",
    icon: "🔗",
    from: "35,000",
  },
  {
    id: "machine-learning",
    title: "Machine Learning",
    desc: "Custom ML features integrated into your existing product — trained, tested, and deployed.",
    icon: "🧠",
    from: "22,000",
  },
  {
    id: "ai-integration",
    title: "AI Integration",
    desc: "Chatbots, automation pipelines, and AI-assisted features wired into your product.",
    icon: "🤖",
    from: "15,000",
  },
  {
    id: "dataset-creation",
    title: "Dataset Creation",
    desc: "Collecting, cleaning, and labeling structured data — ready for training or analysis.",
    icon: "🗂️",
    from: "6,000",
  },
  {
    id: "model-training",
    title: "Model Training",
    desc: "Fine-tune or train models on your proprietary data with full evaluation and handoff.",
    icon: "⚙️",
    from: "25,000",
  },
  {
    id: "business-development",
    title: "Tech Strategy",
    desc: "Product roadmap, tech-stack advisory, and digital strategy for startups and tech companies.",
    icon: "📊",
    from: "10,000",
  },
  {
    id: "seo",
    title: "SEO",
    desc: "On-page and technical SEO audit, fixes, and ongoing optimisation to rank and retain traffic.",
    icon: "🔍",
    from: "5,000",
  },
];

export const SERVICE_PRICING = [
  {
    service: "Web Development",
    id: "web-development",
    price: "8,000",
    includes: "Up to 5 pages, responsive design, contact form, deployment",
    timeline: "5–10 days",
  },
  {
    service: "App Development",
    id: "app-development",
    price: "20,000",
    includes: "Single-platform app, core features, basic backend",
    timeline: "2–3 weeks",
  },
  {
    service: "Web + App Combo",
    id: "web-app-combo",
    price: "35,000",
    includes: "Matching website + app, shared backend, unified design",
    timeline: "3–4 weeks",
  },
  {
    service: "Machine Learning",
    id: "machine-learning",
    price: "22,000",
    includes: "One ML feature integrated into your existing product",
    timeline: "2–3 weeks",
  },
  {
    service: "AI Integration",
    id: "ai-integration",
    price: "15,000",
    includes: "Chatbot or one automation / AI feature",
    timeline: "1–2 weeks",
  },
  {
    service: "Dataset Creation",
    id: "dataset-creation",
    price: "6,000",
    includes: "Up to ~2,000 labeled records, cleaning and formatting",
    timeline: "1 week",
  },
  {
    service: "Model Training",
    id: "model-training",
    price: "25,000",
    includes: "Fine-tune one model on your data, evaluation report",
    timeline: "2–3 weeks",
  },
  {
    service: "Tech Strategy",
    id: "business-development",
    price: "10,000",
    includes: "One product/tech strategy engagement with written deliverable",
    timeline: "1 week",
  },
  {
    service: "SEO",
    id: "seo",
    price: "5,000 / mo",
    includes: "On-page + technical audit, fixes, monthly progress report",
    timeline: "Ongoing",
  },
];

export const FAQ = [
  {
    q: "How does pricing work?",
    a: "All prices shown are starting points. The final number depends on the scope we agree on after a short requirements chat — nothing is locked until we both sign off on it.",
  },
  {
    q: "How many revisions are included?",
    a: "Every project includes 2 rounds of revisions after the first delivery. Additional rounds can be added for a small fee agreed upfront.",
  },
  {
    q: "What are the payment terms?",
    a: "50% upfront to begin work, 50% on delivery and sign-off. For ongoing work (like SEO) it's billed monthly at the start of each cycle.",
  },
  {
    q: "Do you provide source code?",
    a: "Yes — you get full ownership of the code on final payment. I can also sign an NDA if your project requires it.",
  },
  {
    q: "What's the typical delivery timeline?",
    a: "Each service has a typical range listed in the pricing table above. These assume you're available for feedback within 24 hours — delays on your side extend the timeline proportionally.",
  },
  {
    q: "Do you work with first-time clients?",
    a: "Absolutely — a large part of my work is with students and founders building their first product. No prior technical knowledge required on your end.",
  },
  {
    q: "How do I get started?",
    a: "Fill out the contact form below or message me directly on WhatsApp / email. I'll reply within 24 hours with a brief scoping questionnaire, then we schedule a short call to finalise the quote.",
  },
];

export const TOOLS = [
  {
    id: "music-downloader",
    name: "MusicDownloader",
    tagline: "Download music from any source, fast and free.",
    desc: "A lightweight Windows desktop app that lets you search and download music tracks in high quality. No subscriptions, no ads — just paste a link or search by name and save to your device.",
    version: "v1.0.0",
    platform: ["Windows"],
    fileSize: "76.5 MB",
    downloadUrl: "https://github.com/Dev-Santo44/music-downloader/releases/latest/download/MusicDownloader.exe",
    changelogUrl: "https://github.com/Dev-Santo44/music-downloader/releases",
    virusTotalUrl: "https://www.virustotal.com/gui/file/86a9f4ea525418b76c8c4a1b0213b91807d9f78ad50a58a74e5025d5d83626e2/detection",
    tags: ["Music", "Downloader", "Windows", "Free"],
    color: "#0ea5e9",
  },
];

export const BLOG_POSTS = [
  {
    slug: "cheapest-tech-stack-final-year-cs-project",
    title: "Cheapest Tech Stack for a Final Year CS Project (100% Free Tier)",
    excerpt: "Stop paying for expensive cloud databases. Here is a battle-tested tech stack that runs entirely on free tiers, loads fast, and will impress your project examiners.",
    date: "July 10, 2026",
    readTime: "6 min read",
    category: "Guides",
    tags: ["Final Year Projects", "Web Development", "Free Tiers"],
    content: `When building a final year computer science project, the last thing you want is a surprise bill from AWS or Google Cloud. Many students start building with expensive database instances or paid APIs, only to realize they can't afford to keep them running for their final external evaluation.

Having helped build dozens of academic projects and student startup MVPs in India, I've consolidated a zero-cost stack that checks all requirements for college criteria (security, database integration, clean UI, and fast performance).

### The Battle-Tested Free Stack

1. **Frontend & Hosting: Next.js + Vercel (Free)**
   Next.js gives you Server-Side Rendering (SSR) out of the box, which is excellent for SEO. Vercel hosts your Next.js application for free with automatic SSL certificates and global CDN caching.

2. **Database: Supabase (PostgreSQL) or MongoDB Atlas (Free Tier)**
   - **SQL option:** Supabase gives you a free managed PostgreSQL database with 500MB of storage — more than enough for student prototypes.
   - **NoSQL option:** MongoDB Atlas offers a free M0 tier cluster with 512MB storage and simple API integration.

3. **Authentication: Clerk or Supabase Auth (Free)**
   Implementing secure sign-up, sign-in, and OAuth (Google, GitHub) takes hours to build from scratch. Clerk or Supabase Auth gives you ready-to-use secure login flows for up to 10,000 active monthly users.

4. **Background / Machine Learning Scripts: Render or PythonAnywhere (Free)**
   If you have Python scripts for machine learning models or data scrapers, you can run them on Render's Web Services or PythonAnywhere's free tier.

### What Examiners Look For

To score high marks, your project must address three core parameters:
- **Relational Integrity / Schema Structure:** Clearly document your tables or collections.
- **Security:** Demonstrate that API endpoints are protected and passwords are never stored in plain text.
- **Smooth Deployment:** Have a live link ready. A live URL makes a massive difference compared to running it locally on localhost:3000 where dependency errors can crash the demo.`
  },
  {
    slug: "how-to-build-habit-tracker-google-cloud-run",
    title: "How I Built a High-Performance Habit Tracker on Google Cloud Run",
    excerpt: "A detailed breakdown of building and deploying a production-grade habit tracker using TypeScript, React, and Google Cloud Run for optimal scaling and minimal cost.",
    date: "July 12, 2026",
    readTime: "8 min read",
    category: "Case Studies",
    tags: ["TypeScript", "Cloud Run", "Productivity Apps"],
    content: `This case study walks through the architecture, deployment, and optimization of my live [Habit Tracker](https://habit-tracker-886740832356.us-central1.run.app/) application.

The goal was to create a highly responsive application that handles peak user traffic while keeping deployment overhead and hosting costs to a minimum.

### Architecture Breakdown

- **Language:** TypeScript for compile-time safety and self-documenting code.
- **Frontend Framework:** React with a lightweight, optimized state manager to handle smooth interactions and fast data synchronization.
- **Backend / Deployment:** Google Cloud Run. Google Cloud Run allows us to package our application inside a Docker container and automatically scales down to zero when there's no traffic.

### Why Google Cloud Run?

For student startup MVPs and personal utility tools, Google Cloud Run's pricing model is unmatched:
- **Scale-to-Zero:** If nobody uses the app at 3 AM, you pay absolutely $0.
- **High Concurrency:** A single instance can handle up to 80. Go containers startup in milliseconds.
- **Custom Domains:** Seamless custom domain routing and built-in HTTPS management.

### Key Optimizations

1. **Minimized Docker Image Size:** Used a multi-stage Docker build to keep the production runner image under 50MB, significantly reducing cold start latency.
2. **Optimized API Caching:** Implemented stale-while-revalidate client caching for habit progress data, saving thousands of database read operations.
3. **Database Conn Pool Management:** Leveraged serverless-friendly connection pooling to prevent database exhaustion under rapid traffic spikes.`
  }
];


