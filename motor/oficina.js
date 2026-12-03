// oficina.js — ferramentas comuns: contas de tempo, formas arredondadas e materiais de massinha fosca.
// Nada aqui sabe de história. Tudo é conta pura de t: sem Math.random(), sem relógio.
import * as THREE from '../vendor/three/three.module.js';
export { THREE };
export const V = (x = 0, y = 0, z = 0) => new THREE.Vector3(x, y, z);
export const limita = (x, a = 0, b = 1) => Math.min(b, Math.max(a, x));
export const suave = (x) => { x = limita(x); return x * x * (3 - 2 * x); };
export const passa = (t, a, b) => suave((t - a) / Math.max(1e-6, b - a));
export const trecho = (t, a, b) => limita((t - a) / Math.max(1e-6, b - a));
// mola: 0→1 com um pequeno passo além do alvo (o "pop" de quem aparece)
export const mola = (x) => { x = limita(x); return 1 - Math.exp(-6 * x) * Math.cos(9 * x); };
export const mistura = (a, b, k) => a + (b - a) * k;
// número pseudoaleatório fixo pela semente (sempre o mesmo)
export const sorte = (n) => { const s = Math.sin(n * 127.1 + 311.7) * 43758.5453; return s - Math.floor(s); };

// ---------------- materiais
const cache = new Map();
export function massa(cor, o = {}) {
  const k = cor + JSON.stringify(o); if (cache.has(k)) return cache.get(k);
  // cor pode ser só um nome de chave ('ceu', 'relog'…): aí o material é branco e a cor vem do mapa ou da luz
  const m = new THREE.MeshStandardMaterial({ color: new THREE.Color(/^#[0-9a-f]{6}$/i.test(cor) ? cor : (o.cor || '#ffffff')), roughness: o.brilho ? 0.28 : (o.aspero ?? 0.78), metalness: 0, emissive: new THREE.Color(o.luz || '#000000'), emissiveIntensity: o.luz ? (o.forca ?? 1) : 0, transparent: !!o.vidro, opacity: o.vidro ?? 1, side: o.dupla ? THREE.DoubleSide : THREE.FrontSide, map: o.mapa || null });
  if (o.cena) m.envMapIntensity = o.cena; cache.set(k, m); return m;
}
export const PELE = ['#f2c29b', '#e0a77e', '#c98b62', '#9c6644', '#6f4a33'];

// ---------------- formas
export function caixaRedonda(w, h, d, r = 0.08, seg = 4) {
  const g = new THREE.BoxGeometry(w, h, d, seg * 2, seg * 2, seg * 2), p = g.attributes.position, v = V(), n = V();
  r = Math.min(r, w / 2, h / 2, d / 2); const ix = w / 2 - r, iy = h / 2 - r, iz = d / 2 - r;
  for (let i = 0; i < p.count; i++) {
    v.fromBufferAttribute(p, i); const c = V(limita(v.x, -ix, ix), limita(v.y, -iy, iy), limita(v.z, -iz, iz));
    n.copy(v).sub(c); if (n.lengthSq() < 1e-9) continue; n.normalize().multiplyScalar(r); p.setXYZ(i, c.x + n.x, c.y + n.y, c.z + n.z);
  }
  g.computeVertexNormals(); return g;
}
export const capsula = (r, h, s = 24) => new THREE.CapsuleGeometry(r, h, 8, s);
export const esfera = (r, s = 40) => new THREE.SphereGeometry(r, s, Math.round(s * 0.7));
export const cil = (r, h, s = 32, r2) => new THREE.CylinderGeometry(r, r2 ?? r, h, s);
export const anel = (r, t, arco = Math.PI * 2) => new THREE.TorusGeometry(r, t, 16, 40, arco);

export function malha(geo, mat, o = {}) {
  const m = new THREE.Mesh(geo, mat); m.castShadow = o.sombra ?? true; m.receiveShadow = true;
  if (o.p) m.position.set(...o.p); if (o.r) m.rotation.set(...o.r); if (o.e) (typeof o.e === 'number' ? m.scale.setScalar(o.e) : m.scale.set(...o.e));
  if (o.em) o.em.add(m); return m;
}
export function grupo(em, p, r) { const g = new THREE.Group(); if (p) g.position.set(...p); if (r) g.rotation.set(...r); if (em) em.add(g); return g; }

// textura desenhada (letreiro, tela, quadro). desenha(x, w, h) pinta no canvas 2D.
export function quadroTex(w, h, desenha) {
  const c = document.createElement('canvas'); c.width = w; c.height = h; const x = c.getContext('2d'); desenha(x, w, h);
  const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace; t.anisotropy = 8; t.userData = { c, x, desenha }; return t;
}
export function repinta(t, ...a) { const { c, x, desenha } = t.userData; x.clearRect(0, 0, c.width, c.height); desenha(x, c.width, c.height, ...a); t.needsUpdate = true; }
