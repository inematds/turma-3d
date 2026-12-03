#!/usr/bin/env bash
# testes/rodar.sh <episodio> — portão: motor sem história, falas x tempos, quadro repetível, dá para ler
set -uo pipefail
cd "$(dirname "$0")/.."; E=${1:-exemplo}; N=0; R=0
ok(){ N=$((N+1)); echo "ok   $1"; }; mal(){ N=$((N+1)); R=$((R+1)); echo "FALHA $1"; }
if grep -riqwE "teo|lia|a[çc]ucar|xicara|x[íi]cara" motor/*.js; then mal "motor/ cita a história de um episódio"; else ok "motor/ não cita história nenhuma"; fi
python3 - "$E" <<'P' && ok "falas, tempos e palavras batem" || mal "falas x tempos"
import json,sys
b=f"episodios/{sys.argv[1]}/"; r=json.load(open(b+"roteiro.json"))["falas"]; t=json.load(open(b+"tempos.json")); f=t["falas"]
assert [x["id"] for x in r]==[x["id"] for x in f], "ids"
for a,c in zip(r,f): assert a["texto"].split()==[p[0] for p in c["palavras"]], a["id"]
ant=0
for c in f:
    assert c["ini"]>=ant-0.001 and c["fim"]>c["ini"], c["id"]; ant=c["fim"]
assert t["duracao"]>=ant
for a in r:
    for k in a.get("destaque",[]): assert k.lower() in a["texto"].lower(), (a["id"],k)
P
node testes/repete.mjs "$E" && ok "mesmo instante, mesmo quadro (duas aberturas, ordem trocada)" || mal "quadro não repetível"
node testes/leitura.mjs "$E" && ok "balões com tempo de leitura; selo, balão e legenda na área segura sem se cobrir" || mal "leitura / área segura"
echo "$((N-R))/$N"; exit $((R>0))
