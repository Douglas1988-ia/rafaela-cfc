// ================= Sons da diva: trechos das músicas da Rafaela =================
// Os trechos ficam em sons_dados.js (gerado por _fontes/gera_sons.py) e funcionam sem internet.
const Sons = (() => {
  const CHAVE_SOM = "rafaela_cfc_som"; // separada do progresso: zerar o progresso não mexe no som
  let ctx = null, ligado = true, atual = null, pedido = 0, abriu = false;
  const CHAVE_FILA = "rafaela_cfc_fila";
  const prontos = {};
  let filas = {};
  try { filas = JSON.parse(localStorage.getItem(CHAVE_FILA)) || {}; } catch (e) {}
  try { ligado = localStorage.getItem(CHAVE_SOM) !== "0"; } catch (e) {}

  function contexto() {
    if (!ctx) {
      const C = window.AudioContext || window.webkitAudioContext;
      if (!C) return null;
      ctx = new C();
    }
    return ctx;
  }
  // o navegador só libera o som depois de um toque; o iPhone também pausa em segundo plano
  function acordar() {
    const c = contexto();
    if (c && c.state !== "running") { const p = c.resume(); if (p) p.catch(() => {}); }
    return c;
  }
  function carregar(nome, i) {
    const chave = nome + i;
    if (!prontos[chave]) prontos[chave] = new Promise((ok, falha) => {
      const bin = atob(SONS_DADOS[nome][i]), b = new Uint8Array(bin.length);
      for (let k = 0; k < bin.length; k++) b[k] = bin.charCodeAt(k);
      contexto().decodeAudioData(b.buffer, ok, falha);
    });
    return prontos[chave];
  }
  function parar() {
    pedido++;
    if (!atual) return;
    const { fonte, volume } = atual; atual = null;
    try { // some em 0,08 s, sem estalo
      volume.gain.setValueAtTime(1, ctx.currentTime);
      volume.gain.linearRampToValueAtTime(0, ctx.currentTime + 0.08);
      fonte.stop(ctx.currentTime + 0.1);
    } catch (e) {}
  }
  // Cada momento tem uma fila embaralhada: um trecho só volta depois que todos os outros tocaram.
  // A fila fica guardada, então vale também de um dia para o outro.
  function fila(nome) {
    const n = SONS_DADOS[nome].length;
    let f = filas[nome];
    if (!f || f.n !== n || !Array.isArray(f.resta)) f = filas[nome] = { n, resta: [], ultimo: -1 };
    if (!f.resta.length) {
      f.resta = [...Array(n).keys()];
      for (let i = n - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [f.resta[i], f.resta[j]] = [f.resta[j], f.resta[i]]; }
      if (n > 1 && f.resta[0] === f.ultimo) f.resta.push(f.resta.shift()); // não emenda dois iguais
    }
    return f;
  }
  function preparar(nome) { carregar(nome, fila(nome).resta[0]).catch(() => {}); } // próximo trecho pronto, sem atraso
  function sortear(nome) {
    const f = fila(nome), i = f.ultimo = f.resta.shift();
    try { localStorage.setItem(CHAVE_FILA, JSON.stringify(filas)); } catch (e) {}
    return i;
  }
  function tocar(nome) {
    if (!ligado) return;
    try { // som nunca pode atrapalhar o quiz
      const c = acordar();
      if (!c) return;
      parar(); // um trecho por vez
      const meu = pedido;
      const i = sortear(nome), som = carregar(nome, i);
      delete prontos[nome + i]; // libera a memória do que já tocou
      preparar(nome);
      som.then(audio => {
        if (meu !== pedido || !ligado) return;
        const fonte = c.createBufferSource(), volume = c.createGain();
        fonte.buffer = audio; fonte.connect(volume).connect(c.destination);
        atual = { fonte, volume, nome, i };
        fonte.onended = () => { if (atual && atual.fonte === fonte) atual = null; };
        fonte.start();
      }).catch(() => {});
    } catch (e) {}
  }
  // música de abertura: uma vez por vez que o app é aberto
  function abrir() {
    if (abriu) return;
    abriu = true;
    const dica = document.querySelector("#dica-som"); if (dica) dica.style.visibility = "hidden";
    tocar("abertura");
  }
  function iniciar() {
    pintar();
    const dica = document.querySelector("#dica-som");
    if (dica && !ligado) dica.style.visibility = "hidden";
    try {
      const c = contexto();
      if (!c) return;
      Object.keys(SONS_DADOS).forEach(preparar);
      // onde o aparelho permite, toca assim que abre; senão, no primeiro toque na tela
      const tentar = () => { if (c.state === "running") abrir(); };
      c.addEventListener("statechange", tentar); tentar();
      ["touchend", "click", "keydown"].forEach(ev => document.addEventListener(ev, () => { if (!abriu) { acordar(); abrir(); } }, { capture: true, once: true }));
      document.addEventListener("visibilitychange", () => { if (document.hidden) parar(); });
    } catch (e) {}
  }
  function pintar() {
    document.querySelectorAll(".btn-som").forEach(b => {
      b.textContent = ligado ? "🔊" : "🔇";
      b.setAttribute("aria-label", ligado ? "Desligar os sons" : "Ligar os sons");
    });
  }
  function alternar() {
    ligado = !ligado;
    try { localStorage.setItem(CHAVE_SOM, ligado ? "1" : "0"); } catch (e) {}
    pintar();
    if (ligado) tocar("acerto"); else parar();
    return ligado;
  }
  return { tocar, parar, alternar, iniciar, tocando: () => atual && atual.nome, trecho: () => atual && atual.i };
})();
