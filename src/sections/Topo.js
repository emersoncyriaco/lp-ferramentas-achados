import logo from "../assets/Torque_Ofertas_Kit_de_Marca/01_logos/svg/Torque_logo_horizontal_transparente_claro.svg";
import "../styles/Topo.css";

// Barra do topo: logo da Torque e o selo "grupo grátis".
export default function Topo() {
  return (
    <header className="topo">
      <a href="#inicio" className="topo__logo">
        <img src={logo} alt="Torque Ofertas" width="1320" height="380" />
      </a>
      <span className="topo__selo">Grupo grátis</span>
    </header>
  );
}
