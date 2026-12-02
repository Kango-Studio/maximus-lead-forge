import { Instagram, Zap, Shield, Award } from "lucide-react";
import { FaWhatsapp } from "react-icons/fa";
import logo from "@/assets/logo-maximus.png";

const Footer = () => {
  return (
    <footer className="bg-black border-t border-primary/20">
      <div className="max-w-7xl mx-auto px-4">
        {/* Main Footer Content */}
        <div className="reveal-stagger py-16 grid md:grid-cols-4 gap-8">
          {/* Brand Column */}
          <div className="md:col-span-2">
            <div className="mb-6">
              <img src={logo} alt="Maximus Training" className="h-16 mb-4" />
              <h3 className="text-2xl font-black mb-2">
                <span className="gradient-text">MAXIMUS TRAINING</span>
              </h3>
              <p className="text-gray-400 leading-relaxed max-w-md">
                Transformamos corpos e vidas através de treinos personalizados e 
                metodologia comprovada. Mais de 500 alunos já alcançaram seus objetivos conosco.
              </p>
            </div>
            
            {/* Social Media */}
            <div>
              <h4 className="font-bold text-lg mb-4 flex items-center gap-2">
                <Zap className="w-5 h-5 text-primary" />
                Redes Sociais
              </h4>
              <div className="flex gap-4">
                <a
                  href="https://www.instagram.com/maxiimustraining?knvt=MWxpOHRucDZ0Z25pZw=="
                  target="_blank"
                  rel="me noopener noreferrer"
                  aria-label="Instagram da Maximus Training"
                  className="bg-card p-3 rounded-lg hover:bg-primary/10 transition-colors group"
                >
                  <Instagram className="w-6 h-6 text-gray-400 group-hover:text-primary" />
                </a>
                <a
                  href="https://wa.me/5531996399607?text=Ol%C3%A1!%20Quero%20transformar%20meu%20corpo%20com%20a%20Maximus%20Training."
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="WhatsApp da Maximus Training"
                  className="bg-card p-3 rounded-lg hover:bg-primary/10 transition-colors group"
                >
                  <FaWhatsapp className="w-6 h-6 text-gray-400 group-hover:text-primary" />
                </a>
              </div>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="font-bold text-lg mb-6">Links Rápidos</h4>
            <ul className="space-y-3">
              <li><a href="#sobre" className="text-gray-400 hover:text-primary transition-colors">Sobre Nós</a></li>
              <li><a href="#results" className="text-gray-400 hover:text-primary transition-colors">Resultados</a></li>
              <li><a href="#metodologia" className="text-gray-400 hover:text-primary transition-colors">Metodologia</a></li>
              <li><a href="#contato" className="text-gray-400 hover:text-primary transition-colors">Contato</a></li>
              <li><a href="#faq" className="text-gray-400 hover:text-primary transition-colors">FAQ</a></li>
            </ul>
          </div>

          {/* Contact Info */}
          <div>
            <h4 className="font-bold text-lg mb-6">Contato</h4>
            <div className="space-y-3">
              <div>
                <div className="font-semibold text-primary mb-1">WhatsApp</div>
                <a
                  href="https://wa.me/5531996399607"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-gray-400 hover:text-primary transition-colors"
                >
                  (31) 99639-9607
                </a>
              </div>
              <div>
                <div className="font-semibold text-primary mb-1">E-mail</div>
                <a href="mailto:contato@maximustraining.com" className="text-gray-400 hover:text-primary transition-colors break-all">
                  contato@maximustraining.com
                </a>
              </div>
              {/* <div>
                <div className="font-semibold text-primary mb-1">Horário</div>
                <div className="text-gray-400">Seg-Sex: 6h às 22h<br />Sáb: 8h às 18h</div>
              </div> */}
            </div>
          </div>
        </div>

        {/* Certifications & Guarantees */}
        <div className="reveal py-8 border-t border-gray-800">
          <div className="grid md:grid-cols-3 gap-6 text-center">
            <div className="flex items-center justify-center gap-3">
              <Shield className="w-8 h-8 text-primary" />
              <div>
                <div className="font-bold">Garantia Total</div>
                <div className="text-gray-400 text-sm">30 dias de satisfação</div>
              </div>
            </div>
            
            <div className="flex items-center justify-center gap-3">
              <Award className="w-8 h-8 text-primary" />
              <div>
                <div className="font-bold">Certificação</div>
                <div className="text-gray-400 text-sm">Internacional em Performance</div>
              </div>
            </div>
            
            <div className="flex items-center justify-center gap-3">
              <Zap className="w-8 h-8 text-primary" />
              <div>
                <div className="font-bold">Metodologia</div>
                <div className="text-gray-400 text-sm">Comprovada cientificamente</div>
              </div>
            </div>
          </div>
        </div>

        {/* Bottom Footer */}
        <div className="py-6 border-t border-gray-800">
          <div className="flex flex-col md:flex-row justify-between items-center gap-4">
            <div className="text-gray-400 text-sm">
              © 2025 Maximus Training. Todos os direitos reservados.
            </div>
            
            <div className="text-gray-400 text-sm text-center md:text-right">
              <p className="mb-1">
                <strong>Disclaimer:</strong> Os resultados podem variar de pessoa para pessoa.
              </p>
              <p>
                Consulte sempre um médico antes de iniciar qualquer programa de exercícios.
              </p>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;