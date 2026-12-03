// turma.js — os bonecos. Cabeça grande, olhos brancos, sobrancelha que mexe, boca rosa, corpo de cápsula, mãos de bola, tênis gordos.
// Cada boneco é montado uma vez a partir da ficha (cabelo, cores, pele) e depois só recebe uma POSE por quadro.
// Pose = números que se misturam (braços, cabeça, olhar, sobrancelha, sentar, deitar) + uma boca. Nada de história aqui.
import { THREE, V, massa, malha, grupo, caixaRedonda, capsula, esfera, cil, anel, PELE, mistura, sorte, limita } from './oficina.js';

// ---------------- poses do corpo (braços em radianos: frente = levanta para a frente, abre = para o lado, cot = dobra o cotovelo)
export const CORPO = {
  parado:    { bE: [0.08, 0.12, 0.25], bD: [0.08, 0.12, 0.25] },
  segura:    { bE: [0.55, 0.22, 1.75], bD: [0.55, 0.22, 1.75], cab: [0.28, 0, 0] },          // objeto nas duas mãos, olhando para baixo
  seguraUm:  { bE: [0.08, 0.12, 0.25], bD: [0.75, 0.15, 1.55], cab: [0.12, 0, 0] },           // objeto na mão direita
  bebe:      { bE: [0.08, 0.12, 0.25], bD: [0.9, 0.35, 2.25], cab: [-0.12, 0, 0] },           // caneca na boca
  comemora:  { bE: [0.1, 2.55, 0.35], bD: [0.1, 2.55, 0.35], cab: [-0.15, 0, 0], pulo: 1 },
  acena:     { bE: [0.08, 0.12, 0.25], bD: [0.15, 2.3, 0.6], aceno: 1 },
  coca:      { bE: [0.08, 0.12, 0.25], bD: [0.6, 2.1, 2.2], cab: [0, 0, 0.15] },               // coça a cabeça, sem jeito
  espreguica:{ bE: [0.25, 2.8, 0.15], bD: [0.25, 2.8, 0.15], cab: [-0.25, 0, 0] },
  cintura:   { bE: [0.05, 0.55, 1.9], bD: [0.05, 0.55, 1.9] },
  aponta:    { bE: [0.08, 0.12, 0.25], bD: [1.45, 0.15, 0.08] },
  oferece:   { bE: [0.08, 0.12, 0.25], bD: [1.15, 0.1, 0.55] },                               // estende o objeto para alguém
  pensa:     { bE: [0.45, 0.2, 1.5], bD: [0.55, 0.15, 2.35], cab: [0.05, 0.25, 0.12] },
  dorme:     { bE: [0.0, 0.2, 0.3], bD: [0.0, 0.2, 0.3] },
};
// ---------------- rostos
export const ROSTO = {
  neutro:     { boca: 'neutra', sob: 0, triste: 0, olhos: 1 },
  feliz:      { boca: 'sorriso', sob: 0.25, triste: 0, olhos: 1 },
  radiante:   { boca: 'aberta', sob: 0.55, triste: 0, olhos: 1.08, rubor: 0.6 },
  surpreso:   { boca: 'o', sob: 1, triste: 0, olhos: 1.22 },
  confuso:    { boca: 'torta', sob: 0.2, triste: 0.6, olhos: 1, torto: 1 },
  triste:     { boca: 'triste', sob: -0.1, triste: 1, olhos: 0.82 },
  dormindo:   { boca: 'neutra', sob: -0.2, triste: 0, olhos: 0 },
  apaixonado: { boca: 'sorriso', sob: 0.4, triste: 0.3, olhos: 0.78, rubor: 1 },
  sem_jeito:  { boca: 'torta', sob: 0.1, triste: 0.5, olhos: 0.95, rubor: 0.7, torto: 1 },
  bravo:      { boca: 'triste', sob: -0.6, triste: -0.8, olhos: 0.9 },
};

