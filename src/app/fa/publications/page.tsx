import Publications from "../ui/Publications";
import { works } from "../catalog";
import { languages } from "@/data/seo";
const title = "مقالات و دست‌نوشته‌ها | احمد دهقان",
  url = languages.fa + "/publications";
export const metadata = {
  title,
  alternates: { canonical: url },
  openGraph: { title, url, locale: "fa_IR" },
  twitter: { title, card: "summary" },
};
export default function Page() {
  const data = works
    .filter((w) => !w.kind)
    .map((w) => ({
      "@context": "https://schema.org",
      "@type": "ScholarlyArticle",
      headline: w.title,
      url: w.url,
      datePublished: w.year,
      identifier: w.doi,
      author: w.authors
        .split(", ")
        .map((name) => ({ "@type": "Person", name })),
    }));
  return (
    <main className="sub">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(data) }}
      />
      <div className="wrap">
        <a href="/fa#publications">→ بازگشت به صفحهٔ احمد دهقان</a>
      </div>
      <Publications all />
    </main>
  );
}
