#!/usr/bin/env python3
"""som.py <episodio> — trilha leve e efeitos calculados em conta (nada baixado), na marca de tempo das tomadas.
Voz sempre na frente: a música abaixa sozinha quando alguém fala. Efeitos: pop (selo), plim (mensagem), tique (digitando),
alarme, brilho (corações), boing (susto), toc (objeto na mesa). Saída: saida/<ep>/<ep>.mp4 (se imagem.mp4 existir)."""
import json, sys, subprocess, wave
import numpy as np
from pathlib import Path
R = Path(__file__).resolve().parent.parent; f = sys.argv[1]; S = 48000; out = R / "saida" / f
ev = json.loads((out / "eventos.json").read_text()); D = json.loads((R / "episodios" / f / "tempos.json").read_text())["duracao"]; N = int(D * S); rng = np.random.default_rng(7)
mus, fx = np.zeros((N, 2)), np.zeros((N, 2))
def poe(b, t, x, g=1., pan=0.):
    i = int(t * S)
    if i < 0 or i >= N: return
    x = x[:N - i]; b[i:i+len(x), 0] += x * g * (1 - max(0, pan)); b[i:i+len(x), 1] += x * g * (1 + min(0, pan))
def tt(d): return np.arange(int(d * S)) / S
nota = lambda m: 440 * 2 ** ((m - 69) / 12)
def corda(fr, d=0.9):  # dedilhado de cordinha (Karplus-Strong simplificado em conta)
    t = tt(d); x = sum(np.sin(2*np.pi*fr*k*t) * np.exp(-t*(3+k*2.2)) / k**1.3 for k in range(1, 7)); return x * np.minimum(1, t*600) * 0.5
def sino(fr, d=0.8): t = tt(d); return (np.sin(2*np.pi*fr*t) + .3*np.sin(2*np.pi*fr*2.76*t)*np.exp(-t*9)) * np.exp(-t*5) * np.minimum(1, t*900)
def baixo(fr, d=.45): t = tt(d); return (np.sin(2*np.pi*fr*t) + .2*np.sin(4*np.pi*fr*t)) * np.exp(-t*5) * np.minimum(1, t*300)
def bumbo(): t = tt(.2); return np.sin(2*np.pi*(52*t + 50*(1-np.exp(-t*30))/30)) * np.exp(-t*16)
def chocalho(): t = tt(.06); return np.diff(rng.normal(size=len(t)), prepend=0) * np.exp(-t*80) * .35
# trilha: 112 bpm, I–vi–IV–V em dó, dedilhado alegre e baixo macio
bpm = 112; b = 60 / bpm; ac = [[60, 64, 67, 72], [57, 60, 64, 69], [53, 57, 60, 65], [55, 59, 62, 67]]; fig = [0, 2, 1, 3, 2, 1, 3, 1]; t = 0.; k = 0
while t < D:
    a = ac[(k // 8) % 4]; q = k % 8
    poe(mus, t, corda(nota(a[fig[q]])), .2, .3 if q % 2 else -.3)
    if q in (0, 4): poe(mus, t, baixo(nota(a[0] - 24)), .26)
    if q in (0, 4): poe(mus, t, bumbo(), .18)
    if q in (2, 6): poe(mus, t, chocalho(), .09, .2)
    if (k // 32) % 2 and q == 7: poe(mus, t, sino(nota(a[3] + 12)), .06, -.2)
    t += b / 2; k += 1
def pop(): t = tt(.18); return np.sin(2*np.pi*(260*t + 900*t*t*3)) * np.exp(-t*30)
def plim(): return np.concatenate([sino(nota(88), .07), sino(nota(95), .7)])
def tique(d):
    x = np.zeros(int(d * S)); j = 0.0
    while j < d - .05: c = tt(.03); s = np.sin(2*np.pi*2400*c) * np.exp(-c*200) * .5; i = int(j * S); x[i:i+len(s)] += s[:len(x)-i]; j += .11 + .05 * rng.random()
    return x
def alarme(d):
    t = tt(d); return np.sin(2*np.pi*1760*t) * (np.sin(2*np.pi*8*t) > 0) * ((t % .5) < .3) * .5
def brilho():
    x = np.zeros(int(.9 * S))
    for i in range(4): s = sino(nota(84 + i * 4), .6); j = int(i * .07 * S); x[j:j+len(s)] += s[:len(x)-j]
    return x * .6
def boing(): t = tt(.35); return np.sin(2*np.pi*(180*t + 120*np.sin(2*np.pi*9*t)/(2*np.pi*9))) * np.exp(-t*8)
def toc(): t = tt(.12); return (np.sin(2*np.pi*(420*t - 600*t*t)) * np.exp(-t*45))
for e in ev:
    t, k = e[0], e[1]; d = e[2] if len(e) > 2 else 0
    if k == 'pop': poe(fx, t, pop(), .3)
    elif k == 'plim': poe(fx, t, plim(), .2)
    elif k == 'tique' and d > 0: poe(fx, t, tique(d), .14)
    elif k == 'alarme': poe(fx, t, alarme(d or 1.2), .1)
    elif k == 'brilho': poe(fx, t, brilho(), .12)
    elif k == 'boing': poe(fx, t, boing(), .18)
    elif k == 'toc': poe(fx, t, toc(), .3)
fade = np.clip(np.minimum(np.arange(N) / (S*.15), (N - np.arange(N)) / (S*1.2)), 0, 1)[:, None]
def grava(n, x):
    with wave.open(str(out / n), 'wb') as w: w.setnchannels(2); w.setsampwidth(2); w.setframerate(S); w.writeframes((np.clip(x * fade, -1, 1) * 32767).astype('<i2').tobytes())
grava('musica.wav', mus); grava('efeitos.wav', fx)
subprocess.run(['ffmpeg','-y','-v','error','-i',str(R/'episodios'/f/'narracao.wav'),'-i',str(out/'musica.wav'),'-i',str(out/'efeitos.wav'),'-filter_complex','[0]aformat=channel_layouts=stereo,asplit[v][k];[1]volume=0.5[m];[m][k]sidechaincompress=threshold=0.03:ratio=6:attack=20:release=300[md];[2]volume=0.9[e];[v][md][e]amix=inputs=3:normalize=0,loudnorm=I=-14:TP=-1.5:LRA=11,aresample=48000','-t',str(D),str(out/'mistura.wav')], check=True)
img = out / 'imagem.mp4'
if img.exists(): subprocess.run(['ffmpeg','-y','-v','error','-i',str(img),'-i',str(out/'mistura.wav'),'-map','0:v','-map','1:a','-c:v','copy','-c:a','aac','-b:a','192k','-shortest','-movflags','+faststart',str(out/f'{f}.mp4')], check=True); print('ok:', out/f'{f}.mp4')
