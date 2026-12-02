import { useEffect, useRef } from "react";
import { Zap, Play } from "lucide-react";
import { Button } from "@/components/ui/button";
import heroImage from "@/assets/hero-bg.jpg";
import logo from "@/assets/logo-maximus.png";

const streaks = [
  { className: "left-[18%] rotate-[24deg]", delay: "0s" },
  { className: "right-[22%] -rotate-[16deg]", delay: "0.9s" },
  { className: "left-[62%] rotate-[8deg]", delay: "1.6s" },
];

const Hero = () => {
  const sectionRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const section = sectionRef.current;
    if (!section) return;

    const motion = window.matchMedia("(prefers-reduced-motion: reduce)");
    if (motion.matches) return;

    const observer = new IntersectionObserver(
      ([entry]) => section.toggleAttribute("data-energy", entry.isIntersecting),
      { threshold: 0.08 },
    );
    observer.observe(section);
    return () => observer.disconnect();
  }, []);

  return (
    <section
      ref={sectionRef}
      className="relative min-h-screen flex items-center justify-center overflow-x-hidden py-16 md:py-20"
    >
      {/* Background Image */}
      <div 
        className="absolute inset-0 bg-cover bg-center bg-no-repeat"
        style={{
          backgroundImage: `linear-gradient(rgba(0,0,0,0.7), rgba(0,0,0,0.7)), url(${heroImage})`
        }}
      />
      
      <div className="pointer-events-none absolute inset-0 overflow-hidden" aria-hidden="true">
        {streaks.map((streak) => (
          <div key={streak.delay} className={`absolute top-0 h-full w-0.5 ${streak.className}`}>
            <div
              className="energy-streak h-28 w-full bg-gradient-energy"
              style={{ animationDelay: streak.delay }}
            />
          </div>
        ))}
      </div>
      
      {/* Content */}
      <div className="relative z-10 text-center max-w-6xl mx-auto px-4 sm:px-6 w-full">
        {/* Logo */}
        <div className="hero-enter mb-8">
          <img src={logo} alt="Maximus Training" className="h-20 mx-auto mb-4 drop-shadow-lg" />
        </div>
        
        {/* Main Headline */}
        <h1 className="hero-enter-title text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-black mb-6 leading-[1.05] text-balance">
          TRANSFORME SEU <span className="energy-word" data-text="CORPO">CORPO</span>
          <br />
          SUPERE SEUS <span className="energy-word" data-text="LIMITES">LIMITES</span>
        </h1>
        
        {/* Subheadline */}
        <p className="hero-enter text-xl md:text-2xl text-gray-300 mb-8 max-w-3xl mx-auto leading-relaxed" style={{ animationDelay: "200ms" }}>
          Treino personalizado, com ciência aplicada a cada decisão e acompanhamento para construir resultados naturalmente.
        </p>
        
        {/* CTA Buttons */}
        <div className="hero-enter flex flex-col sm:flex-row items-stretch sm:items-center justify-center gap-4 sm:gap-6" style={{ animationDelay: "360ms" }}>
          <Button
            asChild
            className="btn-primary text-base sm:text-lg md:text-xl px-6 sm:px-10 py-6 group w-full sm:w-auto"
          >
            <a
              href="https://wa.me/5531996399607?text=Ol%C3%A1!%20Quero%20come%C3%A7ar%20agora%20na%20Maximus%20Training!"
              target="_blank"
              rel="noopener noreferrer"
            >
              <Zap className="w-6 h-6 mr-2 group-hover:rotate-12 transition-transform" />
              QUERO COMEÇAR AGORA!
            </a>
          </Button>

          
          <Button
            asChild
            variant="outline"
            className="btn-secondary text-base sm:text-lg px-6 sm:px-8 py-4 group w-full sm:w-auto"
          >
            <a
              href="#results"
              rel="noopener noreferrer"
            >
              <Play className="w-5 h-5 mr-2 group-hover:scale-110 transition-transform" />
              Ver Resultados
            </a>
          </Button>
        </div>

      </div>
    </section>
  );
};

export default Hero;