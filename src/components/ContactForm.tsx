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
      <div className="max-w-7xl mx-auto px-2 sm:px-4">
        {/* Section Header */}
        <div className="text-center mb-12 md:mb-16">
          <div className="flex items-center justify-center gap-2 mb-4">
            <Zap className="w-6 h-6 md:w-8 md:h-8 text-primary" />
            <span className="text-primary font-bold text-base md:text-lg tracking-wider">COMECE AGORA</span>
          </div>
          <h2 className="text-3xl md:text-4xl lg:text-5xl font-black mb-4 md:mb-6">
            INICIE SUA <span className="gradient-text">TRANSFORMAÇÃO</span>
          </h2>
          <p className="text-lg md:text-xl text-gray-300 max-w-3xl mx-auto px-2">
            Preencha o formulário e receba uma avaliação gratuita personalizada
          </p>
        </div>

        <div className="grid lg:grid-cols-2 gap-6 md:gap-8 lg:gap-16 items-start">
          {/* Contact Form */}
          <Card className="bg-card border-primary/20">
            <CardHeader className="text-center p-4 md:p-6 lg:p-8">
              <CardTitle className="text-xl md:text-2xl font-bold">
                <span className="gradient-text">AVALIAÇÃO GRATUITA</span>
              </CardTitle>
              <p className="text-gray-400 text-sm md:text-base">
                Sem compromisso. Vamos conhecer seus objetivos e criar sua estratégia.
              </p>
            </CardHeader>
            
            <CardContent className="p-4 md:p-6 lg:p-8">
              <form onSubmit={handleSubmit} className="space-y-4 md:space-y-6">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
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
                    placeholder="(31) 99999-9999"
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
                  className="btn-primary w-full text-base md:text-lg py-4 md:py-6"
                  disabled={isSubmitting}
                >
                  {isSubmitting ? (
                    <div className="flex items-center gap-2">
                      <div className="w-4 h-4 md:w-5 md:h-5 border-2 border-current border-t-transparent rounded-full animate-spin" />
                      Enviando...
                    </div>
                  ) : (
                    <>
                      <Send className="w-4 h-4 md:w-5 md:h-5 mr-2" />
                      <span className="hidden sm:inline">COMEÇAR MINHA TRANSFORMAÇÃO</span>
                      <span className="sm:hidden">COMEÇAR AGORA</span>
                    </>
                  )}
                </Button>
              </form>
            </CardContent>
          </Card>

          {/* Contact Info & Benefits */}
          <div className="space-y-4 md:space-y-6 lg:space-y-8">
            {/* Contact Info */}
            <Card className="bg-card border-primary/20">
              <CardContent className="p-4 md:p-6 lg:p-8">
                <h3 className="text-lg md:text-xl font-bold mb-4 md:mb-6">Fale Conosco Diretamente</h3>
                
                <div className="space-y-3 md:space-y-4">
                  <div className="flex items-center gap-3 md:gap-4">
                    <div className="bg-primary/10 rounded-lg p-2 md:p-3">
                      <Phone className="w-5 h-5 md:w-6 md:h-6 text-primary" />
                    </div>
                    <div>
                      <div className="font-semibold text-sm md:text-base">WhatsApp</div>
                      <div className="text-gray-400 text-sm md:text-base">(31) 99639-9607</div>
                    </div>
                  </div>
                  
                  <div className="flex items-center gap-3 md:gap-4">
                    <div className="bg-primary/10 rounded-lg p-2 md:p-3">
                      <Mail className="w-5 h-5 md:w-6 md:h-6 text-primary" />
                    </div>
                    <div>
                      <div className="font-semibold text-sm md:text-base">E-mail</div>
                      <div className="text-gray-400 text-sm md:text-base">contato@maximustraining.com</div>
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>

            {/* What Happens Next */}
            <Card className="bg-card border-primary/20">
              <CardContent className="p-4 md:p-6 lg:p-8">
                <h3 className="text-lg md:text-xl font-bold mb-4 md:mb-6 flex items-center gap-2">
                  <Target className="w-5 h-5 md:w-6 md:h-6 text-primary" />
                  O que acontece depois?
                </h3>
                
                <div className="space-y-3 md:space-y-4">
                  <div className="flex items-start gap-3">
                    <div className="w-5 h-5 md:w-6 md:h-6 bg-primary rounded-full flex items-center justify-center text-black font-bold text-xs md:text-sm mt-1">1</div>
                    <div>
                      <div className="font-semibold text-sm md:text-base">Contato Imediato</div>
                      <div className="text-gray-400 text-xs md:text-sm">Entramos em contato em até 2 horas</div>
                    </div>
                  </div>
                  
                  <div className="flex items-start gap-3">
                    <div className="w-5 h-5 md:w-6 md:h-6 bg-primary rounded-full flex items-center justify-center text-black font-bold text-xs md:text-sm mt-1">2</div>
                    <div>
                      <div className="font-semibold text-sm md:text-base">Avaliação Gratuita</div>
                      <div className="text-gray-400 text-xs md:text-sm">Análise completa dos seus objetivos</div>
                    </div>
                  </div>
                  
                  <div className="flex items-start gap-3">
                    <div className="w-5 h-5 md:w-6 md:h-6 bg-primary rounded-full flex items-center justify-center text-black font-bold text-xs md:text-sm mt-1">3</div>
                    <div>
                      <div className="font-semibold text-sm md:text-base">Estratégia Personalizada</div>
                      <div className="text-gray-400 text-xs md:text-sm">Criamos seu plano de transformação</div>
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