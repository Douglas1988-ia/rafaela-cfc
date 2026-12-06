// Logo "Rafaela": silhueta de menina com rabo de cavalo, corações e nome em letra cursiva rosa
function logoSVG(id, comSilhueta) {
  const coracao = "M10 18 C10 18 0 11 0 5.5 A5 5 0 0 1 10 4 A5 5 0 0 1 20 5.5 C20 11 10 18 10 18Z";
  const silhueta = comSilhueta === false ? "" : `
  <g transform="translate(78,0)">
    <!-- coração vazado atrás -->
    <path d="${coracao}" transform="translate(-6,52) scale(5.2) rotate(-12 10 10)" fill="none" stroke="#e6007e" stroke-width="0.7"/>
    <!-- rabo de cavalo -->
    <path d="M128 44 C150 16 192 26 188 70 C186 96 168 110 176 130 C181 142 196 140 194 126 C202 150 170 162 160 142 C150 122 168 100 164 76 C162 58 150 50 136 58 Z" fill="url(#grad-${id})"/>
    <path d="M128 44 C150 16 192 26 188 70 C186 96 168 110 176 130 C181 142 196 140 194 126 C202 150 170 162 160 142 C150 122 168 100 164 76 C162 58 150 50 136 58 Z" fill="url(#cor-${id})"/>
    <!-- cabeça e rosto (perfil voltado à esquerda) -->
    <path d="M106 28 C76 28 58 48 60 78 C61 88 56 95 50 104 C47 109 51 112 58 113 C56 118 60 121 57 125 C59 128 61 131 58 135 C60 143 67 147 77 147 C83 147 87 151 87 161 L84 188 L130 188 C122 170 124 152 136 136 C152 118 152 88 144 66 C138 44 124 28 106 28 Z" fill="url(#grad-${id})"/>
    <path d="M106 28 C76 28 58 48 60 78 C61 88 56 95 50 104 C47 109 51 112 58 113 C56 118 60 121 57 125 C59 128 61 131 58 135 C60 143 67 147 77 147 C83 147 87 151 87 161 L84 188 L130 188 C122 170 124 152 136 136 C152 118 152 88 144 66 C138 44 124 28 106 28 Z" fill="url(#cor-${id})"/>
    <!-- laço -->
    <g transform="translate(134,44) rotate(20)">
      <path d="M0 0 C-14 -12 -16 8 0 0 C14 -12 16 8 0 0Z" fill="#ff3d9a" stroke="#fff" stroke-width="1.5"/>
      <circle r="3.4" fill="#fff"/>
    </g>
    <!-- coraçõezinhos -->
    <path d="${coracao}" transform="translate(14,150) scale(1.1)" fill="#e6007e"/>
    <path d="${coracao}" transform="translate(196,84) scale(0.9)" fill="#e6007e"/>
    <path d="${coracao}" transform="translate(200,150) scale(0.6)" fill="#ff5fb0"/>
    <path d="${coracao}" transform="translate(30,182) scale(0.6)" fill="#ff5fb0"/>
  </g>`;
  const yTexto = comSilhueta === false ? 92 : 268;
  const altura = comSilhueta === false ? 130 : 310;
  return `
<svg viewBox="0 0 380 ${altura}" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Rafaela">
  <defs>
    <linearGradient id="grad-${id}" x1="0" y1="0" x2="0" y2="1">
      <stop offset="0" stop-color="#ff6fbf"/><stop offset="1" stop-color="#e6007e"/>
    </linearGradient>
    <pattern id="cor-${id}" width="18" height="16" patternUnits="userSpaceOnUse" patternTransform="rotate(-15)">
      <path d="${coracao}" transform="scale(0.45) translate(2,4)" fill="#ffc2e2" opacity=".85"/>
      <path d="${coracao}" transform="translate(9,8) scale(0.3)" fill="#ff9fd2" opacity=".9"/>
    </pattern>
    <filter id="brilho-${id}" x="-10%" y="-10%" width="120%" height="130%">
      <feDropShadow dx="0" dy="3" stdDeviation="2.5" flood-color="#b3005f" flood-opacity=".35"/>
    </filter>
  </defs>
  ${silhueta}
  <g filter="url(#brilho-${id})" transform="rotate(-6 190 ${yTexto})">
    <text x="190" y="${yTexto}" text-anchor="middle" font-family="Pacifico, cursive" font-size="86"
      fill="#e6007e" stroke="#fff" stroke-width="7" paint-order="stroke" stroke-linejoin="round">Rafaela</text>
  </g>
  <path d="${coracao}" transform="translate(318,${yTexto - 92}) scale(1.3) rotate(18 10 10)" fill="#e6007e"/>
</svg>`;
}
