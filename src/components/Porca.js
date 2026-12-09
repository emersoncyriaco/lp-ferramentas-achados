// Símbolo da Torque: porca sextavada com "%" (o mesmo desenho do kit de marca).
// A cor vem do CSS (currentColor). Com `girando`, a porca dá o "aperto" ao entrar na tela.
export default function Porca({ className = "", girando = false }) {
  return (
    <svg className={`porca ${girando ? "porca--aperto" : ""} ${className}`} viewBox="0 0 200 200" aria-hidden="true" focusable="false">
      <path fillRule="evenodd" fill="currentColor" d="M100 6 L182 53 L182 147 L100 194 L18 147 L18 53 Z M100 46 a54 54 0 1 0 0.01 0 Z" />
      <line x1="76" y1="128" x2="124" y2="72" stroke="currentColor" strokeWidth="13" strokeLinecap="round" />
      <circle cx="78" cy="78" r="11" fill="currentColor" />
      <circle cx="122" cy="122" r="11" fill="currentColor" />
    </svg>
  );
}
