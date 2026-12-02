import { useState } from "react";
import { Zap, Phone, Mail, Target } from "lucide-react";
import { FaWhatsapp } from "react-icons/fa";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { useToast } from "@/hooks/use-toast";

const WHATSAPP_NUMBER = "5531996399607";

const goals = [
  { value: "perder-peso", label: "Perder peso" },
  { value: "ganhar-massa", label: "Ganhar massa muscular" },
  { value: "definir", label: "Definição muscular" },
  { value: "performance", label: "Melhorar performance" },
  { value: "saude", label: "Saúde e bem-estar" },
  { value: "competicao", label: "Preparação para competição" },
] as const;

const modalities = [
  { value: "online", label: "Online" },
  { value: "presencial", label: "Presencial" },
  { value: "consultoria", label: "Consultoria VIP" },
  { value: "nao-sei", label: "Ainda não sei" },
] as const;

const steps = [
  {
    title: "Contato imediato",
    detail: "A mensagem chega direto no WhatsApp da Maximus.",
  },
  {
    title: "Avaliação gratuita",
    detail: "Analisamos seu objetivo, rotina e ponto de partida.",
  },
  {
    title: "Estratégia personalizada",
    detail: "Você recebe um plano feito para o seu caso.",
  },
];

const fieldClass = "mt-2 h-12 bg-input border-primary/20 focus:border-primary";

