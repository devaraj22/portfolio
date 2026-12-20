import { getPortfolio } from "@/lib/getPortfolio";
import { buildHomeJsonLd, safeJsonLd } from "@/lib/structuredData";
import { Navbar } from "@/components/Navbar";
import { Hero } from "@/components/Hero";
import { About, Stats, Journey, EducationSection, Skills, Achievements, Research, Faq, Contact, Footer } from "@/components/Sections";
import { ProjectArena } from "@/components/ProjectArena";
import { GithubRepos } from "@/components/GithubRepos";

export default async function Home() {
  const d = await getPortfolio();
  const jsonLd = buildHomeJsonLd(d);

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: safeJsonLd(jsonLd) }}
      />
      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-50 focus:rounded-full focus:bg-black focus:px-4 focus:py-2 focus:text-xs focus:font-semibold focus:text-white"
      >
        Skip to content
      </a>
      <Navbar d={d} />
      <main id="main-content">
        <div id="top" />
        <Hero d={d} />
        <About d={d} />
        <Stats d={d} />
        <ProjectArena projects={d.projects} />
        {process.env.NEXT_PUBLIC_ENABLE_GITHUB_SYNC === "true" && (
          <GithubRepos user={d.github.username} />
        )}
        <Journey d={d} />
        <EducationSection d={d} />
        <Skills d={d} />
        <Achievements d={d} />
        <Research d={d} />
        <Faq d={d} />
        <Contact d={d} />
      </main>
      <Footer d={d} />
    </>
  );
}
