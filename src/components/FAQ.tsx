import { Plus, Minus, Zap } from "lucide-react";
import { useState } from "react";
import { Card, CardContent } from "@/components/ui/card";

const FAQ = () => {
  const [openItem, setOpenItem] = useState<number | null>(0);

  const faqs = [
    {
      question: "Como funciona a metodologia Maximus?",
      answer: "Nossa metodologia é baseada em 4 pilares: avaliação completa, prescrição personalizada, acompanhamento diário e evolução contínua. Cada treino é 100% customizado para seu perfil, objetivos e limitações, garantindo resultados seguros e eficazes."
    },
    {
      question: "Quem pode treinar com a Maximus Training?",
      answer: "Atendemos pessoas de todos os níveis, desde iniciantes até atletas avançados. Nossa metodologia se adapta às suas condições físicas atuais, objetivos e disponibilidade de tempo. Fazemos uma avaliação inicial para criar o programa perfeito para você."
    },
    {
      question: "Quais são as formas de pagamento?",
      answer: "Aceitamos diversas formas de pagamento: cartão de crédito (até 12x), PIX, boleto bancário e transferência. Para facilitar ainda mais, oferecemos planos semestrais e anuais com desconto especial."
    },
    {
      question: "Como funciona o suporte diário?",
      answer: "Você terá acesso direto via WhatsApp para tirar dúvidas, receber orientações e manter a motivação. Nossa equipe responde rapidamente e está sempre disponível para ajustar seu treino conforme necessário."
    },
    {
      question: "Quanto tempo para ver os primeiros resultados?",
      answer: "Com nosso método, os primeiros resultados aparecem já nas primeiras 2-4 semanas. Isso inclui melhora no condicionamento, disposição e primeiras mudanças corporais. Resultados mais significativos são visíveis entre 6-12 semanas."
    },
    {
      question: "Posso cancelar a qualquer momento?",
      answer: "Sim, você pode cancelar a qualquer momento sem multa ou burocracia. Oferecemos também 30 dias de garantia total - se não estiver satisfeito, devolvemos 100% do valor investido."
    }
  ];

  const toggleItem = (index: number) => {
    setOpenItem(openItem === index ? null : index);
  };

  return (
    <section id="faq" className="section-padding bg-gradient-dark scroll-mt-6">
      <div className="max-w-4xl mx-auto">
        {/* Section Header */}
        <div className="reveal section-motion-heading text-center mb-16">
          <div className="flex items-center justify-center gap-2 mb-4">
            <Zap className="w-8 h-8 text-primary" />
            <span className="text-primary font-bold text-lg tracking-wider">DÚVIDAS FREQUENTES</span>
          </div>
          <h2 className="text-4xl md:text-5xl font-black mb-6">
            TIRE SUAS <span className="gradient-text">DÚVIDAS</span>
          </h2>
          <p className="text-xl text-gray-300">
            Respondemos as principais perguntas sobre nossa metodologia e serviços
          </p>
        </div>

        {/* FAQ Items */}
        <div className="reveal-stagger space-y-4">
          {faqs.map((faq, index) => (
            <Card 
              key={index} 
              className="bg-card border-primary/10 hover:border-primary/30 transition-colors duration-200"
            >
              <CardContent className="p-0">
                <button
                  onClick={() => toggleItem(index)}
                  aria-expanded={openItem === index}
                  className="w-full p-6 text-left flex items-center justify-between group"
                >
                  <h3 className="font-bold text-lg group-hover:text-primary transition-colors">
                    {faq.question}
                  </h3>
                  <div className="bg-primary/10 rounded-full p-2 group-hover:bg-primary/20 transition-colors">
                    {openItem === index ? (
                      <Minus className="w-5 h-5 text-primary" />
                    ) : (
                      <Plus className="w-5 h-5 text-primary" />
                    )}
                  </div>
                </button>
                
                <div
                  className="faq-panel"
                  data-open={openItem === index ? "true" : "false"}
                  aria-hidden={openItem === index ? undefined : true}
                >
                  <div className="faq-panel-inner">
                    <div className="px-6 pb-6">
                      <div className="border-t border-gray-700 pt-4">
                        <p className="text-gray-300 leading-relaxed">
                          {faq.answer}
                        </p>
                      </div>
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>

        {/* Still have questions CTA */}
        <div className="reveal text-center mt-12 p-8 bg-card rounded-2xl border border-primary/20">
          <h3 className="text-xl font-bold mb-4">
            Ainda tem dúvidas?
          </h3>
          <p className="text-gray-400 mb-6">
            Fale conosco diretamente pelo WhatsApp e tire todas suas questões
          </p>
          <a href="#contato" className="btn-primary inline-flex items-center justify-center mb-6">
            Ir para o formulário
          </a>
          <div className="flex items-center justify-center gap-2 text-primary font-bold">
            <Zap className="w-5 h-5 animate-pulse" />
            <span>RESPOSTA EM ATÉ 5 MINUTOS</span>
            <Zap className="w-5 h-5 animate-pulse" />
          </div>
        </div>
      </div>
    </section>
  );
};

export default FAQ;