import { CheckCircle, Zap, Target, Heart, Trophy, Shield } from "lucide-react";
import { Card, CardContent } from "@/components/ui/card";

const Benefits = () => {
  const benefits = [
    {
      icon: Target,
      title: "Treinos Exclusivos",
      description: "Cada exercício é pensado especificamente para seus objetivos e limitações"
    },
    {
      icon: Heart,
      title: "Suporte Diário",
      description: "Acompanhamento constante via WhatsApp para tirar dúvidas e manter motivação"
    },
    {
      icon: Zap,
      title: "Resultados Rápidos",
      description: "Metodologia eficiente que entrega transformações visíveis em semanas"
    },
    {
      icon: Trophy,
      title: "Plano Sob Medida",
      description: "Estratégia personalizada baseada no seu perfil, rotina e preferências"
    },
    {
      icon: Shield,
      title: "Segurança Total",
      description: "Exercícios seguros e progressão respeitando seus limites físicos"
    },
    {
      icon: CheckCircle,
      title: "Motivação Contínua",
      description: "Suporte motivacional para manter o foco e superar obstáculos"
    }
  ];

  return (
    <section className="section-padding bg-background">
      <div className="max-w-7xl mx-auto">
        {/* Section Header */}
        <div className="reveal text-center mb-16">
          <div className="flex items-center justify-center gap-2 mb-4">
            <Zap className="w-8 h-8 text-primary" />
            <span className="text-primary font-bold text-lg tracking-wider">DIFERENCIAIS</span>
          </div>
          <h2 className="text-4xl md:text-5xl font-black mb-6">
            POR QUE ESCOLHER A <span className="gradient-text">MAXIMUS?</span>
          </h2>
          <p className="text-xl text-gray-300 max-w-3xl mx-auto">
            Oferecemos muito mais que treinos. Proporcionamos uma experiência completa de transformação
          </p>
        </div>

        {/* Benefits Grid */}
        <div className="reveal-stagger grid md:grid-cols-2 lg:grid-cols-3 gap-8 mb-8">
          {benefits.map((benefit, index) => (
            <Card 
              key={index} 
              className="bg-card border-primary/10 hover:border-primary/30 transition-all duration-300 group hover:shadow-glow"
            >
              <CardContent className="p-8 text-center">
                <div className="mb-6">
                  <div className="bg-primary/10 rounded-full p-4 w-20 h-20 mx-auto flex items-center justify-center group-hover:bg-primary/20 transition-colors">
                    <benefit.icon className="w-10 h-10 text-primary" />
                  </div>
                </div>
                
                <h3 className="font-bold text-xl mb-4">{benefit.title}</h3>
                <p className="text-gray-400 leading-relaxed">{benefit.description}</p>
              </CardContent>
            </Card>
          ))}
        </div>

        {/* Guarantee Section */}
        {/* <div className="bg-gradient-to-r from-primary/10 to-accent/10 rounded-2xl p-8 md:p-12 text-center border border-primary/20">
          <div className="max-w-4xl mx-auto">
            <div className="flex items-center justify-center gap-2 mb-6">
              <Shield className="w-12 h-12 text-primary" />
            </div>
            
            <h3 className="text-3xl md:text-4xl font-black mb-6">
              <span className="gradient-text">GARANTIA DE RESULTADOS</span>
            </h3>
            
            <p className="text-xl text-gray-300 mb-8 leading-relaxed">
              Estamos tão confiantes na nossa metodologia que oferecemos garantia total. 
              Se você não ver resultados em 30 dias seguindo nosso método, 
              <span className="text-primary font-bold"> devolvemos 100% do seu investimento</span>.
            </p>
            
            <div className="grid md:grid-cols-3 gap-6 text-center">
              <div className="p-4">
                <div className="text-2xl font-black text-primary mb-2">30 Dias</div>
                <div className="text-gray-400">Garantia Total</div>
              </div>
              <div className="p-4">
                <div className="text-2xl font-black text-primary mb-2">100%</div>
                <div className="text-gray-400">Reembolso</div>
              </div>
              <div className="p-4">
                <div className="text-2xl font-black text-primary mb-2">Zero</div>
                <div className="text-gray-400">Risco para Você</div>
              </div>
            </div>
          </div>
        </div> */}
      </div>
    </section>
  );
};

export default Benefits;