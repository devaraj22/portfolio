import { describe, expect, it } from "vitest";
import { portfolioData } from "@/data/portfolio";
import { buildHomeJsonLd, buildProjectPageJsonLd, safeJsonLd } from "@/lib/structuredData";

type GraphNode = Record<string, unknown>;

describe("structuredData helpers", () => {
  it("escapes '<' characters in safeJsonLd to prevent script injection", () => {
    const output = safeJsonLd({ bio: "</script><script>alert(1)</script>" });
    expect(output).not.toContain("</script>");
    expect(output).toContain("\\u003c/script>");
    expect(JSON.parse(output)).toEqual({ bio: "</script><script>alert(1)</script>" });
  });

  it("builds a valid home JSON-LD @graph with ISO 8601 dates and mirrored FAQ", () => {
    const jsonLd = buildHomeJsonLd(portfolioData);
    expect(jsonLd["@context"]).toBe("https://schema.org");

    const graph = jsonLd["@graph"] as GraphNode[];
    const types = graph.map((node) => node["@type"]);
    expect(types).toEqual(
      expect.arrayContaining(["Person", "WebSite", "ProfilePage", "ItemList", "CreativeWork", "FAQPage"])
    );

    const person = graph.find((node) => node["@type"] === "Person")!;
    expect(person).not.toHaveProperty("worksFor");
    expect(person.sameAs).toEqual(["https://github.com/devaraj22", "https://linkedin.com/in/m-devaraj"]);
    const images = person.image as GraphNode[];
    expect(images).toHaveLength(2);
    expect(images[0].url).toContain("/images/devaraj-hero.jpg");
    expect(images[1].url).toContain("/images/devaraj.jpg");

    const credentials = person.hasCredential as GraphNode[];
    expect(credentials[0]?.dateCreated).toBe("2026-10-10");

    const profilePage = graph.find((node) => node["@type"] === "ProfilePage")!;
    const webSite = graph.find((node) => node["@type"] === "WebSite")!;
    expect(webSite.name).toBe("Devaraj M — AI Engineer Portfolio");
    expect((profilePage.primaryImageOfPage as GraphNode).url).toContain("/images/devaraj-hero.jpg");
    const isoDateTimePattern = /^\d{4}-\d{2}-\d{2}T\d{2}:\d{2}:\d{2}(Z|[+-]\d{2}:\d{2})$/;
    expect(profilePage.dateModified).toMatch(isoDateTimePattern);
    expect(webSite.dateModified).toMatch(isoDateTimePattern);

    const creativeWork = graph.find((node) => node["@type"] === "CreativeWork")!;
    expect(creativeWork.datePublished).toBe("2024-01");

    const faqPage = graph.find((node) => node["@type"] === "FAQPage")!;
    const questions = faqPage.mainEntity as GraphNode[];
    expect(questions).toHaveLength(portfolioData.faq.length);
    questions.forEach((question, index) => {
      expect(question.name).toBe(portfolioData.faq[index].question);
      expect((question.acceptedAnswer as GraphNode).text).toBe(portfolioData.faq[index].answer);
    });
  });

  it("builds valid WebPage, BreadcrumbList, SoftwareSourceCode, and Person nodes for project pages", () => {
    const project = portfolioData.projects[0];
    const jsonLd = buildProjectPageJsonLd(portfolioData, project);
    const graph = jsonLd["@graph"] as GraphNode[];

    const webPage = graph.find((node) => node["@type"] === "WebPage")!;
    expect(webPage["@id"]).toBe(`${portfolioData.personal.siteUrl}/projects/${project.id}#webpage`);
    expect(webPage.isPartOf).toEqual({ "@id": `${portfolioData.personal.siteUrl}#website` });
    expect(webPage.mainEntity).toEqual({ "@id": `${portfolioData.personal.siteUrl}/projects/${project.id}#software` });
    expect(webPage.primaryImageOfPage).toBe(`${portfolioData.personal.siteUrl}/og-image.png`);
    expect(webPage.dateModified).toMatch(/^\d{4}-\d{2}-\d{2}T\d{2}:\d{2}:\d{2}(Z|[+-]\d{2}:\d{2})$/);

    const breadcrumb = graph.find((node) => node["@type"] === "BreadcrumbList")!;
    const items = breadcrumb.itemListElement as GraphNode[];
    expect(items).toHaveLength(3);
    expect(items[2].name).toBe(project.title);

    const software = graph.find((node) => node["@type"] === "SoftwareSourceCode")!;
    expect(software.codeRepository).toBe(project.github);

    const person = graph.find((node) => node["@type"] === "Person")!;
    expect(person.sameAs).toEqual(["https://github.com/devaraj22", "https://linkedin.com/in/m-devaraj"]);
  });

  it("counts only concrete technologies (21) while preserving all skill entries (31)", () => {
    const allSkills = new Set(portfolioData.skills.flatMap((c) => c.items.map((i) => i.name)));
    const technologies = new Set(
      portfolioData.skills.flatMap((c) => c.items.filter((i) => i.kind !== "concept").map((i) => i.name))
    );
    expect(allSkills.size).toBe(31);
    expect(technologies.size).toBe(21);
  });
});
