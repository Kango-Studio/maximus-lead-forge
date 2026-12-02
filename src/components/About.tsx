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

const About = () => {
  return (
    <section id="sobre" className="section-padding bg-gradient-dark scroll-mt-6">
      <div className="max-w-7xl mx-auto">
        {/* Section Header */}
        <div className="text-center mb-20">
          <div className="flex items-center justify-center gap-2 mb-4">
            <Zap className="w-8 h-8 text-primary" />
            <span className="text-primary font-bold text-lg tracking-wider uppercase">
              Sobre a Maximus
            </span>
          </div>
          <h2 className="text-4xl md:text-5xl font-black mb-5 leading-tight">
            ELEVAMOS SEU <span className="gradient-text">POTENCIAL</span> AO MÁXIMO
          </h2>
          <p className="text-xl text-gray-300 max-w-2xl mx-auto">
            Somos especialistas em transformar corpos e mindset através de treinos personalizados e acompanhamento de alta performance.
          </p>
        </div>

        {/* Grid */}
        <div className="grid lg:grid-cols-2 gap-14 items-center">
          {/* Trainer Info */}
          <div>
            <div className="flex flex-col items-center lg:items-start">
              <div className="relative mb-8 w-64 h-64">
                <img
                  src={trainerImage}
                  alt="Adailton - Treinador Maximus Training"
                  className="w-64 h-64 object-cover rounded-2xl energy-glow "
                  style={{
                    boxShadow:
                      "0 0 30px hsl(45 100% 50% / 0.10), 0 0 60px hsl(45 100% 60% / 0.25)",
                  }}
                />
              </div>
              <h3 className="text-2xl font-bold mb-2 text-center lg:text-left w-full">
                Quem é Adailton?
              </h3>
              <p className="text-gray-300 text-lg leading-relaxed mb-3 text-center lg:text-left">
                Adailton tem 24 anos, é bacharel em Educação Física e pós-graduado em Biomecânica e Reabilitação Musculoesquelética. Atleta de futebol até os 18 anos, sua carreira foi interrompida por uma arritmia cardíaca, que o levou a passar por duas cirurgias.
              </p>
              <p className="text-gray-300 text-lg leading-relaxed mb-3 text-center lg:text-left">
                Foi nesse período de recuperação que ele descobriu a musculação e se apaixonou pela ciência que sustenta esse esporte. Determinado a recuperar a forma física e superar os quilos perdidos após a cirurgia, Adailton mergulhou profundamente no estudo da fisiologia, biomecânica e treinamento.
              </p>
              <p className="text-gray-300 text-lg leading-relaxed mb-4 text-center lg:text-left">
                Dessa dedicação nasceu a Maximus Training: um espaço onde o treino é orientado pela ciência, com foco em resultados reais, segurança e máximo desempenho.
              </p>
              <div className="flex justify-center lg:justify-start">
                <span className="inline-flex items-center gap-2 bg-card border border-primary/30 rounded-lg px-6 py-3 shadow-glow font-semibold text-primary mt-2">
                  <Award className="w-5 h-5" />
                  Certificação Internacional em Performance
                </span>
              </div>
            </div>
          </div>

          {/* Philosophy Section + Credentials */}
          <div>
            <div className="mb-8">
              <h3 className="text-2xl font-bold mb-4 text-center lg:text-left">
                Transformação é nosso DNA
              </h3>
              <p className="text-gray-300 text-lg leading-relaxed text-center lg:text-left">
                Na Maximus Training, cada treino é estrategicamente desenhado para maximizar seus resultados. Nossa metodologia combina técnicas avançadas com acompanhamento humanizado, garantindo que você alcance seu melhor potencial.
              </p>
            </div>

            {/* Credentials Grid */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
              {credentials.map((credential, index) => (
                <div
                  key={index}
                  className="bg-card border border-primary/15 rounded-xl px-5 py-6 flex flex-col items-start gap-2 shadow-lg hover:shadow-energy transition-shadow duration-300"
                >
                  <div className="flex items-center justify-center bg-primary/10 rounded-full p-2 mb-1">
                    <credential.icon className="w-6 h-6 text-primary" />
                  </div>
                  <h4 className="font-bold text-base text-white">{credential.title}</h4>
                  <p className="text-sm text-gray-400">{credential.description}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default About;
