import { useEffect, useRef, useState } from "react";
import { LINK_DO_GRUPO } from "../config";
import Porca from "./Porca";
import { IconeWhatsApp, IconeFechar } from "./Icones";
import "../styles/ExitPopup.css";

/*
  DOWNSELL: quando a pessoa toca em "voltar", aparece um alerta chamando para entrar no grupo.
  Uma vez por visita (sessionStorage).

  Como o "voltar" é segurado: a página cria uma entrada extra no histórico do navegador ("guarda").
  - Ao abrir a página: funciona nos navegadores que aceitam guarda sem interação.
  - No primeiro toque/clique/tecla: o Chrome só respeita guardas criadas depois de uma interação
    (as criadas sem interação ele pula ao tocar em "voltar").
  Se a pessoa só rolou a página e nunca tocou em nada, o Chrome pode sair direto: limite do navegador.

  Botões do alerta:
  - "Entrar no grupo": abre o grupo.
  - "Não, obrigado": sai de verdade (volta para onde a pessoa estava).
  - X, Esc ou toque fora: fecha e continua na página.
  No computador, o alerta também aparece quando o mouse sai pelo topo da janela.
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

    // 2) no primeiro toque, clique ou tecla (exceto no botão do grupo)
    let ativado = false;
    const aoInteragir = (e) => {
      if (ativado || jaMostrado()) return;
      if (e.target?.closest?.("[data-cta]")) return;
      ativado = true;
      guarda();
    };
    document.addEventListener("click", aoInteragir, true);
    document.addEventListener("keydown", aoInteragir, true);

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

    // computador: mouse saindo pelo topo da janela
    const mouseSaindo = (e) => {
      if (window.innerWidth <= 900 || e.clientY > 0 || e.relatedTarget || jaMostrado()) return;
      marcarMostrado();
      setAberto(true);
    };
    document.addEventListener("mouseout", mouseSaindo);

    return () => {
      document.removeEventListener("click", aoInteragir, true);
      document.removeEventListener("keydown", aoInteragir, true);
      document.removeEventListener("click", entrou);
      window.removeEventListener("popstate", aoVoltar);
      document.removeEventListener("mouseout", mouseSaindo);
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
        <h2 id="saida-titulo">Não vá sem entrar no grupo.</h2>
        <p id="saida-texto">As melhores ofertas de ferramentas acabam em minutos. Entre grátis e receba direto no seu WhatsApp.</p>
        <a className="botao" href={LINK_DO_GRUPO} target="_blank" rel="noopener noreferrer" data-cta onClick={() => setAberto(false)}>
          <IconeWhatsApp className="botao__icone" />
          <span>Entrar no grupo grátis</span>
        </a>
        <button className="saida__nao" type="button" onClick={naoObrigado}>Não, obrigado. Quero sair.</button>
      </div>
    </div>
  );
}
