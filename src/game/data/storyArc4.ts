import type { CutsceneDef, DialogueContext, DialogueLine } from '../types';
import { ARC3_DIALOGUES } from './storyArc3';
import { NAMEK_DIALOGUES } from './storyNamek';

type DialogueFn = (flags: Record<string, boolean>, counters: Record<string, number>, ctx?: DialogueContext) => DialogueLine[];

// =========================================================
// ARCO 4 — O ÚLTIMO LEGADO (11 ETAPAS COMPLETAS)
// =========================================================
export const ARC4_CUTSCENES: Record<string, CutsceneDef> = {
  // ---------- ETAPA 1 — SETE ANOS DEPOIS ----------
  cs_arc4_01_seven_years_intro: {
    id: 'cs_arc4_01_seven_years_intro',
    title: 'Arco 4 · Sete Anos Depois',
    onCompleteFlag: 'arc4_started',
    actions: [
      { type: 'music', track: 'peace' },
      { type: 'tint', tint: 'day', alpha: 0.08, duration: 0.5 },
      { type: 'banner', title: 'ARCO 4 · O ÚLTIMO LEGADO', subtitle: 'Sete Anos Depois · Residência Briefs', duration: 2.8 },
      { type: 'camera', x: 16.5, y: 10.5, zoom: 2.0, duration: 0.6 },
      { type: 'effect', kind: 'season_petals', duration: 1.4, async: true },
      { type: 'dialogue', speaker: 'Narrador', expression: 'neutral', text: 'Sete anos de paz se passaram desde os Jogos de Cell. A Terra cresceu, as crianças ficaram mais fortes... e Abel e Hana agora formam um casal maduro, unidos há sete anos.' },
      { type: 'dialogue', speaker: 'Abel', character: 'abel', expression: 'smiling', useKeyPortrait: true, text: 'Pronta para mais um round, Hana? Prometo não pegar leve hoje só porque é nosso aniversário de sete anos.' },
      { type: 'dialogue', speaker: 'Hana', character: 'hana', expression: 'determined', text: 'Quem deveria se preocupar com o placar é você, Abel. Desde que aprendi a ler seus ombros, sua esquerda está aberta.' },
      { type: 'dialogue', speaker: 'Narrador', expression: 'neutral', text: 'Aproveite esta manhã tranquila na Residência Briefs para conversar com Abel, Hana, Trunks, Yoru e Gohan antes de partir para o 25º Torneio.' },
      { type: 'camera', x: 12, y: 9.5, zoom: 1.0, reset: true, duration: 0.5 },
    ],
  },

  cs_arc4_01b_abel_hana_spar: {
    id: 'cs_arc4_01b_abel_hana_spar',
    title: 'Treino de Sete Anos — Abel & Hana',
    onCompleteFlag: 'a4_s1_abel_hana_spar_done',
    actions: [
      { type: 'music', track: 'battle' },
      { type: 'camera', x: 17, y: 11, zoom: 2.2, duration: 0.5 },
      { type: 'effect', kind: 'impact', x: 17, y: 11, color: '#fde047', duration: 0.35 },
      { type: 'effect', kind: 'shake', duration: 0.25 },
      { type: 'dialogue', speaker: 'Abel', character: 'abel', expression: 'happy', useKeyPortrait: true, text: 'Hah! Boa defesa! Sete anos treinando comigo e você ainda me faz suar frio!' },
      { type: 'dialogue', speaker: 'Hana', character: 'hana', expression: 'smiling', text: 'E você ainda abaixa a guarda toda vez que sorri no meio do golpe, seu idiota. Empate de novo?' },
      { type: 'dialogue', speaker: 'Abel', character: 'abel', expression: 'affectionate', useKeyPortrait: true, text: 'Empate justo. Vem cá — eu confio minha vida a você mais do que a qualquer um.' },
      { type: 'camera', x: 12, y: 9.5, zoom: 1.0, reset: true, duration: 0.45 },
    ],
  },

  cs_arc4_01c_anniversary_gift: {
    id: 'cs_arc4_01c_anniversary_gift',
    title: 'A Lembrança dos Sete Anos',
    onCompleteFlag: 'a4_s1_anniversary_done',
    actions: [
      { type: 'music', track: 'peace' },
      { type: 'camera', x: 17.5, y: 11, zoom: 2.3, duration: 0.5 },
      { type: 'effect', kind: 'season_petals', duration: 1.2, async: true },
      { type: 'dialogue', speaker: 'Hana', character: 'hana', expression: 'affectionate', text: 'Sete anos atrás eu era só uma sobrevivente de laboratório sem saber para onde ir. Você nunca me tratou como uma arma.' },
      { type: 'dialogue', speaker: 'Abel', character: 'abel', expression: 'smiling', useKeyPortrait: true, text: 'Porque você nunca foi uma. Você é minha parceira, minha família... e a razão de eu lutar com calma em vez de só com raiva.' },
      { type: 'dialogue', speaker: 'Hana', character: 'hana', expression: 'happy', text: 'Promete voltar inteiro quando a próxima tempestade chegar?' },
      { type: 'dialogue', speaker: 'Abel', character: 'abel', expression: 'determined', useKeyPortrait: true, text: 'Prometo. Nem o inferno vai me tirar de você.' },
      { type: 'camera', x: 12, y: 9.5, zoom: 1.0, reset: true, duration: 0.45 },
    ],
  },

  cs_arc4_01d_trunks_check: {
    id: 'cs_arc4_01d_trunks_check',
    title: 'Trunks — Oito Anos de Energia',
    onCompleteFlag: 'a4_s1_trunks_check_done',
    actions: [
      { type: 'music', track: 'village' },
      { type: 'camera', x: 11, y: 8.2, zoom: 2.3, duration: 0.5 },
      { type: 'effect', kind: 'aura_burst', x: 11, y: 8, color: '#38bdf8', duration: 0.4 },
      { type: 'dialogue', speaker: 'Trunks', character: 'trunks_kid', expression: 'happy', text: 'Ei, Tio Abel! Olha só — eu já sei segurar o meu Ki sem derrubar os vasos da vovó! Tá bom, derrubei só um hoje!' },
      { type: 'dialogue', speaker: 'Bulma', character: 'bulma', expression: 'annoyed', useKeyPortrait: true, text: 'Dois vasos, mocinho! Mas... eu preciso admitir, você puxou a teimosia e o coração do seu pai.' },
      { type: 'dialogue', speaker: 'Trunks', character: 'trunks_kid', expression: 'determined', text: 'Quando eu crescer, quero ficar tão forte quanto o papai e ganhar o Torneio Infantil!' },
      { type: 'camera', x: 12, y: 9.5, zoom: 1.0, reset: true, duration: 0.45 },
    ],
  },

  cs_arc4_01e_yoru_memory: {
    id: 'cs_arc4_01e_yoru_memory',
    title: 'Chá da Manhã com Yoru',
    onCompleteFlag: 'a4_s1_yoru_memory_done',
    actions: [
      { type: 'music', track: 'childhood' },
      { type: 'camera', x: 14.5, y: 7.5, zoom: 2.3, duration: 0.5 },
      { type: 'dialogue', speaker: 'Yoru', character: 'yoru', expression: 'smiling', useKeyPortrait: true, text: 'Sete anos passam num piscar de olhos... Parece que foi ontem que eu segurei o Liam enrolado num pano naquela floresta fria.' },
      { type: 'dialogue', speaker: 'Yoru', character: 'yoru', expression: 'determined', useKeyPortrait: true, text: 'Sabe, Bulma... eu decidi uma coisa. Vou me inscrever no 25º Torneio. Não para provar força aos Saiyajins, mas para encerrar meu ciclo nos ringues com dignidade.' },
      { type: 'dialogue', speaker: 'Bulma', character: 'bulma', expression: 'happy', useKeyPortrait: true, text: 'Isso! Uma ex-campeã merece uma despedida à altura na frente da multidão!' },
      { type: 'wait', duration: 0.4 },
      { type: 'camera', x: 12, y: 9.5, zoom: 1.0, reset: true, duration: 0.45 },
    ],
  },

  cs_arc4_02_gohan_news: {
    id: 'cs_arc4_02_gohan_news',
    title: 'A Notícia do Outro Mundo',
    onCompleteFlag: 'a4_s1_gohan_news_done',
    actions: [
      { type: 'music', track: 'hero' },
      { type: 'camera', x: 10, y: 9, zoom: 2.15, duration: 0.6 },
      { type: 'effect', kind: 'light_burst', x: 8, y: 9, color: '#fde047', duration: 0.45 },
      { type: 'dialogue', speaker: 'Gohan', character: 'gohan', expression: 'happy', text: 'Pessoal! Eu acabei de falar com meu pai e com o tio Liam pelo Sr. Kaioh!' },
      { type: 'dialogue', speaker: 'Gohan', character: 'gohan', expression: 'emotional', text: 'Eles conseguiram permissão especial para voltar à Terra por UM DIA inteiro... bem a tempo do 25º Torneio de Artes Marciais!' },
      { type: 'dialogue', speaker: 'Bulma', character: 'bulma', expression: 'crying', useKeyPortrait: true, text: 'O... o Liam vai voltar? Por um dia inteiro?! Trunks finalmente vai poder abraçar o pai!' },
      { type: 'dialogue', speaker: 'Abel', character: 'abel', expression: 'smiling', useKeyPortrait: true, text: 'Finalmente, irmão. Espero que você não tenha enferrujado lá em cima — porque eu não parei um único dia!' },
      { type: 'setFlag', flag: 'arc4_s01_done' },
      { type: 'camera', x: 12, y: 9.5, zoom: 1.0, reset: true, duration: 0.5 },
    ],
    onCompleteCutscene: 'cs_arc4_03_reunion_intro',
  },

  // ---------- ETAPA 2 — O REENCONTRO ----------
  cs_arc4_03_reunion_intro: {
    id: 'cs_arc4_03_reunion_intro',
    title: 'O Reencontro',
    onCompleteFlag: 'arc4_reunion_seen',
    actions: [
      { type: 'music', track: 'emotional' },
      { type: 'banner', title: 'ETAPA 2 · O REENCONTRO', subtitle: '24 Horas de Retorno à Terra', duration: 2.8 },
      { type: 'effect', kind: 'light_burst', x: 12, y: 9, color: '#fef08a', duration: 0.8 },
      { type: 'setPlayable', hero: 'liam' },
      { type: 'dialogue', speaker: 'Liam', character: 'liam', expression: 'emotional', useKeyPortrait: true, text: '...O cheiro de flores do jardim da Bulma não mudou nada. Parece que meu coração voltou a bater no segundo em que toquei o chão.' },
      { type: 'dialogue', speaker: 'Goku', character: 'goku', expression: 'happy', text: 'Hehe! Faz tempo, pessoal! E preparem-se, porque o Liam treinou feito louco comigo no Outro Mundo!' },
      { type: 'dialogue', speaker: 'Narrador', expression: 'neutral', text: 'Converse com Bulma, Trunks, Yoru, Abel, Goku e Hana para concluir os 6 reencontros obrigatórios antes do 25º Torneio.' },
      { type: 'wait', duration: 0.4 },
    ],
  },

  cs_arc4_04_liam_bulma_kiss: {
    id: 'cs_arc4_04_liam_bulma_kiss',
    title: 'Liam & Bulma — Sete Anos de Saudade',
    onCompleteFlag: 'a4_s2_liam_bulma_done',
    actions: [
      { type: 'music', track: 'epilogue' },
      { type: 'sky_cut', kind: 'reunion_kiss_sky', duration: 3.4 },
      { type: 'effect', kind: 'season_petals', duration: 2.0, async: true },
      { type: 'dialogue', speaker: 'Bulma', character: 'bulma', expression: 'crying', useKeyPortrait: true, text: 'Seu idiota... sete anos! Você tem ideia de quantas noites eu olhei para aquele céu desejando ouvir a sua voz mais uma vez?' },
      { type: 'dialogue', speaker: 'Liam', character: 'liam', expression: 'emotional', useKeyPortrait: true, text: 'Eu pensei em você e no nosso filho em cada dia lá em cima, Bulma. Eu só queria voltar para te abraçar...' },
      { type: 'dialogue', speaker: 'Narrador', expression: 'affectionate', text: 'Sob a luz dourada do jardim, Bulma segura o rosto de Liam e os dois se beijam em silêncio — sete anos de saudade finalmente dissolvidos em um único abraço.' },
      { type: 'dialogue', speaker: 'Bulma', character: 'bulma', expression: 'smiling', useKeyPortrait: true, text: 'Nada de promessas vazias hoje. Só aproveita cada segundo comigo e com o Trunks, tá bom?' },
    ],
  },

  cs_arc4_05_liam_trunks: {
    id: 'cs_arc4_05_liam_trunks',
    title: 'Liam & Trunks — Pai e Filho',
    onCompleteFlag: 'a4_s2_liam_trunks_done',
    actions: [
      { type: 'music', track: 'childhood' },
      { type: 'camera', x: 11.5, y: 8.5, zoom: 2.4, duration: 0.5 },
      { type: 'dialogue', speaker: 'Trunks', character: 'trunks_kid', expression: 'shocked', text: 'V-você é mesmo o papai? Você tem uma auréola igual à do tio Goku!' },
      { type: 'dialogue', speaker: 'Liam', character: 'liam', expression: 'affectionate', useKeyPortrait: true, text: 'Sou eu sim, campeão. Da última vez que te segurei, você cabia num único braço. Olha só o tamanho desse guerreiro agora!' },
      { type: 'dialogue', speaker: 'Trunks', character: 'trunks_kid', expression: 'happy', text: 'Eu vou lutar no Torneio Infantil hoje! Você vai assistir da primeira fila? Eu vou vencer por você!' },
      { type: 'dialogue', speaker: 'Liam', character: 'liam', expression: 'smiling', useKeyPortrait: true, text: 'Eu não perderia isso por nada no universo, filho.' },
      { type: 'camera', x: 12, y: 9.5, zoom: 1.0, reset: true, duration: 0.45 },
    ],
  },

  cs_arc4_06_liam_yoru: {
    id: 'cs_arc4_06_liam_yoru',
    title: 'Liam & Yoru — Volta para Casa',
    onCompleteFlag: 'a4_s2_liam_yoru_done',
    actions: [
      { type: 'music', track: 'origin_night' },
      { type: 'camera', x: 14.5, y: 7.5, zoom: 2.4, duration: 0.5 },
      { type: 'dialogue', speaker: 'Yoru', character: 'yoru', expression: 'crying', useKeyPortrait: true, text: 'Meu menino... você cresceu tanto, enfrentou monstros que eu nem sei pronunciar... mas para mim ainda é aquele bebê de cauda travessa.' },
      { type: 'dialogue', speaker: 'Liam', character: 'liam', expression: 'emotional', useKeyPortrait: true, text: 'Mãe... tudo que eu consegui proteger foi porque você me ensinou primeiro que força serve para cuidar, não para destruir.' },
      { type: 'dialogue', speaker: 'Yoru', character: 'yoru', expression: 'smiling', useKeyPortrait: true, text: 'Vem cá, me dá um abraço direito. E fique de olho no meu combate hoje — eu ainda tenho uns truques guardados!' },
      { type: 'wait', duration: 0.4 },
      { type: 'camera', x: 12, y: 9.5, zoom: 1.0, reset: true, duration: 0.45 },
    ],
  },

  cs_arc4_07_liam_abel: {
    id: 'cs_arc4_07_liam_abel',
    title: 'Liam & Abel — Irmãos Gêmeos',
    onCompleteFlag: 'a4_s2_liam_abel_done',
    actions: [
      { type: 'music', track: 'hero' },
      { type: 'camera', x: 15.5, y: 10.5, zoom: 2.3, duration: 0.5 },
      { type: 'dialogue', speaker: 'Abel', character: 'abel', expression: 'smiling', useKeyPortrait: true, text: 'Olha só quem apareceu. A auréola combina com você — pelo menos finalmente te impede de inventar desculpa quando perder para mim!' },
      { type: 'dialogue', speaker: 'Liam', character: 'liam', expression: 'happy', useKeyPortrait: true, text: 'Hahaha! Sete anos e você continua falador igual. Mas eu consigo sentir o seu Ki daqui... você virou um monstro, irmão.' },
      { type: 'dialogue', speaker: 'Abel', character: 'abel', expression: 'determined', useKeyPortrait: true, text: 'Sem piedade na arena, Liam. Eu esperei sete anos por essa revanche.' },
      { type: 'dialogue', speaker: 'Liam', character: 'liam', expression: 'determined', useKeyPortrait: true, text: 'Combinado. Base, LSSJ e tudo que tivermos!' },
      { type: 'camera', x: 12, y: 9.5, zoom: 1.0, reset: true, duration: 0.45 },
    ],
  },

  cs_arc4_08_z_fighters: {
    id: 'cs_arc4_08_z_fighters',
    title: 'Goku & Os Guerreiros Z',
    onCompleteFlag: 'a4_s2_z_fighters_done',
    actions: [
      { type: 'music', track: 'village' },
      { type: 'camera', x: 9.5, y: 9.5, zoom: 2.2, duration: 0.5 },
      { type: 'dialogue', speaker: 'Goku', character: 'goku', expression: 'happy', text: 'Gohan, Kuririn, Piccolo — que saudade de todo mundo! E o pequeno Goten não para de pular!' },
      { type: 'dialogue', speaker: 'Gohan', character: 'gohan', expression: 'smiling', text: 'O senhor e o tio Liam voltaram exatamente no dia em que a Terra inteira está reunida para o 25º Torneio!' },
      { type: 'dialogue', speaker: 'Liam', character: 'liam', expression: 'smiling', useKeyPortrait: true, text: 'Aproveite cada minuto, pessoal. O tempo de 24 horas passa depressa demais.' },
      { type: 'wait', duration: 0.4 },
      { type: 'camera', x: 12, y: 9.5, zoom: 1.0, reset: true, duration: 0.45 },
    ],
  },

  cs_arc4_08b_hana_reunion: {
    id: 'cs_arc4_08b_hana_reunion',
    title: 'Hana & Liam — Confiança',
    onCompleteFlag: 'a4_s2_abel_hana_done',
    actions: [
      { type: 'music', track: 'peace' },
      { type: 'camera', x: 17.5, y: 11, zoom: 2.3, duration: 0.5 },
      { type: 'dialogue', speaker: 'Hana', character: 'hana', expression: 'smiling', text: 'Obrigada por ter acreditado no Abel lá atrás, Liam. Ele se tornou o homem que protege essa casa todos os dias.' },
      { type: 'dialogue', speaker: 'Liam', character: 'liam', expression: 'affectionate', useKeyPortrait: true, text: 'E obrigado a você por cuidar do meu irmão melhor do que eu jamais conseguiria. Cuida bem dele depois que eu voltar.' },
      { type: 'setFlag', flag: 'arc4_s02_done' },
      { type: 'dialogue', speaker: 'Narrador', expression: 'happy', text: 'Todos os 6 reencontros concluídos! O portão ao sul da Residência Briefs agora leva ao 25º Torneio de Artes Marciais!' },
      { type: 'camera', x: 12, y: 9.5, zoom: 1.0, reset: true, duration: 0.45 },
    ],
  },

  // ---------- ETAPA 3 — 25º TORNEIO DE ARTES MARCIAIS ----------
  cs_arc4_09_tourney_arrival: {
    id: 'cs_arc4_09_tourney_arrival',
    title: '25º Torneio Mundial',
    onCompleteFlag: 'arc4_wt25_arrived',
    actions: [
      { type: 'music', track: 'tournament' },
      { type: 'banner', title: '25º TORNEIO MUNDIAL', subtitle: 'Ilha Papaya · A Grande Festa das Artes Marciais', duration: 2.8 },
      { type: 'camera', x: 12, y: 9, zoom: 1.8, duration: 0.6 },
      { type: 'dialogue', speaker: 'Apresentador', character: 'announcer', expression: 'happy', text: 'Senhoras e senhores! Bem-vindos ao 25º Torneio de Artes Marciais! A multidão está em delírio com a volta dos antigos campeões!' },
      { type: 'dialogue', speaker: 'Mr. Satan', character: 'mr_satan', expression: 'happy', text: 'Afastem-se, fotógrafos! O grande campeão Mr. Satan está pronto para mais uma vitória histórica — heh!' },
      { type: 'dialogue', speaker: 'Narrador', expression: 'neutral', text: 'Faça a inscrição, dispute o Torneio Infantil com Trunks, comemore com a família e jogue as lutas finais de despedida da Yoru!' },
    ],
  },

  cs_arc4_10_junior_start: {
    id: 'cs_arc4_10_junior_start',
    title: 'Torneio Infantil — Estreia de Trunks!',
    onCompleteFlag: 'arc4_jr_match1_start',
    actions: [
      { type: 'music', track: 'tournament' },
      { type: 'banner', title: 'TORNEIO INFANTIL', subtitle: 'Trunks (8 anos) vs. Daiki', duration: 2.4 },
      { type: 'setPlayable', hero: 'trunks_kid' },
      { type: 'dialogue', speaker: 'Trunks', character: 'trunks_kid', expression: 'determined', text: 'Beleza! Eu vou pegar leve para não mandar ninguém para fora da ilha... mas não vou perder!' },
      { type: 'dialogue', speaker: 'Liam', character: 'liam', expression: 'happy', useKeyPortrait: true, text: 'Respira e controla a força, filho! Vai lá!' },
      { type: 'startBoss', spawnId: 'boss_jr_a' },
    ],
  },

  cs_arc4_11_junior_final: {
    id: 'cs_arc4_11_junior_final',
    title: 'Final do Torneio Infantil!',
    onCompleteFlag: 'arc4_jr_match2_start',
    actions: [
      { type: 'music', track: 'battle' },
      { type: 'banner', title: 'FINAL INFANTIL', subtitle: 'Trunks vs. Kenji', duration: 2.4 },
      { type: 'healFull' },
      { type: 'dialogue', speaker: 'Apresentador', character: 'announcer', expression: 'shocked', text: 'Que velocidade impressionante do pequeno Trunks! Agora ele encara Kenji pelo título infantil!' },
      { type: 'dialogue', speaker: 'Trunks', character: 'trunks_kid', expression: 'happy', text: 'Ei, papai! Olha só o meu último golpe!' },
      { type: 'startBoss', spawnId: 'boss_jr_b' },
    ],
  },

  cs_arc4_12_trunks_wins_junior: {
    id: 'cs_arc4_12_trunks_wins_junior',
    title: 'Trunks Campeão Infantil!',
    onCompleteFlag: 'arc4_jr_match2_done',
    actions: [
      { type: 'music', track: 'victory' },
      { type: 'setPlayable', hero: 'liam' },
      { type: 'healFull' },
      { type: 'effect', kind: 'season_petals', duration: 1.5, async: true },
      { type: 'dialogue', speaker: 'Apresentador', character: 'announcer', expression: 'happy', text: 'INCRÍVEL! O pequeno Trunks é o grande campeão da chave infantil do 25º Torneio de Artes Marciais!' },
      { type: 'dialogue', speaker: 'Trunks', character: 'trunks_kid', expression: 'happy', text: 'CONSEGUI, PAPAI! MAMÃE! VOVÓ! TIO ABEL! EU SOU O CAMPEÃO!' },
      { type: 'dialogue', speaker: 'Yoru', character: 'yoru', expression: 'emotional', useKeyPortrait: true, text: 'Ele luta com o mesmo sorriso destemido que o pai tinha aos oito anos...' },
    ],
  },

  cs_arc4_13_yoru_matches_start: {
    id: 'cs_arc4_13_yoru_matches_start',
    title: 'O Retorno de Yoru — Semifinal',
    onCompleteFlag: 'arc4_yoru_match1_start',
    actions: [
      { type: 'music', track: 'tournament' },
      { type: 'banner', title: 'EX-CAMPEÃ EM AÇÃO', subtitle: 'Yoru vs. Mestre Haruo', duration: 2.5 },
      { type: 'setPlayable', hero: 'yoru' },
      { type: 'healFull' },
      { type: 'dialogue', speaker: 'Yoru', character: 'yoru', expression: 'determined', useKeyPortrait: true, text: 'Não vim aqui para ser poupada. Venha com sua melhor técnica, Haruo — é a minha última vez neste tatame.' },
      { type: 'dialogue', speaker: 'Apresentador', character: 'announcer', expression: 'shocked', text: 'A plateia vai à loucura! A lendária Yoru mostra passos limpos e reflexos afiados como nos velhos tempos!' },
      { type: 'startBoss', spawnId: 'boss_yoru_1' },
    ],
  },

  cs_arc4_13b_yoru_final_match: {
    id: 'cs_arc4_13b_yoru_final_match',
    title: 'A Última Luta de Yoru',
    onCompleteFlag: 'arc4_yoru_match2_start',
    actions: [
      { type: 'music', track: 'battle' },
      { type: 'banner', title: 'ÚLTIMA LUTA COMPETITIVA', subtitle: 'Yoru vs. Takeshi', duration: 2.5 },
      { type: 'healFull' },
      { type: 'dialogue', speaker: 'Yoru', character: 'yoru', expression: 'smiling', useKeyPortrait: true, text: 'Uma última troca de punhos... para nunca esquecer o som desta arena.' },
      { type: 'dialogue', speaker: 'Liam', character: 'liam', expression: 'emotional', useKeyPortrait: true, text: 'Vai lá, mãe! Mostra para todos quem me ensinou a lutar!' },
      { type: 'startBoss', spawnId: 'boss_yoru_2' },
    ],
  },

  cs_arc4_13c_yoru_farewell: {
    id: 'cs_arc4_13c_yoru_farewell',
    title: 'Aplauso de Pé para Yoru',
    onCompleteFlag: 'arc4_yoru_match2_done',
    actions: [
      { type: 'music', track: 'epilogue' },
      { type: 'setPlayable', hero: 'liam' },
      { type: 'healFull' },
      { type: 'effect', kind: 'season_petals', duration: 1.8, async: true },
      { type: 'dialogue', speaker: 'Yoru', character: 'yoru', expression: 'emotional', useKeyPortrait: true, text: '*Faz uma reverência profunda para a plateia.* Obrigada por todos esses anos. Agora o futuro pertence aos meus filhos e netos.' },
      { type: 'dialogue', speaker: 'Apresentador', character: 'announcer', expression: 'crying', text: 'De pé, senhoras e senhores! Uma ovação histórica para a grande Yoru!' },
      { type: 'dialogue', speaker: 'Abel', character: 'abel', expression: 'smiling', useKeyPortrait: true, text: 'Você ainda teria dado trabalho para metade da chave adulta, Yoru.' },
    ],
  },

  // ---------- ETAPA 4 — LIAM VS. ABEL (3 FASES) ----------
  cs_arc4_14_brothers_intro: {
    id: 'cs_arc4_14_brothers_intro',
    title: 'Liam vs. Abel (Fase 1: Base)',
    onCompleteFlag: 'arc4_duel_base_start',
    actions: [
      { type: 'music', track: 'battle' },
      { type: 'banner', title: 'LIAM VS. ABEL', subtitle: 'Fase 1/3 · Formas Base', duration: 2.6 },
      { type: 'setPlayable', hero: 'liam' },
      { type: 'healFull' },
      { type: 'setFlag', flag: 'a4_s4_prefight_done' },
      { type: 'dialogue', speaker: 'Liam', character: 'liam', expression: 'determined', useKeyPortrait: true, text: 'Sem transformações primeiro, Abel. Quero sentir o que você aprendeu na Terra com seu próprio corpo!' },
      { type: 'dialogue', speaker: 'Abel', character: 'abel', expression: 'determined', useKeyPortrait: true, text: 'Fechado! Mostra tudo que o Outro Mundo te ensinou!' },
      { type: 'startBoss', spawnId: 'boss_abel_25_base' },
    ],
  },

  cs_arc4_15_brothers_lssj: {
    id: 'cs_arc4_15_brothers_lssj',
    title: 'Liam vs. Abel (Fase 2: LSSJ)',
    onCompleteFlag: 'arc4_duel_lssj_start',
    actions: [
      { type: 'music', track: 'lssj' },
      { type: 'banner', title: 'FASE 2/3 · LSSJ', subtitle: 'Poderes Equivalentes!', duration: 2.4 },
      { type: 'effect', kind: 'lssj_lightning', color: '#4ade80', duration: 0.9 },
      { type: 'healFull' },
      { type: 'dialogue', speaker: 'Abel', character: 'abel_lssj', expression: 'determined', useKeyPortrait: true, text: 'Nossa forma base está empatada! Hora de elevar o nível — LENDÁRIO SUPER SAIYAJIN!' },
      { type: 'dialogue', speaker: 'Liam', character: 'liam_lssj', expression: 'happy', useKeyPortrait: true, text: 'Aí sim! Meu sangue está fervendo, irmão!' },
      { type: 'startBoss', spawnId: 'boss_abel_25_lssj' },
    ],
  },

  cs_arc4_16_brothers_lssj2: {
    id: 'cs_arc4_16_brothers_lssj2',
    title: 'Liam vs. Abel (Fase 3: LSSJ2)',
    onCompleteFlag: 'arc4_duel_lssj2_start',
    actions: [
      { type: 'music', track: 'final_battle' },
      { type: 'banner', title: 'FASE 3/3 · LSSJ2', subtitle: 'O Clímax dos Irmãos Gêmeos!', duration: 2.6 },
      { type: 'effect', kind: 'flash', color: '#bef264', duration: 0.6 },
      { type: 'effect', kind: 'shake', duration: 0.45 },
      { type: 'healFull' },
      { type: 'dialogue', speaker: 'Liam', character: 'liam_lssj2', expression: 'determined', useKeyPortrait: true, text: 'Sem segurar nada agora, Abel! LSSJ2 no máximo!' },
      { type: 'dialogue', speaker: 'Abel', character: 'abel_lssj2', expression: 'angry', useKeyPortrait: true, text: 'VEM, LIAM!! VAMOS DECIDIR QUEM É O MAIS FORTE!' },
      { type: 'startBoss', spawnId: 'boss_abel_25_lssj2' },
    ],
  },

  cs_arc4_17_brothers_end: {
    id: 'cs_arc4_17_brothers_end',
    title: 'Vitória por Um Fio',
    onCompleteFlag: 'arc4_duel_lssj2_done',
    actions: [
      { type: 'music', track: 'victory' },
      { type: 'healFull' },
      { type: 'effect', kind: 'smoke', x: 12, y: 6, duration: 1.0, async: true },
      { type: 'dialogue', speaker: 'Apresentador', character: 'announcer', expression: 'shocked', text: 'ACABOU! Após o maior duelo da história deste Torneio... LIAM VENCE POR UMA DIFERENÇA MÍNIMA!' },
      { type: 'dialogue', speaker: 'Abel', character: 'abel', expression: 'tired', useKeyPortrait: true, text: '*Ofegante, sorrindo no chão.* ...Droga. Por meio segundo... Eu ainda vou te alcançar, Liam. Mas obrigado... eu nunca me senti tão orgulhoso de perder.' },
      { type: 'dialogue', speaker: 'Liam', character: 'liam', expression: 'smiling', useKeyPortrait: true, text: '*Estende a mão para erguer Abel.* Se essa luta durasse mais trinta segundos, eu teria caído primeiro. Você é incrível, irmão.' },
    ],
  },

  // ---------- ETAPA 5 — TREINO DE TRUNKS E GOTEN & DESPEDIDA DE GOKU ----------
  cs_arc4_18_lookout_kids_intro: {
    id: 'cs_arc4_18_lookout_kids_intro',
    title: 'Plataforma Celeste',
    onCompleteFlag: 'arc4_lookout_intro_seen',
    actions: [
      { type: 'music', track: 'peace' },
      { type: 'banner', title: 'PLATAFORMA CELESTE', subtitle: 'O Treino de Trunks e Goten', duration: 2.6 },
      { type: 'dialogue', speaker: 'Goku', character: 'goku', expression: 'smiling', text: 'Antes de uma ameaça nova aparecer, vamos passar tudo que pudermos para o Trunks e o Goten!' },
      { type: 'dialogue', speaker: 'Liam', character: 'liam', expression: 'happy', useKeyPortrait: true, text: 'Cada um ensina do seu jeito: eu cuido de base e controle, o Abel cobra postura e precisão.' },
      { type: 'dialogue', speaker: 'Trunks', character: 'trunks_kid', expression: 'determined', text: 'Beleza! Quem dominar primeiro vai ser o líder!' },
      { type: 'dialogue', speaker: 'Goten', character: 'goten', expression: 'happy', text: 'Ei! Eu também vou treinar bem forte!' },
    ],
  },

  cs_arc4_19_goku_farewell: {
    id: 'cs_arc4_19_goku_farewell',
    title: 'A Despedida de Goku',
    onCompleteFlag: 'arc4_goku_returned',
    actions: [
      { type: 'music', track: 'emotional' },
      { type: 'tint', tint: 'dusk', alpha: 0.25, duration: 0.7 },
      { type: 'effect', kind: 'light_burst', x: 12, y: 12, color: '#fef08a', duration: 0.9 },
      { type: 'dialogue', speaker: 'Goku', character: 'goku', expression: 'smiling', text: 'Pessoal... meu tempo de um dia acabou. Vovó Uranai já tá me chamando.' },
      { type: 'dialogue', speaker: 'Goten', character: 'goten', expression: 'crying', text: 'Papai! Não vai embora ainda! Eu queria te abraçar mais uma vez!' },
      { type: 'dialogue', speaker: 'Goku', character: 'goku', expression: 'affectionate', text: 'Fica forte, Goten! Cuida da sua mãe e treina junto com o Trunks. Gohan, Liam, Abel... a Terra tá em ótimas mãos!' },
      { type: 'dialogue', speaker: 'Narrador', expression: 'sad', text: 'Com um aceno tranquilo, Goku desaparece em luz dourada rumo ao Outro Mundo — enquanto um Ki sombrio começa a se agitar nas Planícies do Sul.' },
      { type: 'setFlag', flag: 'arc4_s05_done' },
    ],
  },

  // ---------- ETAPA 6 — LIAM VS. MAJIN BUU (LSSJ3) ----------
  cs_arc4_22_buu_threat_intro: {
    id: 'cs_arc4_22_buu_threat_intro',
    title: 'O Despertar de Majin Buu',
    onCompleteFlag: 'arc4_buu_intro_seen',
    actions: [
      { type: 'music', track: 'tension' },
      { type: 'banner', title: 'MAJIN BUU', subtitle: 'A Ameaça de Regeneração Infinita', duration: 2.8 },
      { type: 'effect', kind: 'shake', duration: 0.5 },
      { type: 'dialogue', speaker: 'Majin Buu', character: 'majin_buu', expression: 'happy', text: 'Buu gostou de lutar! Você parece forte... Buu quer ver seu máximo!' },
      { type: 'dialogue', speaker: 'Liam', character: 'liam', expression: 'determined', useKeyPortrait: true, text: 'Eu não tenho mais muito tempo na Terra... então vou mostrar algo além do LSSJ2 para ganhar tempo!' },
      { type: 'dialogue', speaker: 'Narrador', expression: 'neutral', text: 'Conclua o reconhecimento com Piccolo e Yoru antes do confronto LSSJ3 contra Majin Buu.' },
    ],
  },

  cs_arc4_23_lssj3_awaken: {
    id: 'cs_arc4_23_lssj3_awaken',
    title: 'O Despertar do Lendário SSJ3!',
    onCompleteFlag: 'arc4_buu_duel_start',
    actions: [
      { type: 'music', track: 'lssj' },
      { type: 'sky_cut', kind: 'lssj3_awaken_sky', duration: 3.6 },
      { type: 'unlockLssj3' },
      { type: 'effect', kind: 'lssj_lightning', color: '#bef264', duration: 1.2 },
      { type: 'dialogue', speaker: 'Liam', character: 'liam_lssj3', expression: 'determined', useKeyPortrait: true, text: 'HAAAA!! Este é o poder que eu alcancei no Outro Mundo... LENDÁRIO SUPER SAIYAJIN 3!' },
      { type: 'dialogue', speaker: 'Gohan', character: 'gohan', expression: 'shocked', text: 'Incrível... o Ki do tio Liam superou até o do meu pai nesta era! A Terra inteira está tremendo!' },
      { type: 'dialogue', speaker: 'Yoru', character: 'yoru', expression: 'worried', useKeyPortrait: true, text: 'Mas esse poder está queimando a energia dele rápido demais... aguenta firme, Liam!' },
      { type: 'startBoss', spawnId: 'boss_majin_buu' },
    ],
  },

  cs_arc4_24_buu_regen_aftermath: {
    id: 'cs_arc4_24_buu_regen_aftermath',
    title: 'A Regeneração Impossível de Buu',
    onCompleteFlag: 'arc4_buu_duel_done',
    actions: [
      { type: 'music', track: 'tension' },
      { type: 'effect', kind: 'smoke', x: 17, y: 8, duration: 1.0, async: true },
      { type: 'dialogue', speaker: 'Liam', character: 'liam_lssj3', expression: 'tired', useKeyPortrait: true, text: '*Ofegante.* Eu acertei ele em cheio... destruí metade do corpo dele... e mesmo assim ele voltou inteiro em segundos!' },
      { type: 'dialogue', speaker: 'Majin Buu', character: 'majin_buu', expression: 'happy', text: 'Hehehe! Buu nunca quebra! Que luta divertida!' },
      { type: 'dialogue', speaker: 'Abel', character: 'abel', expression: 'shocked', useKeyPortrait: true, text: 'O LSSJ3 esmagou Buu na força bruta, mas o corpo do meu irmão já está esgotando... precisamos recuar!' },
      { type: 'dialogue', speaker: 'Narrador', expression: 'sad', text: 'Com seu tempo na Terra finalmente esgotado pelo desgaste do LSSJ3, Liam volta à Residência Briefs para sua despedida.' },
    ],
  },

  cs_arc4_25_liam_farewell: {
    id: 'cs_arc4_25_liam_farewell',
    title: 'A Despedida de Liam',
    onCompleteFlag: 'a4_s6_liam_farewell_done',
    actions: [
      { type: 'music', track: 'emotional' },
      { type: 'tint', tint: 'dusk', alpha: 0.3, duration: 0.8 },
      { type: 'effect', kind: 'light_burst', x: 12, y: 9, color: '#bef264', duration: 0.9 },
      { type: 'dialogue', speaker: 'Liam', character: 'liam', expression: 'emotional', useKeyPortrait: true, text: 'Bulma... Trunks... mãe... Abel. O desgaste do LSSJ3 queimou todo o tempo que restava. Eu preciso voltar agora.' },
      { type: 'dialogue', speaker: 'Bulma', character: 'bulma', expression: 'crying', useKeyPortrait: true, text: 'Eu vou esperar por você o tempo que for... sempre!' },
      { type: 'dialogue', speaker: 'Abel', character: 'abel', expression: 'determined', useKeyPortrait: true, text: 'Deixa o resto comigo, Liam. Eu vou descobrir o MEU próprio poder — e vou proteger a nossa família.' },
      { type: 'setPlayable', hero: 'abel' },
      { type: 'setFlag', flag: 'arc4_s06_done' },
      { type: 'dialogue', speaker: 'Narrador', expression: 'determined', text: 'Agora é a vez de Abel trilhar seu próprio caminho rumo ao despertar do Super Saiyajin Ikari!' },
    ],
  },

  // ---------- ETAPA 7 — ABEL E O DESPERTAR DO IKARI ----------
  cs_arc4_26_abel_training_intro: {
    id: 'cs_arc4_26_abel_training_intro',
    title: 'O Caminho de Abel',
    onCompleteFlag: 'arc4_abel_arc_seen',
    actions: [
      { type: 'music', track: 'aftermath' },
      { type: 'banner', title: 'O DESPERTAR', subtitle: 'Abel Busca Sua Própria Forma', duration: 2.6 },
      { type: 'setPlayable', hero: 'abel' },
      { type: 'dialogue', speaker: 'Abel', character: 'abel', expression: 'determined', useKeyPortrait: true, text: 'O LSSJ3 não é meu estilo. Eu sempre fui disciplina e fúria controlada. Se eu quiser parar Majin Buu, preciso domar o Ikari por completo.' },
      { type: 'dialogue', speaker: 'Piccolo', character: 'piccolo', expression: 'neutral', text: 'Então pare de tentar correr atrás da sombra do seu irmão. Medite, ouça sua própria energia... e não deixe a raiva te cegar.' },
      { type: 'wait', duration: 0.4 },
    ],
  },

  cs_arc4_27_abel_meditation: {
    id: 'cs_arc4_27_abel_meditation',
    title: 'Meditação Acima das Nuvens',
    onCompleteFlag: 'a4_s7_meditation_done',
    actions: [
      { type: 'music', track: 'origin_night' },
      { type: 'tint', tint: 'dawn', alpha: 0.28, duration: 0.9 },
      { type: 'camera', x: 18, y: 13, zoom: 1.9, duration: 0.65 },
      { type: 'effect', kind: 'aura_burst', x: 18, y: 13, color: '#4ade80', duration: 1.0 },
      { type: 'dialogue', speaker: 'Abel', character: 'abel', expression: 'tired', useKeyPortrait: true, text: '*Fecha os olhos sobre o mármore frio. A respiração desacelera até ouvir o vento cruzar o templo.* ...Durante anos eu treinei para alcançar o Liam. Sempre com medo de ficar para trás.' },
      { type: 'dialogue', speaker: 'Abel', character: 'abel', expression: 'neutral', useKeyPortrait: true, text: 'A raiva não é inimiga. Quando eu grito sem rumo, ela me devora. Quando eu respiro e lembro por que luto... por quem eu quero voltar para casa... ela vira foco.' },
      { type: 'effect', kind: 'aura_burst', x: 18, y: 13, color: '#facc15', duration: 0.8 },
      { type: 'dialogue', speaker: 'Piccolo', character: 'piccolo', expression: 'smiling', text: '*Observando à distância.* Ele finalmente parou de lutar contra o próprio Ki. Essa calma vai pesar tanto quanto um trovão.' },
      { type: 'dialogue', speaker: 'Narrador', expression: 'neutral', text: 'No silêncio absoluto da Plataforma Celeste, Abel sente o SSJ Poder Total e a força primal do Ikari se tocarem em harmonia pela primeira vez.' },
      { type: 'camera', x: 12, y: 10, zoom: 1.0, reset: true, duration: 0.55 },
      { type: 'wait', duration: 0.4 },
    ],
  },

  cs_arc4_28_hana_death: {
    id: 'cs_arc4_28_hana_death',
    title: 'O Sacrifício de Hana',
    onCompleteFlag: 'arc4_hana_dead',
    actions: [
      { type: 'music', track: 'sad' },
      { type: 'tint', tint: 'crimson', alpha: 0.35, duration: 0.7 },
      { type: 'camera', x: 8, y: 10, zoom: 2.0, duration: 0.5 },
      { type: 'effect', kind: 'explosion', x: 8, y: 10, duration: 0.9 },
      { type: 'effect', kind: 'shake', duration: 0.55 },
      { type: 'dialogue', speaker: 'Abel', character: 'abel', expression: 'shocked', useKeyPortrait: true, text: 'Uma rajada perdida atravessou a nuvem—! HANA, SAI DAÍ!!' },
      { type: 'dialogue', speaker: 'Narrador', expression: 'sad', text: 'Antes que o grito de Abel alcance o vento, Hana se lança à frente dos pequenos sobreviventes e absorve o impacto com o próprio corpo.' },
      { type: 'effect', kind: 'smoke', x: 8, y: 10, duration: 0.9, async: true },
      { type: 'dialogue', speaker: 'Hana', character: 'hana', expression: 'injured', text: '*Cai nos braços de Abel, tentando sorrir mesmo ferida.* A-Abel... eu consegui tirar as crianças do caminho... não me arrependo de nada...' },
      { type: 'dialogue', speaker: 'Abel', character: 'abel', expression: 'crying', useKeyPortrait: true, text: 'HANA!! NÃO!! Segura minha mão — por favor, não fecha os olhos! Olha pra mim! EU PROMETI QUE IA TE PROTEGER! Eu não posso perder você!' },
      { type: 'dialogue', speaker: 'Hana', character: 'hana', expression: 'smiling', text: '*Toca o rosto dele com os dedos trêmulos.* Ei... lembra daquela manhã no jardim? Você me deu sete anos felizes, Abel... mais do que eu jamais sonhei.' },
      { type: 'dialogue', speaker: 'Hana', character: 'hana', expression: 'crying', text: 'Não se perca na escuridão por minha causa. Promete... que vai proteger todo mundo... e voltar a sorrir um dia. Eu acredito em você...' },
      { type: 'effect', kind: 'light_burst', x: 8, y: 10, color: '#fef3c7', duration: 1.0 },
      { type: 'dialogue', speaker: 'Narrador', expression: 'sad', text: 'A mão de Hana desliza em silêncio. O mundo inteiro parece perder o som — até o coração de Abel rugir em uma dor e uma clareza jamais vistas.' },
      { type: 'camera', x: 12, y: 10, zoom: 1.0, reset: true, duration: 0.6 },
    ],
  },

  cs_arc4_29_ssj_ikari_awaken: {
    id: 'cs_arc4_29_ssj_ikari_awaken',
    title: 'Super Saiyajin Ikari!',
    onCompleteFlag: 'ssj_ikari_unlocked',
    actions: [
      { type: 'music', track: 'lssj' },
      { type: 'tint', tint: 'storm', alpha: 0.35, duration: 0.5 },
      { type: 'effect', kind: 'shake', duration: 0.6 },
      { type: 'dialogue', speaker: 'Abel', character: 'abel', expression: 'crying', useKeyPortrait: true, text: '*Com os punhos cerrados, ergue o rosto molhado para o céu partido por raios.* Eu ouvi você, Hana... eu não vou deixar a dor me cegar.' },
      { type: 'sky_cut', kind: 'ssj_ikari_sky', duration: 3.6 },
      { type: 'unlockAbelSsjIkari' },
      { type: 'effect', kind: 'lssj_lightning', color: '#facc15', duration: 1.2 },
      { type: 'dialogue', speaker: 'Abel', character: 'abel_ssj_ikari', expression: 'determined', useKeyPortrait: true, text: 'Cada segundo que eu vivi ao seu lado vira força agora! SSJ Poder Total... Ikari... SUPER SAIYAJIN IKARI!!' },
      { type: 'dialogue', speaker: 'Piccolo', character: 'piccolo', expression: 'shocked', text: '*Recua meio passo sob a pressão do ar.* Impossível... não há loucura nenhuma nesse olhar. A energia controlada dele acaba de superar o LSSJ3 de Liam!' },
      { type: 'dialogue', speaker: 'Narrador', expression: 'determined', text: 'Banhado em ouro selvagem e eletricidade esmeralda, Abel promete honrar o último pedido de Hana contra Majin Buu.' },
      { type: 'setFlag', flag: 'arc4_s07_done' },
    ],
  },

  // ---------- ETAPA 8 — ABEL VS. BUUTENKS ----------
  cs_arc4_30_buutenks_intro: {
    id: 'cs_arc4_30_buutenks_intro',
    title: 'Abel vs. Buutenks',
    onCompleteFlag: 'arc4_buutenks_intro_seen',
    actions: [
      { type: 'music', track: 'battle' },
      { type: 'banner', title: 'BUUTENKS', subtitle: 'A Vingança Disciplinada de Abel', duration: 2.6 },
      { type: 'effect', kind: 'smoke', x: 14, y: 10, color: '#f472b6', duration: 0.6 },
      { type: 'dialogue', speaker: 'Buutenks', character: 'buutenks', expression: 'happy', text: 'Olha só quem voltou mais bravinho! Quer mesmo enfrentar a fusão perfeita?' },
      { type: 'effect', kind: 'lssj_lightning', color: '#facc15', duration: 0.7 },
      { type: 'dialogue', speaker: 'Abel', character: 'abel_ssj_ikari', expression: 'determined', useKeyPortrait: true, text: 'Você vai pagar por tudo que tirou da minha vida, Buu. Não vou te dar nem um segundo de respiro!' },
      { type: 'wait', duration: 0.4 },
    ],
  },

  cs_arc4_31_shine_break_cannon: {
    id: 'cs_arc4_31_shine_break_cannon',
    title: 'Shine Break Cannon!',
    onCompleteFlag: 'arc4_buutenks_duel_start',
    actions: [
      { type: 'music', track: 'final_battle' },
      { type: 'unlockSkill', skillId: 'shine_break_cannon' },
      { type: 'sky_cut', kind: 'shine_break_sky', duration: 3.6 },
      { type: 'effect', kind: 'beam', x: 10, y: 9, tx: 19, ty: 9, color: '#facc15', duration: 1.4 },
      { type: 'effect', kind: 'explosion', x: 18, y: 9, duration: 1.2 },
      { type: 'dialogue', speaker: 'Abel', character: 'abel_ssj_ikari', expression: 'angry', useKeyPortrait: true, text: 'SINTA A FORÇA DO MEU CAMINHO! SHINE... BREAK... CANNON!!' },
      { type: 'startBoss', spawnId: 'boss_buutenks' },
    ],
  },

  cs_arc4_32_gohan_absorbed: {
    id: 'cs_arc4_32_gohan_absorbed',
    title: 'Gohan É Absorvido — Surge Buuhan',
    onCompleteFlag: 'arc4_buutenks_duel_done',
    actions: [
      { type: 'music', track: 'tension' },
      { type: 'setFlag', flag: 'arc4_gohan_absorbed' },
      { type: 'effect', kind: 'flash', color: '#f472b6', duration: 0.8 },
      { type: 'dialogue', speaker: 'Abel', character: 'abel_ssj_ikari', expression: 'shocked', useKeyPortrait: true, text: 'O quê?! Mesmo dominando a luta... ele dividiu um pedaço da massa por trás da poeira! GOHAN, CUIDADO!' },
      { type: 'dialogue', speaker: 'Buuhan', character: 'buuhan', expression: 'happy', text: 'Hahaha! Agora com o poder do Gohan dentro de mim... ninguém neste universo pode me parar!' },
      { type: 'dialogue', speaker: 'Yoru', character: 'yoru', expression: 'worried', useKeyPortrait: true, text: 'Abel, segure a linha! Eu estou sentindo o Ki do Liam e do Goku voltando da outra dimensão agora!' },
    ],
  },

  // ---------- ETAPA 9 — BUUHAN, VEGETTO & FUSÃO LIABEL ----------
  cs_arc4_33_buuhan_return_intro: {
    id: 'cs_arc4_33_buuhan_return_intro',
    title: 'União dos Guerreiros Z',
    onCompleteFlag: 'a4_s9_return_done',
    actions: [
      { type: 'music', track: 'hero' },
      { type: 'banner', title: 'BUUHAN', subtitle: 'Goku e Liam Retornam Definitivamente!', duration: 2.8 },
      { type: 'effect', kind: 'light_burst', x: 10, y: 9, color: '#38bdf8', duration: 0.8 },
      { type: 'dialogue', speaker: 'Goku', character: 'goku', expression: 'determined', text: 'Chegamos bem na hora! O poder de Buuhan está absurdamente alto!' },
      { type: 'dialogue', speaker: 'Liam', character: 'liam', expression: 'determined', useKeyPortrait: true, text: 'Abel! Você ficou mais forte que eu... obrigado por segurar tudo enquanto eu estava fora!' },
      { type: 'dialogue', speaker: 'Abel', character: 'abel_ssj_ikari', expression: 'smiling', useKeyPortrait: true, text: 'Bom ter você de volta, irmão. Agora vamos acabar com esse monstro juntos!' },
    ],
  },

  cs_arc4_34_vegetto_enters: {
    id: 'cs_arc4_34_vegetto_enters',
    title: 'A Chegada de Vegetto',
    onCompleteFlag: 'a4_s9_vegetto_done',
    actions: [
      { type: 'music', track: 'hero' },
      { type: 'banner', title: 'POTARA · VEGETTO', subtitle: 'A Fusão Definitiva', duration: 2.2 },
      { type: 'effect', kind: 'flash', color: '#fde047', duration: 0.7 },
      { type: 'effect', kind: 'light_burst', x: 12, y: 9, color: '#38bdf8', duration: 0.7 },
      { type: 'dialogue', speaker: 'Vegetto', character: 'vegetto', expression: 'smiling', text: 'Hehe... muito bem, Buuhan. Goku e Vegeta se fundiram com os brincos Potara. Pode me chamar de Vegetto!' },
      { type: 'dialogue', speaker: 'Buuhan', character: 'buuhan', expression: 'shocked', text: 'Essa pressão... não pode ser! O que aconteceu com vocês dois?!' },
      { type: 'dialogue', speaker: 'Vegetto', character: 'vegetto', expression: 'happy', text: 'E olha só que beleza: parece que os dois irmãos ali também estão preparando uma surpresa!' },
    ],
  },

  cs_arc4_35_liabel_fusion: {
    id: 'cs_arc4_35_liabel_fusion',
    title: 'Fusão Metamoru — LIABEL!',
    onCompleteFlag: 'liabel_unlocked',
    actions: [
      { type: 'music', track: 'lssj' },
      { type: 'sky_cut', kind: 'liabel_fusion_sky', duration: 3.8 },
      { type: 'unlockLiabelFusion' },
      { type: 'unlockSkill', skillId: 'liabel_ikari_combo' },
      { type: 'setPlayable', hero: 'liabel' },
      { type: 'effect', kind: 'flash', color: '#ef4444', duration: 0.7 },
      { type: 'dialogue', speaker: 'Yoru', character: 'yoru', expression: 'determined', useKeyPortrait: true, text: 'Eu cubro o perímetro! Agora, meninos — FU... SÃO... HAAA!' },
      { type: 'dialogue', speaker: 'Liabel', character: 'liabel', expression: 'determined', useKeyPortrait: true, text: 'Prepare-se, Buu, porque o inferno começa agora!' },
      { type: 'dialogue', speaker: 'Liabel', character: 'liabel_lssj_ikari2', expression: 'determined', useKeyPortrait: true, text: 'Nem Liam nem Abel sozinhos... nós somos LIABEL! E este é o Lendário Super Saiyajin Ikari 2!' },
    ],
  },

  cs_arc4_36_liabel_vegetto_battle: {
    id: 'cs_arc4_36_liabel_vegetto_battle',
    title: 'Liabel & Vegetto vs. Buuhan',
    onCompleteFlag: 'arc4_buuhan_duel_start',
    actions: [
      { type: 'music', track: 'final_battle' },
      { type: 'banner', title: 'LIABEL & VEGETTO', subtitle: 'Vs. Buuhan — Suporte Ativo de Yoru', duration: 2.6 },
      { type: 'healFull' },
      { type: 'dialogue', speaker: 'Vegetto', character: 'vegetto', expression: 'happy', text: 'Bora, Liabel! Vamos fazer esse chiclete gigante se arrepender de ter absorvido o Gohan!' },
      { type: 'dialogue', speaker: 'Yoru', character: 'yoru', expression: 'determined', useKeyPortrait: true, text: 'Estou mantendo o suporte de cura e proteção atrás de vocês! Ataquem sem medo!' },
      { type: 'startBoss', spawnId: 'boss_buuhan' },
    ],
  },

  cs_arc4_37_rescue_inside_buu: {
    id: 'cs_arc4_37_rescue_inside_buu',
    title: 'Resgate dos Aliados & Surgimento de Kid Buu',
    onCompleteFlag: 'arc4_buuhan_duel_done',
    actions: [
      { type: 'music', track: 'tension' },
      { type: 'setPlayable', hero: 'liam' },
      { type: 'effect', kind: 'explosion', x: 17, y: 8, duration: 1.0 },
      { type: 'dialogue', speaker: 'Goku', character: 'goku', expression: 'worried', text: 'Conseguimos tirar o Gohan, o Trunks, o Goten e o Piccolo de dentro dele... mas olhem o que está saindo daquela fumaça!' },
      { type: 'dialogue', speaker: 'Vegeta', character: 'vegeta', expression: 'shocked', text: 'Ele ficou pequeno... mas esse Ki é pura loucura e destruição! É o Majin Buu original!' },
      { type: 'dialogue', speaker: 'Narrador', expression: 'determined', text: 'Kid Buu desperta! Fale com Goku para seguir ao Planeta dos Kaioshins na batalha final!' },
    ],
  },

  // ---------- ETAPA 10 — KID BUU & SSJ4 DAIMA ----------
  cs_arc4_38_kid_buu_intro: {
    id: 'cs_arc4_38_kid_buu_intro',
    title: 'Planeta dos Kaioshins',
    onCompleteFlag: 'arc4_kr_arrived',
    actions: [
      { type: 'music', track: 'final_battle' },
      { type: 'banner', title: 'BATALHA FINAL', subtitle: 'Planeta dos Kaioshins · Contra Kid Buu', duration: 2.8 },
      { type: 'effect', kind: 'explosion', x: 16, y: 8, duration: 0.7 },
      { type: 'dialogue', speaker: 'Vegeta', character: 'vegeta', expression: 'tired', text: 'Droga... mal consigo ficar de pé na forma base. Liam e Abel estão no mesmo limite.' },
      { type: 'effect', kind: 'smoke', x: 11, y: 10, color: '#38bdf8', duration: 0.5 },
      { type: 'dialogue', speaker: 'Yoru', character: 'yoru', expression: 'determined', useKeyPortrait: true, text: 'Eu não tenho a força bruta de um Saiyajin transformado... mas estou em 100% do meu fôlego! Eu vou ganhar o tempo que vocês precisam!' },
      { type: 'dialogue', speaker: 'Goku', character: 'goku', expression: 'determined', text: 'Obrigado, Yoru! Mr. Satan, Majin Buu Bom — me deem alguns minutos para juntar a energia da Terra na Genkidama!' },
    ],
  },

  cs_arc4_39_kid_buu_start: {
    id: 'cs_arc4_39_kid_buu_start',
    title: 'Segurando Kid Buu pela Genkidama',
    onCompleteFlag: 'arc4_kid_buu_fight_start',
    actions: [
      { type: 'music', track: 'final_battle' },
      { type: 'healFull' },
      { type: 'dialogue', speaker: 'Mr. Satan', character: 'mr_satan', expression: 'determined', text: 'Ei, monstro rosa! O campeão do mundo tá falando com você! Deixa o Goku em paz!' },
      { type: 'dialogue', speaker: 'Majin Buu Bom', character: 'good_buu', expression: 'angry', text: 'Ninguém bate no Satan! Buu protege o amigo!' },
      { type: 'dialogue', speaker: 'Liam', character: 'liam', expression: 'determined', useKeyPortrait: true, text: 'Aguenta firme, pessoal! A Genkidama tá quase pronta!' },
      { type: 'startBoss', spawnId: 'boss_kid_buu' },
    ],
  },

  cs_arc4_40_genkidama_deflected: {
    id: 'cs_arc4_40_genkidama_deflected',
    title: 'A Genkidama Desviada!',
    onCompleteFlag: 'arc4_genkidama_held',
    actions: [
      { type: 'music', track: 'tension' },
      { type: 'sky_cut', kind: 'genkidama_struggle_sky', duration: 3.8 },
      { type: 'effect', kind: 'shake', duration: 0.7 },
      { type: 'dialogue', speaker: 'Goku', character: 'goku', expression: 'shocked', text: 'NÃO! Kid Buu desviou a Genkidama! Se ela cair no Planeta dos Kaioshins, vai destruir tudo!' },
      { type: 'dialogue', speaker: 'Liam', character: 'liam', expression: 'injured', useKeyPortrait: true, text: 'ARGH... EU NÃO VOU DEIXAR!! *Segura a esfera colossal com as duas mãos sangrando.* Eu... ainda... tenho alguém... para proteger!' },
      { type: 'dialogue', speaker: 'Abel', character: 'abel', expression: 'shocked', useKeyPortrait: true, text: 'LIAM!! Seu corpo vai se desintegrar! Espera — o Ki dele está mudando... ficando vermelho como fogo primal!' },
    ],
    onCompleteCutscene: 'cs_arc4_41_ssj4_daima_awaken',
  },

  cs_arc4_41_ssj4_daima_awaken: {
    id: 'cs_arc4_41_ssj4_daima_awaken',
    title: 'Despertar Final — Super Saiyajin 4!',
    onCompleteFlag: 'ssj4_unlocked',
    actions: [
      { type: 'music', track: 'lssj' },
      { type: 'unlockSsj4' },
      { type: 'unlockSkill', skillId: 'dragon_pulse_ssj4' },
      { type: 'unlockSkill', skillId: 'tempest_barrage_ssj4' },
      { type: 'unlockSkill', skillId: 'dragon_fist_ssj4' },
      { type: 'sky_cut', kind: 'ssj4_daima_sky', duration: 4.0 },
      { type: 'effect', kind: 'flash', color: '#f43f5e', duration: 0.9 },
      { type: 'dialogue', speaker: 'Liam', character: 'liam_ssj4', expression: 'emotional', useKeyPortrait: true, text: 'Eu lembro da floresta escura onde minha mãe me acolheu... da risada da Bulma, do primeiro passo do Trunks, do olhar orgulhoso do Goku e de cada cicatriz que o Abel e eu dividimos.' },
      { type: 'dialogue', speaker: 'Liam', character: 'liam_ssj4', expression: 'emotional', useKeyPortrait: true, text: 'Eu caí diante de guerreiros de outro mundo, atravessei o Outro Mundo, sangrei em Namek, enfrentei a ira verde, os jogos de Cell e sete anos de silêncio... para entender que nunca lutei por glória.' },
      { type: 'dialogue', speaker: 'Liam', character: 'liam_ssj4', expression: 'determined', useKeyPortrait: true, text: 'Cada ferida, cada adeus e cada esperança nos trouxeram até este segundo. Eu sou a soma de todos que amei — e este é o meu poder final: SUPER SAIYAJIN 4!' },
    ],
    onCompleteCutscene: 'cs_arc4_42_dragon_fist_finale',
  },

  cs_arc4_42_dragon_fist_finale: {
    id: 'cs_arc4_42_dragon_fist_finale',
    title: 'As Três Técnicas Finais — Golpe do Dragão!',
    onCompleteFlag: 'arc4_kid_buu_defeated',
    actions: [
      { type: 'music', track: 'final_battle' },
      { type: 'sky_cut', kind: 'dragon_fist_sky', duration: 4.2 },
      { type: 'effect', kind: 'impact', x: 12, y: 6, color: '#f43f5e', duration: 0.45 },
      { type: 'dialogue', speaker: 'Liam', character: 'liam_ssj4', expression: 'determined', useKeyPortrait: true, text: 'PRIMEIRO... PULSO DO DRAGÃO!!' },
      { type: 'effect', kind: 'beam', x: 12, y: 11, tx: 12, ty: 5, color: '#fb7185', duration: 0.9 },
      { type: 'dialogue', speaker: 'Liam', character: 'liam_ssj4', expression: 'angry', useKeyPortrait: true, text: 'SEGUNDO... RAJADA TEMPESTUOSA!!' },
      { type: 'effect', kind: 'explosion', x: 12, y: 6, duration: 1.4 },
      { type: 'dialogue', speaker: 'Liam', character: 'liam_ssj4', expression: 'determined', useKeyPortrait: true, text: 'E PARA ENCERRAR DE UMA VEZ... GOLPE DO DRAGÃO!!' },
      { type: 'dialogue', speaker: 'Narrador', expression: 'happy', text: 'Um dragão dourado e carmesim atravessa o céu sagrado dos Kaioshins. Kid Buu é completamente vaporizado — e a paz renasce sobre todo o universo!' },
      { type: 'setFlag', flag: 'arc4_s10_done' },
      { type: 'teleport', mapId: 'briefs_home', x: 12, y: 10, dir: 'up' },
    ],
  },

  // ---------- ETAPA 11 — EPÍLOGO: DEZ ANOS DEPOIS ----------
  cs_arc4_43_epilogue_ten_years: {
    id: 'cs_arc4_43_epilogue_ten_years',
    title: 'Epílogo · Dez Anos Depois',
    onCompleteFlag: 'arc4_epilogue_intro_seen',
    actions: [
      { type: 'music', track: 'epilogue' },
      { type: 'tint', tint: 'dawn', alpha: 0.14, duration: 0.8 },
      { type: 'sky_cut', kind: 'reborn_epilogue_sky', duration: 3.4 },
      { type: 'banner', title: 'DEZ ANOS DEPOIS', subtitle: 'O Amanhecer da Nova Geração', duration: 2.8 },
      { type: 'dialogue', speaker: 'Narrador', expression: 'happy', text: 'Dez anos se passaram em paz. A Terra foi restaurada pelas Esferas do Dragão, Hana retornou para os braços de Abel, e duas famílias cheias de risadas celebram um novo amanhã.' },
      { type: 'dialogue', speaker: 'Narrador', expression: 'neutral', text: 'Visite Bra, Trunks, Hana, Renji (10) e Ayame (6) — e por fim vista o Manto do Lendário Renascido no Baú do Legado!' },
    ],
  },

  cs_arc4_44_reborn_outfit: {
    id: 'cs_arc4_44_reborn_outfit',
    title: 'O Manto 「再生」 — Honrando Yoru',
    onCompleteFlag: 'a4_s11_reborn_done',
    actions: [
      { type: 'music', track: 'epilogue' },
      { type: 'banner', title: 'MANTO 「再生」', subtitle: 'Homenagem à Yoru', duration: 2.4 },
      { type: 'effect', kind: 'light_burst', x: 13, y: 6, color: '#eab308', duration: 0.8 },
      { type: 'effect', kind: 'season_petals', duration: 1.6, async: true },
      { type: 'dialogue', speaker: 'Yoru', character: 'yoru', expression: 'crying', useKeyPortrait: true, text: 'Você realmente mandou fazer esse traje adulto inspirado nas roupas da minha infância... preto, vermelho e dourado... e com o 「再生」 nas costas.' },
      { type: 'dialogue', speaker: 'Liam', character: 'liam_reborn', expression: 'affectionate', useKeyPortrait: true, text: 'Renascido. Foi isso que você me deu quando me tirou daquela floresta fria, mãe. Cada vitória minha sempre teve a sua marca.' },
      { type: 'dialogue', speaker: 'Bulma', character: 'bulma', expression: 'smiling', useKeyPortrait: true, text: 'Ficou incrível em você, Liam! Só não estraga no primeiro treino com o Abel!' },
    ],
    onCompleteCutscene: 'cs_arc4_45_final_credits',
  },

  cs_arc4_45_final_credits: {
    id: 'cs_arc4_45_final_credits',
    title: 'O Lendário Renascido',
    onCompleteFlag: 'arc4_epilogue_done',
    actions: [
      { type: 'music', track: 'victory' },
      { type: 'sky_cut', kind: 'reborn_epilogue_sky', duration: 3.6 },
      { type: 'effect', kind: 'season_petals', duration: 2.2, async: true },
      { type: 'dialogue', speaker: 'Liam', character: 'liam_reborn', expression: 'emotional', useKeyPortrait: true, text: 'A todos que caminharam com a gente desde aquela noite silenciosa na floresta... obrigado por acreditarem nesta história.' },
      { type: 'dialogue', speaker: 'Liam', character: 'liam_reborn', expression: 'smiling', useKeyPortrait: true, text: 'O poder nunca foi sobre vencer sozinho. Foi sobre ter para quem voltar para casa.' },
      { type: 'banner', title: 'O LENDÁRIO RENASCIDO', subtitle: 'Fim da História Principal de Liam', duration: 3.2 },
      { type: 'setFlag', flag: 'arc4_epilogue_done', value: true },
      { type: 'ending' },
    ],
  },

  // ---------- 6 MISSÕES SECUNDÁRIAS ANIMADAS — ARCO 4 ----------
  cs_side_a4_yoru_tea: {
    id: 'cs_side_a4_yoru_tea',
    title: 'Chá de Bambu sob a Brisa',
    onCompleteFlag: 's_a4_yoru_tea_done',
    actions: [
      { type: 'music', track: 'village' },
      { type: 'camera', x: 15, y: 7.5, duration: 0.45, zoom: 2.25 },
      { type: 'effect', kind: 'season_petals', duration: 2.2, async: true },
      { type: 'spawn', actor: 'cs_yoru_tea', character: 'yoru', name: 'Yoru', x: 15, y: 7, dir: 'down' },
      { type: 'move', actor: 'player', x: 14, y: 8, duration: 0.5, dir: 'right' },
      { type: 'emote', actor: 'cs_yoru_tea', emote: 'music', duration: 0.9 },
      { type: 'dialogue', speaker: 'Yoru', character: 'yoru', expression: 'smiling', useKeyPortrait: true, text: 'Sente-se um instante, querido. O chá de bambu ainda tem o mesmo aroma daquela cabana no Monte Paozu.' },
      { type: 'dialogue', speaker: 'Yoru', character: 'yoru', expression: 'affectionate', useKeyPortrait: true, text: 'Quando te encontrei no meio da floresta, você cabia nos meus braços. Hoje protege mundos inteiros... e ainda assim nunca esqueceu o caminho de casa.' },
      { type: 'emote', actor: 'player', emote: 'heart', duration: 1.0 },
      { type: 'dialogue', speaker: 'Liam', character: 'liam', expression: 'emotional', useKeyPortrait: true, text: 'Foi a sua mão que me ensinou que força de verdade nasce da paz que a gente escolhe defender, mãe.' },
      { type: 'effect', kind: 'aura_burst', color: '#fef08a', duration: 0.55 },
      { type: 'sfx', id: 'pickup' },
      { type: 'healFull' },
      { type: 'dialogue', speaker: 'Narrador', expression: 'neutral', text: 'O vínculo com Yoru aqueceu seu coração. HP e Ki restaurados completamente!' },
      { type: 'remove', actor: 'cs_yoru_tea' },
      { type: 'camera', x: 13, y: 8.5, duration: 0.3, reset: true },
    ],
  },

  cs_side_a4_hana_garden: {
    id: 'cs_side_a4_hana_garden',
    title: 'Flores para o Amanhã',
    onCompleteFlag: 's_a4_hana_garden_done',
    actions: [
      { type: 'music', track: 'village' },
      { type: 'camera', x: 17.5, y: 11, duration: 0.45, zoom: 2.3 },
      { type: 'effect', kind: 'season_petals', duration: 2.4, async: true },
      { type: 'spawn', actor: 'cs_hana_g', character: 'hana', name: 'Hana', x: 18, y: 11, dir: 'left' },
      { type: 'spawn', actor: 'cs_abel_g', character: 'abel', name: 'Abel', x: 16.5, y: 11, dir: 'right' },
      { type: 'move', actor: 'player', x: 17.2, y: 12.2, duration: 0.5, dir: 'up' },
      { type: 'emote', actor: 'cs_hana_g', emote: 'spark', duration: 0.9 },
      { type: 'dialogue', speaker: 'Hana', character: 'hana', expression: 'smiling', text: 'Estas pétalas cresceram fortes porque ninguém desistiu delas durante o inverno.' },
      { type: 'anim', actor: 'cs_abel_g', anim: 'smile', duration: 0.5, async: true },
      { type: 'dialogue', speaker: 'Abel', character: 'abel', expression: 'affectionate', useKeyPortrait: true, text: 'Depois que tudo isso passar, vou ajudar você a replantar o vale inteiro, Hana.' },
      { type: 'emote', actor: 'cs_hana_g', emote: 'heart', duration: 1.0 },
      { type: 'dialogue', speaker: 'Hana', character: 'hana', expression: 'affectionate', text: 'Obrigada... por me ensinar que até quem foi feito para lutar pode escolher cultivar a vida.' },
      { type: 'effect', kind: 'flash', color: '#fce7f3', duration: 0.35 },
      { type: 'sfx', id: 'pickup' },
      { type: 'remove', actor: 'cs_hana_g' },
      { type: 'remove', actor: 'cs_abel_g' },
      { type: 'camera', x: 13, y: 9, duration: 0.3, reset: true },
    ],
  },

  cs_side_a4_kids_race: {
    id: 'cs_side_a4_kids_race',
    title: 'Corrida dos Pequenos Saiyajins',
    onCompleteFlag: 's_a4_kids_race_done',
    actions: [
      { type: 'music', track: 'tournament' },
      { type: 'camera', x: 10.5, y: 12.5, duration: 0.4, zoom: 2.05 },
      { type: 'spawn', actor: 'cs_goten_r', character: 'goten', name: 'Goten', x: 7, y: 12.5, dir: 'right' },
      { type: 'spawn', actor: 'cs_trunks_r', character: 'trunks_kid', name: 'Trunks', x: 8, y: 13.5, dir: 'right' },
      { type: 'emote', actor: 'cs_goten_r', emote: '!', duration: 0.65 },
      { type: 'dialogue', speaker: 'Goten', character: 'goten', expression: 'happy', text: 'Três... dois... um... QUEM CHEGAR NA LINHA DO TATAME PRIMEIRO PAGA O LANCHE!' },
      { type: 'move', actor: 'cs_goten_r', x: 14.5, y: 12.2, duration: 0.42, dir: 'right', async: true },
      { type: 'move', actor: 'cs_trunks_r', x: 14.8, y: 13.2, duration: 0.45, dir: 'right', async: true },
      { type: 'effect', kind: 'smoke', x: 11, y: 12.8, color: '#fde68a', duration: 0.5 },
      { type: 'sfx', id: 'dash' },
      { type: 'move', actor: 'player', x: 14, y: 12.7, duration: 0.48, dir: 'right' },
      { type: 'emote', actor: 'cs_trunks_r', emote: 'spark', duration: 0.8 },
      { type: 'dialogue', speaker: 'Trunks', character: 'trunks_kid', expression: 'happy', text: 'Haha! Ganhei por um fio de cabelo! E nem precisei virar Super Saiyajin!' },
      { type: 'dialogue', speaker: 'Goten', character: 'goten', expression: 'smiling', text: 'Valeu por correr com a gente! A gente vai ficar forte igualzinho ao meu pai e ao tio Liam!' },
      { type: 'effect', kind: 'aura_burst', color: '#facc15', duration: 0.45 },
      { type: 'remove', actor: 'cs_goten_r' },
      { type: 'remove', actor: 'cs_trunks_r' },
      { type: 'camera', x: 11.5, y: 12.5, duration: 0.3, reset: true },
    ],
  },

  cs_side_a4_satan_crowd: {
    id: 'cs_side_a4_satan_crowd',
    title: 'Os Bastidores do Campeão',
    onCompleteFlag: 's_a4_satan_crowd_done',
    actions: [
      { type: 'music', track: 'tournament' },
      { type: 'camera', x: 8, y: 14, duration: 0.4, zoom: 2.2 },
      { type: 'spawn', actor: 'cs_satan_c', character: 'mr_satan', name: 'Mr. Satan', x: 6.5, y: 14, dir: 'right' },
      { type: 'move', actor: 'player', x: 8.2, y: 14, duration: 0.45, dir: 'left' },
      { type: 'emote', actor: 'cs_satan_c', emote: 'sweat', duration: 0.85 },
      { type: 'dialogue', speaker: 'Mr. Satan', character: 'mr_satan', expression: 'worried', text: 'Psst! Ei, garotão! A torcida está pedindo um autógrafo a cada cinco segundos e a minha mão já tá dormente!' },
      { type: 'anim', actor: 'cs_satan_c', anim: 'wave', duration: 0.5, async: true },
      { type: 'dialogue', speaker: 'Mr. Satan', character: 'mr_satan', expression: 'determined', text: 'Mas quer saber? Enquanto eles acreditarem que o mundo está seguro, eu seguro esse microfone até o fim!' },
      { type: 'emote', actor: 'player', emote: 'music', duration: 0.85 },
      { type: 'dialogue', speaker: 'Liam', character: 'liam', expression: 'smiling', useKeyPortrait: true, text: 'Às vezes dar coragem pras pessoas comuns vale tanto quanto qualquer golpe de Ki, Mr. Satan.' },
      { type: 'effect', kind: 'aura_burst', color: '#fbbf24', duration: 0.5 },
      { type: 'sfx', id: 'pickup' },
      { type: 'dialogue', speaker: 'Narrador', expression: 'neutral', text: 'Você ajudou a organizar a multidão nos bastidores! Todos aplaudiram ainda mais alto.' },
      { type: 'remove', actor: 'cs_satan_c' },
      { type: 'camera', x: 11, y: 13, duration: 0.3, reset: true },
    ],
  },

  cs_side_a4_kids_drill: {
    id: 'cs_side_a4_kids_drill',
    title: 'Sintonia de Ki na Plataforma',
    onCompleteFlag: 's_a4_kids_drill_done',
    actions: [
      { type: 'music', track: 'training' },
      { type: 'camera', x: 11.5, y: 10.5, duration: 0.4, zoom: 2.15 },
      { type: 'spawn', actor: 'cs_goten_d', character: 'goten', name: 'Goten', x: 10.5, y: 10.5, dir: 'right' },
      { type: 'spawn', actor: 'cs_trunks_d', character: 'trunks_kid', name: 'Trunks', x: 12.8, y: 10.5, dir: 'left' },
      { type: 'effect', kind: 'aura_burst', color: '#38bdf8', duration: 0.6 },
      { type: 'sfx', id: 'power_up' },
      { type: 'dialogue', speaker: 'Goten', character: 'goten', expression: 'determined', text: 'Agora! Respira fundo... sente o Ki do Trunks e iguala o ritmo!' },
      { type: 'dialogue', speaker: 'Trunks', character: 'trunks_kid', expression: 'determined', text: 'Tô tentando! Não espirra agora, Goten, senão a gente sai torto de novo!' },
      { type: 'effect', kind: 'impact', x: 11.6, y: 10.3, color: '#fef08a', duration: 0.45 },
      { type: 'effect', kind: 'shake', duration: 0.25 },
      { type: 'emote', actor: 'cs_goten_d', emote: 'spark', duration: 0.9 },
      { type: 'dialogue', speaker: 'Narrador', expression: 'neutral', text: 'As duas auras se alinharam perfeitamente por um instante luminoso — a promessa de uma fusão ainda maior no futuro!' },
      { type: 'remove', actor: 'cs_goten_d' },
      { type: 'remove', actor: 'cs_trunks_d' },
      { type: 'camera', x: 12, y: 11, duration: 0.3, reset: true },
    ],
  },

  cs_side_a4_bra_promise: {
    id: 'cs_side_a4_bra_promise',
    title: 'A Promessa para a Nova Geração',
    onCompleteFlag: 's_a4_bra_promise_done',
    actions: [
      { type: 'music', track: 'rebirth' },
      { type: 'camera', x: 11.5, y: 11.5, duration: 0.45, zoom: 2.25 },
      { type: 'effect', kind: 'season_petals', duration: 2.4, async: true },
      { type: 'spawn', actor: 'cs_bra_p', character: 'bra', name: 'Bra', x: 10.5, y: 12, dir: 'right' },
      { type: 'spawn', actor: 'cs_renji_p', character: 'renji_kid', name: 'Renji', x: 12.8, y: 12, dir: 'left' },
      { type: 'move', actor: 'player', x: 11.6, y: 10.8, duration: 0.45, dir: 'down' },
      { type: 'emote', actor: 'cs_bra_p', emote: 'spark', duration: 0.85 },
      { type: 'dialogue', speaker: 'Bra', character: 'bra', expression: 'happy', text: 'Papai! Quando eu crescer, você vai me ensinar aquele golpe que ilumina o céu inteiro?' },
      { type: 'dialogue', speaker: 'Renji', character: 'renji_kid', expression: 'determined', text: 'Eu também quero aprender, tio Liam! Vou proteger todo mundo igual ao meu pai!' },
      { type: 'emote', actor: 'player', emote: 'heart', duration: 1.0 },
      { type: 'dialogue', speaker: 'Liam', character: 'liam_reborn', expression: 'smiling', useKeyPortrait: true, text: 'Eu prometo. Enquanto houver alguém disposto a proteger quem ama, o legado Saiyajin nunca vai acabar.' },
      { type: 'effect', kind: 'aura_burst', color: '#facc15', duration: 0.6 },
      { type: 'sfx', id: 'pickup' },
      { type: 'remove', actor: 'cs_bra_p' },
      { type: 'remove', actor: 'cs_renji_p' },
      { type: 'camera', x: 12, y: 10, duration: 0.3, reset: true },
    ],
  },
};

