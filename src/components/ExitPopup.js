
import { useEffect, useState } from "react";
import "../styles/ExitPopup.css";

export default function ExitPopup() {
  const [isOpen, setIsOpen] = useState(false);

  useEffect(() => {
    // Se o downsell já apareceu nesta sessão, não intercepta novamente.
    if (sessionStorage.getItem("exitPopupShown") === "true") {
      return;
    }

    let allowBack = false;

    // Cria uma entrada adicional no histórico do navegador.
    const addHistoryGuard = () => {
      window.history.pushState(
        { exitPopupGuard: true },
        "",
        window.location.href
      );
    };

    // Evita duplicar a entrada em ambientes como React StrictMode.
    if (!window.history.state?.exitPopupGuard) {
      addHistoryGuard();
    }

    const handleBack = () => {
      // Permite a navegação quando o usuário fecha o popup.
      if (allowBack) return;

      // Não exibe novamente depois da primeira tentativa.
      if (sessionStorage.getItem("exitPopupShown") === "true") {
        return;
      }

      sessionStorage.setItem("exitPopupShown", "true");

      // Exibe o downsell.
      setIsOpen(true);

      // Mantém o visitante na página enquanto o popup está aberto.
      addHistoryGuard();
    };

    window.addEventListener("popstate", handleBack);

    return () => {
      window.removeEventListener("popstate", handleBack);
    };
  }, []);

  const closePopup = () => {
    setIsOpen(false);

    // Libera a navegação normal.
    // Remove a entrada adicional do histórico.
    window.history.back();
  };

  const goToOffer = () => {
    window.location.href = "https://wa.me/5581983188776";
  };

  if (!isOpen) return null;

  return (
    <div className="exit-overlay" onClick={closePopup}>
      <div
        className="exit-modal"
        onClick={(event) => event.stopPropagation()}
        role="dialog"
        aria-modal="true"
        aria-labelledby="exit-title"
      >
        <button
          className="exit-close"
          onClick={closePopup}
          aria-label="Fechar oferta"
        >
          ×
        </button>

        <span className="exit-tag">
          ESPERE! TEMOS UMA OFERTA
        </span>

        <h2 id="exit-title">
          Não vá embora ainda!
        </h2>

        <p>
          Temos uma condição especial para você
          aproveitar esta oportunidade.
        </p>

        <button
          className="exit-cta"
          onClick={goToOffer}
        >
          QUERO APROVEITAR A OFERTA
        </button>

        <button
          className="exit-dismiss"
          onClick={closePopup}
        >
          Não, obrigado. Quero sair.
        </button>
      </div>
    </div>
  );
}
