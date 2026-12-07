import LogoAmazon from "../assets/LogoAmazon.jpeg";
import LogoShopee from "../assets/LogoShopee.jpeg";
import LogoMercadoLivre from "../assets/LogoMercadoLivre.jpeg";
import "../styles/Marketplaces.css";

function LogoMarketplaces() { 
    return (

        <div className="nome-marketplace">
            <h2>Marketplaces</h2>
            <div className="logos-marketplaces">
                <img src={LogoAmazon} alt="Logos de Marketplaces" />
                <img src={LogoShopee} alt="Logos de Marketplaces" />
                <img src={LogoMercadoLivre} alt="Logos de Marketplaces" />
            </div>
        </div>
    );

}   
export default LogoMarketplaces;