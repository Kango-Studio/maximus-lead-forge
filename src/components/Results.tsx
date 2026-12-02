import { Star, Quote, Zap, MessageCircle, ZoomIn } from "lucide-react";
import { Card, CardContent } from "@/components/ui/card";
import transformationImage from "@/assets/adailton-peso.jpg";
import { Dialog, DialogContent, DialogTitle, DialogTrigger } from "@/components/ui/dialog";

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

const Results = () => {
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

        <div className="grid gap-10 mb-16 lg:grid-cols-[1fr_2fr] lg:gap-14">
          <figure className="reveal self-start">
            <img
              src={transformationImage}
              alt="Registro fotográfico de uma transformação Maximus Training"
              width="960"
              height="1280"
              loading="lazy"
              decoding="async"
              className="h-auto w-full rounded-xl"
            />
            <figcaption className="mt-3 text-sm text-muted-foreground">
              Registro de transformação Maximus Training
            </figcaption>
          </figure>

          <div className="reveal">
            <h3 className="text-2xl font-bold">Feedbacks reais dos alunos</h3>
            <p className="mt-2 mb-5 text-muted-foreground">Toque em um relato para ler a imagem completa.</p>
            <ul className="grid grid-cols-2 gap-3 sm:grid-cols-3">
              {imageFeedbacks.map((img, index) => {
                const label = `Feedback de aluno ${index + 1}`;
                return (
                  <li key={img}>
                    <Dialog>
                      <DialogTrigger asChild>
                        <button type="button" className="group relative block w-full overflow-hidden rounded-xl border border-white/15 bg-card text-left hover:border-primary focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary" aria-label={`Ampliar ${label.toLowerCase()}`}>
                          <img src={img} alt="" loading="lazy" decoding="async" className="aspect-[4/3] w-full object-cover object-top" />
                          <span className="flex min-h-11 items-center justify-between gap-2 px-3 text-sm font-semibold group-hover:text-primary">
                            {label}
                            <ZoomIn className="size-4 shrink-0" aria-hidden="true" />
                          </span>
                        </button>
                      </DialogTrigger>
                      <DialogContent aria-describedby={undefined} className="max-h-[92dvh] w-[calc(100%-1.5rem)] max-w-2xl overflow-auto rounded-xl motion-reduce:animate-none">
                        <DialogTitle className="pr-8">{label}</DialogTitle>
                        <img src={img} alt={`Captura de tela do ${label.toLowerCase()}`} className="mx-auto h-auto max-w-full" />
                      </DialogContent>
                    </Dialog>
                  </li>
                );
              })}
            </ul>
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
