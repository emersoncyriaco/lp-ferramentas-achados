
import logo from "../assets/Logo.png";

function Hero() {
  return (
    <section className="hero">

      <div className="hero-logo">
        <img src={logo} alt="Logo" />

        <p>
          Ofertas de ferramentas todo dia no seu WhatsApp
        </p>
      </div>

      <div className="hero-actions">
        <a
          href="https://wa.me/5581983188776"
          className="hero-button"
        >
          <img
            src="https://cdn.simpleicons.org/whatsapp/ffffff"
            alt=""
            className="whatsapp-icon"
          />
          ENTRAR NO GRUPO
        </a>
      </div>

      <div className="hero-descriptions">
        <p>+100 ofertas por dia · 106 mil já entraram</p>
      </div>

      <div className="hero-descriptions-2">
        <span>De graça. Sai quando quiser.</span>
      </div>

    </section>
  );
}

export default Hero;
