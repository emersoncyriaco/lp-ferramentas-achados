import { Fragment } from "react";
import "../styles/Faixa.css";

// Faixa âmbar com o que entra no grupo, em movimento contínuo.
const itens = ["Furadeiras", "Parafusadeiras", "Serras", "Lixadeiras", "Chaves", "Alicates", "Brocas", "Discos", "Maletas", "Baterias"];

export default function Faixa() {
  const lista = [...itens, ...itens];
  return (
    <div className="faixa" role="img" aria-label={`No grupo: ${itens.join(", ")}.`}>
      <div className="faixa__trilho" aria-hidden="true">
        {lista.map((t, i) => (
          <Fragment key={i}><span>{t}</span><i /></Fragment>
        ))}
      </div>
    </div>
  );
}
