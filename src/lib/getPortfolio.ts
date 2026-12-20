import { portfolioData } from "@/data/portfolio";
import type { PortfolioData } from "@/types/portfolio";
// Future: replace body with a fetch to CMS/Supabase/Firebase/REST returning PortfolioData.
export async function getPortfolio(): Promise<PortfolioData> { return portfolioData; }
