import logo from "../assets/Torque_Ofertas_Kit_de_Marca/01_logos/svg/Torque_logo_horizontal_transparente_claro.svg";
import "../styles/Rodape.css";

export default function Rodape() {
  return (
    <footer className="rodape">
      <img src={logo} alt="Torque Ofertas" width="1320" height="380" />
      <span>© {new Date().getFullYear()} Torque Ofertas</span>
    </footer>
  );
}
