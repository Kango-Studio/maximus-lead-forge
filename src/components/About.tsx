import { ArrowDownRight } from "lucide-react";
import trainerImage from "@/assets/trainer.jpg";

const principles = [
  ["Fisiologia do exercício", "Entender como o corpo responde ao esforço orienta a escolha da intensidade e dos intervalos."],
  ["Biomecânica", "A análise do movimento orienta a escolha e a execução dos exercícios para cada pessoa."],
  ["Variáveis do treinamento", "Séries, repetições, intervalos e intensidade têm um propósito dentro do treino."],
];

const About = () => (
  <>
    <section id="sobre" aria-labelledby="science-title" className="section-padding scroll-mt-6 border-y border-white/10 bg-card">
      <div className="mx-auto grid max-w-7xl gap-12 lg:grid-cols-2 lg:gap-20">
        <div className="reveal section-motion-heading">
          <h2 id="science-title" className="editorial-title">
            Ciência aplicada <span className="text-primary">ao treinamento.</span>
          </h2>
          <p className="mt-6 text-xl font-semibold">Resultados construídos naturalmente.</p>
          <p className="editorial-copy mt-4">
            A Maximus Training nasceu para ensinar pessoas a treinar melhor, entendendo os princípios científicos por trás de cada decisão. A metodologia é fundamentada em evidências e respeita os objetivos e a individualidade de cada aluno.
          </p>
          <p className="editorial-copy mt-4">
            Ensinamos os princípios do treino para que cada pessoa desenvolva força, saúde e autonomia de forma sustentável.
          </p>
        </div>
        <dl className="reveal-stagger border-t border-white/15">
          {principles.map(([title, description]) => (
            <div key={title} className="border-b border-white/15 py-6">
              <dt className="flex items-center gap-3 text-lg font-semibold">
                <ArrowDownRight className="size-5 shrink-0 text-primary" aria-hidden="true" />
                {title}
              </dt>
              <dd className="editorial-copy mt-2 pl-8">{description}</dd>
            </div>
          ))}
        </dl>
      </div>
    </section>

    <section id="fundador" aria-labelledby="founder-title" className="section-padding scroll-mt-6">
      <div className="mx-auto grid max-w-7xl items-center gap-10 md:grid-cols-[minmax(0,4fr)_minmax(0,5fr)] lg:gap-24">
        <figure className="founder-portrait relative aspect-[4/5] overflow-hidden bg-card reveal">
          <img src={trainerImage} alt="Adailton Guilherme, fundador da Maximus Training" width="960" height="1280" loading="lazy" decoding="async" className="h-full w-full object-cover object-center" />
        </figure>
        <div className="reveal section-motion-heading">
          <h2 id="founder-title" className="editorial-title">Quem está por trás da Maximus?</h2>
          <p className="mt-6 text-xl font-bold text-primary">Adailton Guilherme</p>
          <p className="mt-1 text-muted-foreground">Fundador da Maximus Training</p>
          <div className="editorial-copy mt-6 space-y-4">
            <p>Aos 26 anos, Adailton é profissional de Educação Física formado pelo UNIBH e pós-graduado em Biomecânica e Reabilitação Musculoesquelética.</p>
            <p>Já ajudou mais de 100 pessoas a desenvolver força, hipertrofia, condicionamento e saúde por meio do treinamento físico, sem recorrer a métodos milagrosos ou recursos farmacológicos para construir seus resultados.</p>
            <p>Sua filosofia é levar o conhecimento dos artigos científicos à prática, respeitando os objetivos de cada pessoa e desenvolvendo disciplina, autonomia e confiança.</p>
          </div>
        </div>
      </div>
    </section>
  </>
);

export const FounderStory = () => (
  <section aria-labelledby="story-title" className="section-padding founder-story relative isolate overflow-hidden bg-primary text-primary-foreground">
    <div className="mx-auto grid max-w-7xl items-start gap-8 lg:grid-cols-2 lg:gap-20">
      <h2 id="story-title" className="editorial-title reveal section-motion-heading">Mais do que treinar,<br className="hidden sm:block" /> é sobre viver.</h2>
      <blockquote className="reveal space-y-5 text-lg leading-relaxed md:text-xl">
        <p>Passei por um tratamento contra o câncer e vivi de perto o quanto a saúde, a força e a possibilidade de realizar atividades simples podem ganhar um significado completamente diferente.</p>
        <p>Essa experiência reforçou algo em que sempre acreditei: o treinamento físico precisa estar a serviço da vida.</p>
        <p>A Maximus representa essa filosofia: ciência, disciplina, saúde e desenvolvimento humano.</p>
        <footer className="border-t border-black/25 pt-4 text-sm font-bold">Adailton Guilherme</footer>
      </blockquote>
    </div>
  </section>
);

export default About;
