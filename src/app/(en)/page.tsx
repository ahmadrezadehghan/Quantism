import Header from "@/components/Header";
import Hero from "@/components/Hero";
import Biography from "@/components/Biography";
import CoreExpertiseSection from "@/components/CoreExpertiseSection";
import ResearchSection from "@/components/ResearchSection";
import ResumeSection from "@/components/ResumeSection";
import Footer from "@/components/Footer";
import VisualStatement from "@/components/VisualStatement";
import ProcessSection from "@/components/ProcessSection";
import FAQSection from "@/components/FAQSection";
import Effects from "@/components/Effects";
import ProfileSchema from "@/components/ProfileSchema";

export default function HomePage() {
  return (
    <>
      <ProfileSchema lang="en" />
      <a className="skip" href="#biography">Skip to biography</a>
      <Header />
      <main>
        <Hero />
        <VisualStatement />
        <Biography />
        <CoreExpertiseSection />
        <ProcessSection />
        <ResearchSection />
        <ResumeSection />
        <FAQSection />
      </main>
      <Footer />
      <Effects />
    </>
  );
}
