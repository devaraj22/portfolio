import type { PortfolioData } from "@/types/portfolio";
// SINGLE SOURCE OF TRUTH. Edit here; the UI re-renders automatically.
// Swap for an API/CMS later via src/lib/getPortfolio.ts.
export const portfolioData: PortfolioData = {
  personal: { name: "Devaraj M", role: "AI & Data Science Undergraduate", location: "Dindigul, Tamil Nadu", email: "devarajmari217@gmail.com", phone: "9025735850", resumeUrl: "/resume/Devaraj_M_Resume.pdf", accentColor: "#ff6b00", siteUrl: process.env.NEXT_PUBLIC_SITE_URL ?? "http://localhost:3000" },
  hero: {
    eyebrow: "AI / ML DEVELOPER",
    headline: "Building intelligent systems with AI, RAG, NLP and modern web technologies.",
    description: "AI & Data Science undergraduate building end-to-end intelligent systems with Python, LangChain, FastAPI and React.",
    rotatingPhrases: ["AI & Data Science", "Generative AI", "RAG Systems", "NLP", "Computer Vision", "AI Application Development"],
    availableFor: ["Internships", "AI Projects", "Software Roles"],
  },
  about: { heading: "About", paragraphs: [
    "AI & Data Science undergraduate skilled in building end-to-end intelligent systems—from OCR-based prescription digitization that reduced manual entry time by 70% to agentic RAG pipelines using LangChain and vector databases.",
    "Working across Python, NLP, Computer Vision, Generative AI, RAG, LangChain and API integration to develop practical AI applications." ] },
  education: [{ school: "SSM Institute of Engineering and Technology", location: "Dindigul, Tamil Nadu", degree: "B.Tech in Artificial Intelligence & Data Science", cgpa: "7.4", start: "2023", end: "2027", status: "Pursuing" }],
  experience: [], // add verified entries only: { title, organization, type, startDate, description }
  skills: [
    { title: "Languages", items: [{ name: "Python" }, { name: "HTML" }, { name: "CSS" }] },
    { title: "Frameworks & Libraries", items: [{ name: "FastAPI" }, { name: "Pandas" }, { name: "NumPy" }, { name: "Matplotlib" }] },
    { title: "Generative AI", items: [{ name: "Generative AI & LLMs" }, { name: "RAG" }, { name: "Prompt Engineering" }, { name: "LangChain" }, { name: "Vector Databases" }] },
    { title: "AI / ML", items: [{ name: "NLP" }, { name: "Computer Vision" }, { name: "OCR" }, { name: "API Integration" }] },
    { title: "Tools", items: [{ name: "Git" }, { name: "Jupyter Notebook" }, { name: "Google Colab" }, { name: "VS Code" }] },
  ],
  projects: [
    { id: "transcribe-pro", title: "Transcribe-Pro", subtitle: "AI Meeting Transcription & Analysis System", category: ["AI/ML", "NLP", "Web"], status: "Completed", featured: true,
      description: "A web-based application for converting audio/video content into transcripts using AI-based speech recognition.",
      longDescription: "React + TypeScript frontend talking to a FastAPI backend that runs Whisper-based speech-to-text, then processes transcripts for AI-assisted meeting analysis.",
      technologies: ["React", "TypeScript", "FastAPI", "Python", "Whisper", "REST APIs"],
      features: ["React + TypeScript frontend", "FastAPI backend", "REST API integration", "Whisper-based speech-to-text", "Transcript processing", "AI-assisted meeting analysis"],
      github: "https://github.com/devaraj22/Transcribe-pro" },
    { id: "agentic-rag", title: "Agentic RAG System", subtitle: "Generative AI / RAG", category: ["GenAI", "RAG", "AI/ML"], status: "Completed", featured: true,
      description: "An agentic RAG system where an LLM-driven agent plans and executes multi-step retrieval instead of a single-pass search-and-answer flow.",
      technologies: ["Python", "LangChain", "Vector Databases", "LLMs"],
      features: ["Dynamic routing", "Vector database querying", "Search refinement", "Direct answering", "Modular retrieval, reasoning and generation components", "Swappable LLM / vector stores"] /* github: add repo URL when available */ },
  ],
  achievements: [
    { title: "Hack A Cure", organization: "VIT Chennai", date: "October 2025", type: "Hackathon", description: "Competed in a health-tech hackathon and developed an AI-driven medical solution using Computer Vision and NLP within 24 hours." },
    { title: "Gen-AI Hackathon", organization: "SSMIET", date: "September 2025", type: "Hackathon", description: "Built and presented a generative AI solution for a real-time problem statement under competitive constraints." },
    { title: "Paper Presentation — Emerging Trends in AI", organization: "SSMIET", date: "January 2024", type: "Paper Presentation", description: "Presented original research findings on Large Language Models and their applications in healthcare automation." },
  ],
  certifications: [],
  research: { interests: ["Large Language Models", "Healthcare Automation", "Generative AI", "RAG", "NLP", "Computer Vision"],
    items: [{ title: "LLMs in Healthcare Automation", venue: "Emerging Trends in AI — SSMIET", date: "January 2024", description: "Paper presentation on Large Language Models and their applications in healthcare automation." }] },
  socialLinks: [
    { label: "GitHub", url: "https://github.com/devaraj22", icon: "github" },
    { label: "LinkedIn", url: "https://linkedin.com/in/m-devaraj", icon: "linkedin" },
    { label: "Email", url: "mailto:devarajmari217@gmail.com", icon: "mail" },
  ],
  contact: { heading: "Let's build something intelligent", subtext: "Open to internships, AI projects and software roles." },
  github: { username: "devaraj22", featuredRepos: [] },
};
