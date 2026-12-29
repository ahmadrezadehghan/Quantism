import Publications from "./ui/Publications";
import Header from "./ui/Header";
import Hero from "./ui/Hero";
import Biography from "./ui/Biography";
import CoreExpertiseSection from "./ui/CoreExpertiseSection";
import ResearchSection from "./ui/ResearchSection";
import ResumeSection from "./ui/ResumeSection";
import Footer from "./ui/Footer";
import VisualStatement from "./ui/VisualStatement";
import ProcessSection from "./ui/ProcessSection";
import FAQSection from "./ui/FAQSection";
import Effects from "@/components/Effects";
import ProfileSchema from "@/components/ProfileSchema";

export default function HomePage() {
  return (
    <>
      <ProfileSchema lang="fa" />
      <a className="skip" href="#top">پرش به محتوا</a>
      <Header />
      <main>
        <Hero />
        <VisualStatement />
        <Biography />
        <CoreExpertiseSection />
        <ProcessSection />
        <ResearchSection />
        <Publications />
        <ResumeSection />
        <FAQSection />
      </main>
      <Footer />
      <Effects />
    </>
  );
}
