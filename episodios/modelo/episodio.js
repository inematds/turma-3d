// episodio.js — episódio-modelo: a MESMA turma do exemplo num problema novo (cozinha e sala). Copie esta pasta para começar o seu.
// Tempo: '02' começo da fala 02 · '02:queimou' quando a palavra é dita · '+0.3' soma · número = segundos desde o começo da tomada.
import EX from '../exemplo/episodio.js';
export default {
  elenco: { teo: EX.elenco.teo, lia: EX.elenco.lia },   // reaproveita as fichas: o Teo continua sendo o Teo
  comodos: { cozinha: {}, sala: { sofa: '#9fd3c7' } },
  objetos: { prato: { tipo: 'caneca', cor: '#ffffff' } },
  tomadas: [
    { em: 0, onde: 'cozinha', luz: 'tarde', camera: 'medio:teo', mov: 'empurra',
      elenco: { teo: { marca: 'frente', acoes: [[0, 'cintura', 'feliz'], ['01:aprender', 'comemora', 'radiante', [0, 0.3]]] } } },
    { em: '02', onde: 'cozinha', luz: 'tarde', selo: 'TENTATIVA 1', camera: 'rosto:teo', mov: 'empurra', soco: true,
      elenco: { teo: { marca: 'frente', acoes: [[0, 'parado', 'surpreso'], ['02:queimou', 'coca', 'sem_jeito', [0.4, 0.2]]] } },
      emote: [{ quem: 'teo', tipo: 'exclama', em: 0.1, ate: '02:queimou' }, { quem: 'teo', tipo: 'gota', em: '02:queimou' }] },
    { em: '03', onde: 'sala', luz: 'carinho', selo: 'TENTATIVA 2', camera: 'sofa', mov: 'recua',
      elenco: { lia: { marca: 'sofa_e', acoes: [[0, 'seguraUm', 'feliz'], ['03:pediu', 'oferece', 'radiante', [-0.6, 0]]] }, teo: { marca: 'sofa_d', acoes: [[0, 'parado', 'surpreso', [0.6, 0]], ['03:mais', 'comemora', 'radiante']] } },
      objetos: { prato: 'mao:lia' }, balao: { de: 'lia', txt: 'Tem mais?', em: '03:pediu', digita: 0.4 }, emote: { quem: 'teo', tipo: 'coracoes', em: '03:mais' } },
  ],
};
