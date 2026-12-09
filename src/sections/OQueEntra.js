import { IconeRaio, IconeChave, IconeMaleta } from "../components/Icones";
import "../styles/OQueEntra.css";

const itens = [
  { Icone: IconeRaio, titulo: "Elétricas", texto: "Furadeiras, parafusadeiras, serras e lixadeiras." },
  { Icone: IconeChave, titulo: "Manuais", texto: "Chaves, alicates, martelos e kits." },
  { Icone: IconeMaleta, titulo: "Acessórios", texto: "Brocas, discos, maletas e baterias." },
];

export default function OQueEntra() {
  return (
    <section className="secao" id="o-que-entra">
      <div className="secao__cabeca">
        <p className="selo" data-revela>O que entra no grupo</p>
        <h2 data-revela>Só ferramenta com preço que baixou.</h2>
        <p data-revela>Cada oferta tem o preço conferido antes de ir para o grupo.</p>
      </div>
      <div className="itens">
        {itens.map(({ Icone, titulo, texto }, i) => (
          <article className="item" key={titulo} data-revela style={{ "--d": `${i * 0.08}s` }}>
            <span className="item__icone"><Icone /></span>
            <div>
              <h3>{titulo}</h3>
              <p>{texto}</p>
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}
