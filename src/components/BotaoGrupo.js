import { LINK_DO_GRUPO } from "../config";
import { IconeWhatsApp, IconeSeta } from "./Icones";

// Botão principal: abre o grupo do WhatsApp (link em src/config.js).
export default function BotaoGrupo({ children = "Entrar no grupo grátis", variante = "", id, onClick }) {
  return (
    <a
      id={id}
      className={`botao ${variante ? `botao--${variante}` : ""}`}
      href={LINK_DO_GRUPO}
      target="_blank"
      rel="noopener noreferrer"
      onClick={onClick}
      data-cta
    >
      <IconeWhatsApp className="botao__icone" />
      <span>{children}</span>
      <IconeSeta className="botao__seta" />
    </a>
  );
}
