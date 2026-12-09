import BotaoGrupo from "../components/BotaoGrupo";
import Porca from "../components/Porca";
import "../styles/ChamadaFinal.css";

export default function ChamadaFinal() {
  return (
    <section className="final" id="entrar">
      <div className="final__caixa" data-revela>
        <Porca className="final__porca" />
        <p className="selo selo--escuro">Torque Ofertas</p>
        <h2>Força no preço.</h2>
        <p>Entre no grupo e receba as ofertas de ferramentas direto no seu WhatsApp.</p>
        <BotaoGrupo variante="escuro" />
        <small>Grátis · Sai quando quiser</small>
      </div>
    </section>
  );
}
