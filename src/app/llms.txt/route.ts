import { getPortfolio } from "@/lib/getPortfolio";

export const dynamic = "force-static";

export async function GET() {
  const d = await getPortfolio();
  const siteUrl = d.personal.siteUrl;
  const internship = d.experience[0];
  const education = d.education[0];

  const lines: string[] = [
    `# ${d.personal.name}`,
    "",
    `> ${d.hero.description}`,
    "",
    `- Role: ${d.personal.role}`,
    `- Location: ${d.personal.location}`,
    ...(education ? [`- Education: ${education.degree}, ${education.school} (${education.start}–${education.end}, CGPA ${education.cgpa})`] : []),
    ...(internship ? [`- Experience: ${internship.title} at ${internship.organization} (${internship.startDate} – ${internship.endDate ?? "Present"}, ${internship.location})`] : []),
    `- Email: ${d.personal.email}`,
    `- Last updated: ${d.lastUpdated}`,
    "",
    "## Primary Links",
    "",
    `- [Portfolio Home](${siteUrl}/): Full profile, experience, skills, achievements, research, and FAQ.`,
    `- [Resume PDF](${siteUrl}${d.personal.resumeUrl}): One-page ATS-friendly resume of ${d.personal.name}.`,
    `- [Full AI Context](${siteUrl}/llms-full.txt): Expanded factual profile including project architectures and FAQs.`,
    ...d.socialLinks.filter((s) => s.url.startsWith("http")).map((s) => `- [${s.label}](${s.url})`),
    "",
    "## Featured Projects",
    "",
    ...d.projects.map(
      (p) =>
        `- [${p.title}](${siteUrl}/projects/${p.id}): ${p.description}${p.github ? ` (GitHub: ${p.github})` : ""}`
    ),
    "",
    "## Key Focus Areas",
    "",
    `- ${d.research.interests.join(", ")}`,
    "",
  ];

  return new Response(lines.join("\n"), {
    headers: {
      "Content-Type": "text/plain; charset=utf-8",
      "Cache-Control": "public, max-age=3600, stale-while-revalidate=86400",
    },
  });
}
