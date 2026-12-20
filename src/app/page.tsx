import { getPortfolio } from "@/lib/getPortfolio";
import { Navbar } from "@/components/Navbar";
import { Hero } from "@/components/Hero";
import { About, Stats, Journey, EducationSection, Skills, Achievements, Research, Contact, Footer } from "@/components/Sections";
import { ProjectArena } from "@/components/ProjectArena";
import { GithubRepos } from "@/components/GithubRepos";
export default async function Home() {
  const d = await getPortfolio();
  return (<>
    <Navbar d={d} />
    <main id="top">
      <Hero d={d} /><About d={d} /><Stats d={d} />
      <ProjectArena projects={d.projects} />
      {process.env.NEXT_PUBLIC_ENABLE_GITHUB_SYNC === "true" && <GithubRepos user={d.github.username} />}
      <Journey d={d} /><EducationSection d={d} /><Skills d={d} /><Achievements d={d} /><Research d={d} /><Contact d={d} />
    </main>
    <Footer d={d} />
  </>);
}
