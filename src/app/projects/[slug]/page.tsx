import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, ArrowRight, ExternalLink, Github } from "lucide-react";
import { getPortfolio } from "@/lib/getPortfolio";
import { buildProjectPageJsonLd, safeJsonLd } from "@/lib/structuredData";
import { Footer } from "@/components/Sections";

export async function generateStaticParams() {
  const d = await getPortfolio();
  return d.projects.map((p) => ({ slug: p.id }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const d = await getPortfolio();
  const project = d.projects.find((p) => p.id === slug);
  if (!project) return {};

  const title = `${project.title} — Case Study`;
  const description = project.description;
  const canonicalPath = `/projects/${project.id}`;

  return {
    title,
    description,
    keywords: [project.title, d.personal.name, ...project.category, ...project.technologies],
    alternates: { canonical: canonicalPath },
    openGraph: {
      type: "article",
      title: `${project.title} | ${d.personal.name}`,
      description,
      url: `${d.personal.siteUrl}${canonicalPath}`,
      siteName: d.personal.name,
      locale: "en_IN",
      images: [{ url: "/og-image.png", width: 1200, height: 630, alt: `${project.title} — ${d.personal.name}` }],
    },
    twitter: {
      card: "summary_large_image",
      title: `${project.title} | ${d.personal.name}`,
      description,
      images: ["/og-image.png"],
    },
  };
}

export default async function ProjectPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const d = await getPortfolio();
  const project = d.projects.find((p) => p.id === slug);
  if (!project) notFound();

  const otherProjects = d.projects.filter((p) => p.id !== project.id);
  const jsonLd = buildProjectPageJsonLd(d, project);

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: safeJsonLd(jsonLd) }}
      />
      <header className="sticky top-3 z-40 mx-auto w-[calc(100%-1.5rem)] max-w-5xl rounded-full border border-line bg-bg/90 shadow-sm backdrop-blur">
        <nav aria-label="Project navigation" className="flex h-14 items-center justify-between px-5 md:px-7">
          <Link href="/" aria-label={`${d.personal.name} — Home`} className="group flex items-center rounded-full">
            <Image
              src="/images/devaraj-avatar.jpg"
              alt={d.personal.name}
              width={36}
              height={36}
              priority
              className="h-9 w-9 rounded-full border border-line bg-white object-cover object-top ring-2 ring-black/10 transition-all duration-200 group-hover:scale-105 group-hover:ring-accent"
            />
          </Link>
          <Link href="/#projects" className="inline-flex items-center gap-2 font-mono text-[11px] uppercase tracking-[.16em] text-mute hover:text-fg">
            <ArrowLeft className="h-3.5 w-3.5" /> Back to portfolio
          </Link>
        </nav>
      </header>

      <main className="mx-auto max-w-5xl px-6 py-16 md:px-10 md:py-24">
        <nav aria-label="Breadcrumb" className="mb-8 font-mono text-[11px] uppercase tracking-[.16em] text-mute">
          <ol className="flex flex-wrap items-center gap-2">
            <li><Link href="/" className="hover:text-accent">Home</Link></li>
            <li aria-hidden>/</li>
            <li><Link href="/#projects" className="hover:text-accent">Projects</Link></li>
            <li aria-hidden>/</li>
            <li className="text-fg" aria-current="page">{project.title}</li>
          </ol>
        </nav>

        <div className="flex flex-wrap gap-2">
          {project.category.map((c) => (
            <span key={c} className="tag text-accent">[{c.toUpperCase()}]</span>
          ))}
          <span className="tag">{project.status}</span>
        </div>

        <h1 className="mt-5 text-4xl font-medium tracking-tighter md:text-6xl">
          {project.title}
        </h1>
        {project.subtitle && (
          <p className="mt-3 text-lg text-accent md:text-xl">{project.subtitle}</p>
        )}
        <p className="mt-6 max-w-3xl text-lg leading-relaxed text-mute">
          {project.longDescription ?? project.description}
        </p>

        <div className="mt-8 flex flex-wrap gap-3">
          {project.github && (
            <a className="btn btn-primary" href={project.github} target="_blank" rel="noopener noreferrer">
              <Github className="h-4 w-4" /> View Source on GitHub
            </a>
          )}
          {project.demo && (
            <a className="btn" href={project.demo} target="_blank" rel="noopener noreferrer">
              <ExternalLink className="h-4 w-4" /> Live Demo
            </a>
          )}
          <a className="btn" href={d.personal.resumeUrl} download>
            Resume PDF
          </a>
        </div>

        {project.architecture && project.architecture.length > 0 && (
          <section className="card mt-12 p-6 md:p-8">
            <h2 className="font-mono text-xs uppercase tracking-[.22em] text-accent">Architecture Pipeline</h2>
            <ol className="mt-4 flex flex-wrap items-center gap-2 font-mono text-sm">
              {project.architecture.map((step, index) => (
                <li key={step} className="flex items-center gap-2">
                  <span className="rounded-xl border border-line bg-bg px-3 py-1.5">{step}</span>
                  {index < project.architecture!.length - 1 && (
                    <ArrowRight className="h-3.5 w-3.5 text-accent" aria-hidden />
                  )}
                </li>
              ))}
            </ol>
          </section>
        )}

        <div className="mt-8 grid gap-6 md:grid-cols-2">
          {project.features && project.features.length > 0 && (
            <section className="card p-6 md:p-8">
              <h2 className="font-mono text-xs uppercase tracking-[.22em] text-accent">Key Capabilities</h2>
              <ul className="mt-4 list-disc space-y-2 pl-5 text-mute">
                {project.features.map((f) => (
                  <li key={f}>{f}</li>
                ))}
              </ul>
            </section>
          )}

          <section className="card p-6 md:p-8">
            <h2 className="font-mono text-xs uppercase tracking-[.22em] text-accent">Technology Stack</h2>
            <ul className="mt-4 flex flex-wrap gap-2">
              {project.technologies.map((tech) => (
                <li key={tech} className="rounded-lg border border-line px-3 py-1.5 text-sm">
                  {tech}
                </li>
              ))}
            </ul>
            <p className="mt-6 text-sm text-mute">
              Built by <Link href="/" className="font-medium text-fg underline underline-offset-4 hover:text-accent">{d.personal.name}</Link> ({d.personal.role}).
            </p>
          </section>
        </div>

        {otherProjects.length > 0 && (
          <section className="mt-14 border-t border-line pt-10">
            <h2 className="font-mono text-xs uppercase tracking-[.22em] text-accent">More Projects</h2>
            <div className="mt-4 grid gap-4 md:grid-cols-2">
              {otherProjects.map((other) => (
                <Link key={other.id} href={`/projects/${other.id}`} className="card block p-6">
                  <p className="font-mono text-[10px] uppercase tracking-[.2em] text-mute">{other.category.join(" · ")}</p>
                  <h3 className="mt-2 text-xl font-medium">{other.title}</h3>
                  <p className="mt-2 text-sm text-mute">{other.description}</p>
                </Link>
              ))}
            </div>
          </section>
        )}
      </main>
      <Footer d={d} />
    </>
  );
}
