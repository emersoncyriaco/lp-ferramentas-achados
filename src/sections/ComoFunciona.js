import { IconeWhatsApp, IconeSino, IconeEscudo } from "../components/Icones";
import "../styles/ComoFunciona.css";

const passos = [
  { Icone: IconeWhatsApp, titulo: "Toque no botão", texto: "Ele abre o grupo direto no seu WhatsApp." },
  { Icone: IconeEscudo, titulo: "Entre no grupo", texto: "É grátis, e só os admins postam: nada de conversa." },
  { Icone: IconeSino, titulo: "Ative as notificações", texto: "As melhores ofertas acabam em minutos." },
];

export default function ComoFunciona() {
  return (
    <section className="secao secao--escura" id="como-funciona">
      <div className="secao__cabeca">
        <p className="selo" data-revela>Como funciona</p>
        <h2 data-revela>Três toques e pronto.</h2>
      </div>
      <ol className="passos">
        {passos.map(({ Icone, titulo, texto }, i) => (
          <li className="passo" key={titulo} data-revela style={{ "--d": `${i * 0.1}s` }}>
            <span className="passo__num">{i + 1}</span>
            <div>
              <h3><Icone />{titulo}</h3>
              <p>{texto}</p>
            </div>
          </li>
        ))}
      </ol>
    </section>
  );
}
