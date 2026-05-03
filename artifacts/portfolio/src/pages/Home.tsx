import { useEffect } from "react";
import { trackEvent } from "@/lib/track";
import Navbar from "@/components/sections/Navbar";
import Hero from "@/components/sections/Hero";
import About from "@/components/sections/About";
import Skills from "@/components/sections/Skills";
import Experience from "@/components/sections/Experience";
import Projects from "@/components/sections/Projects";
import Impact from "@/components/sections/Impact";
import Education from "@/components/sections/Education";
import Certifications from "@/components/sections/Certifications";
import Contact from "@/components/sections/Contact";
import Footer from "@/components/sections/Footer";
import CursorGlow from "@/components/ui/CursorGlow";
import ReadingProgress from "@/components/ui/ReadingProgress";
import SideNav from "@/components/ui/SideNav";
import BackToTop from "@/components/ui/BackToTop";

export default function Home() {
  useEffect(() => {
    trackEvent("page_view", { name: "Sahil Ladva" });
  }, []);

  return (
    <div className="min-h-screen bg-background text-foreground flex flex-col font-sans selection:bg-primary/30">
      <CursorGlow />
      <ReadingProgress />
      <SideNav />
      <BackToTop />
      <Navbar />

      <main className="flex-1 w-full max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
        <Hero />
        <div className="space-y-16 sm:space-y-24 lg:space-y-32 pb-24 sm:pb-32">
          <About />
          <Skills />
          <Experience />
          <Projects />
          <Impact />
          <Education />
          <Certifications />
          <Contact />
        </div>
      </main>

      <Footer />
    </div>
  );
}
