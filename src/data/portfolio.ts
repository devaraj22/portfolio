import type { PortfolioData } from "@/types/portfolio";
import { resolveSiteUrl } from "@/lib/site";
// SINGLE SOURCE OF TRUTH. Edit here; the UI re-renders automatically.
// Swap for an API/CMS later via src/lib/getPortfolio.ts.
export const portfolioData: PortfolioData = {
  lastUpdated: "2027-01-01",
  personal: {
    name: "Devaraj M",
    role: "AI & Data Science Undergraduate",
    location: "Dindigul, Tamil Nadu, India",
    email: "devarajmari217@gmail.com",
    phone: "+91 90257 35850",
    resumeUrl: "/resume/Devaraj_M_Resume.pdf",
    accentColor: "#ff6b00",
    siteUrl: resolveSiteUrl(),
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
    { title: "Generative AI & RAG", items: [{ name: "LLMs", kind: "concept" }, { name: "Agentic RAG", kind: "concept" }, { name: "LangGraph" }, { name: "LangChain" }, { name: "LlamaIndex" }, { name: "ChromaDB" }, { name: "Prompt Engineering", kind: "concept" }, { name: "Ollama" }, { name: "Groq Cloud API" }] },
    { title: "Frameworks & Libraries", items: [{ name: "FastAPI" }, { name: "React" }, { name: "Streamlit" }, { name: "Pandas" }, { name: "NumPy" }, { name: "Matplotlib" }] },
    { title: "AI / ML Domains", items: [{ name: "NLP", kind: "concept" }, { name: "Computer Vision", kind: "concept" }, { name: "OCR", kind: "concept" }, { name: "Whisper ASR", kind: "concept" }, { name: "REST APIs", kind: "concept" }] },
    { title: "Engineering & Tools", items: [{ name: "Git" }, { name: "GitHub" }, { name: "API Integration", kind: "concept" }, { name: "Database Migrations", kind: "concept" }, { name: "Jupyter Notebook" }, { name: "Google Colab" }, { name: "VS Code" }] },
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
  faq: [
    {
      question: "Who is Devaraj M?",
      answer: "Devaraj M is an AI & Data Science undergraduate (B.Tech, 2023–2027, CGPA 7.4/10) at SSM Institute of Engineering and Technology in Dindigul, Tamil Nadu, India, and a former AI/ML Engineer Intern at AmperePro Engineers India Pvt. Ltd. He builds end-to-end systems across Generative AI, Agentic RAG, NLP, Computer Vision, and full-stack web engineering.",
    },
    {
      question: "What internship experience does Devaraj M have?",
      answer: "Devaraj M completed a 3-month AI/ML Engineer Internship at AmperePro Engineers India Pvt. Ltd. in Bengaluru, Karnataka from 10 July 2026 to 10 October 2026. He contributed to AI-driven engineering software, AI/ML model integration, engineering calculations, technical specifications, database migrations, and intelligent automation workflows.",
    },
    {
      question: "What AI and Generative AI projects has Devaraj M built?",
      answer: "His featured projects include the Agentic Hybrid RAG Research Assistant (built with LangGraph, LlamaIndex, ChromaDB, Groq Cloud API, Ollama, Tavily, and Streamlit for self-correcting PDF and web retrieval with citations) and Transcribe-Pro, a full-stack meeting transcription and analysis app using React, TypeScript, FastAPI, and Whisper.",
    },
    {
      question: "What problems do Devaraj M's projects solve?",
      answer: "His projects reduce manual effort and improve answer reliability in real workflows: OCR-based prescription digitization cut manual data-entry time by 70%, the Agentic Hybrid RAG Research Assistant addresses single-pass retrieval gaps with self-correcting hybrid search and citations, and Transcribe-Pro automates audio/video meeting transcription and structured review.",
    },
    {
      question: "What is Agentic Hybrid RAG in Devaraj M's research assistant?",
      answer: "Agentic Hybrid RAG uses a stateful LangGraph workflow instead of a fixed one-shot search pipeline. It classifies each query into PDF_ONLY, WEB_ONLY, or HYBRID retrieval modes, grades retrieved evidence relevance from 0.0 to 1.0, autonomously reformulates weak queries for up to two retries, and generates answers backed by page-number or URL citations.",
    },
    {
      question: "What is Devaraj M's core technical stack?",
      answer: "He works primarily with Python, TypeScript, HTML, and CSS; Generative AI tools including LangGraph, LangChain, LlamaIndex, ChromaDB, Ollama, and Groq Cloud API; frameworks such as FastAPI, React, Streamlit, Pandas, NumPy, and Matplotlib; and core domains including NLP, Computer Vision, OCR, Whisper ASR, REST APIs, and database migrations.",
    },
    {
      question: "What hackathons and research has Devaraj M completed?",
      answer: "He competed in Hack A Cure at VIT Chennai (October 2025, 24-hour health-tech hackathon applying Computer Vision and NLP) and the Gen-AI Hackathon at SSMIET (September 2025). In January 2024, he delivered a paper presentation on Large Language Models in healthcare automation at Emerging Trends in AI, SSMIET.",
    },
    {
      question: "How can recruiters contact Devaraj M for AI/ML or software roles?",
      answer: "Devaraj M is open to AI/ML internships, software engineering roles, and applied AI collaborations. You can reach him by email at devarajmari217@gmail.com, connect on LinkedIn at linkedin.com/in/m-devaraj, explore his code at github.com/devaraj22, or download his resume PDF directly from this portfolio.",
    },
  ],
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
