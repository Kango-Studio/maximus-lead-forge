import { Instagram } from "lucide-react";
import { FaWhatsapp } from "react-icons/fa";
import logo from "@/assets/logo-maximus.png";

const links = [
  ["#sobre", "Sobre a Maximus"],
  ["#fundador", "Fundador"],
  ["#results", "Resultados"],
  ["#metodologia", "Método"],
  ["#contato", "Avaliação"],
  ["#faq", "FAQ"],
];

const Footer = () => (
  <footer className="border-t border-white/10 bg-black px-4">
    <div className="mx-auto max-w-7xl">
      <div className="grid gap-8 py-12 md:grid-cols-[1fr_auto_auto] lg:gap-20">
        <div>
          <img src={logo} alt="Maximus Training" className="h-14 w-auto" loading="lazy" />
          <p className="mt-4 max-w-xs text-muted-foreground">Ciência aplicada ao treinamento. Resultados construídos naturalmente.</p>
        </div>

        <nav aria-label="Navegação do rodapé">
          <ul className="grid grid-cols-2 gap-x-6 gap-y-3 text-sm">
            {links.map(([href, label]) => (
              <li key={href}><a href={href} className="text-muted-foreground transition-colors hover:text-primary">{label}</a></li>
            ))}
          </ul>
        </nav>

        <div className="space-y-3 text-sm">
          <a href="mailto:contato@maximustraining.com" className="break-words text-muted-foreground transition-colors hover:text-primary">
            contato@maximustraining.com
          </a>
          <div className="flex gap-3">
            <a href="https://www.instagram.com/maxiimustraining/" target="_blank" rel="me noopener noreferrer" aria-label="Instagram da Maximus Training" className="grid size-11 place-items-center rounded-md border border-white/15 transition-colors hover:text-primary">
              <Instagram className="size-5" aria-hidden="true" />
            </a>
            <a href="https://wa.me/5531996399607" target="_blank" rel="noopener noreferrer" aria-label="WhatsApp da Maximus Training" className="grid size-11 place-items-center rounded-md border border-white/15 transition-colors hover:text-primary">
              <FaWhatsapp className="size-5" aria-hidden="true" />
            </a>
          </div>
        </div>
      </div>

      <div className="flex flex-col gap-3 border-t border-white/10 py-6 text-sm text-muted-foreground md:flex-row md:justify-between">
        <p>© Maximus Training. Todos os direitos reservados.</p>
        <p>Os resultados podem variar de pessoa para pessoa.</p>
      </div>
    </div>
  </footer>
);

export default Footer;
