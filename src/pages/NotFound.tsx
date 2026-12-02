import { useLocation } from "react-router-dom";
import { useEffect } from "react";

const HOME_TITLE = "Maximus Training | Treino personalizado com avaliação grátis";

const NotFound = () => {
  const location = useLocation();

  useEffect(() => {
    document.title = "Página não encontrada | Maximus Training";
    const robots = document.querySelector('meta[name="robots"]');
    const previous = robots?.getAttribute("content");
    robots?.setAttribute("content", "noindex, nofollow");

    return () => {
      document.title = HOME_TITLE;
      if (previous) robots?.setAttribute("content", previous);
    };
  }, [location.pathname]);

  return (
    <main className="min-h-screen flex items-center justify-center bg-background text-foreground px-6">
      <div className="text-center max-w-md">
        <p className="text-primary font-bold tracking-wider mb-3">404</p>
        <h1 className="text-4xl font-black mb-4">Página não encontrada</h1>
        <p className="text-lg text-gray-300 mb-8">
          Esse endereço não existe. Volte para a página da Maximus Training.
        </p>
        <a href="/" className="btn-primary inline-flex items-center justify-center">
          Voltar ao início
        </a>
      </div>
    </main>
  );
};

export default NotFound;