// =========================================================
// DIÁLOGOS & WRAPPERS ARCO 4 (SEM QUEBRAR ARCOS 1–3)
// =========================================================
export const ARC4_DIALOGUES: Record<string, DialogueFn> = {
  // Wrapper de Bulma na Residência Briefs
  arc3_bulma_home: (flags, counters, ctx) => {
    if (flags.arc3_epilogue_done && !flags.arc4_started) {
      return [
        {
          speaker: 'Bulma',
          character: 'bulma',
          expression: 'smiling',
          useKeyPortrait: true,
          text: 'Sete anos se passaram em paz desde o fim da ameaça de Cell... Sinto que algo grande está prestes a acontecer no 25º Torneio. Está pronto para começar a próxima saga?',
          choices: [
            { label: 'Iniciar Arco 4 — Saga Buu (7 Anos Depois)', startCutscene: 'cs_arc4_01_seven_years_intro' },
            { label: 'Depois, Bulma.' },
          ],
        },
      ];
    }
    if (!flags.arc4_started) return ARC3_DIALOGUES.arc3_bulma_home(flags, counters, ctx);
    if (flags.arc4_s01_done && !flags.a4_s2_liam_bulma_done) {
      return [
        {
          speaker: 'Bulma',
          character: 'bulma',
          expression: 'crying',
          useKeyPortrait: true,
          text: 'Liam... é mesmo você na minha frente?!',
          choices: [{ label: 'Abraçar e beijar Bulma', startCutscene: 'cs_arc4_04_liam_bulma_kiss' }],
        },
      ];
    }
    if (flags.arc4_buu_duel_done && !flags.a4_s6_liam_farewell_done) {
      return [
        {
          speaker: 'Bulma',
          character: 'bulma',
          expression: 'crying',
          useKeyPortrait: true,
          text: 'Seu corpo está começando a brilhar de novo... não vai agora sem se despedir...',
          choices: [{ label: 'Ver a despedida de Liam', startCutscene: 'cs_arc4_25_liam_farewell' }],
        },
      ];
    }
    return [{ speaker: 'Bulma', character: 'bulma', expression: 'smiling', useKeyPortrait: true, text: 'Aproveite cada segundo ao lado da nossa família!' }];
  },

  arc3_trunks_home: (flags, counters, ctx) => {
    if (!flags.arc4_started) return ARC3_DIALOGUES.arc3_trunks_home(flags, counters, ctx);
    if (!flags.a4_s1_trunks_check_done) {
      return [
        {
          speaker: 'Trunks',
          character: 'trunks_kid',
          expression: 'happy',
          text: 'Ei! Quer ver o quanto eu cresci aos oito anos?',
          choices: [{ label: 'Conversar com Trunks', startCutscene: 'cs_arc4_01d_trunks_check' }],
        },
      ];
    }
    if (flags.arc4_s01_done && !flags.a4_s2_liam_trunks_done) {
      return [
        {
          speaker: 'Trunks',
          character: 'trunks_kid',
          expression: 'shocked',
          text: 'Você... é mesmo o meu pai?!',
          choices: [{ label: 'Reencontro Pai e Filho', startCutscene: 'cs_arc4_05_liam_trunks' }],
        },
      ];
    }
    if (flags.arc4_s10_done && !flags.a4_s11_trunks_done) {
      return [
        {
          speaker: 'Trunks',
          character: 'trunks_kid',
          expression: 'smiling',
          text: 'Dez anos passaram voando! O Renji tá ficando teimoso demais — já quer me desafiar toda manhã!',
          choices: [{ label: 'Conversar com Trunks', setFlag: 'a4_s11_trunks_done' }],
        },
      ];
    }
    return [{ speaker: 'Trunks', character: 'trunks_kid', expression: 'happy', text: 'Um dia eu vou ser o mais forte da Terra!' }];
  },

  arc3_yoru_home: (flags, counters, ctx) => {
    if (!flags.arc4_started) return ARC3_DIALOGUES.arc3_yoru_home(flags, counters, ctx);
    if (!flags.a4_s1_yoru_memory_done) {
      return [
        {
          speaker: 'Yoru',
          character: 'yoru',
          expression: 'smiling',
          useKeyPortrait: true,
          text: 'Sente aqui, querido. Tenho uma novidade sobre o 25º Torneio.',
          choices: [{ label: 'Tomar chá com Yoru', startCutscene: 'cs_arc4_01e_yoru_memory' }],
        },
      ];
    }
    if (flags.arc4_s01_done && !flags.a4_s2_liam_yoru_done) {
      return [
        {
          speaker: 'Yoru',
          character: 'yoru',
          expression: 'crying',
          useKeyPortrait: true,
          text: 'Meu menino voltou para casa...',
          choices: [{ label: 'Abraçar Yoru', startCutscene: 'cs_arc4_06_liam_yoru' }],
        },
      ];
    }
    return [
      {
        speaker: 'Yoru',
        character: 'yoru',
        expression: 'smiling',
        useKeyPortrait: true,
        text: 'Que casa cheia de amor e lembranças boas.',
        choices: [
          ...(!flags.s_a4_yoru_tea_done
            ? [{ label: 'Tomar chá de bambu e recordar o vale (Opcional)', startCutscene: 'cs_side_a4_yoru_tea', affection: 1, bondKey: 'yoruBond' as const }]
            : []),
          { label: 'Obrigado por tudo, mãe.' },
        ],
      },
    ];
  },

  arc3_abel_home: (flags, counters, ctx) => {
    if (!flags.arc4_started) return ARC3_DIALOGUES.arc3_abel_home(flags, counters, ctx);
    if (!flags.a4_s1_abel_hana_spar_done) {
      return [
        {
          speaker: 'Abel',
          character: 'abel',
          expression: 'smiling',
          useKeyPortrait: true,
          text: 'Sete anos de treino e parceria com a Hana. Quer assistir nosso round?',
          choices: [{ label: 'Iniciar treino de Abel e Hana', startCutscene: 'cs_arc4_01b_abel_hana_spar' }],
        },
      ];
    }
    if (flags.arc4_s01_done && !flags.a4_s2_liam_abel_done) {
      return [
        {
          speaker: 'Abel',
          character: 'abel',
          expression: 'happy',
          useKeyPortrait: true,
          text: 'Demorou sete anos para aparecer, irmão!',
          choices: [{ label: 'Provocar Abel', startCutscene: 'cs_arc4_07_liam_abel' }],
        },
      ];
    }
    return [{ speaker: 'Abel', character: 'abel', expression: 'determined', useKeyPortrait: true, text: 'Estou pronto para qualquer desafio ao seu lado.' }];
  },

  arc3_hana_home: (flags, counters, ctx) => {
    if (!flags.arc4_started) return ARC3_DIALOGUES.arc3_hana_home(flags, counters, ctx);
    if (!flags.a4_s1_anniversary_done) {
      return [
        {
          speaker: 'Hana',
          character: 'hana',
          expression: 'affectionate',
          text: 'Sete anos ao lado do Abel passaram tão rápido...',
          choices: [{ label: 'Acompanhar o momento do casal', startCutscene: 'cs_arc4_01c_anniversary_gift' }],
        },
      ];
    }
    if (flags.arc4_s01_done && !flags.a4_s2_abel_hana_done) {
      return [
        {
          speaker: 'Hana',
          character: 'hana',
          expression: 'smiling',
          text: 'É bom finalmente conversar com você em paz, Liam.',
          choices: [{ label: 'Conversar com Hana', startCutscene: 'cs_arc4_08b_hana_reunion' }],
        },
      ];
    }
    return [
      {
        speaker: 'Hana',
        character: 'hana',
        expression: 'smiling',
        text: 'Cuide bem do Abel no Torneio.',
        choices: [
          ...(!flags.arc4_hana_dead && !flags.s_a4_hana_garden_done
            ? [{ label: 'Cuidar das flores para o amanhã (Opcional)', startCutscene: 'cs_side_a4_hana_garden', affection: 1, bondKey: 'abelBond' as const }]
            : []),
          { label: 'Vou cuidar de todos, Hana.' },
        ],
      },
    ];
  },

  a4_gohan_bh: (flags) => [
    {
      speaker: 'Gohan',
      character: 'gohan',
      expression: 'happy',
      text: !flags.a4_s1_gohan_news_done
        ? 'Tenho uma notícia incrível do Outro Mundo para todos!'
        : 'Vamos aproveitar cada minuto com meu pai e o tio Liam!',
      choices: !flags.a4_s1_gohan_news_done
        ? [{ label: 'Ouvir o anúncio de Gohan', startCutscene: 'cs_arc4_02_gohan_news' }]
        : [{ label: 'Valeu, Gohan!' }],
    },
  ],

  a4_goku_bh: (flags) => [
    {
      speaker: 'Goku',
      character: 'goku',
      expression: 'happy',
      text: !flags.a4_s2_z_fighters_done
        ? 'Que saudade de reunir todo mundo assim!'
        : 'Bora para o 25º Torneio assim que terminarem aqui!',
      choices: !flags.a4_s2_z_fighters_done
        ? [{ label: 'Celebrar com Goku e os Guerreiros Z', startCutscene: 'cs_arc4_08_z_fighters' }]
        : [{ label: 'Até a arena, Goku!' }],
    },
  ],

  a4_liam_reunion_bh: () => [
    { speaker: 'Liam', character: 'liam', expression: 'smiling', useKeyPortrait: true, text: 'Só tenho 24 horas na Terra... quero guardar cada sorriso na memória.' },
  ],

  // ---------- 25º TORNEIO ----------
  a4_announcer_wt25: (flags) => [
    {
      speaker: 'Apresentador',
      character: 'announcer',
      expression: 'happy',
      text: 'Bem-vindo ao 25º Torneio Mundial de Artes Marciais!',
      choices: !flags.a4_s3_registered
        ? [{ label: 'Inscrever Trunks, Yoru, Liam e Abel!', setFlag: 'a4_s3_registered' }]
        : [{ label: 'Que comecem as lutas!' }],
    },
  ],
  a4_trunks_wt25: (flags) => [
    {
      speaker: 'Trunks',
      character: 'trunks_kid',
      expression: 'determined',
      text: !flags.arc4_jr_match2_done
        ? 'Tô pronto para o Torneio Infantil! Posso entrar na arena agora?'
        : 'Hehe! Eu venci o Torneio Infantil!',
      choices: !flags.arc4_jr_match2_done
        ? [{ label: 'Iniciar Chave Infantil (Jogar como Trunks)', startCutscene: 'cs_arc4_10_junior_start' }]
        : [{ label: 'Mandou bem, campeão!' }],
    },
  ],
  a4_goten_wt25: (flags) => [
    {
      speaker: 'Goten',
      character: 'goten',
      expression: 'happy',
      text: 'Boa sorte, Trunks! E ei, tio Liam — aposta uma corrida de reflexos comigo antes de começar?',
      choices: !flags.s_a4_kids_race_done
        ? [{ label: 'Aceitar corrida dos pequenos Saiyajins (Opcional)', startCutscene: 'cs_side_a4_kids_race' }]
        : [{ label: 'Mandou bem demais, Goten!' }],
    },
  ],
  a4_bulma_wt25: (flags) => [
    {
      speaker: 'Bulma',
      character: 'bulma',
      expression: 'happy',
      useKeyPortrait: true,
      text: !flags.a4_s3_trunks_celebrated
        ? 'O nosso menino foi incrível no tatame!'
        : 'Mal posso esperar para ver você e o Abel lutando!',
      choices: !flags.a4_s3_trunks_celebrated
        ? [{ label: 'Comemorar a vitória de Trunks!', setFlag: 'a4_s3_trunks_celebrated' }]
        : [{ label: 'Orgulho em família!' }],
    },
  ],
  a4_yoru_wt25: (flags) => [
    {
      speaker: 'Yoru',
      character: 'yoru',
      expression: 'determined',
      useKeyPortrait: true,
      text: !flags.arc4_yoru_match2_done
        ? 'Chegou a hora das minhas últimas lutas oficiais.'
        : 'Obrigada por assistir à minha despedida nos ringues, querido.',
      choices: !flags.arc4_yoru_match2_done
        ? [{ label: 'Iniciar lutas de despedida (Jogar como Yoru)', startCutscene: 'cs_arc4_13_yoru_matches_start' }]
        : [{ label: 'Você foi lendária, mãe!' }],
    },
  ],
  a4_satan_wt25: (flags) => [
    {
      speaker: 'Mr. Satan',
      character: 'mr_satan',
      expression: 'happy',
      text: 'Heh! Com o campeão mundial Mr. Satan aqui, o espetáculo está garantido!',
      choices: [
        ...(!flags.a4_s3_interval_done
          ? [{ label: 'Encerrar conversa do intervalo', setFlag: 'a4_s3_interval_done' }]
          : []),
        ...(flags.arc4_s02_done && !flags.s_a4_satan_crowd_done
          ? [{ label: 'Ajudar a acalmar os fãs nos bastidores (Opcional)', startCutscene: 'cs_side_a4_satan_crowd' }]
          : []),
        { label: 'Claro, Mr. Satan...' },
      ],
    },
  ],
  a4_abel_wt25: (flags) => {
    const s3Ready =
      flags.a4_s3_registered &&
      flags.arc4_jr_match2_done &&
      flags.a4_s3_trunks_celebrated &&
      flags.arc4_yoru_match2_done &&
      flags.a4_s3_interval_done;
    return [
      {
        speaker: 'Abel',
        character: 'abel',
        expression: 'determined',
        useKeyPortrait: true,
        text: !s3Ready
          ? 'Termine primeiro o Torneio Infantil e as lutas de despedida da Yoru — depois é a nossa vez!'
          : !flags.arc4_duel_lssj2_done
            ? 'Pronto para o nosso duelo de 3 fases — Base, LSSJ e LSSJ2?'
            : 'Que luta... nunca vou esquecer esse torneio, irmão.',
        choices:
          s3Ready && !flags.arc4_duel_lssj2_done
            ? [
                {
                  label: 'Começar Liam vs. Abel (3 Fases)!',
                  setFlag: 'arc4_s03_done',
                  startCutscene: 'cs_arc4_14_brothers_intro',
                },
              ]
            : [{ label: 'Entendido!' }],
      },
    ];
  },
  a4_hana_wt25: (flags) => [
    {
      speaker: 'Hana',
      character: 'hana',
      expression: 'smiling',
      text: flags.arc4_duel_lssj2_done
        ? 'Nunca vi o Abel sorrir tanto mesmo perdendo. Obrigada por essa luta.'
        : 'Estou torcendo por vocês dois!',
      choices:
        flags.arc4_duel_lssj2_done && !flags.a4_s4_honor_done
          ? [
              { label: 'Reconhecer a honra dos irmãos', setFlag: 'a4_s4_honor_done' },
            ]
          : [{ label: 'Obrigado, Hana.' }],
    },
  ],
  a4_goku_wt25: () => [
    { speaker: 'Goku', character: 'goku', expression: 'happy', text: 'Depois do duelo de vocês, vamos treinar o Trunks e o Goten no Templo de Kami-Sama!' },
  ],

  // ---------- PLATAFORMA CELESTE (ETAPA 5 & 7) ----------
  kami_lookout: (flags, counters, ctx) => {
    if (!flags.arc4_s06_done) return NAMEK_DIALOGUES.kami_lookout(flags, counters, ctx);
    return [
      {
        speaker: 'Kami-Sama',
        character: 'kami',
        expression: 'neutral',
        text: 'Para superar o LSSJ3 de Liam, Abel não deve copiá-lo — deve aperfeiçoar seu próprio corpo e espírito.',
        choices: !flags.a4_s7_physical_done
          ? [{ label: 'Concluir treino físico de resistência', setFlag: 'a4_s7_physical_done' }]
          : [{ label: 'Obrigado, Kami-Sama.' }],
      },
    ];
  },
  piccolo_lookout: (flags, counters, ctx) => {
    if (!flags.arc4_s06_done) return NAMEK_DIALOGUES.piccolo_lookout(flags, counters, ctx);
    return [
      {
        speaker: 'Piccolo',
        character: 'piccolo',
        expression: 'determined',
        text: 'Domine a raiva antes que ela te controle. Concentre tudo num único feixe: será a base do seu Shine Break Cannon.',
        choices: !flags.a4_s7_ki_done
          ? [{ label: 'Treinar domínio de Ki com Piccolo', setFlag: 'a4_s7_ki_done' }]
          : [{ label: 'Entendido, Piccolo.' }],
      },
    ];
  },
  a4_liam_lookout: (flags) => [
    {
      speaker: 'Liam',
      character: 'liam',
      expression: 'smiling',
      useKeyPortrait: true,
      text: 'Ensino primeiro respiração e equilíbrio para o Trunks e o Goten.',
      choices: !flags.a4_s5_liam_lesson_done
        ? [{ label: 'Concluir lição de Liam', setFlag: 'a4_s5_liam_lesson_done' }]
        : [{ label: 'Ótimo!' }],
    },
  ],
  a4_abel_lookout: (flags) => [
    {
      speaker: 'Abel',
      character: 'abel',
      expression: 'determined',
      useKeyPortrait: true,
      text: flags.arc4_s06_done
        ? flags.arc4_hana_dead
          ? 'Chegou a hora de transformar meu luto em foco... despertar o Super Saiyajin Ikari!'
          : 'Conclua o treino físico, o domínio de Ki, a meditação e fale com a Hana.'
        : 'Ensino postura firme e ataque direto aos meninos!',
      choices:
        !flags.arc4_s06_done && !flags.a4_s5_abel_lesson_done
          ? [{ label: 'Concluir lição de Abel', setFlag: 'a4_s5_abel_lesson_done' }]
          : flags.arc4_hana_dead && !flags.ssj_ikari_unlocked
            ? [{ label: 'Despertar Super Saiyajin Ikari!', startCutscene: 'cs_arc4_29_ssj_ikari_awaken' }]
            : [{ label: 'Continuar treinando!' }],
    },
  ],
  a4_goten_lookout: (flags) => [
    {
      speaker: 'Goten',
      character: 'goten',
      expression: 'happy',
      text: 'Eba! Consegui fazer uma esfera de Ki sem explodir o meu cabelo!',
      choices: [
        ...(!flags.a4_s5_goten_ki_done
          ? [{ label: 'Acompanhar o controle de Ki de Goten', setFlag: 'a4_s5_goten_ki_done' }]
          : []),
        ...(flags.a4_s5_goten_ki_done && !flags.s_a4_kids_drill_done
          ? [{ label: 'Desafio extra de foco de Ki (Opcional)', startCutscene: 'cs_side_a4_kids_drill' }]
          : []),
        { label: 'Boa, Goten!' },
      ],
    },
  ],
  a4_trunks_lookout: (flags) => [
    {
      speaker: 'Trunks',
      character: 'trunks_kid',
      expression: 'determined',
      text: 'Bora apostar quem acerta o alvo flutuante primeiro, Goten!',
      choices: !flags.a4_s5_trunks_spar_done
        ? [{ label: 'Concluir mini-sparring dos meninos', setFlag: 'a4_s5_trunks_spar_done' }]
        : [{ label: 'Tô na frente!' }],
    },
  ],
  a4_goku_lookout: (flags) => [
    {
      speaker: 'Goku',
      character: 'goku',
      expression: 'smiling',
      text: 'Meu tempo de um dia na Terra está acabando...',
      choices: !flags.arc4_goku_returned
        ? [{ label: 'Acompanhar a despedida de Goku', startCutscene: 'cs_arc4_19_goku_farewell' }]
        : [{ label: 'Até breve, Goku!' }],
    },
  ],
  a4_meditation_altar: (flags) => [
    {
      speaker: 'Altar de Meditação',
      expression: 'neutral',
      text: 'O vento sopra em silêncio no alto da Plataforma Celeste.',
      choices: !flags.a4_s7_meditation_done
        ? [{ label: 'Meditar e domar a fúria', startCutscene: 'cs_arc4_27_abel_meditation' }]
        : [{ label: 'Paz conquistada.' }],
    },
  ],
  a4_hana_lookout: (flags) => {
    const readyForSacrifice = Boolean(flags.a4_s7_physical_done && flags.a4_s7_ki_done && flags.a4_s7_meditation_done);
    return [
      {
        speaker: 'Hana',
        character: 'hana',
        expression: 'affectionate',
        text: readyForSacrifice
          ? 'Abel... promete cuidar de si mesmo se algo acontecer?'
          : 'Conclua seu treino com Kami-Sama, Piccolo e o Altar de Meditação primeiro. Eu estarei aqui esperando por você.',
        choices: !flags.arc4_hana_dead && readyForSacrifice
          ? [{ label: 'Conversar com Hana sob o céu inquieto', startCutscene: 'cs_arc4_28_hana_death' }]
          : [{ label: !flags.arc4_hana_dead ? 'Vou me preparar primeiro.' : '...' }],
      },
    ];
  },

  // ---------- PLANÍCIES DO SUL ----------
  a4_piccolo_plains: (flags) => {
    const buutenksReady = Boolean(flags.arc4_s07_done && flags.a4_s8_protect_done && flags.a4_s8_gohan_sync_done);
    const fusionReady = Boolean(flags.arc4_s08_done && flags.a4_s9_return_done && flags.a4_s9_vegetto_done && flags.a4_yoru_support_enabled);
    return [
      {
        speaker: 'Piccolo',
        character: 'piccolo',
        expression: 'determined',
        text: !flags.a4_s6_investigation_done
          ? 'O Ki rosado de Majin Buu não para de se regenerar!'
          : flags.arc4_s07_done && !flags.skill_shine_break_cannon
            ? buutenksReady
              ? 'Carregue seu Shine Break Cannon e encare Buutenks!'
              : 'Confirme a evacuação com Yoru e sincronize o ataque com Gohan antes de enfrentar Buutenks.'
            : flags.arc4_s08_done && !flags.liabel_unlocked
              ? fusionReady
                ? 'É hora da Dança Metamoru! Liam e Abel, preparem-se!'
                : 'Aguarde o retorno de Goku e Liam, a chegada de Vegetto e o suporte de Yoru antes da fusão.'
              : 'Mantenham o foco contra Buu!',
        choices: !flags.a4_s6_investigation_done
          ? [{ label: 'Investigar o Ki de Majin Buu', setFlag: 'a4_s6_investigation_done' }]
          : flags.arc4_s07_done && !flags.skill_shine_break_cannon && buutenksReady
            ? [{ label: 'Desbloquear Shine Break Cannon & enfrentar Buutenks!', startCutscene: 'cs_arc4_31_shine_break_cannon' }]
            : flags.arc4_s08_done && !flags.liabel_unlocked && fusionReady
              ? [{ label: 'Executar Fusão Metamoru: LIABEL!', startCutscene: 'cs_arc4_35_liabel_fusion' }]
              : [{ label: 'Entendido!' }],
      },
    ];
  },
  a4_yoru_plains: (flags) => [
    {
      speaker: 'Yoru',
      character: 'yoru',
      expression: 'determined',
      useKeyPortrait: true,
      text: !flags.a4_s6_evacuate_done
        ? flags.a4_s6_investigation_done
          ? 'Vou proteger a retaguarda enquanto Liam segura Majin Buu!'
          : 'Converse com Piccolo primeiro para analisarmos o Ki de Majin Buu.'
        : flags.arc4_s07_done && !flags.a4_s8_protect_done
          ? 'Estou protegendo os sobreviventes para Abel enfrentar Buutenks.'
          : flags.arc4_buutenks_duel_done && !flags.a4_s8_aftermath_done
            ? 'Gohan foi absorvido... segure firme, Abel!'
            : flags.arc4_s08_done && !flags.a4_yoru_support_enabled
              ? 'Vou ativar meu suporte estratégico para dar tempo à fusão Liabel!'
              : 'Estou sempre cobrindo suas costas, filhos!',
      choices: !flags.a4_s6_evacuate_done
        ? flags.a4_s6_investigation_done
          ? [{ label: 'Ativar plano de Yoru e iniciar LSSJ3 vs. Majin Buu!', setFlag: 'a4_s6_evacuate_done', startCutscene: 'cs_arc4_23_lssj3_awaken' }]
          : [{ label: 'Vou falar com Piccolo primeiro.' }]
        : flags.arc4_s07_done && !flags.a4_s8_protect_done
          ? [{ label: 'Confirmar evacuação dos sobreviventes', setFlag: 'a4_s8_protect_done' }]
          : flags.arc4_buutenks_duel_done && !flags.a4_s8_aftermath_done
            ? [{ label: 'Avaliar o surgimento de Buuhan', setFlag: 'a4_s8_aftermath_done' }]
            : flags.arc4_s08_done && !flags.a4_yoru_support_enabled
              ? [{ label: 'Ativar Suporte Ativo de Yoru', setFlag: 'a4_yoru_support_enabled' }]
              : [{ label: 'Obrigado, mãe!' }],
    },
  ],
  a4_gohan_plains: (flags) => [
    {
      speaker: 'Gohan',
      character: 'gohan',
      expression: 'determined',
      text: !flags.a4_s6_council_done
        ? 'A regeneração de Buu é assustadora — mesmo o LSSJ3 quase não deu conta!'
        : 'Vamos segurar a linha de frente com você, tio Abel!',
      choices: !flags.a4_s6_council_done
        ? [{ label: 'Analisar LSSJ3 e Majin Buu', setFlag: 'a4_s6_council_done' }]
        : flags.arc4_s07_done && !flags.a4_s8_gohan_sync_done
          ? [{ label: 'Sincronizar ataque com Gohan', setFlag: 'a4_s8_gohan_sync_done' }]
          : [{ label: 'Vamos nessa!' }],
    },
  ],
  a4_vegetto_plains: (flags) => [
    {
      speaker: 'Vegetto',
      character: 'vegetto',
      expression: 'happy',
      text: 'Quer lutar junto com a gente contra Buuhan, Liabel?',
      choices: !flags.a4_s9_vegetto_done
        ? [{ label: 'Ver chegada de Vegetto', startCutscene: 'cs_arc4_34_vegetto_enters' }]
        : flags.liabel_unlocked && !flags.arc4_buuhan_duel_done
          ? [{ label: 'Liabel & Vegetto vs. Buuhan!', startCutscene: 'cs_arc4_36_liabel_vegetto_battle' }]
          : [{ label: 'Yosha!' }],
    },
  ],
  a4_goku_plains: (flags) => [
    {
      speaker: 'Goku',
      character: 'goku',
      expression: 'determined',
      text: !flags.a4_s9_return_done
        ? 'Liam e eu voltamos de vez para deter Buuhan!'
        : 'O portal para o Planeta dos Kaioshins está quase pronto!',
      choices: !flags.a4_s9_return_done
        ? [{ label: 'Receber Goku e Liam', startCutscene: 'cs_arc4_33_buuhan_return_intro' }]
        : flags.arc4_buuhan_duel_done && !flags.a4_s9_portal_open
          ? [{ label: 'Abrir portal para o Planeta dos Kaioshins!', setFlag: 'a4_s9_portal_open' }]
          : [{ label: 'Vamos!' }],
    },
  ],

  // ---------- PLANETA DOS KAIOSHINS (ETAPA 10) ----------
  a4_vegeta_kaioshin: (flags) => [
    {
      speaker: 'Vegeta',
      character: 'vegeta',
      expression: 'tired',
      text: 'Exausto na forma base... mas um Saiyajin não recua agora!',
      choices: !flags.a4_s10_prep_done
        ? [{ label: 'Reunir os Saiyajins exaustos', setFlag: 'a4_s10_prep_done' }]
        : [{ label: 'Vamos acabar com Kid Buu!' }],
    },
  ],
  a4_yoru_kaioshin: (flags) => [
    {
      speaker: 'Yoru',
      character: 'yoru',
      expression: 'determined',
      useKeyPortrait: true,
      text: 'Estou 100% descansada — deixem que eu cuido do suporte e da resistência!',
      choices: !flags.a4_s10_yoru_done
        ? [{ label: 'Ativar suporte total de Yoru', setFlag: 'a4_s10_yoru_done' }]
        : [{ label: 'Estou com vocês!' }],
    },
  ],
  a4_satan_kaioshin: (flags) => [
    {
      speaker: 'Mr. Satan',
      character: 'mr_satan',
      expression: 'determined',
      text: 'Eu... eu estou tremendo, mas não vou fugir! Buu Bom, vamos ajudar!',
      choices: !flags.a4_s10_satan_done
        ? [{ label: 'Reconhecer a coragem de Mr. Satan e Buu Bom', setFlag: 'a4_s10_satan_done' }]
        : [{ label: 'Vai, Mr. Satan!' }],
    },
  ],
  a4_good_buu_kaioshin: () => [
    { speaker: 'Majin Buu Bom', character: 'good_buu', expression: 'happy', text: 'Buu Bom protege Satan e ajuda os amigos!' },
  ],
  a4_abel_kaioshin: () => [
    { speaker: 'Abel', character: 'abel', expression: 'tired', useKeyPortrait: true, text: 'Vai, Liam... eu sei que você ainda guarda um milagre!' },
  ],
  a4_goku_kaioshin: (flags) => {
    const readyForKidBuu = Boolean(flags.a4_s10_prep_done && flags.a4_s10_yoru_done && flags.a4_s10_satan_done);
    return [
      {
        speaker: 'Goku',
        character: 'goku',
        expression: 'determined',
        text: readyForKidBuu
          ? 'A Genkidama está quase cheia! Segura o Kid Buu só mais um pouco!'
          : 'Reúna Vegeta, Yoru e Mr. Satan antes de darmos início à batalha decisiva contra Kid Buu!',
        choices: !flags.arc4_kid_buu_defeated && readyForKidBuu
          ? [{ label: 'Enfrentar Kid Buu e preparar a Genkidama!', setFlag: 'a4_s10_genkidama_ready', startCutscene: 'cs_arc4_39_kid_buu_start' }]
          : [{ label: flags.arc4_kid_buu_defeated ? 'Conseguimos, Liam!' : 'Vou falar com todos primeiro!' }],
      },
    ];
  },

  // ---------- EPÍLOGO DEZ ANOS DEPOIS (ETAPA 11) ----------
  a4_bra_epilogue: (flags) => [
    {
      speaker: 'Bra',
      character: 'bra',
      expression: 'happy',
      text: 'Papai! O Renji disse que corre mais rápido que eu, mas ele tá mentindo!',
      choices: [
        ...(!flags.a4_s11_bra_done
          ? [{ label: 'Brincar com Bra', setFlag: 'a4_s11_bra_done' }]
          : []),
        ...(flags.a4_s11_bra_done && !flags.s_a4_bra_promise_done
          ? [{ label: 'Prometer treinar a nova geração (Opcional)', startCutscene: 'cs_side_a4_bra_promise' }]
          : []),
        { label: 'Haha, mostra pra ele!' },
      ],
    },
  ],
  a4_renji_epilogue: (flags) => [
    {
      speaker: 'Renji',
      character: 'renji_kid',
      expression: 'determined',
      text: 'Eu tenho dez anos já e vou superar o Trunks e a Bra rapidinho! Ei, Ayame, não fica só rindo — vem treinar também!',
      choices: !flags.a4_s11_renji_ayame_done
        ? [{ label: 'Conversar com Renji (10) e Ayame (6)', setFlag: 'a4_s11_renji_ayame_done' }]
        : [{ label: 'Que garoto determinado!' }],
    },
  ],
  a4_ayame_epilogue: () => [
    {
      speaker: 'Ayame',
      character: 'ayame',
      expression: 'smiling',
      text: '*Uma brisa dourada suave brilha ao redor das mãos da pequena de 6 anos.* Hehe... tio Liam, a flor flutuou de novo!',
    },
  ],
  a4_hana_epilogue: (flags) => [
    {
      speaker: 'Hana',
      character: 'hana',
      expression: 'affectionate',
      text: 'Dez anos de paz... ver Renji e Ayame correndo com Trunks e Bra vale cada cicatriz que deixamos para trás.',
      choices: !flags.a4_s11_abel_hana_done
        ? [{ label: 'Celebrar o lar de Abel e Hana', setFlag: 'a4_s11_abel_hana_done' }]
        : [{ label: 'Obrigada por tudo, Liam.' }],
    },
  ],
  a4_reborn_outfit_npc: (flags) => {
    const familyVisited = Boolean(
      flags.a4_s11_bra_done &&
      flags.a4_s11_trunks_done &&
      flags.a4_s11_abel_hana_done &&
      flags.a4_s11_renji_ayame_done
    );
    return [
      {
        speaker: 'Baú do Legado',
        expression: 'neutral',
        text: familyVisited
          ? 'Dentro repousa o manto adulto em preto, vermelho e dourado, bordado nas costas com o kanji 「再生」 (Renascido) em homenagem à Yoru.'
          : 'O manto 「再生」 aguarda em silêncio. Visite Bra, Trunks, Hana, Renji e Ayame antes de encerrar esta jornada.',
        choices: familyVisited
          ? [{ label: 'Vestir o Manto e encerrar a história!', startCutscene: 'cs_arc4_44_reborn_outfit' }]
          : [{ label: 'Vou visitar a família primeiro.' }],
      },
    ];
  },
};
