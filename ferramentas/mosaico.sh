#!/usr/bin/env bash
# mosaico.sh <episodio> [colunas] — junta as fotos da folha em uma imagem só (saida/<ep>/folha.jpg), para conferir de olho
set -e; cd "$(dirname "$0")/.."; d=saida/$1/folha; n=$(ls $d/*.jpg | wc -l); c=${2:-9}; l=$(( (n + c - 1) / c ))
ffmpeg -v error -y -pattern_type glob -i "$d/*.jpg" -vf "scale=240:426,tile=${c}x${l}:padding=4:color=0x0c0c10" -frames:v 1 saida/$1/folha.jpg && echo "saida/$1/folha.jpg ($n quadros)"
