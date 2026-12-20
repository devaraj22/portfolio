import type { PortfolioData } from "@/types/portfolio";
// SINGLE SOURCE OF TRUTH. Edit here; the UI re-renders automatically.
// Swap for an API/CMS later via src/lib/getPortfolio.ts.
export const portfolioData: PortfolioData = {
  personal: {
    name: "Devaraj M",
    role: "AI & Data Science Undergraduate",
    location: "Dindigul, Tamil Nadu, India",
    email: "devarajmari217@gmail.com",
    phone: "+91 90257 35850",
    resumeUrl: "/resume/Devaraj_M_Resume.pdf",
    accentColor: "#ff6b00",
    siteUrl: process.env.NEXT_PUBLIC_SITE_URL ?? "http://localhost:3000",
  },
  hero: {
    eyebrow: "AI / ML ENGINEER & DATA SCIENCE",
    headline: "Building production-minded AI systems across agentic RAG, NLP, computer vision, and full-stack web applications.",
    description: "AI & Data Science undergraduate and former AI/ML Engineer Intern at AmperePro Engineers India Pvt. Ltd., building intelligent systems with Python, LangGraph, FastAPI, and React.",
    rotatingPhrases: ["Agentic RAG", "Generative AI", "LangGraph Workflows", "NLP & Whisper", "Computer Vision", "AI Engineering"],
    availableFor: ["AI/ML Internships", "AI Engineering Roles", "Software Engineering"],
  },
  about: {
    heading: "About",
    paragraphs: [
      "AI & Data Science undergraduate (2023–2027) and former AI/ML Engineer Intern at AmperePro Engineers India Pvt. Ltd., experienced in building end-to-end intelligent systems—from OCR-based prescription digitization that reduced manual entry time by 70% to self-correcting hybrid RAG assistants using LangGraph, LlamaIndex, and ChromaDB.",
      "Focused on applying Python, Generative AI, NLP, Computer Vision, and full-stack engineering (FastAPI, React, TypeScript) to practical software and automation problems, reinforced through competitive hackathons and a research paper presentation on LLMs in healthcare automation.",
    ],
  },
  education: [
    {
      school: "SSM Institute of Engineering and Technology",
      location: "Dindigul, Tamil Nadu",
      degree: "B.Tech in Artificial Intelligence & Data Science",
      cgpa: "7.4 / 10",
      start: "2023",
      end: "2027",
      status: "Pursuing",
    },
  ],
  experience: [
    {
      title: "AI/ML Engineer Intern",
      organization: "AmperePro Engineers India Pvt. Ltd.",
      type: "Internship",
      location: "Bengaluru, Karnataka",
      startDate: "10 July 2026",
      endDate: "10 October 2026",
      description: "Completed a 3-month internship contributing to AI-driven engineering software, model integration, and workflow automation.",
      highlights: [
        "Contributed to AI-driven and engineering-focused software projects, integrating AI/ML models into application workflows.",
        "Worked on engineering calculations, technical specifications, and database migrations across project deliverables.",
        "Built intelligent automation solutions to streamline recurring technical and operational processes.",
      ],
      technologies: ["AI/ML Integration", "Software Development", "Database Migrations", "Technical Specifications", "Intelligent Automation"],
    },
  ],
  skills: [
    { title: "Languages", items: [{ name: "Python" }, { name: "TypeScript" }, { name: "HTML" }, { name: "CSS" }] },
    { title: "Generative AI & RAG", items: [{ name: "LLMs" }, { name: "Agentic RAG" }, { name: "LangGraph" }, { name: "LangChain" }, { name: "LlamaIndex" }, { name: "ChromaDB" }, { name: "Prompt Engineering" }, { name: "Ollama" }, { name: "Groq Cloud API" }] },
    { title: "Frameworks & Libraries", items: [{ name: "FastAPI" }, { name: "React" }, { name: "Streamlit" }, { name: "Pandas" }, { name: "NumPy" }, { name: "Matplotlib" }] },
    { title: "AI / ML Domains", items: [{ name: "NLP" }, { name: "Computer Vision" }, { name: "OCR" }, { name: "Whisper ASR" }, { name: "REST APIs" }] },
    { title: "Engineering & Tools", items: [{ name: "Git" }, { name: "GitHub" }, { name: "API Integration" }, { name: "Database Migrations" }, { name: "Jupyter Notebook" }, { name: "Google Colab" }, { name: "VS Code" }] },
  ],
  projects: [
    {
      id: "agentic-rag",
      title: "Agentic Hybrid RAG Research Assistant",
      subtitle: "Generative AI / Multi-Engine Agentic RAG",
      category: ["GenAI", "RAG", "AI/ML"],
      status: "Completed",
      featured: true,
      description: "A multi-engine agentic RAG assistant using LangGraph to route queries across local PDFs and live web search with evidence grading and self-correcting retries.",
      longDescription: "An end-to-end hybrid research assistant orchestrated with a cyclic LangGraph state graph. It dynamically classifies queries into PDF_ONLY, WEB_ONLY, or HYBRID retrieval modes, pairs LlamaIndex indexing and persistent ChromaDB storage with Tavily live web search, scores evidence relevance (0.0–1.0), and autonomously reformulates weak queries before synthesizing cited answers.",
      technologies: ["Python", "LangGraph", "LlamaIndex", "ChromaDB", "Groq Cloud API", "Ollama", "Tavily", "Streamlit"],
      features: [
        "Dynamic query routing across PDF_ONLY, WEB_ONLY, and HYBRID modes",
        "Dual-engine LLM inference via Groq Cloud API and local Ollama",
        "Persistent ChromaDB vector store with LlamaIndex PDF indexing",
        "Automated evidence grading (0.0–1.0) with up to 2 self-correcting retries",
        "Transparent source citations with page numbers and web URLs",
        "Streamlit interface displaying routing and evidence telemetry",
      ],
      architecture: ["Classify Query", "PDF / Web Retrieval", "Merge Evidence", "Grade (0.0–1.0)", "Retry or Generate with Citations"],
      github: "https://github.com/devaraj22/agentic_rag",
    },
    {
      id: "transcribe-pro",
      title: "Transcribe-Pro",
      subtitle: "AI Meeting Transcription & Analysis System",
      category: ["AI/ML", "NLP", "Web"],
      status: "Completed",
      featured: true,
      description: "A full-stack web application that converts audio and video recordings into structured transcripts using Whisper-based speech recognition.",
      longDescription: "React + TypeScript frontend integrated with a FastAPI backend running Whisper-based speech-to-text, followed by transcript processing pipelines and AI-assisted meeting analysis workflows.",
      technologies: ["React", "TypeScript", "FastAPI", "Python", "Whisper", "REST APIs"],
      features: [
        "React + TypeScript web interface",
        "FastAPI REST backend and API integration",
        "Whisper-based speech-to-text transcription",
        "Structured transcript processing pipeline",
        "AI-assisted meeting analysis workflows",
      ],
      architecture: ["Audio/Video Input", "FastAPI REST API", "Whisper ASR", "Transcript Processing", "AI-Assisted Analysis"],
      github: "https://github.com/devaraj22/Transcribe-pro",
    },
  ],
  achievements: [
    {
      title: "Hack A Cure",
      organization: "VIT Chennai",
      date: "October 2025",
      type: "Hackathon",
      description: "Competed in a 24-hour health-tech hackathon and built an AI-driven medical solution applying Computer Vision and NLP.",
    },
    {
      title: "Gen-AI Hackathon",
      organization: "SSMIET",
      date: "September 2025",
      type: "Hackathon",
      description: "Designed and presented a generative AI solution for a real-time problem statement under competitive constraints.",
    },
    {
      title: "Paper Presentation — Emerging Trends in AI",
      organization: "SSMIET",
      date: "January 2024",
      type: "Paper Presentation",
      description: "Presented research findings on Large Language Models and their applications in healthcare automation.",
    },
  ],
  certifications: [
    {
      name: "Certificate of Internship — AI/ML Engineer Intern",
      issuer: "AmperePro Engineers India Pvt. Ltd. · Bengaluru, Karnataka",
      date: "10 Oct 2026",
    },
  ],
  research: {
    interests: ["Large Language Models", "Agentic RAG", "Healthcare Automation", "Generative AI", "NLP", "Computer Vision"],
    items: [
      {
        title: "LLMs in Healthcare Automation",
        venue: "Emerging Trends in AI — SSMIET",
        date: "January 2024",
        description: "Paper presentation examining Large Language Models and their practical applications in healthcare automation.",
      },
    ],
  },
  socialLinks: [
    { label: "GitHub", url: "https://github.com/devaraj22", icon: "github" },
    { label: "LinkedIn", url: "https://linkedin.com/in/m-devaraj", icon: "linkedin" },
    { label: "Email", url: "mailto:devarajmari217@gmail.com", icon: "mail" },
  ],
  contact: {
    heading: "Let's build something intelligent",
    subtext: "Open to AI/ML internships, software engineering roles, and applied AI collaborations.",
  },
  github: { username: "devaraj22", featuredRepos: ["agentic_rag"] },
};