const ContactForm = () => {
  const { toast } = useToast();
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [phone, setPhone] = useState("");
  const [goal, setGoal] = useState("");
  const [modality, setModality] = useState("");
  const [goalError, setGoalError] = useState("");

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();

    if (!goal) {
      setGoalError("Escolha o objetivo principal para montar a mensagem.");
      document.getElementById("goal")?.focus();
      return;
    }

    const goalLabel = goals.find((item) => item.value === goal)?.label ?? goal;
    const modalityLabel = modalities.find((item) => item.value === modality)?.label;

    const message = [
      "Olá! Quero minha avaliação gratuita na Maximus Training.",
      "",
      `Nome: ${name.trim()}`,
      `WhatsApp: ${phone.trim()}`,
      `E-mail: ${email.trim()}`,
      `Objetivo: ${goalLabel}`,
      modalityLabel ? `Modalidade: ${modalityLabel}` : null,
    ]
      .filter((line) => line !== null)
      .join("\n");

    const url = `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(message)}`;
    const opened = window.open(url, "_blank", "noopener,noreferrer");

    if (!opened) {
      window.location.href = url;
    }

    toast({
      title: "WhatsApp aberto",
      description: "Sua mensagem já está preenchida. É só enviar.",
    });
  };

  return (
    <section id="contato" className="section-padding bg-background scroll-mt-6">
      <div className="max-w-7xl mx-auto">
        <div className="reveal section-motion-heading text-center mb-10 md:mb-14 max-w-3xl mx-auto">
          <div className="flex items-center justify-center gap-2 mb-4">
            <Zap className="w-6 h-6 md:w-8 md:h-8 text-primary" />
            <span className="text-primary font-bold text-base md:text-lg tracking-wider">COMECE AGORA</span>
          </div>
          <h2 className="text-3xl md:text-4xl lg:text-5xl font-black mb-4 text-balance">
            INICIE SUA <span className="gradient-text">TRANSFORMAÇÃO</span>
          </h2>
          <p className="text-lg md:text-xl text-gray-300">
            Preencha os dados e a mensagem abre no WhatsApp, pronta para enviar.
          </p>
        </div>

        <div className="reveal-stagger grid lg:grid-cols-12 gap-8 lg:gap-12 items-start">
          <Card className="lg:col-span-7 bg-card border-primary/20">
            <CardHeader className="text-center px-5 pt-6 pb-2 md:px-8 md:pt-8">
              <CardTitle className="text-xl md:text-2xl font-bold">
                <span className="gradient-text">AVALIAÇÃO GRATUITA</span>
              </CardTitle>
              <p className="text-gray-300 text-sm md:text-base">
                Sem compromisso. Conta o objetivo e a gente monta a estratégia.
              </p>
            </CardHeader>

            <CardContent className="px-5 pb-6 pt-4 md:px-8 md:pb-8">
              <form onSubmit={handleSubmit} className="space-y-5">
                <div>
                  <Label htmlFor="name" className="text-sm font-semibold text-gray-300">
                    Nome completo *
                  </Label>
                  <Input
                    id="name"
                    name="name"
                    type="text"
                    required
                    autoComplete="name"
                    value={name}
                    onChange={(event) => setName(event.target.value)}
                    className={fieldClass}
                    placeholder="Seu nome completo"
                  />
                </div>

                <div className="grid sm:grid-cols-2 gap-4">
                  <div>
                    <Label htmlFor="phone" className="text-sm font-semibold text-gray-300">
                      WhatsApp *
                    </Label>
                    <Input
                      id="phone"
                      name="phone"
                      type="tel"
                      required
                      autoComplete="tel"
                      inputMode="tel"
                      value={phone}
                      onChange={(event) => setPhone(event.target.value)}
                      className={fieldClass}
                      placeholder="(31) 99999-9999"
                    />
                  </div>

                  <div>
                    <Label htmlFor="email" className="text-sm font-semibold text-gray-300">
                      E-mail *
                    </Label>
                    <Input
                      id="email"
                      name="email"
                      type="email"
                      required
                      autoComplete="email"
                      value={email}
                      onChange={(event) => setEmail(event.target.value)}
                      className={fieldClass}
                      placeholder="seu@email.com"
                    />
                  </div>
                </div>

                <div className="grid sm:grid-cols-2 gap-4">
                  <div>
                    <Label htmlFor="goal" className="text-sm font-semibold text-gray-300">
                      Objetivo principal *
                    </Label>
                    <Select
                      value={goal || undefined}
                      onValueChange={(value) => {
                        setGoal(value);
                        setGoalError("");
                      }}
                    >
                      <SelectTrigger
                        id="goal"
                        aria-invalid={goalError ? true : undefined}
                        aria-describedby={goalError ? "goal-error" : undefined}
                        className={`${fieldClass} ${goalError ? "border-destructive" : ""}`}
                      >
                        <SelectValue placeholder="Selecione seu objetivo" />
                      </SelectTrigger>
                      <SelectContent>
                        {goals.map((item) => (
                          <SelectItem key={item.value} value={item.value}>
                            {item.label}
                          </SelectItem>
                        ))}
                      </SelectContent>
                    </Select>
                    {goalError ? (
                      <p id="goal-error" className="mt-2 text-sm text-destructive">
                        {goalError}
                      </p>
                    ) : null}
                  </div>

                  <div>
                    <Label htmlFor="modality" className="text-sm font-semibold text-gray-300">
                      Modalidade preferida
                    </Label>
                    <Select value={modality || undefined} onValueChange={setModality}>
                      <SelectTrigger id="modality" className={fieldClass}>
                        <SelectValue placeholder="Como prefere treinar?" />
                      </SelectTrigger>
                      <SelectContent>
                        {modalities.map((item) => (
                          <SelectItem key={item.value} value={item.value}>
                            {item.label}
                          </SelectItem>
                        ))}
                      </SelectContent>
                    </Select>
                  </div>
                </div>

                <div className="pt-1">
                  <Button type="submit" className="btn-primary w-full text-base md:text-lg py-6">
                    <FaWhatsapp className="w-5 h-5" />
                    Enviar no WhatsApp
                  </Button>
                  <p className="mt-3 text-center text-sm text-gray-400">
                    Abre uma conversa com a mensagem já escrita. Nada é enviado sozinho.
                  </p>
                </div>
              </form>
            </CardContent>
          </Card>

          <aside className="lg:col-span-5 rounded-xl border border-primary/20 bg-card p-6 md:p-8 flex flex-col gap-8">
            <div>
              <h3 className="text-lg md:text-xl font-bold mb-4">Fale direto</h3>
              <a
                href={`https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent("Olá! Quero minha avaliação gratuita na Maximus Training.")}`}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-4 rounded-lg p-3 -mx-3 hover:bg-primary/10 transition-colors"
              >
                <span className="bg-primary/10 rounded-lg p-3">
                  <Phone className="w-5 h-5 text-primary" />
                </span>
                <span>
                  <span className="block font-semibold">WhatsApp</span>
                  <span className="block text-gray-300">(31) 99639-9607</span>
                </span>
              </a>
              <div className="flex items-center gap-4 p-3 -mx-3">
                <span className="bg-primary/10 rounded-lg p-3">
                  <Mail className="w-5 h-5 text-primary" />
                </span>
                <span>
                  <span className="block font-semibold">E-mail</span>
                  <a href="mailto:contato@maximustraining.com" className="block text-gray-300 hover:text-primary transition-colors break-all">
                    contato@maximustraining.com
                  </a>
                </span>
              </div>
            </div>

            <div className="border-t border-border pt-8">
              <h3 className="text-lg md:text-xl font-bold mb-5 flex items-center gap-2">
                <Target className="w-5 h-5 text-primary" />
                O que acontece depois
              </h3>
              <ol className="space-y-5">
                {steps.map((step, index) => (
                  <li key={step.title} className="flex items-start gap-3">
                    <span className="w-7 h-7 shrink-0 bg-primary rounded-full flex items-center justify-center text-black font-bold text-sm">
                      {index + 1}
                    </span>
                    <span>
                      <span className="block font-semibold">{step.title}</span>
                      <span className="block text-sm text-gray-300 mt-0.5">{step.detail}</span>
                    </span>
                  </li>
                ))}
              </ol>
            </div>
          </aside>
        </div>
      </div>
    </section>
  );
};

export default ContactForm;
