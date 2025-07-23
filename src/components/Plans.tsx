import { Check, Star, Zap, Smartphone, Users, Video } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader } from "@/components/ui/card";

const Plans = () => {
  const plans = [
    {
      icon: Smartphone,
      name: "ONLINE",
      price: "R$ 197",
      period: "/mês",
      description: "Perfeito para quem busca flexibilidade e praticidade",
      features: [
        "Treino personalizado completo",
        "Suporte diário via WhatsApp",
        "Ajustes semanais no plano",
        "Vídeos explicativos dos exercícios",
        "Planilha nutricional básica",
        "Acompanhamento de progresso"
      ],
      highlighted: false
    },
    {
      icon: Users,
      name: "PRESENCIAL",
      price: "R$ 397",
      period: "/mês", 
      description: "Acompanhamento direto para resultados máximos",
      features: [
        "Tudo do plano Online",
        "2x por semana presencial",
        "Correção técnica em tempo real",
        "Avaliação física mensal",
        "Plano nutricional completo",
        "Acompanhamento médico",
        "Suplementação personalizada"
      ],
      highlighted: true,
      badge: "MAIS VENDIDO"
    },
    {
      icon: Video,
      name: "CONSULTORIA VIP",
      price: "R$ 697",
      period: "/mês",
      description: "Experiência premium com resultados extraordinários",
      features: [
        "Tudo do plano Presencial",
        "Atendimento diário personalizado",
        "Consultoria nutricional semanal",
        "Preparação para competições",
        "Acesso 24h via WhatsApp",
        "Relatórios detalhados",
        "Coaching motivacional",
        "Garantia de resultados"
      ],
      highlighted: false
    }
  ];

  return (
    <section className="section-padding bg-gradient-dark">
      <div className="max-w-7xl mx-auto">
        {/* Section Header */}
        <div className="text-center mb-16">
          <div className="flex items-center justify-center gap-2 mb-4">
            <Zap className="w-8 h-8 text-primary" />
            <span className="text-primary font-bold text-lg tracking-wider">NOSSOS PLANOS</span>
          </div>
          <h2 className="text-4xl md:text-5xl font-black mb-6">
            ESCOLHA SUA <span className="gradient-text">MODALIDADE</span>
          </h2>
          <p className="text-xl text-gray-300 max-w-3xl mx-auto">
            Diferentes formas de alcançar a mesma excelência. Todos os planos incluem nossa metodologia exclusiva
          </p>
        </div>

        {/* Plans Grid */}
        <div className="grid lg:grid-cols-3 gap-8 mb-16">
          {plans.map((plan, index) => (
            <Card 
              key={index} 
              className={`relative overflow-hidden transition-all duration-300 ${
                plan.highlighted 
                  ? 'bg-card border-primary scale-105 shadow-energy' 
                  : 'bg-card border-primary/10 hover:border-primary/30 hover:scale-102'
              }`}
            >
              {/* Popular Badge */}
              {plan.badge && (
                <div className="absolute top-0 left-1/2 transform -translate-x-1/2 bg-primary text-black px-6 py-2 rounded-b-lg font-black text-sm">
                  <Star className="w-4 h-4 inline mr-1" />
                  {plan.badge}
                </div>
              )}

              <CardHeader className="text-center pb-4 pt-8">
                <div className="mb-4">
                  <div className={`rounded-full p-4 w-20 h-20 mx-auto flex items-center justify-center ${
                    plan.highlighted ? 'bg-primary/20' : 'bg-primary/10'
                  }`}>
                    <plan.icon className="w-10 h-10 text-primary" />
                  </div>
                </div>
                
                <h3 className="font-black text-2xl mb-2">{plan.name}</h3>
                <p className="text-gray-400 text-sm mb-4">{plan.description}</p>
                
                <div className="mb-4">
                  <span className="text-4xl font-black text-primary">{plan.price}</span>
                  <span className="text-gray-400">{plan.period}</span>
                </div>
              </CardHeader>

              <CardContent className="pt-0">
                <ul className="space-y-3 mb-8">
                  {plan.features.map((feature, idx) => (
                    <li key={idx} className="flex items-start gap-3">
                      <Check className="w-5 h-5 text-primary mt-0.5 flex-shrink-0" />
                      <span className="text-gray-300 text-sm">{feature}</span>
                    </li>
                  ))}
                </ul>

                <Button 
                  className={`w-full ${
                    plan.highlighted 
                      ? 'btn-primary' 
                      : 'btn-secondary'
                  }`}
                >
                  <Zap className="w-5 h-5 mr-2" />
                  QUERO ESSE PLANO!
                </Button>
              </CardContent>
            </Card>
          ))}
        </div>

        {/* Additional Info */}
        <div className="text-center bg-card rounded-2xl p-8 border border-primary/20">
          <h3 className="text-2xl font-bold mb-4">
            Não tem certeza qual plano escolher?
          </h3>
          <p className="text-gray-400 mb-6">
            Fale conosco e vamos te ajudar a encontrar a modalidade perfeita para seus objetivos
          </p>
          <Button variant="outline" className="btn-secondary">
            Falar com Especialista
          </Button>
        </div>
      </div>
    </section>
  );
};

export default Plans;