export function boneco(cena, ficha) {
  const s = ficha.semente ?? 1, pele = massa(ficha.pele || PELE[1]);
  const roupa = massa(ficha.blusa || '#f5c542'), calca = massa(ficha.calca || '#4a6fa5'), tenis = massa(ficha.tenis || '#f4f1ea'), sola = massa('#d9d4c7');
  const cab = massa(ficha.cabeloCor || '#4cb5d6'), branco = massa('#ffffff', { brilho: 1 }), preto = massa('#1b1a22', { brilho: 1 }), rosa = massa('#e8607a'), rosaEsc = massa('#8a2440');
  const raiz = grupo(cena), corpo = grupo(raiz, [0, 0.34, 0]);
  // pernas: coxa + canela + tênis, pivô no quadril e no joelho
  const perna = (x) => { const q = grupo(corpo, [x, 0, 0]); malha(capsula(0.062, 0.1), calca, { em: q, p: [0, -0.07, 0] }); const j = grupo(q, [0, -0.15, 0]); malha(capsula(0.058, 0.09), calca, { em: j, p: [0, -0.06, 0] });
    const p = grupo(j, [0, -0.15, 0]); malha(caixaRedonda(0.13, 0.08, 0.2, 0.04), tenis, { em: p, p: [0, -0.01, 0.035] }); malha(caixaRedonda(0.135, 0.025, 0.205, 0.012), sola, { em: p, p: [0, -0.045, 0.035] }); return { q, j }; };
  const pE = perna(0.075), pD = perna(-0.075);
  // tronco: cápsula de moletom, gola, bolso canguru, cordões
  const tronco = grupo(corpo); const tr = malha(capsula(0.17, 0.2), roupa, { em: tronco, p: [0, 0.2, 0], e: [1, 1, 0.8] });
  malha(anel(0.1, 0.035), roupa, { em: tronco, p: [0, 0.42, -0.01], r: [Math.PI / 2, 0, 0], e: [1.15, 1, 1] });
  malha(caixaRedonda(0.2, 0.08, 0.04, 0.03), massa(ficha.bolso || ficha.blusa || '#f5c542', { aspero: 0.9 }), { em: tronco, p: [0, 0.13, 0.125] });
  if (ficha.cordao !== false) for (const x of [-0.035, 0.035]) malha(cil(0.008, 0.11), massa('#ffffff'), { em: tronco, p: [x, 0.33, 0.135], r: [0.15, 0, 0] });
  // braços
  const braco = (lado) => { const o = grupo(tronco, [lado * 0.17, 0.33, 0]); malha(capsula(0.05, 0.1), roupa, { em: o, p: [0, -0.07, 0] }); const c = grupo(o, [0, -0.15, 0]);
    malha(capsula(0.046, 0.09), roupa, { em: c, p: [0, -0.06, 0] }); const m = grupo(c, [0, -0.15, 0]); malha(esfera(0.058, 24), pele, { em: m }); return { o, c, m }; };
  const bE = braco(1), bD = braco(-1);
  // cabeça
  const pesc = grupo(tronco, [0, 0.42, 0]); malha(cil(0.05, 0.06), pele, { em: pesc, p: [0, 0.02, 0] });
  const cabeca = grupo(pesc, [0, 0.3, 0]); malha(esfera(0.3, 56), pele, { em: cabeca, e: [1, 0.94, 0.92] });
  for (const x of [-1, 1]) malha(esfera(0.05, 20), pele, { em: cabeca, p: [x * 0.29, -0.02, 0], e: [0.5, 1, 0.8] }); // orelhas
  malha(esfera(0.042, 24), massa(ficha.nariz || ficha.pele || PELE[1], { aspero: 0.6 }), { em: cabeca, p: [0, -0.04, 0.275], e: [1.1, 0.95, 0.9] });
  // olhos: branco grande, pupila que olha, brilho; pálpebra = escala em y
  const olho = (x) => { const g = grupo(cabeca, [x * 0.95, 0.035, 0.232]); g.rotation.y = x * 0.55; malha(esfera(0.082, 32), branco, { em: g, e: [1, 1.12, 0.62] }); const pu = grupo(g, [0, 0, 0.04]);
    malha(esfera(0.043, 24), preto, { em: pu, e: [1, 1.1, 0.6] }); malha(esfera(0.012, 12), branco, { em: pu, p: [0.014, 0.018, 0.022], sombra: false }); return { g, pu }; };
  const oE = olho(0.105), oD = olho(-0.105);
  const sob = (x) => { const g = grupo(cabeca, [x * 0.95, 0.155, 0.255]); malha(caixaRedonda(0.1, 0.026, 0.03, 0.013), massa(ficha.sobCor || '#3a2a24'), { em: g }); g.rotation.y = x * 0.6; return g; };
  const sE = sob(0.11), sD = sob(-0.11);
  // bocas (uma visível por vez)
  const boca = grupo(cabeca, [0, -0.13, 0.25]); boca.scale.z = 0.55; const B = {
    neutra: malha(esfera(0.035, 20), rosa, { em: boca, e: [1.1, 0.42, 0.4] }),
    o: malha(esfera(0.04, 20), rosaEsc, { em: boca, e: [0.8, 1.05, 0.45] }),
    aberta: malha(esfera(0.05, 24, ), rosaEsc, { em: boca, e: [1.25, 0.75, 0.45], p: [0, -0.005, 0] }),
    sorriso: malha(anel(0.045, 0.014, Math.PI), rosa, { em: boca, r: [0, 0, Math.PI], p: [0, 0.02, 0] }),
    triste: malha(anel(0.038, 0.013, Math.PI), rosa, { em: boca, p: [0, -0.025, 0] }),
    torta: malha(caixaRedonda(0.07, 0.022, 0.02, 0.01), rosa, { em: boca, r: [0, 0, 0.25] }),
  };
  const rubor = [-1, 1].map(x => malha(esfera(0.05, 20), massa('#ff7a9a', { vidro: 0.0 }), { em: cabeca, p: [x * 0.17, -0.09, 0.225], e: [1, 0.55, 0.3], sombra: false }));
  // cabelo
  const cabelo = grupo(cabeca); const H = ficha.cabelo || 'topete';
  if (H === 'topete') {
    malha(new THREE.SphereGeometry(0.318, 56, 32, 0, Math.PI * 2, 0, Math.PI * 0.43), cab, { em: cabelo, e: [1.02, 0.98, 0.96], r: [-0.28, 0, 0], p: [0, 0.01, -0.012] });
    malha(capsula(0.06, 0.12), cab, { em: cabelo, p: [0.02, 0.28, 0.06], r: [0.9, 0, -0.35] });                           // topete
    for (const [x, r] of [[-0.12, 0.25], [0.02, 0], [0.13, -0.3]]) malha(esfera(0.075, 20), cab, { em: cabelo, p: [x, 0.18, 0.215], e: [1.2, 0.7, 0.8], r: [0, 0, r] }); // franja
  } else if (H === 'chanel') {
    malha(new THREE.SphereGeometry(0.33, 56, 36, 0, Math.PI * 2, 0, Math.PI * 0.62), cab, { em: cabelo, e: [1.06, 1, 1.02], r: [-0.5, 0, 0], p: [0, 0.02, -0.03] });
    for (const x of [-1, 1]) malha(capsula(0.1, 0.18), cab, { em: cabelo, p: [x * 0.27, -0.08, -0.02], e: [0.9, 1, 1.1] });   // laterais até o queixo
    malha(caixaRedonda(0.42, 0.08, 0.12, 0.04), cab, { em: cabelo, p: [0, 0.235, 0.17], r: [0.55, 0, 0] });               // franja reta
  } else if (H === 'coque') {
    malha(new THREE.SphereGeometry(0.32, 56, 32, 0, Math.PI * 2, 0, Math.PI * 0.5), cab, { em: cabelo, r: [-0.3, 0, 0] });
    malha(esfera(0.12, 28), cab, { em: cabelo, p: [0, 0.32, -0.12] });
  } else if (H === 'cacheado') {
    for (let i = 0; i < 26; i++) { const a = sorte(s * 31 + i) * Math.PI * 2, b = 0.15 + sorte(s * 17 + i) * 0.95; malha(esfera(0.085, 16), cab, { em: cabelo, p: [Math.cos(a) * Math.sin(b) * 0.3, Math.cos(b) * 0.3 + 0.03, Math.sin(a) * Math.sin(b) * 0.3 - 0.04 - (Math.sin(a) > 0.3 ? 0.06 : 0)] }); }
  }
  // objetos na mão direita / nas duas mãos
  const naMao = grupo(bD.m, [0, -0.03, 0.05]);
  const estado = { pose: { ...CORPO.parado }, rosto: { ...ROSTO.neutro } };

  // ---------------- aplica a pose deste quadro
  function poe(P, t) {
    const A = (o, v, lado) => { o.o.rotation.set(-v[0], 0, lado * v[1]); o.c.rotation.set(-v[2], 0, 0); };
    A(bE, P.bE, 1); A(bD, P.bD, -1);
    if (P.aceno) bD.c.rotation.z = Math.sin(t * 11) * 0.45 * P.aceno;
    const sent = P.senta || 0, deit = P.deita || 0;
    for (const p of [pE, pD]) { p.q.rotation.x = -1.5 * sent; p.j.rotation.x = 1.5 * sent; }
    pE.q.rotation.z = 0.03; pD.q.rotation.z = -0.03;
    corpo.position.y = 0.34 + (P.pulo || 0) * Math.abs(Math.sin(t * 7)) * 0.08 + (P.altura || 0);
    corpo.rotation.x = -Math.PI / 2 * deit; corpo.position.z = -0.25 * deit;
    const resp = Math.sin(t * 2.1 + s) * 0.012;  // respira
    tronco.rotation.set((P.tronco?.[0] || 0) + resp, P.tronco?.[1] || 0, P.tronco?.[2] || 0); tronco.scale.set(1, 1 + resp * 0.6, 1);
    const c = P.cab || [0, 0, 0]; cabeca.rotation.set(c[0] + Math.sin(t * 1.3 + s) * 0.02, c[1] + Math.sin(t * 0.7 + s * 2) * 0.04, c[2]);
    const R = P.rosto; Object.entries(B).forEach(([k, m]) => (m.visible = k === R.boca));
    // piscar: um piscar curto a cada ~3,4 s, com fase própria de cada boneco
    const ph = ((t + sorte(s) * 3) % 3.4) / 3.4, pisca = ph < 0.035 ? 0.08 : 1;
    const ab = Math.max(0.04, (R.olhos ?? 1) * pisca);
    const ol = P.olhar || [0, 0];
    for (const o of [oE, oD]) { o.g.scale.set(1, ab, 1); o.pu.position.set(limita(ol[0], -1, 1) * 0.032, limita(ol[1], -1, 1) * 0.03, 0.04); o.pu.visible = ab > 0.15; }
    const sb = R.sob || 0, tri = R.triste || 0;
    sE.position.y = sD.position.y = 0.155 + sb * 0.04 + (R.olhos === 0 ? -0.03 : 0); sE.rotation.z = -tri * 0.35 + (R.torto ? 0.2 : 0); sD.rotation.z = tri * 0.35;
    rubor.forEach(m => { m.material = massa('#ff7a9a', { vidro: limita(R.rubor || 0) * 0.85 }); m.visible = (R.rubor || 0) > 0.02; });
    naMao.visible = true;
  }
  return { raiz, corpo, cabeca, naMao, maoE: bE.m, maoD: bD.m, ficha, poe, estado };
}

// mistura duas poses (k de 0 a 1). Números misturam; boca troca na metade.
export function misturaPose(a, b, k) {
  const out = {}; const ch = new Set([...Object.keys(a), ...Object.keys(b)]);
  for (const c of ch) {
    const x = a[c], y = b[c];
    if (c === 'rosto') { out.rosto = misturaPose(x || {}, y || {}, k); continue; }
    if (Array.isArray(x) || Array.isArray(y)) { const X = x || y.map(() => 0), Y = y || x.map(() => 0); out[c] = X.map((v, i) => mistura(v, Y[i], k)); }
    else if (typeof (x ?? y) === 'number') out[c] = mistura(x ?? 0, y ?? 0, k);
    else out[c] = k < 0.5 ? (x ?? y) : (y ?? x);
  }
  return out;
}
