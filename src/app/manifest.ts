import type { MetadataRoute } from "next";
import { portfolioData as d } from "@/data/portfolio";

export default function manifest(): MetadataRoute.Manifest {
  return {
    name: `${d.personal.name} | AI & Data Science Developer`,
    short_name: d.personal.name,
    description: d.hero.description,
    start_url: "/",
    display: "standalone",
    background_color: "#ffffff",
    theme_color: d.personal.accentColor,
    icons: [
      {
        src: "/icon.svg",
        sizes: "any",
        type: "image/svg+xml",
      },
    ],
  };
}
