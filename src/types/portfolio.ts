export interface SocialLink { label: string; url: string; icon: "github" | "linkedin" | "mail" | "phone" }
export interface PersonalInfo { name: string; role: string; location: string; email: string; phone?: string; resumeUrl: string; accentColor: string; siteUrl: string }
export interface Hero { eyebrow: string; headline: string; description: string; rotatingPhrases: string[]; availableFor: string[] }
export interface Education { school: string; location: string; degree: string; cgpa?: string; start: string; end: string; status: string }
export interface Experience { title: string; organization: string; type: string; location?: string; startDate: string; endDate?: string; description: string; highlights?: string[]; technologies?: string[] }
export interface SkillItem { name: string; kind?: "technology" | "concept"; level?: string; years?: number; description?: string }
export interface SkillCategory { title: string; items: SkillItem[] }
export interface Project { id: string; title: string; subtitle?: string; category: string[]; status: string; date?: string; description: string; longDescription?: string; problem?: string; solution?: string; technologies: string[]; features?: string[]; architecture?: string[]; impact?: string; image?: string; github?: string; demo?: string; featured?: boolean }
export interface Achievement { title: string; organization: string; date: string; description: string; type: string }
export interface Certification { name: string; issuer: string; date?: string; url?: string }
export interface ResearchItem { title: string; venue?: string; date?: string; description: string }
export interface FaqItem { question: string; answer: string }
export interface PortfolioData {
  lastUpdated: string;
  personal: PersonalInfo; hero: Hero; about: { heading: string; paragraphs: string[] };
  education: Education[]; experience: Experience[]; skills: SkillCategory[]; projects: Project[];
  achievements: Achievement[]; certifications: Certification[]; research: { interests: string[]; items: ResearchItem[] };
  faq: FaqItem[];
  socialLinks: SocialLink[]; contact: { heading: string; subtext: string }; github: { username: string; featuredRepos: string[] };
}
