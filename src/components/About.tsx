import { Target, Zap, Award, Users } from "lucide-react";
import { Card, CardContent } from "@/components/ui/card";
import trainerImage from "@/assets/trainer.jpg";

const About = () => {
  const differentials = [
    {
      icon: Target,
      title: "Metodologia Exclusiva",
      description: "Sistema próprio baseado em ciência e resultados comprovados"
    },
    {
      icon: Zap,
      title: "Resultados Rápidos",
      description: "Transformações visíveis já nas primeiras 4 semanas"
    },
    {
      icon: Award,
      title: "Experiência Comprovada",
      description: "Mais de 500 alunos transformados com nossa metodologia"
    },
    {
      icon: Users,
      title: "Acompanhamento Total",
      description: "Suporte diário e monitoramento de cada detalhe"
    }
  ];

  return (
    <section className="section-padding bg-gradient-dark">
      <div className="max-w-7xl mx-auto">
        {/* Section Header */}
        <div className="text-center mb-16">
          <div className="flex items-center justify-center gap-2 mb-4">
            <Zap className="w-8 h-8 text-primary" />
            <span className="text-primary font-bold text-lg tracking-wider">SOBRE A MAXIMUS</span>
          </div>
          <h2 className="text-4xl md:text-5xl font-black mb-6">
            ELEVAMOS SEU <span className="gradient-text">POTENCIAL</span> AO MÁXIMO
          </h2>
          <p className="text-xl text-gray-300 max-w-3xl mx-auto">
            Somos especialistas em transformar corpos e mindset através de treinos personalizados 
            e acompanhamento de alta performance.
          </p>
        </div>

        <div className="grid lg:grid-cols-2 gap-16 items-center">
          {/* Trainer Info */}
          <div>
            <div className="relative mb-8">
              <img 
                src={trainerImage} 
                alt="Treinador Maximus Training" 
                className="w-80 h-80 object-cover rounded-2xl mx-auto lg:mx-0 shadow-energy"
              />
              <div className="absolute -bottom-4 -right-4 bg-primary text-black px-6 py-3 rounded-lg font-black text-lg shadow-glow">
                CEO & Founder
              </div>
            </div>
            
            <h3 className="text-2xl font-bold mb-4 text-center lg:text-left">
              Transformação é nosso DNA
            </h3>
            <p className="text-gray-300 text-lg leading-relaxed mb-6 text-center lg:text-left">
              Na Maximus Training, cada treino é estrategicamente desenhado para maximizar 
              seus resultados. Nossa metodologia combina técnicas avançadas com acompanhamento 
              humanizado, garantindo que você alcance seu melhor potencial.
            </p>
            
            <div className="text-center lg:text-left">
              <div className="inline-flex items-center gap-2 bg-card border border-primary/20 rounded-lg px-6 py-3">
                <Award className="w-5 h-5 text-primary" />
                <span className="font-semibold">Certificação Internacional em Performance</span>
              </div>
            </div>
          </div>

          {/* Differentials */}
          <div className="grid gap-6">
            {differentials.map((item, index) => (
              <Card key={index} className="bg-card border-primary/10 hover:border-primary/30 transition-all duration-300 group">
                <CardContent className="p-6">
                  <div className="flex items-start gap-4">
                    <div className="bg-primary/10 rounded-lg p-3 group-hover:bg-primary/20 transition-colors">
                      <item.icon className="w-6 h-6 text-primary" />
                    </div>
                    <div>
                      <h4 className="font-bold text-lg mb-2">{item.title}</h4>
                      <p className="text-gray-400">{item.description}</p>
                    </div>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default About;