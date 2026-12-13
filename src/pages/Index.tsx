import { useEffect } from "react";
import { useLocation } from "react-router-dom";
import Header from "@/components/Header";
import Hero from "@/components/Hero";
import About from "@/components/About";
import Tinkering from "@/components/Tinkering";
import Experience from "@/components/Experience";
import Projects from "@/components/Projects";
import Skills from "@/components/Skills";
import Freelance from "@/components/Freelance";
import Certifications from "@/components/Certifications";
import Resume from "@/components/Resume";
import Contact from "@/components/Contact";
import Footer from "@/components/Footer";
import Seo from "@/components/Seo";
import { getRoute } from "@/agent/content";

const Index = () => {
  const { hash } = useLocation();

  // When arriving from another route with a hash (e.g. "/#projects"),
  // scroll to that section once it has rendered.
  useEffect(() => {
    if (!hash) return;
    const el = document.getElementById(decodeURIComponent(hash.slice(1)));
    el?.scrollIntoView();
  }, [hash]);

  return (
    <div className="min-h-screen bg-background">
      <Seo {...getRoute("/")} />
      <Header />
      <main id="main" tabIndex={-1} className="outline-none">
        <Hero />
        <About />
        <Tinkering />
        <Experience />
        <Projects />
        <Skills />
        <Freelance />
        <Certifications />
        <Resume />
        <Contact />
      </main>
      <Footer />
    </div>
  );
};

export default Index;
