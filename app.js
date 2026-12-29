// ================= App de estudos da Rafaela — Exame de Suficiência CFC =================
const MATERIAS = [
  {nome:"Contabilidade Geral", ic:"💎", peso:19},
  {nome:"Contabilidade de Custos", ic:"🧁", peso:5},
  {nome:"Ética Profissional", ic:"👑", peso:4},
  {nome:"Auditoria", ic:"🔍", peso:3},
  {nome:"Perícia Contábil", ic:"⚖️", peso:2},
  {nome:"Contabilidade Pública", ic:"🏛️", peso:4},
  {nome:"Análise de Balanços", ic:"📊", peso:4},
  {nome:"Direito", ic:"📜", peso:4},
  {nome:"Matemática Financeira", ic:"🧮", peso:3},
  {nome:"Português", ic:"✏️", peso:2}
];
const NOTA_BOA = 0.5; // no Exame do CFC aprova quem acerta 50% (25 de 50)

const FRASES = {
  acerto: "Parabéns diva, arrasou demais! 💖",
  erro: ["Quase, diva! Bora aprender 💕", "Respira, diva… olha a explicação 🌸", "Essa pega muita gente! 🦄"],
  notaBoa: "Ju-ro… amei este resultado! 😍",
  notaRuim: "Ah… me afetou 💔"
};

// ids estáveis por questão
function hash(t) { let h = 5381; for (let i = 0; i < t.length; i++) h = ((h << 5) + h + t.charCodeAt(i)) | 0; return (h >>> 0).toString(36); }
QUESTOES.forEach(q => { q.id = q.id || ("q" + hash(q.m + "|" + q.q + "|" + q.o[0])); });

// ---------------- armazenamento ----------------
const CHAVE = "rafaela_cfc_v1";
function carregar() {
  try { return JSON.parse(localStorage.getItem(CHAVE)) || {}; } catch (e) { return {}; }
}
let dados = Object.assign({ resp: {}, erros: [], hist: [] }, carregar());
function salvar() { try { localStorage.setItem(CHAVE, JSON.stringify(dados)); } catch (e) {} }

