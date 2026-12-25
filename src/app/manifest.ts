import type { MetadataRoute } from "next";
import { portfolioData as d } from "@/data/portfolio";

export default function manifest(): MetadataRoute.Manifest {
  return {
    name: `${d.personal.name} — AI Engineer Portfolio`,
    short_name: d.personal.name,
    description: d.hero.description,
    start_url: "/",
    display: "standalone",
    background_color: "#ffffff",
    theme_color: d.personal.accentColor,
    icons: [
      {
        src: "/icon.png?v=2",
        sizes: "512x512",
        type: "image/png",
      },
      {
        src: "/apple-icon.png?v=2",
        sizes: "180x180",
        type: "image/png",
      },
    ],
  };
}
