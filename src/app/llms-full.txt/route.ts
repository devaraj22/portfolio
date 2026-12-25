import { getPortfolio } from "@/lib/getPortfolio";

export const dynamic = "force-static";

export async function GET() {
  const d = await getPortfolio();
  const siteUrl = d.personal.siteUrl;

  const sections: string[] = [
    `# ${d.personal.name} — AI Engineer Portfolio (Complete Context)`,
    "",
    `Canonical URL: ${siteUrl}/`,
    `Resume PDF: ${siteUrl}${d.personal.resumeUrl}`,
    `Primary Portrait: ${siteUrl}/images/devaraj-hero.jpg`,
    `Headshot: ${siteUrl}/images/devaraj.jpg`,
    `Social Preview Card: ${siteUrl}/og-image.png`,
    `Last Updated: ${d.lastUpdated}`,
    "",
    "## Identity & Contact",
    "",
    `- Name: ${d.personal.name}`,
    `- Headline: ${d.hero.eyebrow}`,
    `- Role: ${d.personal.role}`,
    `- Location: ${d.personal.location}`,
    `- Email: ${d.personal.email}`,
    ...(d.personal.phone ? [`- Phone: ${d.personal.phone}`] : []),
    ...d.socialLinks.filter((s) => s.url.startsWith("http")).map((s) => `- ${s.label}: ${s.url}`),
    `- Availability: ${d.hero.availableFor.join(", ")}`,
    "",
    "## Summary",
    "",
    ...d.about.paragraphs.flatMap((p) => [p, ""]),
    "## Education",
    "",
    ...d.education.flatMap((e) => [
      `### ${e.school}`,
      `- Degree: ${e.degree}`,
      `- Duration: ${e.start}–${e.end} (${e.status})`,
      `- Location: ${e.location}`,
      ...(e.cgpa ? [`- CGPA: ${e.cgpa}`] : []),
      "",
    ]),
    "## Experience",
    "",
    ...d.experience.flatMap((e) => [
      `### ${e.title} — ${e.organization}`,
      `- Type: ${e.type}`,
      `- Dates: ${e.startDate} – ${e.endDate ?? "Present"}`,
      ...(e.location ? [`- Location: ${e.location}`] : []),
      `- Overview: ${e.description}`,
      ...(e.highlights ? e.highlights.map((h) => `- ${h}`) : []),
      ...(e.technologies ? [`- Areas: ${e.technologies.join(", ")}`] : []),
      "",
    ]),
    "## Projects",
    "",
    ...d.projects.flatMap((p) => [
      `### ${p.title}`,
      `- Case Study URL: ${siteUrl}/projects/${p.id}`,
      ...(p.subtitle ? [`- Subtitle: ${p.subtitle}`] : []),
      `- Status: ${p.status}`,
      `- Categories: ${p.category.join(", ")}`,
      `- Technologies: ${p.technologies.join(", ")}`,
      ...(p.github ? [`- GitHub: ${p.github}`] : []),
      `- Overview: ${p.longDescription ?? p.description}`,
      ...(p.architecture ? [`- Architecture: ${p.architecture.join(" -> ")}`] : []),
      ...(p.features ? ["", "Key features:", ...p.features.map((f) => `- ${f}`)] : []),
      "",
    ]),
    "## Technical Skills",
    "",
    ...d.skills.map((c) => `- **${c.title}:** ${c.items.map((i) => i.name).join(", ")}`),
    "",
    "## Achievements & Hackathons",
    "",
    ...d.achievements.map(
      (a) => `- **${a.title}** (${a.type}, ${a.organization}, ${a.date}): ${a.description}`
    ),
    "",
    "## Research & Paper Presentations",
    "",
    `- Interests: ${d.research.interests.join(", ")}`,
    ...d.research.items.map(
      (r) => `- **${r.title}** (${r.venue ?? "Conference"}, ${r.date ?? ""}): ${r.description}`
    ),
    "",
    "## Certifications",
    "",
    ...d.certifications.map(
      (c) => `- **${c.name}** — ${c.issuer}${c.date ? ` (${c.date})` : ""}`
    ),
    "",
    "## Frequently Asked Questions",
    "",
    ...d.faq.flatMap((item) => [`### ${item.question}`, item.answer, ""]),
  ];

  return new Response(sections.join("\n"), {
    headers: {
      "Content-Type": "text/plain; charset=utf-8",
      "Cache-Control": "public, max-age=3600, stale-while-revalidate=86400",
    },
  });
}
