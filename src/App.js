import { useEffect } from "react";
import Topo from "./sections/Topo";
import Hero from "./sections/Hero";
import Faixa from "./sections/Faixa";
import OQueEntra from "./sections/OQueEntra";
import ComoFunciona from "./sections/ComoFunciona";
import ChamadaFinal from "./sections/ChamadaFinal";
import Rodape from "./sections/Rodape";
import BotaoFixo from "./components/BotaoFixo";
import ExitPopup from "./components/ExitPopup";
import "./App.css";

/*
  Página de captura da Torque Ofertas: um objetivo só, levar a pessoa para o grupo do WhatsApp.
  Link do grupo e exemplos de oferta: src/config.js.
*/
function App() {
  // elementos com data-revela aparecem ao entrar na tela
  useEffect(() => {
    const els = document.querySelectorAll("[data-revela]");
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches || !("IntersectionObserver" in window)) {
      els.forEach((el) => el.classList.add("revelado"));
      return;
    }
    const io = new IntersectionObserver((entradas) => {
      entradas.forEach((e) => {
        if (e.isIntersecting) { e.target.classList.add("revelado"); io.unobserve(e.target); }
      });
    }, { rootMargin: "0px 0px -8% 0px" });
    els.forEach((el) => io.observe(el));
    return () => io.disconnect();
  }, []);

  return (
    <>
      <Topo />
      <main>
        <Hero />
        <Faixa />
        <OQueEntra />
        <ComoFunciona />
        <ChamadaFinal />
      </main>
      <Rodape />
      <BotaoFixo />
      <ExitPopup />
    </>
  );
}

export default App;
