import Hero from "@/components/Hero";
import About from "@/components/About";
import Results from "@/components/Results";
import HowItWorks from "@/components/HowItWorks";
import Benefits from "@/components/Benefits";
import Plans from "@/components/Plans";
import ContactForm from "@/components/ContactForm";
import FAQ from "@/components/FAQ";
import Footer from "@/components/Footer";

const Index = () => {
  return (
    <div className="min-h-screen bg-background">
      <Hero />
      <About />
      <Results />
      <HowItWorks />
      <Benefits />
      <Plans />
      <ContactForm />
      <FAQ />
      <Footer />
    </div>
  );
};

export default Index;
