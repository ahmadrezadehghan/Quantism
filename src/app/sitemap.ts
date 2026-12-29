import type { MetadataRoute } from "next";
import { languages } from "@/data/seo";
import { studies } from "./fa/catalog";
export default function sitemap(): MetadataRoute.Sitemap {
  return [
    ...[languages.en, languages.fa].map((url) => ({
      url,
      alternates: { languages },
    })),
    { url: languages.fa + "/publications" },
    ...studies.map((p) => ({ url: languages.en + p.path })),
  ];
}
