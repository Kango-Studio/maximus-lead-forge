import { Star, Quote, Zap, MessageCircle, TrendingUp, Users, Clock, Award } from "lucide-react";
import { Card, CardContent } from "@/components/ui/card";
import transformationImage from "@/assets/adailton-peso.jpg";
import { useState, useEffect } from "react";

// Feedback Images
import fb1 from "@/assets/feedbacks/fb1.jpg";
import fb2 from "@/assets/feedbacks/fb2.jpg";
import fb3 from "@/assets/feedbacks/fb3.jpg";
import fb4 from "@/assets/feedbacks/fb4.jpg";
import fb5 from "@/assets/feedbacks/fb5.jpg";
import fb6 from "@/assets/feedbacks/fb6.jpg";

const imageFeedbacks = [fb1, fb2, fb3, fb4, fb5, fb6];

const whatsappFeedback = {
  name: "Aluno Maximus",
  result: "Relato via WhatsApp",
  text: `Foi Deus quem colocou na minha vida, está me ajudando bastante, a dinâmica dos treinos é muito legal, o professor é espetacular, acompanha todos os passos, os treinos são pesadíssimos, mas eu nunca ganhei tanta massa em tão pouco tempo. Tenho muita gratidão em ser uma máquina da máximos. 💪 Pro cima time ⚡`,
  rating: 5,
  icon: <MessageCircle className="w-7 h-7 text-primary" />
};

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

const stats = [
  {
    icon: TrendingUp,
    value: "-15kg",
    label: "Média de Perda de Peso",
    description: "Resultado médio dos alunos"
  },
  {
    icon: Award,
    value: "+25%",
    label: "Aumento de Força",
    description: "Ganho de força muscular"
  },
  {
    icon: Clock,
    value: "4 Sem",
    label: "Primeiros Resultados",
    description: "Tempo para ver mudanças"
  },
  {
    icon: Users,
    value: "100%",
    label: "Satisfação",
    description: "Alunos satisfeitos"
  }
];

