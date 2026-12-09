import { useEffect, useState } from "react";
import { OFERTAS_EXEMPLO } from "../config";
import BotaoGrupo from "../components/BotaoGrupo";
import Porca from "../components/Porca";
import { IconeCheck } from "../components/Icones";
import "../styles/Hero.css";

const reais = (v) => v.toLocaleString("pt-BR", { style: "currency", currency: "BRL" });
const desconto = (o) => Math.round((1 - o.por / o.de) * 100);

/*
  Primeira tela: o que é, o botão e um "celular" com exemplos de oferta
  no formato do grupo (os exemplos trocam sozinhos; ficam em src/config.js).
*/
export default function Hero() {
  const [atual, setAtual] = useState(0);

  // pré-carrega as fotos das próximas ofertas (a troca fica sem piscar)
  useEffect(() => { OFERTAS_EXEMPLO.forEach((o) => { const i = new Image(); i.src = o.foto; }); }, []);

  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const t = setInterval(() => setAtual((n) => (n + 1) % OFERTAS_EXEMPLO.length), 4200);
    return () => clearInterval(t);
  }, []);

  const oferta = OFERTAS_EXEMPLO[atual];

  return (
    <section className="hero" id="inicio">
      <div className="hero__fundo" aria-hidden="true">
        <Porca className="hero__porca" />
      </div>

      <div className="hero__texto">
        <p className="selo entra" style={{ "--d": "0.05s" }}>
          <span className="selo__ponto" aria-hidden="true" />
          Grupo de ofertas no WhatsApp
        </p>

        <h1 className="hero__titulo entra" style={{ "--d": "0.15s" }}>
          Ofertas de ferramentas <span>direto no seu WhatsApp.</span>
        </h1>

        <p className="hero__sub entra" style={{ "--d": "0.3s" }}>
          Furadeiras, parafusadeiras, kits e acessórios do Mercado Livre, com o preço conferido antes de postar.
        </p>

        <div className="hero__acao entra" style={{ "--d": "0.42s" }}>
          <BotaoGrupo id="botao-topo" />
          <ul className="hero__garantias">
            <li><IconeCheck />Grátis</li>
            <li><IconeCheck />Só ofertas</li>
            <li><IconeCheck />Sai quando quiser</li>
          </ul>
        </div>
      </div>

      <div className="hero__celular entra" style={{ "--d": "0.25s" }} aria-hidden="true">
        <div className="celular">
          <div className="celular__topo">
            <span className="celular__foto"><Porca /></span>
            <span className="celular__nome">
              <b>Torque Ofertas | Ferramentas</b>
              <small>apenas admins enviam mensagens</small>
            </span>
          </div>

          <div className="celular__chat">
            <p className="celular__aviso">Exemplo de oferta</p>
            <article className="oferta" key={atual}>
              <img className="oferta__foto" src={oferta.foto} alt="" width="600" height="375" decoding="async" />
              <p className="oferta__selo"><Porca />Torque no preço</p>
              <p className="oferta__nome">{oferta.nome}</p>
              <p className="oferta__detalhe">{oferta.detalhe}</p>
              <p className="oferta__de">de <s>{reais(oferta.de)}</s></p>
              <p className="oferta__por">
                <span>por</span> {reais(oferta.por)} <em>-{desconto(oferta)}%</em>
              </p>
              <p className="oferta__link">Ver no Mercado Livre</p>
              <time>agora</time>
            </article>
            <div className="digitando"><i /><i /><i /></div>
          </div>
        </div>
      </div>
    </section>
  );
}
