import type { MetadataRoute } from "next";
import { languages } from "@/data/seo";

export default function sitemap(): MetadataRoute.Sitemap {
  return [languages.en, languages.fa].map(url => ({ url, alternates: { languages } }));
}
