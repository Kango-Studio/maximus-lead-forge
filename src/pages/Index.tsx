import { useEffect } from "react";
import Hero from "@/components/Hero";
import About from "@/components/About";
import Results from "@/components/Results";
import HowItWorks from "@/components/HowItWorks";
import Benefits from "@/components/Benefits";
import ContactForm from "@/components/ContactForm";
import FAQ from "@/components/FAQ";
import Footer from "@/components/Footer";
import { WhatsAppButton } from "@/components/WhatsAppButton";

const Index = () => {
  useEffect(() => {
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (reduce || CSS.supports("animation-timeline", "view()")) return;

    document.documentElement.classList.add("motion");
    const nodes = document.querySelectorAll(".reveal, .reveal-stagger > *");
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (!entry.isIntersecting) return;
          entry.target.classList.add("is-visible");
          observer.unobserve(entry.target);
        });
      },
      { rootMargin: "0px 0px -8% 0px", threshold: 0.16 },
    );
    nodes.forEach((node) => observer.observe(node));
    return () => observer.disconnect();
  }, []);

  return (
    <div className="min-h-screen bg-background overflow-x-clip">
      <main>
        <Hero />
        <About />
        <Results />
        <HowItWorks />
        <Benefits />
        <ContactForm />
        <FAQ />
      </main>
      <Footer />
      <WhatsAppButton />
    </div>
  );
};

export default Index;