const Results = () => {
  const [currentSlide, setCurrentSlide] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentSlide((prev) => (prev + 1) % 2); // Apenas 2 slides
    }, 3000); // Muda a cada 3 segundos

    return () => clearInterval(interval);
  }, []);

  return (
    <section id="results" className="section-padding bg-gradient-dark scroll-mt-6">
      <div className="max-w-7xl mx-auto">
        {/* Section Header */}
        <div className="reveal section-motion-heading text-center mb-20">
          <div className="flex items-center justify-center gap-2 mb-4">
            <Zap className="w-8 h-8 text-primary" />
            <span className="text-primary font-bold text-lg tracking-wider uppercase">
              Resultados Reais
            </span>
          </div>
          <h2 className="text-4xl md:text-5xl font-black mb-5 leading-tight">
            TRANSFORMAÇÕES QUE <span className="gradient-text">IMPRESSIONAM</span>
          </h2>
          <p className="text-xl text-gray-300 max-w-2xl mx-auto">
            Veja como nossos alunos alcançaram resultados extraordinários com a metodologia Maximus
          </p>
        </div>

        {/* Before/After + Stats */}
        <div className="reveal-stagger grid lg:grid-cols-2 gap-14 items-center mb-20">
          {/* Before/After Gallery */}
          <div className="flex flex-col items-center lg:items-start pb-8">
            <div className="relative w-full max-w-sm aspect-square">
              <img
                src={transformationImage}
                alt="Transformação antes e depois"
                className="w-full h-full object-cover rounded-2xl energy-glow"
                style={{
                  boxShadow: "0 0 30px hsl(45 100% 50% / 0.10), 0 0 60px hsl(45 100% 60% / 0.25)",
                }}
              />
              <div className="absolute -bottom-5 left-1/2 -translate-x-1/2 bg-primary text-black px-4 sm:px-6 py-3 rounded-lg font-black text-sm sm:text-base text-center shadow-glow max-w-[92%]">
                RESULTADO EM 12 SEMANAS
              </div>
            </div>
          </div>

          {/* Stats */}
          <div className="grid grid-cols-2 gap-6">
            {stats.map((stat, index) => (
              <div key={index} className="bg-card border border-primary/15 rounded-xl p-6 text-center shadow-lg hover:shadow-energy transition-shadow duration-300">
                <div className="flex justify-center mb-3">
                  <div className="bg-primary/10 rounded-full p-3">
                    <stat.icon className="w-6 h-6 text-primary" />
                  </div>
                </div>
                <div className="text-3xl font-black text-primary mb-2">{stat.value}</div>
                <div className="text-gray-300 font-semibold text-sm mb-1">{stat.label}</div>
                <div className="text-gray-500 text-xs">{stat.description}</div>
              </div>
            ))}
          </div>
        </div>

        {/* Feedback Images Carousel */}
        <div className="reveal mb-20">
          <div className="text-center mb-12">
            <h3 className="text-2xl font-bold mb-4">Feedbacks Reais dos Alunos</h3>
            <p className="text-gray-300">Veja as transformações documentadas pelos nossos alunos</p>
          </div>
          
          <div className="w-full overflow-hidden">
            <div className="relative overflow-hidden rounded-3xl shadow-2xl border border-primary/10">
              <div 
                className="flex transition-transform duration-700 ease-in-out"
                style={{ transform: `translateX(-${currentSlide * 100}%)` }}
              >
                {/* Primeiro grupo de imagens */}
                <div className="w-full flex-shrink-0">
                  <div className="grid grid-cols-2 md:grid-cols-4 gap-3 md:gap-6 p-4 md:p-8 bg-gradient-to-br from-card to-card/80">
                    {imageFeedbacks.slice(0, 4).map((img, idx) => (
                      <div
                        key={idx}
                        className="group aspect-square rounded-2xl overflow-hidden shadow-xl hover:shadow-energy transition-all duration-500 hover:scale-105 border border-primary/5"
                      >
                        <img
                          src={img}
                          alt={`Feedback real ${idx + 1}`}
                          className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
                          style={{ background: "#191919" }}
                        />
                      </div>
                    ))}
                  </div>
                </div>
                
                {/* Segundo grupo de imagens */}
                <div className="w-full flex-shrink-0">
                  <div className="grid grid-cols-2 md:grid-cols-4 gap-3 md:gap-6 p-4 md:p-8 bg-gradient-to-br from-card to-card/80">
                    {[...imageFeedbacks.slice(4, 6), ...imageFeedbacks.slice(0, 2)].map((img, idx) => (
                      <div
                        key={idx}
                        className="group aspect-square rounded-2xl overflow-hidden shadow-xl hover:shadow-energy transition-all duration-500 hover:scale-105 border border-primary/5"
                      >
                        <img
                          src={img}
                          alt={`Feedback real ${idx + 5}`}
                          className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
                          style={{ background: "#191919" }}
                        />
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Testimonials + WhatsApp Feedback */}
        <div className="reveal-stagger grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-6">
          {testimonials.map((testimonial, index) => (
            <Card key={index} className="bg-card border-primary/15 hover:border-primary/30 transition-all duration-300 hover:shadow-glow shadow-lg">
              <CardContent className="p-6">
                <div className="flex items-center gap-1 mb-4">
                  {[...Array(testimonial.rating)].map((_, i) => (
                    <Star key={i} className="w-5 h-5 text-primary fill-primary" />
                  ))}
                </div>
                <Quote className="w-8 h-8 text-primary/50 mb-4" />
                <p className="text-gray-300 mb-6 italic text-sm leading-relaxed">"{testimonial.text}"</p>
                <div className="border-t border-gray-700 pt-4">
                  <div className="font-bold text-lg">{testimonial.name}</div>
                  <div className="text-primary font-semibold text-sm">{testimonial.result}</div>
                </div>
              </CardContent>
            </Card>
          ))}

          {/* WhatsApp Feedback */}
          <Card className="bg-card border-primary/20 hover:shadow-glow border-2 transition-all duration-300 flex flex-col justify-between shadow-lg">
            <CardContent className="p-6 flex flex-col h-full">
              <div className="flex items-center gap-2 mb-4">
                {[...Array(whatsappFeedback.rating)].map((_, i) => (
                  <Star key={i} className="w-5 h-5 text-primary fill-primary" />
                ))}
                {whatsappFeedback.icon}
              </div>
              <Quote className="w-8 h-8 text-primary/40 mb-4" />
              <p className="text-gray-300 mb-6 italic whitespace-pre-line text-sm leading-relaxed">"{whatsappFeedback.text}"</p>
              <div className="border-t border-gray-700 pt-4 mt-auto">
                <div className="font-bold text-lg">{whatsappFeedback.name}</div>
                <div className="text-primary font-semibold text-sm">{whatsappFeedback.result}</div>
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </section>
  );
};

export default Results;
