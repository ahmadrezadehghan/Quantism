import { profile, profiles } from "@/data/profile";
import { languages, persianName } from "@/data/seo";

export default function ProfileSchema({ lang }: { lang: "en" | "fa" }) {
  const name = lang === "fa" ? persianName : profile.academicName;
  // Use recognizable names, transliterations and bylines for the same person.
  const names = [
    profile.academicName, profile.name, "Ahmadreza Dehghanian", "Ahmad Reza Dehghanian",
    "Seyed Ahmad Reza Dehghanian", "Seyyed Ahmadreza Dehghanian", "Seyyed Ahmad Reza Dehghanian",
    "Sayed Ahmadreza Dehghanian", "Sayyed Ahmadreza Dehghanian", "Syed Ahmadreza Dehghanian",
    "Seyed Ahmadreza Dehghaniyan", "Ahmadreza Dehghaniyan", "Ahmad-Reza Dehghanian",
    "Ahmad Dehghanian", "Seyed Ahmad Dehghanian", "Ahmadreza Dehghan", "Ahmad Reza Dehghan",
    "Seyed Ahmad Dehghan", "S. A. Dehghanian", "S.A. Dehghanian", "Seyed A. Dehghanian",
    persianName, "سید احمد رضا دهقانیان", "سیداحمدرضا دهقانیان", "سیداحمد رضا دهقانیان",
    "احمدرضا دهقانیان", "احمد رضا دهقانیان", "احمد دهقانیان", "سید احمد دهقانیان",
    "سید احمدرضا دهقان", "سید احمد رضا دهقان", "احمد دهقان", "احمدرضا دهقان", "احمد رضا دهقان",
    "سید احمد دهقان", "سيد احمدرضا دهقانيان", "سید احمدرضا دِهقانیان",
  ];
  const schema = {
    "@context": "https://schema.org",
    "@type": "ProfilePage",
    inLanguage: lang,
    name,
    "@id": languages[lang] + "#profile",
    url: languages[lang],
    mainEntity: {
      "@type": "Person",
      "@id": profile.site + "/#person",
      name,
      alternateName: names.filter(alias => alias !== name),
      givenName: lang === "fa" ? "سید احمدرضا" : "Seyed Ahmadreza",
      familyName: lang === "fa" ? "دهقانیان" : "Dehghanian",
      mainEntityOfPage: languages[lang],
      url: profile.site,
      image: profile.site + "/ahmad.jpg",
      jobTitle: ["Software Engineer", "Machine Learning Researcher", "مهندس نرم‌افزار", "پژوهشگر یادگیری ماشین"],
      knowsAbout: ["Machine learning", "Bioinformatics", "Quantum computing", "Natural language processing"],
      sameAs: Object.values(profiles).map(p => p.url).filter(url => url !== profile.site),
    },
  };
  return <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(schema).replace(/</g, "\\u003c") }} />;
}
