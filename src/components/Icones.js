// Ícones desenhados em SVG (traço no mesmo peso da tipografia). O símbolo da marca está em Porca.js.
const base = { viewBox: "0 0 24 24", "aria-hidden": true, focusable: "false" };
const traco = { fill: "none", stroke: "currentColor", strokeWidth: 2, strokeLinecap: "round", strokeLinejoin: "round" };

export const IconeWhatsApp = (p) => (
  <svg {...base} {...p}>
    <path fill="currentColor" d="M17.47 14.38c-.3-.15-1.76-.87-2.03-.97-.27-.1-.47-.15-.67.15-.2.3-.77.97-.94 1.16-.17.2-.35.22-.64.07-.3-.15-1.26-.46-2.39-1.47-.88-.79-1.48-1.76-1.65-2.06-.17-.3-.02-.46.13-.6.13-.14.3-.35.45-.52.15-.18.2-.3.3-.5.1-.2.05-.37-.03-.52-.07-.15-.67-1.61-.92-2.2-.24-.58-.49-.5-.67-.51h-.57c-.2 0-.52.07-.8.37-.27.3-1.04 1.02-1.04 2.48s1.07 2.88 1.21 3.07c.15.2 2.1 3.2 5.08 4.49.71.3 1.26.49 1.7.62.71.23 1.36.2 1.87.12.57-.09 1.76-.72 2-1.41.25-.7.25-1.29.18-1.42-.08-.12-.28-.2-.57-.34M12.05 21.79h-.01a9.87 9.87 0 0 1-5.03-1.38l-.36-.21-3.74.98 1-3.65-.24-.37a9.86 9.86 0 0 1-1.51-5.26c0-5.45 4.44-9.88 9.89-9.88 2.64 0 5.12 1.03 6.99 2.9a9.83 9.83 0 0 1 2.89 7c0 5.45-4.44 9.88-9.88 9.88m8.41-18.3A11.82 11.82 0 0 0 12.05 0C5.5 0 .16 5.34.16 11.89c0 2.1.55 4.14 1.59 5.95L.06 24l6.3-1.65a11.88 11.88 0 0 0 5.68 1.45h.01c6.55 0 11.89-5.34 11.89-11.89 0-3.18-1.24-6.17-3.48-8.42" />
  </svg>
);
export const IconeSeta = (p) => (<svg {...base} {...p}><path {...traco} d="M5 12h14m-6-6 6 6-6 6" /></svg>);
export const IconeCheck = (p) => (<svg {...base} {...p}><path {...traco} strokeWidth="2.6" d="m5 12.5 4.5 4.5L19 7.5" /></svg>);
export const IconeRaio = (p) => (<svg {...base} {...p}><path {...traco} d="M13 2 4 14h7l-1 8 9-12h-7l1-8Z" /></svg>);
export const IconeChave = (p) => (<svg {...base} {...p}><path {...traco} d="M14.7 6.3a4 4 0 0 0 5 5L22 13.6l-1.4 1.4-2.3-2.3-7 7a2.1 2.1 0 0 1-3-3l7-7-2.3-2.3L14.4 6a4 4 0 0 0 .3.3Z" /><path {...traco} d="M19.5 4.5a4 4 0 0 0-5.6 5.6" /></svg>);
export const IconeMaleta = (p) => (<svg {...base} {...p}><rect {...traco} x="3" y="8" width="18" height="12" rx="2" /><path {...traco} d="M8.5 8V6a2 2 0 0 1 2-2h3a2 2 0 0 1 2 2v2M3 13h18M10 13v2.5h4V13" /></svg>);
export const IconeSino = (p) => (<svg {...base} {...p}><path {...traco} d="M6 8a6 6 0 1 1 12 0c0 7 3 8 3 8H3s3-1 3-8M10.3 20a1.9 1.9 0 0 0 3.4 0" /></svg>);
export const IconeEscudo = (p) => (<svg {...base} {...p}><path {...traco} d="M12 3 4 6v6c0 5 3.5 8 8 9 4.5-1 8-4 8-9V6l-8-3Z" /><path {...traco} d="m8.5 12 2.5 2.5 4.5-5" /></svg>);
export const IconeMegafone = (p) => (<svg {...base} {...p}><path {...traco} d="M3 11v2a1 1 0 0 0 1 1h2l5 4V6L6 10H4a1 1 0 0 0-1 1ZM15.5 8.5a5 5 0 0 1 0 7M18.5 5.5a9 9 0 0 1 0 13" /></svg>);
export const IconeFechar = (p) => (<svg {...base} {...p}><path {...traco} d="M6 6l12 12M18 6 6 18" /></svg>);
