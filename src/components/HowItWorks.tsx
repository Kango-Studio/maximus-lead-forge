import { Users, ClipboardList, Zap, TrendingUp } from "lucide-react";
import { Card, CardContent } from "@/components/ui/card";

const HowItWorks = () => {
  const steps = [
    {
      icon: Users,
      number: "01",
      title: "Avaliação Completa",
      description: "Análise detalhada do seu perfil, objetivos e limitações para criar a estratégia perfeita"
    },
    {
      icon: ClipboardList,
      number: "02", 
      title: "Prescrição Personalizada",
      description: "Treino 100% customizado baseado na sua avaliação e metas específicas"
    },
    {
      icon: Zap,
      number: "03",
      title: "Acompanhamento Diário",
      description: "Suporte constante, ajustes em tempo real e motivação para manter o foco"
    },
    {
      icon: TrendingUp,
      number: "04",
      title: "Evolução Contínua",
      description: "Monitoramento de progresso e ajustes para garantir resultados crescentes"
    }
  ];

  return (
    <section className="section-padding bg-gradient-dark">
      <div className="max-w-7xl mx-auto">
        {/* Section Header */}
        <div className="text-center mb-16">
          <div className="flex items-center justify-center gap-2 mb-4">
            <Zap className="w-8 h-8 text-primary" />
            <span className="text-primary font-bold text-lg tracking-wider">METODOLOGIA</span>
          </div>
          <h2 className="text-4xl md:text-5xl font-black mb-6">
            COMO FUNCIONA O <span className="gradient-text">MÉTODO MAXIMUS</span>
          </h2>
          <p className="text-xl text-gray-300 max-w-3xl mx-auto">
            Nossa metodologia comprovada que já transformou mais de 500 pessoas
          </p>
        </div>

        {/* Steps Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
          {steps.map((step, index) => (
            <Card 
              key={index} 
              className="bg-card border-primary/10 hover:border-primary/30 transition-all duration-300 group hover:shadow-glow relative overflow-hidden"
            >
              {/* Number Badge */}
              <div className="absolute top-4 right-4 w-12 h-12 bg-primary/10 rounded-full flex items-center justify-center border-2 border-primary/20">
                <span className="text-primary font-black text-lg">{step.number}</span>
              </div>
              
              <CardContent className="p-6 pt-16">
                <div className="mb-4">
                  <div className="bg-primary/10 rounded-lg p-3 w-fit group-hover:bg-primary/20 transition-colors">
                    <step.icon className="w-8 h-8 text-primary" />
                  </div>
                </div>
                
                <h3 className="font-bold text-xl mb-3">{step.title}</h3>
                <p className="text-gray-400 leading-relaxed">{step.description}</p>
              </CardContent>
              
              {/* Arrow for connection (except last item) */}
              {index < steps.length - 1 && (
                <div className="hidden lg:block absolute top-1/2 -right-4 transform -translate-y-1/2 z-10">
                  <div className="w-8 h-0.5 bg-gradient-energy"></div>
                  <div className="w-0 h-0 border-l-4 border-l-primary border-t-2 border-b-2 border-t-transparent border-b-transparent ml-6 -mt-1"></div>
                </div>
              )}
            </Card>
          ))}
        </div>

        {/* CTA Section */}
        <div className="text-center mt-16 p-8 bg-card rounded-2xl border border-primary/20">
          <h3 className="text-2xl font-bold mb-4">
            Pronto para começar sua <span className="text-primary">transformação?</span>
          </h3>
          <p className="text-gray-400 mb-6">
            O primeiro passo é sempre o mais importante. Vamos juntos nessa jornada!
          </p>
          <div className="flex items-center justify-center gap-2">
            <Zap className="w-5 h-5 text-primary animate-pulse" />
            <span className="text-primary font-bold">MÉTODO TESTADO E APROVADO</span>
            <Zap className="w-5 h-5 text-primary animate-pulse" />
          </div>
        </div>
      </div>
    </section>
  );
};

export default HowItWorks;