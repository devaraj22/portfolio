import type { PortfolioData, Project } from "@/types/portfolio";

export function safeJsonLd(data: unknown): string {
  return JSON.stringify(data).replace(/</g, "\\u003c");
}

export function buildHomeJsonLd(d: PortfolioData) {
  const siteUrl = d.personal.siteUrl;
  const personId = `${siteUrl}#person`;
  const websiteId = `${siteUrl}#website`;
  const profileId = `${siteUrl}#profilepage`;
  const faqId = `${siteUrl}#faq`;
  const sameAs = d.socialLinks.filter((s) => s.url.startsWith("http")).map((s) => s.url);
  const knowsAbout = Array.from(
    new Set([
      ...d.research.interests,
      ...d.skills.flatMap((category) => category.items.map((item) => item.name)),
    ])
  );

  const education = d.education[0];
  const internship = d.experience[0];

  const graph: Record<string, unknown>[] = [
    {
      "@type": "Person",
      "@id": personId,
      name: d.personal.name,
      alternateName: d.github.username,
      jobTitle: "AI & Data Science Undergraduate · AI/ML Engineering",
      description: d.hero.description,
      url: siteUrl,
      email: `mailto:${d.personal.email}`,
      ...(d.personal.phone ? { telephone: d.personal.phone } : {}),
      image: `${siteUrl}/og-image.png`,
      address: {
        "@type": "PostalAddress",
        addressLocality: "Dindigul",
        addressRegion: "Tamil Nadu",
        addressCountry: "IN",
      },
      sameAs,
      ...(education
        ? {
            alumniOf: {
              "@type": "EducationalOrganization",
              name: education.school,
              address: {
                "@type": "PostalAddress",
                addressLocality: "Dindigul",
                addressRegion: "Tamil Nadu",
                addressCountry: "IN",
              },
            },
          }
        : {}),
      hasCredential: [
        ...d.certifications.map((c) => ({
          "@type": "EducationalOccupationalCredential",
          name: c.name,
          credentialCategory: "certificate",
          recognizedBy: {
            "@type": "Organization",
            name: c.issuer.split(" · ")[0],
          },
          ...(c.date ? { dateCreated: c.date } : {}),
        })),
        ...(education
          ? [
              {
                "@type": "EducationalOccupationalCredential",
                name: `${education.degree} (${education.start}–${education.end}, ${education.status})`,
                credentialCategory: "degree",
                recognizedBy: {
                  "@type": "EducationalOrganization",
                  name: education.school,
                },
              },
            ]
          : []),
      ],
      ...(internship
        ? {
            hasOccupation: {
              "@type": "Occupation",
              name: internship.title,
              description: `Former ${internship.title} at ${internship.organization} (${internship.startDate} – ${internship.endDate ?? "Present"}, ${internship.location ?? "India"}). ${internship.description}`,
              occupationLocation: {
                "@type": "City",
                name: internship.location ?? "Bengaluru, Karnataka",
              },
            },
          }
        : {}),
      knowsAbout,
      knowsLanguage: ["en", "ta"],
    },
    {
      "@type": "WebSite",
      "@id": websiteId,
      url: siteUrl,
      name: `${d.personal.name} Portfolio`,
      description: d.hero.description,
      inLanguage: "en-IN",
      publisher: { "@id": personId },
      dateModified: d.lastUpdated,
    },
    {
      "@type": "ProfilePage",
      "@id": profileId,
      url: siteUrl,
      name: `${d.personal.name} | AI & Data Science Developer`,
      description: d.hero.description,
      inLanguage: "en-IN",
      isPartOf: { "@id": websiteId },
      mainEntity: { "@id": personId },
      about: { "@id": personId },
      dateModified: d.lastUpdated,
      primaryImageOfPage: `${siteUrl}/og-image.png`,
    },
    {
      "@type": "ItemList",
      "@id": `${siteUrl}#projects`,
      name: `${d.personal.name} — Featured AI & Software Projects`,
      itemListElement: d.projects.map((p, index) => ({
        "@type": "ListItem",
        position: index + 1,
        url: `${siteUrl}/projects/${p.id}`,
        item: buildProjectNode(p, siteUrl, personId),
      })),
    },
    ...d.research.items.map((r) => ({
      "@type": "CreativeWork",
      additionalType: "https://schema.org/PresentationDigitalDocument",
      name: r.title,
      description: r.description,
      author: { "@id": personId },
      ...(r.venue ? { publisher: { "@type": "Organization", name: r.venue } } : {}),
      ...(r.date ? { datePublished: r.date } : {}),
    })),
    {
      "@type": "FAQPage",
      "@id": faqId,
      mainEntity: d.faq.map((item) => ({
        "@type": "Question",
        name: item.question,
        acceptedAnswer: {
          "@type": "Answer",
          text: item.answer,
        },
      })),
    },
  ];

  return {
    "@context": "https://schema.org",
    "@graph": graph,
  };
}

function buildProjectNode(project: Project, siteUrl: string, personId: string) {
  return {
    "@type": "SoftwareSourceCode",
    "@id": `${siteUrl}/projects/${project.id}#software`,
    name: project.title,
    alternateName: project.subtitle,
    description: project.longDescription ?? project.description,
    url: `${siteUrl}/projects/${project.id}`,
    author: { "@id": personId },
    programmingLanguage: project.technologies,
    keywords: [...project.category, ...project.technologies].join(", "),
    ...(project.github ? { codeRepository: project.github } : {}),
    ...(project.demo ? { targetProduct: { "@type": "SoftwareApplication", url: project.demo, name: project.title } } : {}),
  };
}

export function buildProjectPageJsonLd(d: PortfolioData, project: Project) {
  const siteUrl = d.personal.siteUrl;
  const personId = `${siteUrl}#person`;
  return {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "BreadcrumbList",
        itemListElement: [
          { "@type": "ListItem", position: 1, name: "Home", item: siteUrl },
          { "@type": "ListItem", position: 2, name: "Projects", item: `${siteUrl}/#projects` },
          { "@type": "ListItem", position: 3, name: project.title, item: `${siteUrl}/projects/${project.id}` },
        ],
      },
      buildProjectNode(project, siteUrl, personId),
      {
        "@type": "Person",
        "@id": personId,
        name: d.personal.name,
        url: siteUrl,
        sameAs: d.socialLinks.filter((s) => s.url.startsWith("http")).map((s) => s.url),
      },
    ],
  };
}
