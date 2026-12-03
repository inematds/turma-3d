# FALHAS

| data | o que quebrou | menor correção | tipo |
|---|---|---|---|
| 03/12/2026 | comentário `//` no meio de uma linha de graficos.js engoliu o resto e quebrou o emote | comentário em `/* */`; o teste de leitura pegou na hora | prompt |
| 03/12/2026 | câmera `corpo:lia` do DIA 1 caiu fora do cômodo (quadro em branco) | câmera fixa no episódio; folha de quadros antes do render completo | prompt |
| 03/12/2026 | emote (? e corações) por cima do selo e do balão | teto dinâmico abaixo de selo/balão no `emote()`; teste de área segura cobre | prompt |
| 03/12/2026 | olho e boca saltando da cabeça de perfil | olho mais para dentro e girado; boca achatada (`scale.z`) | prompt |
| 03/12/2026 | balão "Hoje é por minha conta." 1,45 s na tela | balão continua na tomada seguinte; teste `leitura.mjs` mede 0,8 s + 0,06 s/letra | prompt |
| 03/12/2026 | `brilho()` do som.py com erro de formato (broadcast) | buffer de zeros e soma por fatia | prompt |
| 03/12/2026 | PCFSoftShadowMap não existe no three.js r187 | PCFShadowMap | infra |
