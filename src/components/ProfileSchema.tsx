import { profile, profiles } from "@/data/profile";
import { languages, persianName } from "@/data/seo";

export default function ProfileSchema({ lang }: { lang: "en" | "fa" }) {
  const schema = {
    "@context": "https://schema.org",
    "@type": "ProfilePage",
    inLanguage: lang,
    url: languages[lang],
    mainEntity: {
      "@type": "Person",
      "@id": profile.site + "/#person",
      name: lang === "fa" ? persianName : profile.academicName,
      givenName: "Seyed Ahmadreza",
      familyName: "Dehghanian",
      alternateName: [
        profile.name, "Ahmadreza Dehghan", "Ahmadreza Dehghanian", "Ahmad Dehghanian",
        "Seyed Ahmad Dehghanian", "Seyed Ahmad Reza Dehghanian", "Ahmad Dehghanain",
        lang === "fa" ? profile.academicName : persianName, "سید احمد رضا دهقانیان", "احمدرضا دهقانیان", "احمد دهقانیان",
        "احمد دهقان", "احمدرضا دهقان", "احمد رضا دهقان", "سید احمد دهقان",
      ],
      url: profile.site,
      image: profile.site + "/ahmad.jpg",
      jobTitle: ["Software Engineer", "Machine Learning Researcher", "مهندس نرم‌افزار", "پژوهشگر یادگیری ماشین"],
      knowsAbout: ["Machine learning", "Bioinformatics", "Quantum computing", "Natural language processing"],
      sameAs: Object.values(profiles).map(p => p.url).filter(url => url !== profile.site),
    },
  };
  return <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(schema).replace(/</g, "\\u003c") }} />;
}
