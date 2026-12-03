// leitura.mjs <episodio> — dá para ler? Cada balão fica na tela o tempo de leitura (0,8 s + 0,06 s por letra; balões seguidos com o
// mesmo texto contam juntos) e, em 40 instantes, selo, balão e legenda ficam dentro da área segura e não se cobrem.
import { servir, abrir } from '../ferramentas/nav.mjs';
const f = process.argv[2]; const { s, base } = await servir(), { b, p } = await abrir(`${base}/episodios/${f}/index.html?render=1`);
const r = await p.evaluate(() => { const B = FILME.baloes, ruins = [], junta = [];
  for (const x of B) { const u = junta[junta.length - 1]; if (u && u[2] === x[2] && x[0] - u[1] < 0.6) u[1] = x[1]; else junta.push([...x]); }
  for (const [a, z, t] of junta) { const pede = 0.8 + 0.06 * t.length; if (z - a < pede) ruins.push(`"${t}" fica ${(z - a).toFixed(2)} s, pede ${pede.toFixed(2)} s`); }
  const fora = []; for (let i = 0; i < 40; i++) { const t = FILME.duracao * (i + 0.5) / 40; FILME.desenhar(t); const C = window.CAIXAS;
    for (const c of C) if (c.y < 160 || c.y + c.h > 1580 || c.x < 20 || c.x + c.w > 1060) fora.push(`${c.nome} fora da área segura em ${t.toFixed(1)} s`);
    for (const a of C) for (const z of C) if (a !== z && a.nome < z.nome && a.x < z.x + z.w && z.x < a.x + a.w && a.y < z.y + z.h && z.y < a.y + a.h) fora.push(`${a.nome} cobre ${z.nome} em ${t.toFixed(1)} s`); }
  return { n: junta.length, ruins, fora: [...new Set(fora)] }; });
await b.close(); s.close(); console.log(`     ${r.n} balões; ${r.ruins.length + r.fora.length} problemas`); [...r.ruins, ...r.fora].slice(0, 8).forEach(x => console.log('     ' + x)); process.exit(r.ruins.length + r.fora.length ? 1 : 0);
