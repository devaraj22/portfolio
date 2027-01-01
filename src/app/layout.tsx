import type { Metadata, Viewport } from "next";
import { Inter, JetBrains_Mono } from "next/font/google";
import "./globals.css";
import { portfolioData as d } from "@/data/portfolio";
import { Providers } from "@/components/Providers";

const sans = Inter({ subsets: ["latin"], variable: "--f-sans", display: "swap" });
const mono = JetBrains_Mono({ subsets: ["latin"], variable: "--f-mono", display: "swap" });

const defaultTitle = `${d.personal.name} — AI Engineer Portfolio`;
const description =
  "Devaraj M — AI Engineer Portfolio. Former AI/ML Engineer Intern (AmperePro) & B.Tech AI & Data Science student building Agentic RAG, NLP, CV, FastAPI & React.";

export const viewport: Viewport = {
  themeColor: d.personal.accentColor,
  width: "device-width",
  initialScale: 1,
};

export const metadata: Metadata = {
  metadataBase: new URL(d.personal.siteUrl),
  title: {
    default: defaultTitle,
    template: `%s | ${d.personal.name}`,
  },
  description,
  applicationName: `${d.personal.name} — AI Engineer Portfolio`,
  authors: [{ name: d.personal.name, url: d.personal.siteUrl }],
  creator: d.personal.name,
  publisher: d.personal.name,
  category: "technology",
  referrer: "origin-when-cross-origin",
  keywords: [
    "Devaraj M",
    "devaraj22",
    "AI & Data Science",
    "AI/ML Engineer Intern",
    "AmperePro Engineers India Pvt. Ltd.",
    "Agentic RAG",
    "LangGraph",
    "LlamaIndex",
    "ChromaDB",
    "LangChain",
    "Generative AI",
    "NLP",
    "Computer Vision",
    "OCR",
    "Whisper",
    "FastAPI",
    "React",
    "TypeScript",
    "Python",
    "SSM Institute of Engineering and Technology",
    "Dindigul",
    "Tamil Nadu",
    "India",
  ],
  alternates: {
    canonical: "/",
    types: {
      "text/plain": [
        { url: "/llms.txt", title: "LLMs.txt profile summary" },
        { url: "/llms-full.txt", title: "LLMs-full.txt detailed portfolio corpus" },
      ],
    },
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-image-preview": "large",
      "max-snippet": -1,
      "max-video-preview": -1,
    },
  },
  openGraph: {
    type: "profile",
    firstName: "Devaraj",
    lastName: "M",
    username: d.github.username,
    locale: "en_IN",
    siteName: d.personal.name,
    title: defaultTitle,
    description,
    url: d.personal.siteUrl,
    images: [{ url: "/og-image.png", width: 1200, height: 630, alt: `${d.personal.name} — AI Engineer Portfolio` }],
  },
  twitter: {
    card: "summary_large_image",
    title: defaultTitle,
    description,
    images: ["/og-image.png"],
  },
  icons: {
    icon: [{ url: "/icon.png?v=2", sizes: "512x512", type: "image/png" }],
    shortcut: ["/icon.png?v=2"],
    apple: [{ url: "/apple-icon.png?v=2", sizes: "180x180", type: "image/png" }],
  },
  ...(process.env.NEXT_PUBLIC_GOOGLE_SITE_VERIFICATION
    ? { verification: { google: process.env.NEXT_PUBLIC_GOOGLE_SITE_VERIFICATION } }
    : {}),
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html
      lang="en-IN"
      suppressHydrationWarning
      className={`${sans.variable} ${mono.variable}`}
      style={{ ["--accent" as string]: d.personal.accentColor }}
    >
      <body>
        <Providers>{children}</Providers>
      </body>
    </html>
  );
}
