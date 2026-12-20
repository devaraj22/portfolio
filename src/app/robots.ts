import { portfolioData as d } from "@/data/portfolio";
export default function robots(){return{rules:{userAgent:"*",allow:"/"},sitemap:`${d.personal.siteUrl}/sitemap.xml`}}
