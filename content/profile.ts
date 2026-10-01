/** Edit this file to update the portfolio. Keep every claim resume-grounded.
 * To add a project, copy a projects entry, give it a unique id, verify its GitHub
 * URL, and set draft: false only when ready to publish. Add its screenshot under
 * public/screenshots and update screenshot; the shared placeholder also works.
 * To add a LinkedIn post, copy a linkedinPosts entry, give it a unique id,
 * replace title/snippet/url with the published post, and set draft: false.
 */
export interface Project {
  id: string;
  title: string;
  category: string;
  description: string;
  details: string;
  tech: string[];
  highlights: string[];
  github: string;
  screenshot: string;
  accent: string;
  number: string;
  draft?: boolean;
}

export interface LinkedInPost {
  id: string;
  title: string;
  snippet: string;
  topic: string;
  url: string;
  draft: boolean;
}

export interface GalleryItem {
  id: string;
  title: string;
  kind: string;
  image: string;
  alt: string;
  credit: string;
  caption: string;
}

export interface Profile {
  name: string;
  role: string;
  email: string;
  location: string;
  availability: string;
  github: string;
  linkedin: string;
  instagram: string;
  tagline: string;
  bio: string[];
  /** Optional resume fields; leave blank or omit when the source resume does not provide them. */
  phone?: string;
  city?: string;
  professionalSummary?: string;
  interests?: string[];
  coursework?: string[];
  languages?: string[];
  achievements?: string[];
  creativeIntro: string;
  disciplines: string[];
  travelPlaces: string[];
  gallery: GalleryItem[];
  focus: { title: string; description: string }[];
  skills: { category: string; items: string[] }[];
  education: { degree: string; school: string; dates: string; grade: string };
  educationHistory?: { degree: string; school: string; dates: string; grade: string }[];
  experience: { role: string; org: string; details: string; period: string; pending: boolean }[];
  projects: Project[];
  linkedinPosts: LinkedInPost[];
}

