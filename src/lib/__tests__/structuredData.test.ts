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

    const credentials = person.hasCredential as GraphNode[];
    expect(credentials[0]?.dateCreated).toBe("2026-10-10");

    const profilePage = graph.find((node) => node["@type"] === "ProfilePage")!;
    const webSite = graph.find((node) => node["@type"] === "WebSite")!;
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

  it("builds valid BreadcrumbList, SoftwareSourceCode, and Person nodes for project pages", () => {
    const project = portfolioData.projects[0];
    const jsonLd = buildProjectPageJsonLd(portfolioData, project);
    const graph = jsonLd["@graph"] as GraphNode[];

    const breadcrumb = graph.find((node) => node["@type"] === "BreadcrumbList")!;
    const items = breadcrumb.itemListElement as GraphNode[];
    expect(items).toHaveLength(3);
    expect(items[2].name).toBe(project.title);

    const software = graph.find((node) => node["@type"] === "SoftwareSourceCode")!;
    expect(software.codeRepository).toBe(project.github);

    const person = graph.find((node) => node["@type"] === "Person")!;
    expect(person.sameAs).toEqual(["https://github.com/devaraj22", "https://linkedin.com/in/m-devaraj"]);
  });
});
