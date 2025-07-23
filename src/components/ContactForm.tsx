import { useState } from "react";
import { Zap, Send, Phone, Mail, Target } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { useToast } from "@/hooks/use-toast";

const ContactForm = () => {
  const { toast } = useToast();
  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);
    
    // Simulate form submission
    setTimeout(() => {
      setIsSubmitting(false);
      toast({
        title: "Formulário enviado com sucesso!",
        description: "Em breve entraremos em contato para sua avaliação gratuita.",
      });
    }, 2000);
  };

  return (
    <section className="section-padding bg-background">
      <div className="max-w-7xl mx-auto">
        {/* Section Header */}
        <div className="text-center mb-16">
          <div className="flex items-center justify-center gap-2 mb-4">
            <Zap className="w-8 h-8 text-primary" />
            <span className="text-primary font-bold text-lg tracking-wider">COMECE AGORA</span>
          </div>
          <h2 className="text-4xl md:text-5xl font-black mb-6">
            INICIE SUA <span className="gradient-text">TRANSFORMAÇÃO</span>
          </h2>
          <p className="text-xl text-gray-300 max-w-3xl mx-auto">
            Preencha o formulário e receba uma avaliação gratuita personalizada
          </p>
        </div>

        <div className="grid lg:grid-cols-2 gap-16 items-start">
          {/* Contact Form */}
          <Card className="bg-card border-primary/20">
            <CardHeader className="text-center">
              <CardTitle className="text-2xl font-bold">
                <span className="gradient-text">AVALIAÇÃO GRATUITA</span>
              </CardTitle>
              <p className="text-gray-400">
                Sem compromisso. Vamos conhecer seus objetivos e criar sua estratégia.
              </p>
            </CardHeader>
            
            <CardContent>
              <form onSubmit={handleSubmit} className="space-y-6">
                <div className="grid md:grid-cols-2 gap-4">
                  <div>
                    <Label htmlFor="name" className="text-sm font-semibold text-gray-300">
                      Nome Completo *
                    </Label>
                    <Input 
                      id="name"
                      type="text"
                      required
                      className="mt-2 bg-input border-primary/20 focus:border-primary"
                      placeholder="Seu nome completo"
                    />
                  </div>
                  
                  <div>
                    <Label htmlFor="email" className="text-sm font-semibold text-gray-300">
                      E-mail *
                    </Label>
                    <Input 
                      id="email"
                      type="email"
                      required
                      className="mt-2 bg-input border-primary/20 focus:border-primary"
                      placeholder="seu@email.com"
                    />
                  </div>
                </div>

                <div>
                  <Label htmlFor="phone" className="text-sm font-semibold text-gray-300">
                    WhatsApp *
                  </Label>
                  <Input 
                    id="phone"
                    type="tel"
                    required
                    className="mt-2 bg-input border-primary/20 focus:border-primary"
                    placeholder="(11) 99999-9999"
                  />
                </div>

                <div>
                  <Label className="text-sm font-semibold text-gray-300">
                    Objetivo Principal *
                  </Label>
                  <Select required>
                    <SelectTrigger className="mt-2 bg-input border-primary/20 focus:border-primary">
                      <SelectValue placeholder="Selecione seu objetivo" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="perder-peso">Perder Peso</SelectItem>
                      <SelectItem value="ganhar-massa">Ganhar Massa Muscular</SelectItem>
                      <SelectItem value="definir">Definição Muscular</SelectItem>
                      <SelectItem value="performance">Melhorar Performance</SelectItem>
                      <SelectItem value="saude">Saúde e Bem-estar</SelectItem>
                      <SelectItem value="competicao">Preparação para Competição</SelectItem>
                    </SelectContent>
                  </Select>
                </div>

                <div>
                  <Label className="text-sm font-semibold text-gray-300">
                    Modalidade Preferida
                  </Label>
                  <Select>
                    <SelectTrigger className="mt-2 bg-input border-primary/20 focus:border-primary">
                      <SelectValue placeholder="Como prefere treinar?" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="online">Online</SelectItem>
                      <SelectItem value="presencial">Presencial</SelectItem>
                      <SelectItem value="consultoria">Consultoria VIP</SelectItem>
                      <SelectItem value="nao-sei">Ainda não sei</SelectItem>
                    </SelectContent>
                  </Select>
                </div>

                <Button 
                  type="submit" 
                  className="btn-primary w-full text-lg py-6"
                  disabled={isSubmitting}
                >
                  {isSubmitting ? (
                    <div className="flex items-center gap-2">
                      <div className="w-5 h-5 border-2 border-current border-t-transparent rounded-full animate-spin" />
                      Enviando...
                    </div>
                  ) : (
                    <>
                      <Send className="w-5 h-5 mr-2" />
                      COMEÇAR MINHA TRANSFORMAÇÃO
                    </>
                  )}
                </Button>
              </form>
            </CardContent>
          </Card>

          {/* Contact Info & Benefits */}
          <div className="space-y-8">
            {/* Contact Info */}
            <Card className="bg-card border-primary/20">
              <CardContent className="p-8">
                <h3 className="text-xl font-bold mb-6">Fale Conosco Diretamente</h3>
                
                <div className="space-y-4">
                  <div className="flex items-center gap-4">
                    <div className="bg-primary/10 rounded-lg p-3">
                      <Phone className="w-6 h-6 text-primary" />
                    </div>
                    <div>
                      <div className="font-semibold">WhatsApp</div>
                      <div className="text-gray-400">(11) 99999-9999</div>
                    </div>
                  </div>
                  
                  <div className="flex items-center gap-4">
                    <div className="bg-primary/10 rounded-lg p-3">
                      <Mail className="w-6 h-6 text-primary" />
                    </div>
                    <div>
                      <div className="font-semibold">E-mail</div>
                      <div className="text-gray-400">contato@maximustraining.com</div>
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>

            {/* What Happens Next */}
            <Card className="bg-card border-primary/20">
              <CardContent className="p-8">
                <h3 className="text-xl font-bold mb-6 flex items-center gap-2">
                  <Target className="w-6 h-6 text-primary" />
                  O que acontece depois?
                </h3>
                
                <div className="space-y-4">
                  <div className="flex items-start gap-3">
                    <div className="w-6 h-6 bg-primary rounded-full flex items-center justify-center text-black font-bold text-sm mt-1">1</div>
                    <div>
                      <div className="font-semibold">Contato Imediato</div>
                      <div className="text-gray-400 text-sm">Entramos em contato em até 2 horas</div>
                    </div>
                  </div>
                  
                  <div className="flex items-start gap-3">
                    <div className="w-6 h-6 bg-primary rounded-full flex items-center justify-center text-black font-bold text-sm mt-1">2</div>
                    <div>
                      <div className="font-semibold">Avaliação Gratuita</div>
                      <div className="text-gray-400 text-sm">Análise completa dos seus objetivos</div>
                    </div>
                  </div>
                  
                  <div className="flex items-start gap-3">
                    <div className="w-6 h-6 bg-primary rounded-full flex items-center justify-center text-black font-bold text-sm mt-1">3</div>
                    <div>
                      <div className="font-semibold">Estratégia Personalizada</div>
                      <div className="text-gray-400 text-sm">Criamos seu plano de transformação</div>
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
      </div>
    </section>
  );
};

export default ContactForm;