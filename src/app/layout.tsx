import type { Metadata } from "next";
import { Inter, JetBrains_Mono } from "next/font/google";
import "./globals.css";
import { portfolioData as d } from "@/data/portfolio";
import { Providers } from "@/components/Providers";
const sans = Inter({ subsets: ["latin"], variable: "--f-sans" });
const mono = JetBrains_Mono({ subsets: ["latin"], variable: "--f-mono" });
const title = `${d.personal.name} | AI & Data Science Developer`;
const description = "AI & Data Science undergraduate building intelligent systems with Generative AI, RAG, NLP, Computer Vision and modern web technologies.";
export const metadata: Metadata = {
  metadataBase: new URL(d.personal.siteUrl), title, description,
  openGraph: { title, description, type: "website", url: d.personal.siteUrl },
  twitter: { card: "summary_large_image", title, description }, icons: { icon: "/icon.svg" },
};
export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" suppressHydrationWarning className={`${sans.variable} ${mono.variable}`} style={{ ["--accent" as string]: d.personal.accentColor }}>
      <body><Providers>{children}</Providers></body>
    </html>
  );
}
