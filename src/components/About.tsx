import {
  Zap,
  Award,
  GraduationCap,
  Heart,
  Dumbbell,
} from "lucide-react";
import trainerImage from "@/assets/trainer.jpg"; // ajuste o path conforme sua estrutura

const credentials = [
  {
    icon: GraduationCap,
    title: "Bacharel em Educação Física",
    description: "Formação completa em ciências do esporte",
  },
  {
    icon: Award,
    title: "Pós-graduado em Biomecânica",
    description: "Especialização em Reabilitação Musculoesquelética",
  },
  {
    icon: Heart,
    title: "Superação Pessoal",
    description: "Atleta que transformou desafios em motivação",
  },
  {
    icon: Dumbbell,
    title: "Especialista em Treinamento",
    description: "Metodologia baseada em evidências científicas",
  },
];

const chapters = [
  "Atleta de futebol até os 18 anos, sua carreira foi interrompida por uma arritmia cardíaca, que o levou a passar por duas cirurgias.",
  "Foi nesse período de recuperação que ele descobriu a musculação e se apaixonou pela ciência que sustenta esse esporte. Determinado a recuperar a forma física e superar os quilos perdidos após a cirurgia, Adailton mergulhou profundamente no estudo da fisiologia, biomecânica e treinamento.",
  "Dessa dedicação nasceu a Maximus Training: um espaço onde o treino é orientado pela ciência, com foco em resultados reais, segurança e máximo desempenho.",
];

const About = () => {
  return (
    <section id="sobre" className="section-padding bg-gradient-dark scroll-mt-6">
      <div className="max-w-7xl mx-auto">
        <div className="reveal text-center mb-12 md:mb-16">
          <div className="flex items-center justify-center gap-2 mb-4">
            <Zap className="w-8 h-8 text-primary" />
            <span className="text-primary font-bold text-lg tracking-wider uppercase">
              Sobre a Maximus
            </span>
          </div>
          <h2 className="text-4xl md:text-5xl font-black mb-5 leading-tight text-balance">
            ELEVAMOS SEU <span className="gradient-text">POTENCIAL</span> AO MÁXIMO
          </h2>
          <p className="text-xl text-gray-300 max-w-2xl mx-auto">
            Somos especialistas em transformar corpos e mindset através de treinos personalizados e acompanhamento de alta performance.
          </p>
        </div>

        <div className="reveal-stagger grid lg:grid-cols-[16rem_minmax(0,1fr)] gap-8 lg:gap-16 items-center">
          <img
            src={trainerImage}
            alt="Adailton, treinador da Maximus Training"
            className="w-56 h-56 sm:w-64 sm:h-64 object-cover rounded-2xl energy-glow mx-auto lg:mx-0"
            style={{
              boxShadow:
                "0 0 30px hsl(45 100% 50% / 0.10), 0 0 60px hsl(45 100% 60% / 0.25)",
            }}
          />
          <div className="max-w-2xl mx-auto lg:mx-0 text-center lg:text-left">
            <h3 className="text-2xl md:text-3xl font-bold mb-4">Quem é Adailton?</h3>
            <p className="text-lg md:text-xl text-gray-300 leading-relaxed">
              Adailton tem 26 anos. É bacharel em Educação Física e pós-graduado em Biomecânica e Reabilitação Musculoesquelética.
            </p>
            <p className="mt-5 inline-flex items-center gap-2 bg-card border border-primary/30 rounded-lg px-5 py-3 font-semibold text-primary">
              <Award className="w-5 h-5 shrink-0" />
              Certificação Internacional em Performance
            </p>
          </div>
        </div>

        <div className="reveal-stagger grid md:grid-cols-3 gap-8 lg:gap-12 mt-14 md:mt-20">
          {chapters.map((chapter) => (
            <p key={chapter} className="text-base md:text-lg text-gray-300 leading-relaxed max-w-prose">
              {chapter}
            </p>
          ))}
        </div>

        <div className="reveal max-w-3xl mt-14 md:mt-20">
          <h3 className="text-2xl font-bold mb-4">Transformação é nosso DNA</h3>
          <p className="text-lg text-gray-300 leading-relaxed">
            Na Maximus Training, cada treino é estrategicamente desenhado para maximizar seus resultados. Nossa metodologia combina técnicas avançadas com acompanhamento humanizado, garantindo que você alcance seu melhor potencial.
          </p>
        </div>

        <div className="reveal-stagger grid sm:grid-cols-2 xl:grid-cols-4 gap-5 mt-12 md:mt-16">
          {credentials.map((credential) => (
            <div
              key={credential.title}
              className="bg-card border border-primary/15 rounded-xl px-5 py-6 flex flex-col items-start gap-2"
            >
              <div className="flex items-center justify-center bg-primary/10 rounded-full p-2 mb-1">
                <credential.icon className="w-6 h-6 text-primary" />
              </div>
              <h4 className="font-bold text-base text-white">{credential.title}</h4>
              <p className="text-sm text-gray-300 leading-relaxed">{credential.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default About;
