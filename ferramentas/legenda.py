#!/usr/bin/env python3
"""legenda.py <episodio> — escreve saida/<ep>/<ep>.srt (uma fala por bloco) e transcricao.txt a partir de tempos.json."""
import json, sys
from pathlib import Path
R = Path(__file__).resolve().parent.parent; e = sys.argv[1]; T = json.loads((R / "episodios" / e / "tempos.json").read_text()); out = R / "saida" / e; out.mkdir(parents=True, exist_ok=True)
hm = lambda s: f"{int(s//3600):02}:{int(s%3600//60):02}:{int(s%60):02},{int(round(s%1*1000)) % 1000:03}"
txt = lambda f: " ".join(p[0] for p in f["palavras"]).replace(" ponto ", ".")
srt = [f"{i}\n{hm(f['palavras'][0][1])} --> {hm(f['palavras'][-1][2] + 0.2)}\n{txt(f)}\n" for i, f in enumerate(T["falas"], 1)]
(out / f"{e}.srt").write_text("\n".join(srt)); (out / "transcricao.txt").write_text("\n".join(txt(f) for f in T["falas"]) + "\n")
print("ok:", out / f"{e}.srt")