// ---------------- utilidades ----------------
const $ = s => document.querySelector(s);
function embaralhar(a) { a = a.slice(); for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; }
function esc(t) { return String(t).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;"); }
function pct(a, t) { return t ? Math.round(a / t * 100) : 0; }
function toast(t) { const el = $("#toast"); el.textContent = t; el.classList.add("mostrar"); setTimeout(() => el.classList.remove("mostrar"), 2200); }

let pilha = [];
function mostrar(id, empilhar = true) {
  const atual = document.querySelector(".tela.ativa");
  if (atual && empilhar && atual.id !== id) pilha.push(atual.id);
  document.querySelectorAll(".tela").forEach(t => t.classList.remove("ativa"));
  $("#" + id).classList.add("ativa");
  window.scrollTo(0, 0);
}
function voltar() { mostrar(pilha.pop() || "tela-inicio", false); if ($("#tela-inicio").classList.contains("ativa")) atualizarInicio(); }

// ---------------- céu decorativo ----------------
function montarCeu() {
  const ceu = $("#ceu");
  const itens = ["🦄", "🌸", "⭐", "🌷", "💖", "✨", "🦋", "🌺", "💗", "🦄", "🌟", "🎀"];
  for (let i = 0; i < 22; i++) {
    const s = document.createElement("span");
    s.textContent = itens[i % itens.length];
    s.style.left = Math.random() * 100 + "vw";
    s.style.fontSize = (18 + Math.random() * 26) + "px";
    s.style.animationDuration = (14 + Math.random() * 16) + "s";
    s.style.animationDelay = (-Math.random() * 25) + "s";
    ceu.appendChild(s);
  }
  for (let i = 0; i < 18; i++) {
    const b = document.createElement("div");
    b.className = "brilhinho"; b.textContent = "✦";
    b.style.left = Math.random() * 100 + "vw"; b.style.top = Math.random() * 100 + "vh";
    b.style.fontSize = (10 + Math.random() * 14) + "px";
    b.style.animationDelay = (Math.random() * 2.4) + "s";
    ceu.appendChild(b);
  }
}

function confete(x, y) {
  const itens = ["💖", "✨", "🌸", "⭐", "🦄", "💗", "🎀"];
  for (let i = 0; i < 16; i++) {
    const c = document.createElement("div");
    c.className = "confete"; c.textContent = itens[i % itens.length];
    c.style.left = x + "px"; c.style.top = y + "px";
    const ang = Math.random() * Math.PI * 2, dist = 80 + Math.random() * 140;
    c.style.setProperty("--dx", Math.cos(ang) * dist + "px");
    c.style.setProperty("--dy", Math.sin(ang) * dist - 60 + "px");
    c.style.setProperty("--r", (Math.random() * 360 - 180) + "deg");
    document.body.appendChild(c);
    setTimeout(() => c.remove(), 1400);
  }
}

// ---------------- início ----------------
function atualizarInicio() {
  const r = Object.values(dados.resp);
  const tent = r.reduce((s, x) => s + x.a + x.e, 0);
  const ac = r.reduce((s, x) => s + x.a, 0);
  $("#stats-inicio").innerHTML = `
    <div class="stat"><b>${tent}</b><small>respondidas</small></div>
    <div class="stat"><b>${pct(ac, tent)}%</b><small>de acertos</small></div>
    <div class="stat"><b>${QUESTOES.length}</b><small>no banco</small></div>`;
  $("#qtd-erros").textContent = dados.erros.length ? `${dados.erros.length} para revisar` : "nenhum erro pendente ✨";
}

// ---------------- matérias ----------------
function listarMaterias() {
  $("#lista-materias").innerHTML = MATERIAS.map(m => {
    const qs = QUESTOES.filter(q => q.m === m.nome);
    return `<button class="materia" data-mat="${esc(m.nome)}"><span class="ic">${m.ic}</span>
      <span><b>${esc(m.nome)}</b><small>${qs.length} questões</small></span><span class="seta">›</span></button>`;
  }).join("");
}

// ---------------- quiz ----------------
let quiz = null, relogio = null;
function iniciarQuiz(lista, titulo, tipo) {
  if (!lista.length) { toast("Nada por aqui ainda, diva! ✨"); return; }
  quiz = { lista, i: 0, feitas: 0, acertos: 0, titulo, tipo, inicio: Date.now(), porMat: {}, errosSessao: [] };
  $("#quiz-titulo").textContent = titulo;
  clearInterval(relogio);
  if (tipo === "simulado") {
    relogio = setInterval(() => {
      const s = Math.floor((Date.now() - quiz.inicio) / 1000);
      $("#quiz-tempo").textContent = "⏱ " + Math.floor(s / 3600) + ":" + String(Math.floor(s / 60) % 60).padStart(2, "0") + ":" + String(s % 60).padStart(2, "0");
    }, 1000);
  } else $("#quiz-tempo").textContent = "";
  mostrar("tela-quiz");
  mostrarQuestao();
  Sons.tocar("inicio");
}

function mostrarQuestao() {
  const q = quiz.lista[quiz.i];
  const total = quiz.lista.length;
  $("#barra-prog").style.width = pct(quiz.i, total) + "%";
  $("#quiz-contador").textContent = `Questão ${quiz.i + 1} de ${total} • ${quiz.acertos} acerto(s) 💖`;
  $("#quiz-tag").textContent = q.m + " • " + q.a;
  $("#quiz-enunciado").textContent = q.q;
  const ordem = embaralhar(q.o.map((t, k) => ({ t, certa: k === 0 })));
  $("#quiz-opcoes").innerHTML = ordem.map((op, k) =>
    `<button class="opcao" data-certa="${op.certa ? 1 : 0}"><span class="letra">${"ABCD"[k]}</span><span>${esc(op.t)}</span></button>`).join("");
  $("#quiz-feedback").className = "feedback escondido";
  $("#btn-proxima").classList.add("escondido");
}

function responder(btn, ev) {
  const q = quiz.lista[quiz.i];
  const acertou = btn.dataset.certa === "1";
  document.querySelectorAll(".opcao").forEach(b => {
    b.disabled = true;
    if (b.dataset.certa === "1") b.classList.add("certa");
  });
  const r = dados.resp[q.id] || { a: 0, e: 0 };
  const pm = quiz.porMat[q.m] || (quiz.porMat[q.m] = { a: 0, t: 0 });
  pm.t++; quiz.feitas++;
  const fb = $("#quiz-feedback");
  Sons.tocar(acertou ? "acerto" : "erro");
  if (acertou) {
    quiz.acertos++; pm.a++; r.a++;
    dados.erros = dados.erros.filter(id => id !== q.id);
    fb.className = "feedback ok";
    fb.innerHTML = `<p class="titulo">${FRASES.acerto}</p><p>${esc(q.e)}</p><p class="fonte">📚 Fonte: ${esc(q.f)}</p>`;
    const rect = btn.getBoundingClientRect();
    confete(ev ? ev.clientX : rect.left + rect.width / 2, ev ? ev.clientY : rect.top);
  } else {
    btn.classList.add("errada"); r.e++;
    if (!dados.erros.includes(q.id)) dados.erros.push(q.id);
    quiz.errosSessao.push(q.id);
    const frase = FRASES.erro[Math.floor(Math.random() * FRASES.erro.length)];
    fb.className = "feedback nok";
    fb.innerHTML = `<p class="titulo">${frase}</p><p><b>Resposta certa:</b> ${esc(q.o[0])}</p><p style="margin-top:6px">${esc(q.e)}</p><p class="fonte">📚 Fonte: ${esc(q.f)}</p>`;
  }
  dados.resp[q.id] = r;
  salvar();
  const btnP = $("#btn-proxima");
  btnP.textContent = quiz.i + 1 < quiz.lista.length ? "Próxima ✨" : "Ver meu resultado 👑";
  btnP.classList.remove("escondido");
  setTimeout(() => fb.scrollIntoView({ behavior: "smooth", block: "nearest" }), 50);
}

function proxima() {
  quiz.i++;
  if (quiz.i < quiz.lista.length) { mostrarQuestao(); window.scrollTo(0, 0); }
  else finalizar();
}

function finalizar() {
  clearInterval(relogio);
  const total = quiz.feitas, ac = quiz.acertos;
  if (!total) { voltar(); return; }
  const nota = ac / total;
  const boa = nota >= NOTA_BOA;
  dados.hist.unshift({ d: new Date().toISOString(), t: quiz.titulo, a: ac, n: total });
  dados.hist = dados.hist.slice(0, 50);
  salvar();
  $("#res-emoji").textContent = boa ? "👑" : "🥺";
  $("#res-frase").textContent = boa ? FRASES.notaBoa : FRASES.notaRuim;
  $("#res-nota").innerHTML = `<b>${pct(ac, total)}%</b><span>${ac} de ${total}</span>`;
  let det = boa ? "Nessa pegada você passa no CFC, diva! 🦄✨" : "Para passar no CFC precisa de 50%. Bora revisar que você chega lá! 🌸";
  if (quiz.tipo === "simulado") {
    const min = Math.round((Date.now() - quiz.inicio) / 60000);
    det += ` <br>⏱ Tempo: ${min} min (na prova são 4 horas).`;
  }
  $("#res-detalhe").innerHTML = det;
  $("#res-materias").innerHTML = Object.keys(quiz.porMat).length > 1 ? Object.entries(quiz.porMat).map(([m, v]) =>
    `<div class="linha-mat"><span>${esc(m)}</span><b>${v.a}/${v.t}</b></div>`).join("") : "";
  $("#btn-res-erros").classList.toggle("escondido", !quiz.errosSessao.length);
  pilha = ["tela-inicio"];
  mostrar("tela-resultado", false);
  Sons.tocar(boa ? "vitoria" : "drama");
  if (boa) setTimeout(() => { confete(innerWidth / 2, innerHeight / 3); confete(innerWidth / 3, innerHeight / 2); confete(innerWidth * 2 / 3, innerHeight / 2); }, 300);
}

// ---------------- modos ----------------
function porMateria(nome) { return QUESTOES.filter(q => q.m === nome); }
function simulado() {
  let lista = [];
  MATERIAS.forEach(m => { lista = lista.concat(embaralhar(porMateria(m.nome)).slice(0, m.peso)); });
  iniciarQuiz(embaralhar(lista), "Simulado 🦄", "simulado");
}
function rapido() { iniciarQuiz(embaralhar(QUESTOES).slice(0, 10), "Quiz rápido ⭐", "rapido"); }
function revisarErros(ids) {
  const set = new Set(ids || dados.erros);
  iniciarQuiz(embaralhar(QUESTOES.filter(q => set.has(q.id))), "Revisando erros 💔", "erros");
}

// ---------------- resumos ----------------
function listarResumos() {
  $("#lista-resumos").innerHTML = `<p style="text-align:center;margin-bottom:12px">Baseado no seu <b>Guia Completo – 6 Blocos (CFC/FGV)</b> 💕</p>` +
    RESUMOS.map(b => `<details class="bloco"><summary>${esc(b.titulo)}</summary><div class="corpo">${b.html}</div></details>`).join("");
}

// ---------------- desempenho ----------------
function desempenho() {
  let html = `<h3 class="sec">Por matéria 🌸</h3>`;
  MATERIAS.forEach(m => {
    let a = 0, t = 0;
    porMateria(m.nome).forEach(q => { const r = dados.resp[q.id]; if (r) { a += r.a; t += r.a + r.e; } });
    html += `<div class="barra-mat"><div class="top"><span>${m.ic} ${esc(m.nome)}</span><span>${t ? pct(a, t) + "%" : "—"}</span></div>
      <div class="trilho"><div style="width:${pct(a, t)}%"></div></div><small>${a} acertos em ${t} respostas</small></div>`;
  });
  html += `<h3 class="sec">Últimos quizzes 👑</h3>`;
  html += dados.hist.length ? dados.hist.slice(0, 15).map(h => {
    const d = new Date(h.d);
    return `<div class="hist"><span>${d.toLocaleDateString("pt-BR")} • ${esc(h.t)}</span><b>${h.a}/${h.n} (${pct(h.a, h.n)}%) ${h.a / h.n >= NOTA_BOA ? "💖" : "💔"}</b></div>`;
  }).join("") : `<p>Nenhum quiz feito ainda. Bora começar, diva! ✨</p>`;
  html += `<button class="btn-branco" id="btn-zerar" style="margin-top:24px">Zerar meu progresso</button>`;
  $("#conteudo-desempenho").innerHTML = html;
  $("#btn-zerar").onclick = () => {
    if (confirm("Tem certeza que quer apagar todo o seu progresso?")) { dados = { resp: {}, erros: [], hist: [] }; salvar(); desempenho(); toast("Progresso zerado ✨"); }
  };
}

// ---------------- eventos ----------------
document.addEventListener("click", ev => {
  const op = ev.target.closest(".opcao");
  if (op && !op.disabled) { responder(op, ev); return; }
  if (ev.target.closest(".btn-som")) { toast(Sons.alternar() ? "Sons ligados, diva! 🔊" : "Sons desligados 🤫"); return; }
  if (ev.target.closest("[data-voltar]")) { voltar(); return; }
  const mat = ev.target.closest(".materia");
  if (mat) { iniciarQuiz(embaralhar(porMateria(mat.dataset.mat)), mat.dataset.mat, "materia"); return; }
  const item = ev.target.closest(".item-menu");
  if (item) {
    const acao = item.dataset.acao;
    if (acao === "simulado") simulado();
    else if (acao === "rapido") rapido();
    else if (acao === "materias") { listarMaterias(); mostrar("tela-materias"); }
    else if (acao === "resumos") { listarResumos(); mostrar("tela-resumos"); }
    else if (acao === "erros") revisarErros();
    else if (acao === "desempenho") { desempenho(); mostrar("tela-desempenho"); }
  }
});
$("#btn-comecar").onclick = () => { atualizarInicio(); pilha = []; mostrar("tela-inicio", false); };
$("#btn-proxima").onclick = proxima;
$("#sair-quiz").onclick = () => {
  if (quiz && quiz.feitas > 0 && confirm("Encerrar agora e ver o resultado do que já respondeu?")) finalizar();
  else if (!quiz || quiz.feitas === 0) { clearInterval(relogio); voltar(); }
};
$("#btn-res-inicio").onclick = () => { atualizarInicio(); pilha = []; mostrar("tela-inicio", false); };
$("#btn-res-erros").onclick = () => revisarErros(quiz.errosSessao);

// ---------------- botão voltar do Android ----------------
function voltarAndroid() {
  const ativa = document.querySelector(".tela.ativa");
  const id = ativa ? ativa.id : "";
  if (id === "tela-abertura" || id === "tela-inicio") return "sair";
  if (id === "tela-quiz") { $("#sair-quiz").click(); return "ok"; }
  if (id === "tela-resultado") { $("#btn-res-inicio").click(); return "ok"; }
  voltar();
  return "ok";
}

// ---------------- inicialização ----------------
$("#logo-abertura").innerHTML = logoSVG("a", true);
$("#logo-topo").innerHTML = logoSVG("t", false);
montarCeu();
Sons.iniciar();
if ("serviceWorker" in navigator && location.protocol.startsWith("http") && !/RafaelaCFCApp/.test(navigator.userAgent)) {
  navigator.serviceWorker.register("sw.js").catch(() => {});
}
