import { useEffect, useState } from "react";
import BotaoGrupo from "./BotaoGrupo";
import "../styles/BotaoFixo.css";

// Botão fixo no rodapé do celular: aparece quando o botão do topo sai da tela
// e some quando a chamada final está visível (para não repetir dois botões).
export default function BotaoFixo() {
  const [visivel, setVisivel] = useState(false);

  useEffect(() => {
    const topo = document.getElementById("botao-topo");
    const final = document.getElementById("entrar");
    if (!topo || !final) return;
    const estado = { topo: true, final: false };
    const io = new IntersectionObserver((entradas) => {
      entradas.forEach((e) => {
        if (e.target === topo) estado.topo = e.isIntersecting;
        if (e.target === final) estado.final = e.isIntersecting;
      });
      setVisivel(!estado.topo && !estado.final);
    });
    io.observe(topo);
    io.observe(final);
    return () => io.disconnect();
  }, []);

  return (
    <div className={`fixo ${visivel ? "fixo--on" : ""}`} aria-hidden={!visivel}>
      <BotaoGrupo variante="fixo" />
    </div>
  );
}
