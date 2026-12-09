import { IconeRaio, IconeChave, IconeMaleta } from "../components/Icones";
// fotos do banco gratuito Unsplash (720 x 450 px, WebP)
import fotoEletricas from "../assets/produtos/eletricas.webp"; // unsplash.com/photos/xoxnfVIE7Qw
import fotoManuais from "../assets/produtos/manuais.webp"; // unsplash.com/photos/Rf9eElW3Qxo
import fotoAcessorios from "../assets/produtos/acessorios.webp"; // unsplash.com/photos/jrimgKE71NQ
import "../styles/OQueEntra.css";

const itens = [
  { Icone: IconeRaio, titulo: "Elétricas", texto: "Furadeiras, parafusadeiras, serras e lixadeiras.", foto: fotoEletricas },
  { Icone: IconeChave, titulo: "Manuais", texto: "Chaves, alicates, martelos e kits.", foto: fotoManuais },
  { Icone: IconeMaleta, titulo: "Acessórios", texto: "Brocas, discos, maletas e baterias.", foto: fotoAcessorios },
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
        {itens.map(({ Icone, titulo, texto, foto }, i) => (
          <article className="item" key={titulo} data-revela style={{ "--d": `${i * 0.08}s` }}>
            <div className="item__foto">
              <img src={foto} alt="" width="720" height="450" loading="lazy" decoding="async" />
            </div>
            <div className="item__corpo">
              <span className="item__icone"><Icone /></span>
              <div>
                <h3>{titulo}</h3>
                <p>{texto}</p>
              </div>
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}
