import { Star, Quote, Zap } from "lucide-react";
import { Card, CardContent } from "@/components/ui/card";
import transformationImage from "@/assets/transformation.jpg";

const Results = () => {
  const testimonials = [
    {
      name: "Carlos Silva",
      result: "15kg perdidos em 3 meses",
      text: "A Maximus mudou minha vida completamente. O acompanhamento é excepcional e os resultados falam por si só.",
      rating: 5
    },
    {
      name: "Ana Rodrigues",
      result: "Ganhou 8kg de massa muscular",
      text: "Metodologia incrível! Nunca pensei que conseguiria resultados tão rápidos e duradouros.",
      rating: 5
    },
    {
      name: "Pedro Santos",
      result: "Definição muscular em 6 semanas",
      text: "O suporte diário e a personalização do treino fizeram toda a diferença. Recomendo 100%!",
      rating: 5
    }
  ];

  return (
    <section className="section-padding bg-background">
      <div className="max-w-7xl mx-auto">
        {/* Section Header */}
        <div className="text-center mb-16">
          <div className="flex items-center justify-center gap-2 mb-4">
            <Zap className="w-8 h-8 text-primary" />
            <span className="text-primary font-bold text-lg tracking-wider">RESULTADOS REAIS</span>
          </div>
          <h2 className="text-4xl md:text-5xl font-black mb-6">
            TRANSFORMAÇÕES QUE <span className="gradient-text">IMPRESSIONAM</span>
          </h2>
          <p className="text-xl text-gray-300 max-w-3xl mx-auto">
            Veja como nossos alunos alcançaram resultados extraordinários com a metodologia Maximus
          </p>
        </div>

        <div className="grid lg:grid-cols-2 gap-16 items-center mb-20">
          {/* Before/After Gallery */}
          <div className="relative">
            <img 
              src={transformationImage} 
              alt="Transformação antes e depois" 
              className="w-full rounded-2xl shadow-energy"
            />
            <div className="absolute -bottom-6 left-1/2 transform -translate-x-1/2 bg-primary text-black px-8 py-4 rounded-lg font-black text-xl shadow-glow">
              RESULTADO EM 12 SEMANAS
            </div>
          </div>

          {/* Stats */}
          <div className="grid grid-cols-2 gap-8">
            <div className="text-center p-6 bg-card rounded-xl border border-primary/10">
              <div className="text-4xl font-black text-primary mb-2">-15kg</div>
              <div className="text-gray-400 font-medium">Média de Perda de Peso</div>
            </div>
            <div className="text-center p-6 bg-card rounded-xl border border-primary/10">
              <div className="text-4xl font-black text-primary mb-2">+25%</div>
              <div className="text-gray-400 font-medium">Aumento de Força</div>
            </div>
            <div className="text-center p-6 bg-card rounded-xl border border-primary/10">
              <div className="text-4xl font-black text-primary mb-2">4 Sem</div>
              <div className="text-gray-400 font-medium">Primeiros Resultados</div>
            </div>
            <div className="text-center p-6 bg-card rounded-xl border border-primary/10">
              <div className="text-4xl font-black text-primary mb-2">100%</div>
              <div className="text-gray-400 font-medium">Satisfação</div>
            </div>
          </div>
        </div>

        {/* Testimonials */}
        <div className="grid md:grid-cols-3 gap-8">
          {testimonials.map((testimonial, index) => (
            <Card key={index} className="bg-card border-primary/10 hover:border-primary/30 transition-all duration-300 hover:shadow-glow">
              <CardContent className="p-6">
                <div className="flex items-center gap-1 mb-4">
                  {[...Array(testimonial.rating)].map((_, i) => (
                    <Star key={i} className="w-5 h-5 text-primary fill-current" />
                  ))}
                </div>
                
                <Quote className="w-8 h-8 text-primary/50 mb-4" />
                
                <p className="text-gray-300 mb-6 italic">"{testimonial.text}"</p>
                
                <div className="border-t border-gray-700 pt-4">
                  <div className="font-bold text-lg">{testimonial.name}</div>
                  <div className="text-primary font-semibold">{testimonial.result}</div>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Results;