export const profile: Profile = {
  name: "Venkat Kollu",
  role: "AI Engineering Student · Full-stack Developer",
  email: "venkatkollu678@gmail.com",
  location: "Hyderabad / Amaravati, India",
  availability: "Available for opportunities",
  github: "https://github.com/venkatkollu",
  linkedin: "https://linkedin.com/in/kolluvenkat",
  instagram: "https://www.instagram.com/ft.kollu/",
  tagline: "Software engineering student building practical AI tools and reliable software.",
  professionalSummary: "Software engineering student at VIT-AP University with hands-on experience building AI tools, retrieval systems, and full-stack software.",
  phone: "+91 9951157008",
  interests: ["RAG and information retrieval", "PEFT for language models", "Low-resource Indic NLP", "Applied generative AI", "Agentic LLM systems"],
  coursework: ["Data Structures", "Operating Systems", "DBMS", "Computer Networks", "Artificial Intelligence", "Software Engineering & Architecture", "Design Patterns", "Software Testing", "Cloud Computing", "Cyber Security", "IoT", "HCI"],
  languages: ["Telugu", "Hindi", "English (fluent)", "Spanish (basic)"],
  achievements: ["Android × Gemini Hackathon 2025 participant", "Full-Stack Web Development certification", "Technical write-ups on RAG, local LLM deployment, and agentic AI workflows"],
  bio: [
    "I’m Venkat, an Integrated M.Tech Software Engineering student who enjoys turning ideas into working software.",
    "My projects include local knowledge tools, parameter-efficient fine-tuning, transcription, and backend systems.",
  ],
  creativeIntro: "A creative practice in progress — collecting visual references, places, and moments that shape how I build.",
  disciplines: ["Digital product design", "Photography (draft)", "Visual storytelling (draft)"],
  // Keep this empty until places from the owner's own Instagram highlights are verified.
  travelPlaces: [],
  // These are draft gallery records using the shared placeholder. The owner should
  // replace gallery image paths after downloading/authorizing their own Instagram
  // assets. Do not scrape or embed Instagram content here.
  gallery: [
    {
      id: "gallery-draft-01",
      title: "Process notes",
      kind: "process",
      image: "/screenshots/placeholder-project.png",
      alt: "Placeholder image for a future process photograph",
      credit: "Draft placeholder — replace with an owned image",
      caption: "Draft caption: a glimpse into the references and sketches behind a project.",
    },
    {
      id: "gallery-draft-02",
      title: "A quiet frame",
      kind: "photography",
      image: "/screenshots/placeholder-project.png",
      alt: "Placeholder image for a future personal photograph",
      credit: "Draft placeholder — replace with an owned image",
      caption: "Draft caption: noticing the small details that make a place feel memorable.",
    },
    {
      id: "gallery-draft-03",
      title: "Field notes",
      kind: "travel",
      image: "/screenshots/placeholder-project.png",
      alt: "Placeholder image for a future travel photograph",
      credit: "Draft placeholder — replace with an owned image",
      caption: "Draft caption: a travel note to be completed when an owned image is available.",
    },
  ],
  focus: [
    { title: "Applied AI", description: "Language models, retrieval, and practical AI tooling." },
    { title: "Full-stack systems", description: "From the first API route to the finishing touches." },
    { title: "Curiosity, shipped", description: "Small experiments. Clear thinking. Working software." },
  ],
  skills: [
    { category: "Languages", items: ["Python", "Java", "TypeScript", "SQL"] },
    { category: "Frameworks", items: ["React", "Next.js", "Spring Boot", "FastAPI"] },
    { category: "AI & machine learning", items: ["PyTorch", "Hugging Face", "PEFT", "RAG", "Ollama", "Whisper"] },
    { category: "Infrastructure & data", items: ["PostgreSQL", "Redis", "SQLite", "Docker", "AWS", "Git"] },
  ],
  education: {
    degree: "Integrated M.Tech · Software Engineering",
    school: "VIT-AP University",
    dates: "Aug 2022 — Jun 2027 (expected)",
    grade: "CGPA 8.14",
  },
  educationHistory: [
    { degree: "Integrated M.Tech · Software Engineering", school: "VIT-AP University", dates: "Aug 2022 — Jun 2027 (expected)", grade: "CGPA 8.14" },
    { degree: "Intermediate · MPC", school: "Telangana", dates: "2021 — 2022", grade: "90.5%" },
    { degree: "SSC", school: "Telangana", dates: "2019 — 2020", grade: "10/10" },
  ],
  experience: [],
  projects: [
    {
      id: "url-shortener", title: "URL Shortener", number: "01", category: "BACKEND ENGINEERING",
      description: "Small links. Thoughtful infrastructure. A URL-shortening service built on a modern Java stack.",
      details: "A URL-shortening service using Base62 identifiers, Redis caching, IP-based rate limiting, and click analytics. Built with Java 17 and Spring Boot 3, PostgreSQL for persistence, and Docker and AWS deployment tooling.",
      tech: ["Java 17", "Spring Boot 3", "PostgreSQL", "Redis", "Docker", "AWS"],
      highlights: ["Base62 short links with Redis caching", "IP-based rate limiting", "Click analytics", "Docker and AWS deployment tooling"],
      github: "https://github.com/venkatkollu/URL-Shortener", screenshot: "/screenshots/placeholder-project.png", accent: "violet",
    },
    {
      id: "budget-aware-peft", title: "Budget-Aware PEFT", number: "02", category: "ACADEMIC PROJECT · APPLIED AI",
      description: "Parameter-efficient fine-tuning across Hindi and Telugu under different tuning budgets.",
      details: "An academic project comparing LoRA, DoRA, and IA3 across tuning budgets for Hindi and Telugu using XLM-R, PyTorch, and Hugging Face. The evaluation pipeline covers 108 runs and three seeds.",
      tech: ["Python", "PyTorch", "Hugging Face", "XLM-R", "PEFT"],
      highlights: ["LoRA, DoRA, and IA3 across tuning budgets", "Hindi and Telugu experiments", "108 runs across three seeds", "Reproducible evaluation pipeline"],
      github: "https://github.com/venkatkollu/indic-peft-comparison", screenshot: "/screenshots/placeholder-project.png", accent: "blue",
    },
    {
      id: "local-knowledgeos", title: "Local KnowledgeOS", number: "03", category: "LOCAL-FIRST AI",
      description: "Your knowledge, closer to home. Hybrid retrieval and grounded answers with local language models.",
      details: "A local knowledge project built with Python, FastAPI, SQLite, and Ollama with Qwen. The retrieval pipeline combines hybrid search, reciprocal rank fusion, and reranking to support answers with citations, alongside prompt-injection defenses for retrieved content.",
      tech: ["Python", "FastAPI", "SQLite", "Ollama", "Qwen", "RAG"],
      highlights: ["Hybrid retrieval with reciprocal rank fusion", "Reranking for retrieved context", "Citation-backed answers with local models", "Prompt-injection defenses"],
      github: "https://github.com/venkatkollu/LocalKnowledge", screenshot: "/screenshots/placeholder-project.png", accent: "teal",
    },
    {
      id: "text-transcription", title: "Text Transcription", number: "04", category: "AI · DEVELOPER TOOLS",
      description: "From spoken words to useful text. An asynchronous transcription toolkit with multiple AI models.",
      details: "A Python transcription project combining Whisper, Chirp, and Gemini with asynchronous jobs, speaker diarization, and MCP integration. Docker provides the project’s container tooling.",
      tech: ["Python", "Whisper", "Chirp", "Gemini", "Docker", "MCP"],
      highlights: ["Multiple transcription model integrations", "Asynchronous jobs and speaker diarization", "MCP integration"],
      github: "https://github.com/venkatkollu/Text-transcription", screenshot: "/screenshots/placeholder-project.png", accent: "rose",
    },
    {
      id: "networkops-rag", title: "NetworkOps RAG", number: "05", category: "APPLIED AI",
      description: "A GitHub project exploring retrieval-augmented tooling for network operations.",
      details: "Repository details are intentionally kept concise until the project documentation is expanded.",
      tech: ["Python", "RAG"], highlights: ["Network operations tooling", "Python project"],
      github: "https://github.com/venkatkollu/networkops-rag", screenshot: "/screenshots/placeholder-project.png", accent: "amber",
    },
    {
      id: "flam-ai", title: "FLAM-AI Adaptive Ad Layout Engine", number: "06", category: "SOFTWARE PROJECT",
      description: "A TypeScript adaptive layout engine for ad interfaces.",
      details: "An assignment project exploring responsive ad layout decisions in TypeScript.",
      tech: ["TypeScript"], highlights: ["Adaptive ad layouts", "TypeScript implementation"],
      github: "https://github.com/venkatkollu/FLAM-AI--Assignment-adaptive-ad-layout-engine", screenshot: "/screenshots/placeholder-project.png", accent: "violet",
    },
    {
      id: "ragengine", title: "RAGEngine", number: "07", category: "AI SYSTEMS",
      description: "A modular, local-first RAG system with document processing, vector databases, and pluggable LLM backends.",
      details: "An exploratory repository for assembling retrieval systems from replaceable ingestion, storage, and model components.",
      tech: ["Python", "RAG", "Vector databases"], highlights: ["Local-first architecture", "Pluggable LLM backends"],
      github: "https://github.com/venkatkollu/RAGEngine", screenshot: "/screenshots/placeholder-project.png", accent: "teal",
    },
    {
      id: "allo-inventory", title: "Allo Inventory Reservation Platform", number: "08", category: "FULL-STACK SYSTEMS",
      description: "A concurrency-safe inventory reservation platform with transactional stock handling.",
      details: "Built around Next.js, Prisma, PostgreSQL, and transaction-aware reservation flows.",
      tech: ["Next.js", "Prisma", "PostgreSQL"], highlights: ["Concurrency-safe reservations", "Transactional stock handling"],
      github: "https://github.com/venkatkollu/Allo-Inventory-reservation-platform", screenshot: "/screenshots/placeholder-project.png", accent: "blue",
    },
    {
      id: "ecommerce-microservices", title: "E-commerce Microservices", number: "09", category: "BACKEND SYSTEMS",
      description: "A repository exploring service-oriented architecture for e-commerce workflows.",
      details: "Project details are available in the repository and can be expanded here as the work is documented.",
      tech: ["Java", "Spring Boot"], highlights: ["Microservice architecture"],
      github: "https://github.com/venkatkollu/ecommer-microservices", screenshot: "/screenshots/placeholder-project.png", accent: "rose",
    },
    {
      id: "realtime-chat", title: "Real-time Chat Application", number: "10", category: "REAL-TIME SOFTWARE",
      description: "A real-time communication application exploring live messaging flows.",
      details: "A practical project for working with client-server communication and real-time application behaviour.",
      tech: ["JavaScript", "WebSockets"], highlights: ["Real-time messaging"],
      github: "https://github.com/venkatkollu/Real-time-chat-application", screenshot: "/screenshots/placeholder-project.png", accent: "blue",
    },
    {
      id: "healthsync-simulator", title: "HealthSync Simulator", number: "11", category: "SOFTWARE PROJECT",
      description: "A simulator project for exploring health-related data flows.",
      details: "Project details are available in the repository and can be expanded as the implementation is documented.",
      tech: ["Software engineering"], highlights: ["Simulation workflow"],
      github: "https://github.com/venkatkollu/healthsync-simulator", screenshot: "/screenshots/placeholder-project.png", accent: "teal",
    },
    {
      id: "vit-cgpa-calculator", title: "VIT CGPA Calculator", number: "12", category: "STUDENT TOOL",
      description: "A utility for calculating VIT academic scores.",
      details: "A focused student-facing tool built around a simple, useful calculation workflow.",
      tech: ["Web development"], highlights: ["Academic utility"],
      github: "https://github.com/venkatkollu/VIT-CGPA-CALCULATOR", screenshot: "/screenshots/placeholder-project.png", accent: "violet",
    },
    {
      id: "stuud", title: "Stuud", number: "13", category: "SOFTWARE PROJECT",
      description: "A student-oriented software project.", details: "Project details are available in the repository.", tech: ["Software engineering"], highlights: ["Student-focused build"], github: "https://github.com/venkatkollu/stuud", screenshot: "/screenshots/placeholder-project.png", accent: "amber",
    },
    {
      id: "gadget-lounge", title: "Gadget Lounge", number: "14", category: "WEB PROJECT",
      description: "A web project centred on browsing and presenting gadgets.", details: "Project details are available in the repository.", tech: ["Web development"], highlights: ["Product browsing experience"], github: "https://github.com/venkatkollu/gadget-lounge", screenshot: "/screenshots/placeholder-project.png", accent: "blue",
    },
    {
      id: "caffeinated", title: "Caffeinated", number: "15", category: "WEB PROJECT",
      description: "A web project with a café-inspired product experience.", details: "Project details are available in the repository.", tech: ["Web development"], highlights: ["Interface implementation"], github: "https://github.com/venkatkollu/caffeinated", screenshot: "/screenshots/placeholder-project.png", accent: "rose",
    },
    {
      id: "serene-ghibli-scape", title: "Serene Ghibli Scape", number: "16", category: "CREATIVE SOFTWARE",
      description: "A creative web experiment inspired by calm animated environments.", details: "Project details are available in the repository.", tech: ["Web development"], highlights: ["Creative interface experiment"], github: "https://github.com/venkatkollu/serene-ghibli-scape", screenshot: "/screenshots/placeholder-project.png", accent: "teal",
    },
    {
      id: "octanet-june", title: "OCTANET June", number: "17", category: "SOFTWARE PROJECT",
      description: "A software project from June 2024.", details: "Project details are available in the repository.", tech: ["Software engineering"], highlights: ["Practical implementation"], github: "https://github.com/venkatkollu/OCTANET_JUNE", screenshot: "/screenshots/placeholder-project.png", accent: "violet",
    },
    {
      id: "python-proj", title: "Python Projects", number: "18", category: "PYTHON",
      description: "A collection of Python experiments and practical exercises.", details: "Project details are available in the repository.", tech: ["Python"], highlights: ["Python practice and experiments"], github: "https://github.com/venkatkollu/python-proj", screenshot: "/screenshots/placeholder-project.png", accent: "blue",
    },
    {
      id: "venkat-portfolio", title: "Portfolio", number: "19", category: "WEB PROJECT",
      description: "An earlier portfolio implementation and personal web project.", details: "Project details are available in the repository.", tech: ["Web development"], highlights: ["Personal portfolio"], github: "https://github.com/venkatkollu/venkat_portfolio", screenshot: "/screenshots/placeholder-project.png", accent: "teal",
    },
  ],
  linkedinPosts: [
    { id: "linkedin-draft-1", title: "LinkedIn Post Title", snippet: "Click to read on LinkedIn", topic: "BUILDING WITH AI", url: "https://linkedin.com/in/kolluvenkat", draft: true },
    { id: "linkedin-draft-2", title: "LinkedIn Post Title", snippet: "Click to read on LinkedIn", topic: "LEARNING IN PUBLIC", url: "https://linkedin.com/in/kolluvenkat", draft: true },
    { id: "linkedin-draft-3", title: "LinkedIn Post Title", snippet: "Click to read on LinkedIn", topic: "ENGINEERING NOTES", url: "https://linkedin.com/in/kolluvenkat", draft: true },
  ],
};
