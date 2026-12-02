import { useEffect, useState } from "react";
import { FaWhatsapp } from "react-icons/fa";

export function WhatsAppButton() {
  const [hidden, setHidden] = useState(false);

  useEffect(() => {
    const section = document.getElementById("contato");
    if (!section) return;

    const observer = new IntersectionObserver(
      ([entry]) => setHidden(entry.isIntersecting),
      { threshold: 0.25 },
    );
    observer.observe(section);
    return () => observer.disconnect();
  }, []);

  return (
    <a
      href="https://wa.me/5531996399607?text=Ol%C3%A1!%20Quero%20transformar%20meu%20corpo%20com%20a%20Maximus%20Training."
      target="_blank"
      rel="noopener noreferrer"
      aria-hidden={hidden}
      tabIndex={hidden ? -1 : undefined}
      className={`
        fixed z-50
        bottom-6 right-6
        bg-gradient-primary
        rounded-full
        p-4
        shadow-xl
        flex items-center justify-center
        hover:scale-105
        hover:bg-primary/90
        transition-opacity duration-200
        ${hidden ? "pointer-events-none opacity-0" : "opacity-100"}
      `}
      aria-label="Fale com a Maximus no WhatsApp"
      style={{
        boxShadow: "0 8px 24px 0 rgba(0,0,0,0.20)",
      }}
    >
      <FaWhatsapp size={32} className="text-white" />
    </a>
  );
}
