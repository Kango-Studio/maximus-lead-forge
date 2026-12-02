import { Zap, Play } from "lucide-react";
import { Button } from "@/components/ui/button";
import heroImage from "@/assets/hero-bg.jpg";
import logo from "@/assets/logo-maximus.png";

const Hero = () => {
  return (
    <section className="relative min-h-screen flex items-center justify-center overflow-x-hidden py-16 md:py-20">
      {/* Background Image */}
      <div 
        className="absolute inset-0 bg-cover bg-center bg-no-repeat"
        style={{
          backgroundImage: `linear-gradient(rgba(0,0,0,0.7), rgba(0,0,0,0.7)), url(${heroImage})`
        }}
      />
      
      {/* Energy Effects */}
      <div className="absolute inset-0 opacity-30">
        <div className="absolute top-1/4 left-1/4 w-2 h-32 bg-gradient-energy transform rotate-45 animate-pulse"></div>
        <div className="absolute bottom-1/3 right-1/3 w-1 h-24 bg-gradient-energy transform -rotate-12 animate-pulse delay-300"></div>
        <div className="absolute top-1/2 right-1/4 w-1.5 h-28 bg-gradient-energy transform rotate-12 animate-pulse delay-700"></div>
      </div>
      
      {/* Content */}
      <div className="relative z-10 text-center max-w-6xl mx-auto px-4 sm:px-6 w-full">
        {/* Logo */}
        <div className="mb-8">
          <img src={logo} alt="Maximus Training" className="h-20 mx-auto mb-4 drop-shadow-lg" />
        </div>
        
        {/* Main Headline */}
        <h1 className="text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-black mb-6 leading-[1.05] text-balance">
          TRANSFORME SEU <span className="gradient-text">CORPO</span>
          <br />
          SUPERE SEUS <span className="gradient-text">LIMITES</span>
        </h1>
        
        {/* Subheadline */}
        <p className="text-xl md:text-2xl text-gray-300 mb-8 max-w-3xl mx-auto leading-relaxed">
          Treinos 100% personalizados que entregam resultados reais. 
          Acompanhamento exclusivo com metodologia comprovada.
        </p>
        
        {/* Energy Badge */}
        <div className="flex items-center justify-center gap-2 mb-10">
          <Zap className="w-6 h-6 text-primary animate-pulse" />
          <span className="text-primary font-bold text-lg">PERFORMANCE MÁXIMA GARANTIDA</span>
          <Zap className="w-6 h-6 text-primary animate-pulse" />
        </div>
        
        {/* CTA Buttons */}
        <div className="flex flex-col sm:flex-row items-stretch sm:items-center justify-center gap-4 sm:gap-6">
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
        
        {/* Stats */}
        <div className="grid grid-cols-3 gap-3 sm:gap-8 mt-12 md:mt-16 pt-8 border-t border-gray-700">
          <div className="text-center">
            <div className="text-2xl sm:text-3xl md:text-4xl font-black text-primary mb-2">500+</div>
            <div className="text-gray-400 font-medium text-xs sm:text-base leading-tight">Transformações</div>
          </div>
          <div className="text-center">
            <div className="text-2xl sm:text-3xl md:text-4xl font-black text-primary mb-2">95%</div>
            <div className="text-gray-400 font-medium text-xs sm:text-base leading-tight">Taxa de Sucesso</div>
          </div>
          <div className="text-center">
            <div className="text-2xl sm:text-3xl md:text-4xl font-black text-primary mb-2">5 Anos</div>
            <div className="text-gray-400 font-medium text-xs sm:text-base leading-tight">Experiência</div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Hero;