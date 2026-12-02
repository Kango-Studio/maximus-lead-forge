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
  return (
    <div className="min-h-screen bg-background overflow-x-hidden">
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
