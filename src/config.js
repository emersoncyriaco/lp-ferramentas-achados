import fotoParafusadeira from "./assets/produtos/parafusadeira.webp"; // unsplash.com/photos/EJU7A__krX0
import fotoFuradeira from "./assets/produtos/furadeira-impacto.webp"; // unsplash.com/photos/QQTDwZcRTRI
import fotoBrocas from "./assets/produtos/jogo-brocas.webp"; // unsplash.com/photos/tXq2I0rLlag

/*
  Configuração da página de captura (Torque Ofertas).

  LINK_DO_GRUPO: link de rodízio do painel de leads (escolhe o grupo e redireciona para o convite do WhatsApp).
  O script do Pixel (public/index.html) reconhece esse link: no clique, registra o Contact/Lead e
  leva junto o id do evento e os cookies do anúncio. Também funciona com um convite direto
  (https://chat.whatsapp.com/...). Links wa.me NÃO são registrados.
*/
export const LINK_DO_GRUPO = "https://evolution-capi-lead.fly.dev/g/emerson/emersonvip01";

/*
  Exemplos de oferta que aparecem no "celular" do topo (no formato do modelo do kit).
  São só ilustrativos: troque à vontade. O desconto é calculado sozinho.
  Fotos: banco gratuito Unsplash (licença com uso comercial liberado e sem crédito obrigatório),
  em src/assets/produtos. Para trocar, ponha a nova foto lá (600 x 375 px, WebP) e mude o import.
*/

export const OFERTAS_EXEMPLO = [
  { nome: "Parafusadeira 12V", detalhe: "2 baterias · maleta", de: 399.9, por: 249.9, foto: fotoParafusadeira },
  { nome: "Furadeira de impacto", detalhe: "650W · 220V", de: 289.9, por: 199.9, foto: fotoFuradeira },
  { nome: "Jogo de brocas e bits", detalhe: "100 peças · estojo", de: 129.9, por: 79.9, foto: fotoBrocas },
];
