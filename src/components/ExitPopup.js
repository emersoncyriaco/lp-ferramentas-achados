import { useEffect, useRef, useState } from "react";
import { LINK_DO_GRUPO } from "../config";
import Porca from "./Porca";
import { IconeWhatsApp, IconeFechar } from "./Icones";
import "../styles/ExitPopup.css";

/*
  DOWNSELL: quando a pessoa toca em "voltar", aparece um alerta: não perca a oportunidade de comprar tudo mais barato.
  Uma vez por visita (sessionStorage).

  Como o "voltar" é segurado: a página cria uma entrada extra no histórico do navegador ("guarda").
  - Ao abrir a página: funciona nos navegadores que aceitam guarda sem interação.
  - No primeiro toque/clique/tecla que o navegador conta como interação (navigator.userActivation):
    o Chrome só respeita guardas criadas depois de uma interação (as outras ele pula no "voltar").
  Se a pessoa só rolou a página e nunca tocou em nada, o Chrome pode sair direto: limite do navegador.

  Botões do alerta:
  - "Entrar no grupo": abre o grupo.
  - "Não, obrigado": sai de verdade (volta para onde a pessoa estava).
  - X, Esc ou toque fora: fecha e continua na página.
  Só o "voltar" abre o alerta, no celular e no computador. (O gatilho de "mouse saindo pelo topo"
  foi retirado: no MacBook ele disparava logo ao abrir, quando o cursor passava pela barra do navegador.)
*/
const CHAVE = "exitPopupShown";
const jaMostrado = () => { try { return sessionStorage.getItem(CHAVE) === "true"; } catch { return false; } };
const marcarMostrado = () => { try { sessionStorage.setItem(CHAVE, "true"); } catch {} };

export default function ExitPopup() {
  const [aberto, setAberto] = useState(false);
  const saindo = useRef(false);

  useEffect(() => {
    if (jaMostrado()) return;

    const guarda = () => window.history.pushState({ torqueGuarda: true }, "", window.location.href);

    // 1) ao abrir a página (o StrictMode do React roda o efeito duas vezes: não duplica)
    if (!window.history.state?.torqueGuarda) guarda();

    // 2) no primeiro toque, clique ou tecla que valha como interação (exceto no botão do grupo).
    //    Arrastar para rolar não conta para o Chrome; então espera um toque de verdade.
    let ativado = false;
    const EVENTOS = ["pointerdown", "pointerup", "touchend", "click", "keydown"];
    const aoInteragir = (e) => {
      if (ativado || jaMostrado()) return;
      if (e.target?.closest?.("[data-cta]")) return;
      const ua = navigator.userActivation;
      if (ua ? !ua.isActive : !(e.type === "click" || e.type === "keydown")) return;
      ativado = true;
      guarda();
    };
    EVENTOS.forEach((t) => document.addEventListener(t, aoInteragir, true));

    // quem toca em "entrar no grupo" não vê o alerta depois
    const entrou = (e) => { if (e.target?.closest?.("[data-cta]")) marcarMostrado(); };
    document.addEventListener("click", entrou);

    // "voltar": mostra o alerta (ou, se a pessoa escolheu sair, continua saindo)
    const aoVoltar = () => {
      if (saindo.current) { window.history.back(); return; }
      if (jaMostrado()) return;
      marcarMostrado();
      setAberto(true);
    };
    window.addEventListener("popstate", aoVoltar);

    return () => {
      EVENTOS.forEach((t) => document.removeEventListener(t, aoInteragir, true));
      document.removeEventListener("click", entrou);
      window.removeEventListener("popstate", aoVoltar);
    };
  }, []);

  useEffect(() => {
    if (!aberto) return;
    const esc = (e) => e.key === "Escape" && setAberto(false);
    document.addEventListener("keydown", esc);
    return () => document.removeEventListener("keydown", esc);
  }, [aberto]);

  const naoObrigado = () => {
    saindo.current = true;
    setAberto(false);
    window.history.back();
  };

  return (
    <div className={`saida ${aberto ? "saida--on" : ""}`} onClick={() => setAberto(false)} aria-hidden={!aberto}>
      <div className="saida__caixa" onClick={(e) => e.stopPropagation()} role="alertdialog" aria-modal="true" aria-labelledby="saida-titulo" aria-describedby="saida-texto">
        <button className="saida__fechar" type="button" onClick={() => setAberto(false)} aria-label="Fechar e continuar na página"><IconeFechar /></button>
        <Porca className="saida__porca" girando={aberto} />
        <p className="selo">Espera!</p>
        <h2 id="saida-titulo">Não perca a oportunidade de comprar tudo mais barato.</h2>
        <p id="saida-texto">No grupo, você recebe as ofertas de ferramentas direto no WhatsApp, com o preço conferido. É grátis, e as melhores acabam em minutos.</p>
        <a className="botao" href={LINK_DO_GRUPO} target="_blank" rel="noopener noreferrer" data-cta onClick={() => setAberto(false)}>
          <IconeWhatsApp className="botao__icone" />
          <span>Entrar no grupo grátis</span>
        </a>
        <button className="saida__nao" type="button" onClick={naoObrigado}>Não, obrigado. Quero sair.</button>
      </div>
    </div>
  );
}
