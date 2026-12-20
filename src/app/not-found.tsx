import Link from "next/link";
import { portfolioData as d } from "@/data/portfolio";

export default function NotFound() {
  return (
    <main className="mx-auto flex min-h-screen max-w-3xl flex-col items-start justify-center px-6 py-20">
      <p className="font-mono text-xs uppercase tracking-[.28em] text-accent">— 404 Not Found</p>
      <h1 className="mt-4 text-5xl font-medium tracking-tighter md:text-6xl">
        Page not found
      </h1>
      <p className="mt-4 max-w-xl text-lg text-mute">
        The page you requested does not exist on {d.personal.name}&apos;s portfolio. Explore the home page or jump directly to a project case study.
      </p>
      <div className="mt-8 flex flex-wrap gap-3">
        <Link href="/" className="btn btn-primary">Back to Home</Link>
        {d.projects.map((p) => (
          <Link key={p.id} href={`/projects/${p.id}`} className="btn">{p.title}</Link>
        ))}
      </div>
    </main>
  );
}
