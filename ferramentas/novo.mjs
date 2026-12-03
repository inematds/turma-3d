// novo.mjs <nome> ["Título"] — copia episodios/modelo para episodios/<nome>: a mesma turma, pronta para um problema novo
import fs from 'fs'; import path from 'path'; import { RAIZ } from './nav.mjs';
const n = process.argv[2] || '', t = process.argv[3]; if (!/^[a-z0-9-]+$/.test(n)) { console.log('uso: node ferramentas/novo.mjs <nome-em-minusculas> ["Título"]'); process.exit(1); }
const de = path.join(RAIZ, 'episodios/modelo'), para = path.join(RAIZ, 'episodios', n); if (fs.existsSync(para)) { console.log('já existe:', para); process.exit(1); }
fs.mkdirSync(path.join(para, 'voz'), { recursive: true }); for (const f of ['roteiro.json', 'episodio.js', 'index.html']) fs.copyFileSync(path.join(de, f), path.join(para, f));
if (t) { const p = path.join(para, 'roteiro.json'); fs.writeFileSync(p, fs.readFileSync(p, 'utf8').replace('O Teo na cozinha', t)); }
console.log(`ok: episodios/${n}/ (roteiro.json = falas, episodio.js = tomadas)`);
