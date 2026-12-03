# O prompt: cole na sua IA e ganhe um episódio novo

Copie o bloco inteiro para o Claude Code (ou o Codex), aberto na pasta do kit `turma-3d`. Troque só a linha **HISTÓRIA**.
Ele funciona também numa pasta vazia: nesse caso a IA monta o motor do zero seguindo as mesmas regras (veja o [PLAYBOOK](PLAYBOOK.md)).

```text
Quero um episódio novo de história curta em 3D, vertical, com a turma de bonecos deste projeto (turma-3d).
Leia antes README.md, PLAYBOOK.md e CLAUDE.md. Não pesquise nem copie conta, canal ou personagem de ninguém.

HISTÓRIA: [uma frase: um hábito de alguém que muda num dia, e o que essa mudança provoca]
Exemplo: "Ele deixa um café com bilhete para a colega de casa todo dia, até o dia em que perde a hora e ela faz o mesmo por ele."

PADRÃO: 30 segundos, 9:16, 1080 × 1920, 30 quadros por segundo, português do Brasil.

1. A HISTÓRIA ANTES DE TUDO
- A graça está numa VIRADA: o mesmo objeto ou gesto que mostrou o hábito (a xícara, o celular, o bilhete) volta no fim do outro lado.
- Estrutura de 30 s: 0–3 s a premissa clara; 3–20 s três ou quatro marcos (DIA 1, DIA 5, DIA 12…) e cada marco MUDA a situação;
  20–26 s a virada, cômica ou emocionante; 26–30 s uma pergunta de verdade para quem assiste, por cima da cena final.
- Personagens e falas originais. Se a história ensinar algum fato, confira o fato.

2. O QUE A GENTE VÊ (escreva o "o quê", nunca o "como se sente")
- "Ele fica feliz" não serve. "Ele lê o bilhete, arregala os olhos e coça a cabeça" serve: diz onde pôr a câmera e quanto tempo segurar.
- Cada marco mostra a consequência com ação, rosto e cenário: levantar a xícara, sentar na cama, olhar o relógio, virar para alguém.
- Troca visual a cada 1–3 s (corte, empurrão curto de câmera, mudança de pose), mas segure o quadro o tempo de ler o balão e de ver a reação.
- Use as poses e rostos que o motor já tem (motor/turma.js) e os cômodos, marcas e câmeras de motor/comodos.js. Precisou de algo novo
  (um cômodo, um objeto, uma pose), crie no motor de um jeito genérico, que sirva para outros episódios.

3. VISUAL (já vem pronto no motor; não troque sem eu pedir)
- Mundo de brinquedo em 3D: bonecos de cabeça grande, olhos brancos com pupila escura, sobrancelha que mexe, boca rosa, corpo de cápsula,
  mãos de bola, tênis gordos. Cada boneco se distingue pela cor do cabelo e da roupa e fica IGUAL em todas as tomadas.
- Cômodos compactos (quarto, cozinha, sala): paredes creme, piso de madeira, móveis em tons pastel, luz suave e sombra de contato, superfícies foscas.
- Luz conta a história: "manha" (creme quente), "noite" (azul-marinho), "carinho" (rosa/lilás na virada), "tarde".
- Gráficos: selo do marco no alto (DIA N), balão escuro de mensagem com o nome de quem manda, legenda de 1 a 4 palavras em caixa alta
  com contorno preto e a palavra de destaque em amarelo. Nada nas faixas dos botões das redes.
- Animado de verdade em 3D. Nada de foto parada com zoom.

4. COMO TRABALHAR COMIGO (portões)
a) Primeiro só TEXTO: as falas (roteiro.json) e a lista de tomadas com tempo, ação, câmera, rosto e gráfico de cada uma.
   Leia os balões em voz alta no ritmo normal: se a câmera corta antes de terminar, segure a tomada ou encurte a mensagem.
   Pare e espere o meu "aprovado". Nada de gerar voz paga nem render antes disso.
b) Depois do aprovado: crie episodios/<nome>/ (copie episodios/modelo), escreva roteiro.json e episodio.js, rode
   python3 ferramentas/voz.py <nome> --mudo e node ferramentas/render.mjs <nome> --folha tomadas + bash ferramentas/mosaico.sh <nome>.
   Me mostre a folha de quadros antes do render completo.
c) Voz: a minha gravação (voz/<id>.wav, ou .m4a/.mp3 do celular) com --so-montar; ou a voz local configurada (variável CARDSHORTS).
   Se eu escolher um serviço de voz pago, peça o ID da voz e me ensine a guardar a chave numa variável de ambiente local, nunca no código.
d) Ouça a voz pronta antes de travar os cortes. Se passar do tempo: corte pausas (campo "pausa"), acelere até 1,15 ("velocidade")
   e confira que a mensagem mais curta ainda dá tempo de ler. As tomadas estão presas às palavras, então acompanham sozinhas.
e) Render: node ferramentas/render.mjs <nome> e python3 ferramentas/som.py <nome> (trilha e efeitos discretos, voz sempre na frente).
f) Portão: bash testes/rodar.sh <nome> tem que dar tudo ok (motor sem história, falas x tempos, quadro repetível, tempo de leitura,
   área segura). Abra o MP4 no celular: dá para ler o balão antes da reação? Os olhos aparecem acima da legenda?
g) Entregue: o MP4, a legenda (.srt), a transcrição, a pasta do episódio editável e o comando para refazer.

Comece só pelo roteiro e pela lista de tomadas.
```

## Episódio 2 com a mesma turma

Depois do primeiro, peça assim (o motor guarda bonecos, cômodos, câmeras, selo, balão e legenda; o episódio novo é só um arquivo):

```text
Crie episodios/<novo>/ copiando episodios/modelo. Mesma turma, mesmos cômodos e gráficos.
HISTÓRIA: [o problema novo, ex.: "o Teo tenta aprender a cozinhar e queima tudo, até o dia em que a Lia pede mais"]
O relógio do quarto pode virar o timer da cozinha, mas o Teo continua sendo o Teo. Siga os mesmos portões.
```
