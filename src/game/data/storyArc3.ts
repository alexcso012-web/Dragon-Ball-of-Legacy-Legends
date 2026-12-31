import type { CutsceneDef, DialogueContext, DialogueLine } from '../types';

export const ARC3_CUTSCENES: Record<string, CutsceneDef> = {
  // =========================================================
  // A) VIDA EM FAMÍLIA — LIAM, BULMA, TRUNKS, YORU & ABEL
  // =========================================================
  cs_arc3_01_family_dawn: {
    id: 'cs_arc3_01_family_dawn',
    title: 'Arco 3 · Manhã na Residência Briefs',
    onCompleteFlag: 'arc3_started',
    onCompleteCutscene: 'cs_arc3_02_trunks_first_spark',
    actions: [
      { type: 'music', track: 'peace' },
      { type: 'tint', tint: 'dawn', alpha: 0.14, duration: 0.8 },
      { type: 'sky_cut', kind: 'family_dawn_sky', duration: 2.6 },
      { type: 'banner', title: 'ARCO 3 · A NOVA GERAÇÃO', subtitle: 'Anos Depois de Namekusei', duration: 2.8 },
      { type: 'prop', id: 'fam_table', kind: 'family_table', x: 12.5, y: 8.6 },
      { type: 'camera', x: 12, y: 8.8, zoom: 2.3, duration: 0.8 },
      { type: 'effect', kind: 'season_petals', duration: 1.8, async: true },
      { type: 'dialogue', speaker: 'Narrador', expression: 'smiling', text: 'Anos de paz envolveram a Terra. Liam, agora casado com Bulma, cria o pequeno Trunks ao lado de sua mãe Yoru e de seu irmão Abel.' },
      { type: 'dialogue', speaker: 'Bulma', character: 'bulma', expression: 'smiling', useKeyPortrait: true, text: 'Bom dia, dorminhoco! O café está na mesa antes que o Trunks derrube outra nave minha!' },
      { type: 'dialogue', speaker: 'Liam', character: 'liam', expression: 'happy', useKeyPortrait: true, text: 'Haha, relaxa, amor. Ele puxou a sua teimosia e a minha força... estamos perdidos!' },
      { type: 'prop', id: 'fam_table', kind: 'family_table', x: 12.5, y: 8.6, remove: true },
    ],
  },

  cs_arc3_02_trunks_first_spark: {
    id: 'cs_arc3_02_trunks_first_spark',
    title: 'O Primeiro Voo de Trunks',
    onCompleteCutscene: 'cs_arc3_03_yoru_blessing',
    actions: [
      { type: 'spawn', actor: 'cs_tr_2', character: 'trunks_kid', x: 11, y: 9.2, dir: 'up', name: 'Trunks' },
      { type: 'spawn', actor: 'cs_ab_2', character: 'abel', x: 13.8, y: 9.4, dir: 'left', name: 'Abel' },
      { type: 'camera', x: 12, y: 9, zoom: 2.6, duration: 0.7 },
      { type: 'anim', actor: 'cs_tr_2', anim: 'leap', duration: 0.6 },
      { type: 'emote', actor: 'cs_tr_2', emote: 'spark', duration: 0.8 },
      { type: 'dialogue', speaker: 'Trunks', character: 'trunks_kid', expression: 'happy', text: 'Papai! Olha só, eu já consigo flutuar mais alto que o tio Abel!' },
      { type: 'dialogue', speaker: 'Abel', character: 'abel', expression: 'smiling', useKeyPortrait: true, text: 'Opa, garoto! Calma aí, deixa seu tio terminar o café antes de você me superar!' },
      { type: 'remove', actor: 'cs_tr_2' },
      { type: 'remove', actor: 'cs_ab_2' },
    ],
  },

  cs_arc3_03_yoru_blessing: {
    id: 'cs_arc3_03_yoru_blessing',
    title: 'O Orgulho de Yoru',
    onCompleteCutscene: 'cs_arc3_04_brothers_morning_spar',
    actions: [
      { type: 'spawn', actor: 'cs_yr_3', character: 'yoru', x: 14, y: 8.4, dir: 'left', name: 'Yoru' },
      { type: 'move', actor: 'cs_yr_3', x: 13.1, y: 8.4, duration: 0.55, dir: 'left' },
      { type: 'camera', x: 12.5, y: 8.4, zoom: 2.5, duration: 0.7 },
      { type: 'emote', actor: 'cs_yr_3', emote: 'heart', duration: 0.9 },
      { type: 'dialogue', speaker: 'Yoru', character: 'yoru', expression: 'affectionate', useKeyPortrait: true, text: 'Quando te achei naquela floresta chuvosa, Liam, nunca imaginei ver nossa família tão feliz assim.' },
      { type: 'dialogue', speaker: 'Liam', character: 'liam', expression: 'emotional', useKeyPortrait: true, text: 'Tudo que eu sei sobre amor e coragem, mãe, foi você quem me ensinou.' },
      { type: 'effect', kind: 'season_petals', duration: 1.0, async: true },
      { type: 'remove', actor: 'cs_yr_3' },
    ],
  },

  cs_arc3_04_brothers_morning_spar: {
    id: 'cs_arc3_04_brothers_morning_spar',
    title: 'Treino dos Irmãos',
    onCompleteFlag: 'arc3_family_talk_done',
    actions: [
      { type: 'spawn', actor: 'cs_ab_4', character: 'abel', x: 15, y: 10.6, dir: 'left', name: 'Abel' },
      { type: 'move', actor: 'cs_ab_4', x: 14, y: 10.4, duration: 0.5, dir: 'left' },
      { type: 'camera', x: 13.5, y: 10.4, zoom: 2.3, duration: 0.7 },
      { type: 'effect', kind: 'impact', x: 13.5, y: 10.4, color: '#38bdf8', duration: 0.4 },
      { type: 'emote', actor: 'cs_ab_4', emote: '!', duration: 0.8 },
      { type: 'dialogue', speaker: 'Abel', character: 'abel', expression: 'determined', useKeyPortrait: true, text: 'Irmão... o Ki que senti no horizonte agora há pouco... não é humano. É frio. Muito frio — lembra o Freeza!' },
      { type: 'dialogue', speaker: 'Liam', character: 'liam', expression: 'worried', useKeyPortrait: true, text: 'Eu também senti. Está vindo para as Planícies do Sul. Vamos proteger nossa família!' },
      { type: 'remove', actor: 'cs_ab_4' },
    ],
  },

  // =========================================================
  // B) MECHA FREEZA, REI COLD, HANA & TRUNKS DO FUTURO
  // =========================================================
  cs_arc3_05_mecha_arrival: {
    id: 'cs_arc3_05_mecha_arrival',
    title: 'A Nave do Império',
    onCompleteFlag: 'arc3_mecha_arrived',
    actions: [
      { type: 'music', track: 'frieza' },
      { type: 'tint', tint: 'dusk', alpha: 0.28, duration: 0.8 },
      { type: 'sky_cut', kind: 'mecha_arrival_sky', duration: 2.6 },
      { type: 'prop', id: 'mf_ship', kind: 'frieza_ship', x: 17, y: 6.4 },
      { type: 'spawn', actor: 'cs_mf', character: 'mecha_frieza', x: 15.5, y: 8.6, dir: 'left', name: 'Mecha Freeza' },
      { type: 'spawn', actor: 'cs_kc', character: 'king_cold', x: 18, y: 8.6, dir: 'left', name: 'Rei Cold' },
      { type: 'spawn', actor: 'cs_hn', character: 'hana', x: 17, y: 10.4, dir: 'left', name: 'Hana' },
      { type: 'spawn', actor: 'cs_tf', character: 'trunks_future', x: 11.5, y: 8.6, dir: 'right', name: 'Trunks do Futuro' },
      { type: 'camera', x: 15, y: 8.8, zoom: 2.1, duration: 0.8 },
      { type: 'dialogue', speaker: 'Mecha Freeza', character: 'mecha_frieza', expression: 'angry', text: 'Reconstruíram meu corpo... e trouxemos uma Saiyajin selvagem como presente! Ela mal sabe falar, mas obedece pelo medo!' },
      { type: 'anim', actor: 'cs_hn', anim: 'scared', duration: 0.7 },
      { type: 'emote', actor: 'cs_hn', emote: 'dots', duration: 0.9 },
      { type: 'dialogue', speaker: 'Trunks do Futuro', character: 'trunks_future', expression: 'determined', text: 'Eu não vou deixar vocês encostarem um dedo na Terra — nem nessa jovem Saiyajin!' },
      { type: 'setFlag', flag: 'arc3_mecha_fight', value: true },
      { type: 'remove', actor: 'cs_mf' },
      { type: 'remove', actor: 'cs_kc' },
      { type: 'remove', actor: 'cs_hn' },
      { type: 'remove', actor: 'cs_tf' },
      { type: 'startBoss', spawnId: 'boss_mecha_frieza' },
    ],
  },

  cs_arc3_06_king_cold_battle: {
    id: 'cs_arc3_06_king_cold_battle',
    title: 'O Fim de Mecha Freeza · Fúria de Rei Cold',
    onCompleteFlag: 'arc3_king_cold_fight',
    actions: [
      { type: 'music', track: 'boss' },
      { type: 'spawn', actor: 'cs_tf_6', character: 'trunks_future', x: 13.5, y: 8.6, dir: 'right', name: 'Trunks do Futuro' },
      { type: 'spawn', actor: 'cs_kc_6', character: 'king_cold', x: 17.5, y: 8.6, dir: 'left', name: 'Rei Cold' },
      { type: 'effect', kind: 'flash', color: '#e0f2fe', duration: 0.45 },
      { type: 'effect', kind: 'explosion', x: 15.5, y: 8.6, duration: 0.9 },
      { type: 'dialogue', speaker: 'Trunks do Futuro', character: 'trunks_future', expression: 'determined', text: 'Mecha Freeza já caiu! Agora resta você, Rei Cold!' },
      { type: 'dialogue', speaker: 'Rei Cold', character: 'king_cold', expression: 'angry', text: 'Insolentes! Acham que eu sou tão fraco quanto meu filho?!' },
      { type: 'remove', actor: 'cs_tf_6' },
      { type: 'remove', actor: 'cs_kc_6' },
      { type: 'startBoss', spawnId: 'boss_king_cold' },
    ],
  },

  cs_arc3_07_hana_spared: {
    id: 'cs_arc3_07_hana_spared',
    title: 'A Saiyajin Poupada',
    onCompleteFlag: 'arc3_hana_rescued',
    onCompleteCutscene: 'cs_arc3_08_hana_meeting_abel',
    actions: [
      { type: 'music', track: 'peace' },
      { type: 'prop', id: 'mf_ship', kind: 'frieza_ship', x: 17, y: 6.4, remove: true },
      { type: 'spawn', actor: 'cs_tf_7', character: 'trunks_future', x: 12, y: 9.6, dir: 'right', name: 'Trunks do Futuro' },
      { type: 'spawn', actor: 'cs_hn_7', character: 'hana', x: 15.5, y: 9.6, dir: 'left', name: 'Hana' },
      { type: 'spawn', actor: 'cs_ab_7', character: 'abel', x: 13.8, y: 10.8, dir: 'up', name: 'Abel' },
      { type: 'camera', x: 14, y: 9.8, zoom: 2.5, duration: 0.8 },
      { type: 'anim', actor: 'cs_hn_7', anim: 'scared', duration: 0.7 },
      { type: 'dialogue', speaker: 'Trunks do Futuro', character: 'trunks_future', expression: 'smiling', text: 'Ela não é uma assassina... foi tratada como uma fera em cativeiro. Eu poupo a vida dela. Cuidem bem dela — ela tem um coração puro.' },
      { type: 'dialogue', speaker: 'Abel', character: 'abel', expression: 'emotional', useKeyPortrait: true, text: 'Ei... está tudo bem. Ninguém aqui vai te machucar. Eu também sei como é carregar o sangue Saiyajin longe de casa.' },
      { type: 'emote', actor: 'cs_hn_7', emote: '?', duration: 0.9 },
      { type: 'dialogue', speaker: 'Narrador', expression: 'smiling', text: 'Hana — uma jovem mulher Saiyajin adulta de cerca de 24 anos — não fala nem escreve ainda. Mas ao notar que Abel (~32 anos) estende a mão sem armas, seus olhos se acalmam.' },
      { type: 'remove', actor: 'cs_tf_7' },
      { type: 'remove', actor: 'cs_hn_7' },
      { type: 'remove', actor: 'cs_ab_7' },
    ],
  },

  // =========================================================
  // C) ABEL & HANA — LINGUAGEM, CONTROLE, CONFIANÇA & VÍNCULO
  // =========================================================
  cs_arc3_08_hana_meeting_abel: {
    id: 'cs_arc3_08_hana_meeting_abel',
    title: 'Um Novo Lar Para Hana',
    onCompleteCutscene: 'cs_arc3_09_first_words',
    actions: [
      { type: 'teleport', mapId: 'briefs_home', x: 14, y: 10, dir: 'right' },
      { type: 'music', track: 'peace' },
      { type: 'spawn', actor: 'cs_ab_8', character: 'abel', x: 15.5, y: 10.6, dir: 'right', name: 'Abel' },
      { type: 'spawn', actor: 'cs_hn_8', character: 'hana', x: 17.5, y: 10.6, dir: 'left', name: 'Hana' },
      { type: 'prop', id: 'hn_flower', kind: 'flower_bouquet', x: 16.5, y: 11.4 },
      { type: 'camera', x: 16.5, y: 10.6, zoom: 2.5, duration: 0.7 },
      { type: 'dialogue', speaker: 'Abel', character: 'abel', expression: 'smiling', useKeyPortrait: true, text: 'Devagar, Hana. Aqui é a Terra. Essas são flores. Pode olhar sem medo.' },
      { type: 'anim', actor: 'cs_hn_8', anim: 'reach', duration: 0.8 },
      { type: 'emote', actor: 'cs_hn_8', emote: 'spark', duration: 0.9 },
      { type: 'dialogue', speaker: 'Narrador', expression: 'smiling', text: 'Ela toca uma pétala com delicadeza e solta um pequeno suspiro surpreso. Pela primeira vez na vida, o silêncio não dói.' },
      { type: 'remove', actor: 'cs_ab_8' },
      { type: 'remove', actor: 'cs_hn_8' },
      { type: 'prop', id: 'hn_flower', kind: 'flower_bouquet', x: 16.5, y: 11.4, remove: true },
    ],
  },

  cs_arc3_09_first_words: {
    id: 'cs_arc3_09_first_words',
    title: 'As Primeiras Palavras',
    onCompleteCutscene: 'cs_arc3_10_writing_lessons',
    actions: [
      { type: 'spawn', actor: 'cs_ab_9', character: 'abel', x: 15.5, y: 10.6, dir: 'right', name: 'Abel' },
      { type: 'spawn', actor: 'cs_hn_9', character: 'hana', x: 17.2, y: 10.6, dir: 'left', name: 'Hana' },
      { type: 'dialogue', speaker: 'Abel', character: 'abel', expression: 'smiling', useKeyPortrait: true, text: 'Repete comigo: A... bel. E agora... Ha... na.' },
      { type: 'emote', actor: 'cs_hn_9', emote: 'dots', duration: 0.8 },
      { type: 'dialogue', speaker: 'Hana', character: 'hana', expression: 'determined', text: '...A... bel. Ha... na.' },
      { type: 'emote', actor: 'cs_ab_9', emote: 'spark', duration: 0.9 },
      { type: 'dialogue', speaker: 'Abel', character: 'abel', expression: 'happy', useKeyPortrait: true, text: 'Isso! Muito bem, Hana! Você aprende rápido demais!' },
      { type: 'remove', actor: 'cs_ab_9' },
      { type: 'remove', actor: 'cs_hn_9' },
    ],
  },

  cs_arc3_10_writing_lessons: {
    id: 'cs_arc3_10_writing_lessons',
    title: 'Escrevendo o Próprio Nome',
    onCompleteCutscene: 'cs_arc3_11_power_control',
    actions: [
      { type: 'spawn', actor: 'cs_ab_10', character: 'abel', x: 15.5, y: 10.6, dir: 'right', name: 'Abel' },
      { type: 'spawn', actor: 'cs_hn_10', character: 'hana', x: 17.2, y: 10.6, dir: 'left', name: 'Hana' },
      { type: 'dialogue', speaker: 'Narrador', expression: 'smiling', text: 'Com paciência e respeito, Abel desenha letras no chão de areia. Hana acompanha cada traço com concentração absoluta.' },
      { type: 'anim', actor: 'cs_hn_10', anim: 'smile', duration: 0.7 },
      { type: 'dialogue', speaker: 'Hana', character: 'hana', expression: 'smiling', text: '(Ergue o graveto e mostra as letras tortas: "H-A-N-A". Depois sorri discretamente para Abel.)' },
      { type: 'remove', actor: 'cs_ab_10' },
      { type: 'remove', actor: 'cs_hn_10' },
    ],
  },

  cs_arc3_11_power_control: {
    id: 'cs_arc3_11_power_control',
    title: 'Domando o Instinto Selvagem',
    onCompleteCutscene: 'cs_arc3_12_earth_customs',
    actions: [
      { type: 'spawn', actor: 'cs_ab_11', character: 'abel', x: 15.2, y: 10.6, dir: 'right', name: 'Abel' },
      { type: 'spawn', actor: 'cs_hn_11', character: 'hana', x: 17.6, y: 10.6, dir: 'left', name: 'Hana' },
      { type: 'camera', x: 16.4, y: 10.5, zoom: 2.4, duration: 0.7 },
      { type: 'effect', kind: 'aura_burst', x: 17.6, y: 10.6, color: '#fca5a5', duration: 0.6 },
      { type: 'effect', kind: 'shake', duration: 0.35 },
      { type: 'emote', actor: 'cs_ab_11', emote: 'sweat', duration: 0.8 },
      { type: 'dialogue', speaker: 'Abel', character: 'abel', expression: 'shocked', useKeyPortrait: true, text: 'Eita — calma, Hana! Isso aí era a fonte decorativa da Bulma! Se ela vir isso, quem voa até o espaço sou eu!' },
      { type: 'emote', actor: 'cs_hn_11', emote: '?', duration: 0.7 },
      { type: 'dialogue', speaker: 'Hana', character: 'hana', expression: 'angry', text: '(Franze a testa, segura a própria respiração e comprime a aura selvagem devagar até sobrar apenas uma brisa calma.)' },
      { type: 'dialogue', speaker: 'Abel', character: 'abel', expression: 'smiling', useKeyPortrait: true, text: 'Uau... você tem mais controle do que admite. Só precisa confiar na própria calma.' },
      { type: 'remove', actor: 'cs_ab_11' },
      { type: 'remove', actor: 'cs_hn_11' },
    ],
  },

  cs_arc3_12_earth_customs: {
    id: 'cs_arc3_12_earth_customs',
    title: 'O Primeiro Lámen da Yoru',
    onCompleteCutscene: 'cs_arc3_13_quiet_trust',
    actions: [
      { type: 'prop', id: 'hn_tbl', kind: 'family_table', x: 15.5, y: 8.8 },
      { type: 'spawn', actor: 'cs_yr_12', character: 'yoru', x: 14.2, y: 8.8, dir: 'right', name: 'Yoru' },
      { type: 'spawn', actor: 'cs_hn_12', character: 'hana', x: 16.8, y: 8.8, dir: 'left', name: 'Hana' },
      { type: 'spawn', actor: 'cs_ab_12', character: 'abel', x: 15.5, y: 10.2, dir: 'up', name: 'Abel' },
      { type: 'camera', x: 15.5, y: 9.2, zoom: 2.4, duration: 0.7 },
      { type: 'dialogue', speaker: 'Yoru', character: 'yoru', expression: 'smiling', useKeyPortrait: true, text: 'Experimente devagar, querida. É lámen quente feito em casa — pode usar a colher se o hashi brigar com você!' },
      { type: 'emote', actor: 'cs_hn_12', emote: '!', duration: 0.7 },
      { type: 'dialogue', speaker: 'Hana', character: 'hana', expression: 'shocked', text: '(Segura os hashis ao contrário, derruba um macarrão na mesa, depois toma uma colherada... os olhos brilham de imediato.) ...Bom!' },
      { type: 'emote', actor: 'cs_ab_12', emote: 'music', duration: 0.8 },
      { type: 'dialogue', speaker: 'Bulma', character: 'bulma', expression: 'smiling', useKeyPortrait: true, text: 'Haha! Definitivamente é uma Saiyajin! Abel, acho que você ganhou uma companheira de mesa!' },
      { type: 'remove', actor: 'cs_yr_12' },
      { type: 'remove', actor: 'cs_hn_12' },
      { type: 'remove', actor: 'cs_ab_12' },
      { type: 'prop', id: 'hn_tbl', kind: 'family_table', x: 15.5, y: 8.8, remove: true },
    ],
  },

  cs_arc3_13_quiet_trust: {
    id: 'cs_arc3_13_quiet_trust',
    title: 'Confiança Silenciosa',
    onCompleteFlag: 'arc3_hana_lessons_done',
    onCompleteCutscene: 'cs_arc3_13b_android_omen',
    actions: [
      { type: 'tint', tint: 'dusk', alpha: 0.24, duration: 0.8 },
      { type: 'spawn', actor: 'cs_ab_13', character: 'abel', x: 14.8, y: 10.4, dir: 'right', name: 'Abel' },
      { type: 'spawn', actor: 'cs_hn_13', character: 'hana', x: 17.4, y: 10.4, dir: 'left', name: 'Hana' },
      { type: 'camera', x: 16.0, y: 10.4, zoom: 2.5, duration: 0.8 },
      { type: 'effect', kind: 'fireflies', duration: 1.6, async: true },
      { type: 'anim', actor: 'cs_hn_13', anim: 'scared', duration: 0.6 },
      { type: 'dialogue', speaker: 'Hana', character: 'hana', expression: 'sad', text: 'Abel... ficar... presa? Não... jaula.' },
      { type: 'move', actor: 'cs_ab_13', x: 15.6, y: 10.4, duration: 0.6, dir: 'right' },
      { type: 'dialogue', speaker: 'Abel', character: 'abel', expression: 'emotional', useKeyPortrait: true, text: 'Nunca mais, Hana. Você não é uma arma de ninguém aqui. Se um dia quiser partir, a porta está aberta... mas eu gostaria muito que ficasse.' },
      { type: 'emote', actor: 'cs_hn_13', emote: 'heart', duration: 0.9 },
      { type: 'dialogue', speaker: 'Hana', character: 'hana', expression: 'smiling', text: '(Pousa a mão sobre o punho ainda enfaixado de Abel, respirando devagar.) Aqui... coração quieto. Abel... lar.' },
      { type: 'dialogue', speaker: 'Abel', character: 'abel', expression: 'smiling', useKeyPortrait: true, text: 'Então vamos proteger esse silêncio juntos. Eu nunca mais vou deixar o mundo gritar mais alto que a sua paz.' },
      { type: 'dialogue', speaker: 'Narrador', expression: 'worried', text: 'Meses de paciência transformam o medo em confiança entre os dois guerreiros. Do lado de fora, porém, uma sombra artificial já mede o poder da Terra...' },
      { type: 'remove', actor: 'cs_ab_13' },
      { type: 'remove', actor: 'cs_hn_13' },
    ],
  },

  cs_arc3_13b_android_omen: {
    id: 'cs_arc3_13b_android_omen',
    title: 'Sinais Artificiais no Horizonte',
    onCompleteFlag: 'arc3_android_omen_seen',
    onCompleteCutscene: 'cs_arc3_16_androids_19_20_arrive',
    actions: [
      { type: 'teleport', mapId: 'south_plains_arc3', x: 12, y: 9, dir: 'right' },
      { type: 'setPlayable', hero: 'liam' },
      { type: 'music', track: 'tension' },
      { type: 'tint', tint: 'dusk', alpha: 0.28, duration: 0.7 },
      { type: 'spawn', actor: 'cs_ab_om', character: 'abel', x: 13.6, y: 8.6, dir: 'right', name: 'Abel' },
      { type: 'spawn', actor: 'cs_hn_om', character: 'hana', x: 13.6, y: 10.2, dir: 'right', name: 'Hana' },
      { type: 'camera', x: 13.8, y: 9.2, zoom: 2.25, duration: 0.7 },
      { type: 'emote', actor: 'cs_hn_om', emote: '!', duration: 0.7 },
      { type: 'dialogue', speaker: 'Hana', character: 'hana', expression: 'worried', text: 'Vento... sem cheiro de vida. Metal... frio.' },
      { type: 'dialogue', speaker: 'Abel', character: 'abel', expression: 'determined', useKeyPortrait: true, text: 'Ela tem razão. Não dá para sentir nenhum Ki — exatamente como o Trunks do Futuro alertou sobre os Androides.' },
      { type: 'dialogue', speaker: 'Liam', character: 'liam', expression: 'determined', useKeyPortrait: true, text: 'Fiquem próximos. Bulma avisou que dois sinais desconhecidos acabaram de tocar o solo ao sul!' },
      { type: 'remove', actor: 'cs_ab_om' },
      { type: 'remove', actor: 'cs_hn_om' },
    ],
  },

  cs_arc3_18b_gero_retreat_wake_17_18: {
    id: 'cs_arc3_18b_gero_retreat_wake_17_18',
    title: 'O Despertar de 17, 18 e 16',
    onCompleteFlag: 'arc3_17_18_awakened',
    onCompleteCutscene: 'cs_arc3_14_android_17_challenge',
    actions: [
      { type: 'music', track: 'frieza' },
      { type: 'tint', tint: 'storm', alpha: 0.36, duration: 0.7 },
      { type: 'spawn', actor: 'cs_a20_r', character: 'android_20', x: 18, y: 8.4, dir: 'left', name: 'Dr. Gero (20)' },
      { type: 'spawn', actor: 'cs_a17_w', character: 'android_17', x: 16.4, y: 9.2, dir: 'left', name: 'Androide 17' },
      { type: 'camera', x: 16.8, y: 8.8, zoom: 2.25, duration: 0.7 },
      { type: 'effect', kind: 'smoke', x: 18, y: 8.4, color: '#94a3b8', duration: 0.7 },
      { type: 'dialogue', speaker: 'Dr. Gero', character: 'android_20', expression: 'injured', text: 'Maldita energia esmeralda... não tive escolha! Despertei os modelos 17 e 18... e a cápsula do 16 ainda vibra no laboratório!' },
      { type: 'effect', kind: 'aura_burst', x: 16.4, y: 9.2, color: '#38bdf8', duration: 0.55 },
      { type: 'dialogue', speaker: 'Androide 17', character: 'android_17', expression: 'smiling', text: 'Velho imprudente... você nos acordou só para apanhar? Fiquem tranquilos, o 18 e o 16 ainda estão avaliando o terreno.' },
      { type: 'move', actor: 'cs_a20_r', x: 22, y: 8.4, duration: 0.65, dir: 'right' },
      { type: 'remove', actor: 'cs_a20_r' },
      { type: 'dialogue', speaker: 'Androide 17', character: 'android_17', expression: 'determined', text: 'Quanto a mim... aquela guerreira silenciosa ali chamou a minha atenção.' },
      { type: 'remove', actor: 'cs_a17_w' },
    ],
  },

  // =========================================================
  // D) HANA EM FORMA BASE VS ANDROIDE 17 (DEPOIS DE 19 & 20!)
  // =========================================================
  cs_arc3_14_android_17_challenge: {
    id: 'cs_arc3_14_android_17_challenge',
    title: 'O Desafio de Androide 17',
    onCompleteFlag: 'arc3_hana_vs_17_start',
    actions: [
      { type: 'teleport', mapId: 'south_plains_arc3', x: 12, y: 9, dir: 'right' },
      { type: 'setPlayable', hero: 'hana' },
      { type: 'music', track: 'battle' },
      { type: 'spawn', actor: 'cs_a17', character: 'android_17', x: 17, y: 9, dir: 'left', name: 'Androide 17' },
      { type: 'camera', x: 14.5, y: 9, zoom: 2.2, duration: 0.7 },
      { type: 'dialogue', speaker: 'Androide 17', character: 'android_17', expression: 'smiling', text: 'Interessante... não capto energia artificial em você. Uma Saiyajin selvagem? Vamos ver se aguenta meu ritmo!' },
      { type: 'dialogue', speaker: 'Hana', character: 'hana', expression: 'determined', text: '(Toma postura baixa, feral e firme. Nenhum recuo.)' },
      { type: 'remove', actor: 'cs_a17' },
      { type: 'startBoss', spawnId: 'boss_android_17_spar' },
    ],
  },

  cs_arc3_15_android_17_respect: {
    id: 'cs_arc3_15_android_17_respect',
    title: 'Empate de Titãs',
    onCompleteCutscene: 'cs_arc3_20_cell_announcement',
    actions: [
      { type: 'setPlayable', hero: 'liam' },
      { type: 'music', track: 'peace' },
      { type: 'spawn', actor: 'cs_a17_r', character: 'android_17', x: 17, y: 9, dir: 'left', name: 'Androide 17' },
      { type: 'camera', x: 15.5, y: 9, zoom: 2.3, duration: 0.5 },
      { type: 'emote', actor: 'cs_a17_r', emote: 'spark', duration: 0.7 },
      { type: 'dialogue', speaker: 'Androide 17', character: 'android_17', expression: 'smiling', text: 'Nada mal... em forma base você acompanhou minha velocidade inteira. 19 e 20 já caíram, mas algo bem pior está devorando cidades às escondidas.' },
      { type: 'dialogue', speaker: 'Hana', character: 'hana', expression: 'determined', text: 'Monstro... sombra... perigo.' },
      { type: 'move', actor: 'cs_a17_r', x: 20, y: 9, duration: 0.6, dir: 'right' },
      { type: 'dialogue', speaker: 'Androide 17', character: 'android_17', expression: 'neutral', text: 'Até o 16 sentiu essa assinatura biológica. Fiquem atentos... a verdadeira caçada vai começar.' },
      { type: 'remove', actor: 'cs_a17_r' },
    ],
  },

  // =========================================================
  // E) ANDROIDES 19 & 20 + ABEL DESPERTA LSSJ
  // =========================================================
  cs_arc3_16_androids_19_20_arrive: {
    id: 'cs_arc3_16_androids_19_20_arrive',
    title: 'A Ameaça de 19 e 20',
    onCompleteFlag: 'arc3_android19_start',
    actions: [
      { type: 'setFlag', flag: 'arc3_androids_started', value: true },
      { type: 'music', track: 'boss' },
      { type: 'tint', tint: 'storm', alpha: 0.28, duration: 0.7 },
      { type: 'spawn', actor: 'cs_a19', character: 'android_19', x: 16, y: 8, dir: 'left', name: 'Androide 19' },
      { type: 'spawn', actor: 'cs_a20', character: 'android_20', x: 18, y: 8, dir: 'left', name: 'Dr. Gero (20)' },
      { type: 'camera', x: 16.5, y: 8, zoom: 2.2, duration: 0.6 },
      { type: 'effect', kind: 'shake', duration: 0.35 },
      { type: 'dialogue', speaker: 'Dr. Gero', character: 'android_20', expression: 'angry', text: 'Absorvemos cada dado dos combates de Namekusei! Desta vez, a Terra cai!' },
      { type: 'dialogue', speaker: 'Abel', character: 'abel', expression: 'determined', useKeyPortrait: true, text: 'Liam, recua um pouco — deixa esses dois comigo!' },
      { type: 'setPlayable', hero: 'abel' },
      { type: 'remove', actor: 'cs_a19' },
      { type: 'remove', actor: 'cs_a20' },
      { type: 'startBoss', spawnId: 'boss_android_19' },
    ],
  },

  cs_arc3_17_abel_pushed_back: {
    id: 'cs_arc3_17_abel_pushed_back',
    title: 'A Energia Absorvida',
    onCompleteCutscene: 'cs_arc3_18_abel_lssj_awaken',
    actions: [
      { type: 'music', track: 'boss' },
      { type: 'spawn', actor: 'cs_a19_p', character: 'android_19', x: 16.2, y: 9, dir: 'left', name: 'Androide 19' },
      { type: 'spawn', actor: 'cs_hn_17', character: 'hana', x: 10.6, y: 10.2, dir: 'right', name: 'Hana' },
      { type: 'camera', x: 14.2, y: 9.2, zoom: 2.35, duration: 0.6 },
      { type: 'effect', kind: 'impact', x: 14, y: 9, color: '#f97316', duration: 0.45 },
      { type: 'effect', kind: 'shake', duration: 0.4 },
      { type: 'anim', actor: 'player', anim: 'hit', duration: 0.45 },
      { type: 'dialogue', speaker: 'Androide 19', character: 'android_19', expression: 'smiling', text: 'Seu Ki é um banquete delicioso, Saiyajin! Cada rajada só me deixa mais forte!' },
      { type: 'emote', actor: 'cs_hn_17', emote: '!', duration: 0.7 },
      { type: 'dialogue', speaker: 'Hana', character: 'hana', expression: 'worried', text: 'Abel... cuidado!' },
      { type: 'dialogue', speaker: 'Abel', character: 'abel', expression: 'injured', useKeyPortrait: true, text: 'Tsc... ele absorve Ki pelas mãos! E eu não vou deixar essas máquinas encostarem na minha família!' },
      { type: 'remove', actor: 'cs_a19_p' },
      { type: 'remove', actor: 'cs_hn_17' },
    ],
  },

  cs_arc3_18_abel_lssj_awaken: {
    id: 'cs_arc3_18_abel_lssj_awaken',
    title: 'Abel Desperta o Lendário Super Saiyajin!',
    onCompleteFlag: 'arc3_android20_start',
    actions: [
      { type: 'music', track: 'lssj' },
      { type: 'tint', tint: 'storm', alpha: 0.4, duration: 0.6 },
      { type: 'anim', actor: 'player', anim: 'charge', duration: 0.8 },
      { type: 'effect', kind: 'lssj_lightning', x: 13.5, y: 9, duration: 1.0 },
      { type: 'sky_cut', kind: 'lssj_aura_sky', duration: 2.5 },
      { type: 'unlockAbelLssj' },
      { type: 'effect', kind: 'aura_burst', x: 13.5, y: 9, color: '#86efac', duration: 0.7 },
      { type: 'dialogue', speaker: 'Abel', character: 'abel_lssj', expression: 'angry', useKeyPortrait: true, text: 'Vocês não vão tocar no meu irmão, na Bulma, na Yoru... nem na Hana!! Eu também carrego a lenda esmeralda!' },
      { type: 'dialogue', speaker: 'Dr. Gero', character: 'android_20', expression: 'shocked', text: 'Impossível!! Os níveis dele ultrapassaram todas as leituras!!' },
      { type: 'startBoss', spawnId: 'boss_android_20' },
    ],
  },

  // =========================================================
  // F) LIAM & ABEL — LSSJ PODER TOTAL
  // =========================================================
  cs_arc3_19_lssj_full_power: {
    id: 'cs_arc3_19_lssj_full_power',
    title: 'Lendário Super Saiyajin Poder Total',
    onCompleteFlag: 'arc3_lssj_fp_achieved',
    actions: [
      { type: 'setPlayable', hero: 'liam' },
      { type: 'unlockLssjFp' },
      { type: 'music', track: 'lssj' },
      { type: 'spawn', actor: 'cs_ab_19', character: 'abel_lssj', x: 14.5, y: 9.2, dir: 'left', name: 'Abel' },
      { type: 'camera', x: 13.2, y: 9, zoom: 2.35, duration: 0.6 },
      { type: 'effect', kind: 'aura_burst', x: 12, y: 9, color: '#86efac', duration: 0.8 },
      { type: 'anim', actor: 'player', anim: 'charge', duration: 0.7 },
      { type: 'dialogue', speaker: 'Liam', character: 'liam_lssj_fp', expression: 'determined', useKeyPortrait: true, text: 'Finalmente... a calma dentro da tempestade. Poder Total estabilizado!' },
      { type: 'dialogue', speaker: 'Abel', character: 'abel_lssj', expression: 'smiling', useKeyPortrait: true, text: 'E o meu estilo é mais explosivo! Seja lá o que vier agora, estaremos prontos.' },
      { type: 'remove', actor: 'cs_ab_19' },
    ],
  },

  // =========================================================
  // G) JOGOS DE CELL + TEMPEST BLAST 100%
  // =========================================================
  cs_arc3_20_cell_announcement: {
    id: 'cs_arc3_20_cell_announcement',
    title: 'A Transmissão de Cell',
    onCompleteCutscene: 'cs_arc3_19_lssj_full_power',
    actions: [
      { type: 'music', track: 'frieza' },
      { type: 'tint', tint: 'storm', alpha: 0.42, duration: 0.8 },
      { type: 'effect', kind: 'shake', duration: 0.5 },
      { type: 'dialogue', speaker: 'Narrador', expression: 'worried', text: 'Durante dias, cidades inteiras sumiram em silêncio. Uma sombra biomecânica caçou energia nas trevas — evoluindo da forma Imperfeita até a Semi-Perfeita... até finalmente alcançar a perfeição.' },
      { type: 'spawn', actor: 'cs_cell_an', character: 'cell_perfect', x: 16, y: 8, dir: 'down', name: 'Cell Perfeito' },
      { type: 'camera', x: 16, y: 8, zoom: 2.35, duration: 0.6 },
      { type: 'effect', kind: 'aura_burst', x: 16, y: 8, color: '#84cc16', duration: 0.7 },
      { type: 'dialogue', speaker: 'Cell Perfeito', character: 'cell_perfect', expression: 'smiling', text: 'Saudações, defensores da Terra. As células de Freeza, Cold, Goku e dos melhores guerreiros agora correm em mim. Em breve realizarei os Jogos de Cell!' },
      { type: 'dialogue', speaker: 'Cell Perfeito', character: 'cell_perfect', expression: 'angry', text: 'Mostrem-me o valor desta geração... ou observem o planeta desaparecer!' },
      { type: 'remove', actor: 'cs_cell_an' },
    ],
  },

  cs_arc3_21_cell_arena_entry: {
    id: 'cs_arc3_21_cell_arena_entry',
    title: 'A Arena dos Jogos de Cell',
    onCompleteFlag: 'arc3_cell_games_started',
    onCompleteCutscene: 'cs_arc3_22_cell_taunt',
    actions: [
      { type: 'music', track: 'boss' },
      { type: 'sky_cut', kind: 'cell_games_sky', duration: 2.6 },
      { type: 'prop', id: 'cp1', kind: 'cell_ring_pillar', x: 6, y: 3 },
      { type: 'prop', id: 'cp2', kind: 'cell_ring_pillar', x: 17, y: 3 },
      { type: 'spawn', actor: 'cs_gh_21', character: 'gohan', x: 10, y: 11.4, dir: 'up', name: 'Gohan' },
      { type: 'spawn', actor: 'cs_hn_21', character: 'hana', x: 12, y: 11.4, dir: 'up', name: 'Hana' },
      { type: 'camera', x: 12.5, y: 9.2, zoom: 2.0, duration: 0.8 },
      { type: 'dialogue', speaker: 'Gohan', character: 'gohan', expression: 'determined', text: 'O Ki dele é assustador... mas nós treinamos muito para estar aqui.' },
      { type: 'dialogue', speaker: 'Narrador', expression: 'worried', text: 'O vento sopra forte sobre a arena de pedra. Todos sabem que desta vez não haverá espaço para erros.' },
      { type: 'remove', actor: 'cs_gh_21' },
      { type: 'remove', actor: 'cs_hn_21' },
    ],
  },

  cs_arc3_22_cell_taunt: {
    id: 'cs_arc3_22_cell_taunt',
    title: 'Liam Contra a Perfeição',
    onCompleteCutscene: 'cs_arc3_23_cell_clash_begin',
    actions: [
      { type: 'spawn', actor: 'cs_cell_22', character: 'cell_perfect', x: 15, y: 8.5, dir: 'left', name: 'Cell Perfeito' },
      { type: 'camera', x: 14, y: 8.5, zoom: 2.3, duration: 0.55 },
      { type: 'emote', actor: 'cs_cell_22', emote: 'spark', duration: 0.7 },
      { type: 'dialogue', speaker: 'Cell Perfeito', character: 'cell_perfect', expression: 'smiling', text: 'Então você é o famoso Liam, o homem mais forte da Terra? Mostre-me essa energia esmeralda!' },
      { type: 'dialogue', speaker: 'Liam', character: 'liam_lssj_fp', expression: 'determined', useKeyPortrait: true, text: 'Eu luto por quem está atrás de mim. Você jamais entenderia esse tipo de força.' },
      { type: 'remove', actor: 'cs_cell_22' },
    ],
  },

  cs_arc3_23_cell_clash_begin: {
    id: 'cs_arc3_23_cell_clash_begin',
    title: 'Primeiro Round dos Jogos',
    onCompleteFlag: 'arc3_cell_round1_start',
    actions: [
      { type: 'music', track: 'boss' },
      { type: 'camera', x: 13.5, y: 8.5, zoom: 2.25, duration: 0.55 },
      { type: 'effect', kind: 'shake', duration: 0.45 },
      { type: 'effect', kind: 'aura_burst', x: 12.2, y: 8.5, color: '#86efac', duration: 0.5 },
      { type: 'effect', kind: 'aura_burst', x: 15.2, y: 8.5, color: '#84cc16', duration: 0.5 },
      { type: 'dialogue', speaker: 'Cell Perfeito', character: 'cell_perfect', expression: 'smiling', text: 'Sinta como até o chão treme quando dois poderes perfeitos respiram no mesmo ringue. A plateia inteira — e sua família ali atrás — está assistindo.' },
      { type: 'dialogue', speaker: 'Abel', character: 'abel', expression: 'determined', useKeyPortrait: true, text: 'Não cai na provocação dele, Liam! Ele quer testar sua fúria antes de mostrar tudo!' },
      { type: 'dialogue', speaker: 'Hana', character: 'hana', expression: 'determined', text: 'Liam... forte. Nós... aqui.' },
      { type: 'dialogue', speaker: 'Liam', character: 'liam_lssj_fp', expression: 'determined', useKeyPortrait: true, text: 'Eu ouvi vocês. Prepare-se, Cell — este ringue será o seu limite!' },
      { type: 'camera', x: 13.5, y: 8.5, reset: true, duration: 0.35 },
      { type: 'startBoss', spawnId: 'boss_cell_perfect' },
    ],
  },

  cs_arc3_24_tempest_100_cinematic: {
    id: 'cs_arc3_24_tempest_100_cinematic',
    title: 'TEMPEST BLAST 100%!',
    onCompleteCutscene: 'cs_arc3_25_cell_jr_attacks_hana',
    actions: [
      { type: 'music', track: 'lssj' },
      { type: 'unlockSkill', skillId: 'tempest_100' },
      { type: 'spawn', actor: 'cs_cell_24', character: 'cell_perfect', x: 17, y: 8.5, dir: 'left', name: 'Cell Perfeito' },
      { type: 'prop', id: 'tmp_orb', kind: 'tempest_orb', x: 11.6, y: 8.5, glow: true },
      { type: 'dialogue', speaker: 'Liam', character: 'liam_lssj_fp', expression: 'angry', useKeyPortrait: true, text: 'Vou colocar tudo nesta carga! Segure firme, Cell... TEMPEST BLAST... CEM POR CENTO!!' },
      { type: 'sky_cut', kind: 'tempest_blast_sky', duration: 3.0 },
      { type: 'effect', kind: 'beam', x: 11.6, y: 8.5, tx: 17, ty: 8.5, color: '#34d399', duration: 1.2 },
      { type: 'effect', kind: 'explosion', x: 17, y: 8.5, duration: 1.2 },
      { type: 'effect', kind: 'shake', duration: 1.0 },
      { type: 'prop', id: 'tmp_orb', kind: 'tempest_orb', x: 11.6, y: 8.5, remove: true },
      { type: 'anim', actor: 'cs_cell_24', anim: 'hit', duration: 0.9, holdPose: true },
      { type: 'dialogue', speaker: 'Cell Perfeito', character: 'cell_perfect', expression: 'shocked', text: 'Gah!! Esse ataque arrancou metade da minha energia!! Maldito!!' },
      { type: 'remove', actor: 'cs_cell_24' },
    ],
  },

  // =========================================================
  // H) CELL JR. FERE HANA → ABEL DESPERTA LSSJ 2!
  // =========================================================
  cs_arc3_25_cell_jr_attacks_hana: {
    id: 'cs_arc3_25_cell_jr_attacks_hana',
    title: 'O Ataque Cruel a Hana',
    onCompleteFlag: 'arc3_cell_jr_start',
    actions: [
      { type: 'music', track: 'frieza' },
      { type: 'tint', tint: 'crimson', alpha: 0.35, duration: 0.6 },
      { type: 'spawn', actor: 'cs_cjr', character: 'cell_jr', x: 14, y: 9.2, dir: 'left', name: 'Cell Jr.' },
      { type: 'spawn', actor: 'cs_hn_25', character: 'hana', x: 9.5, y: 9.6, dir: 'right', name: 'Hana' },
      { type: 'effect', kind: 'impact', x: 9.5, y: 9.6, color: '#38bdf8', duration: 0.6 },
      { type: 'anim', actor: 'cs_hn_25', anim: 'sleep', duration: 0.8, holdPose: true },
      { type: 'dialogue', speaker: 'Hana', character: 'hana', expression: 'injured', text: '...A-Abel...' },
      { type: 'dialogue', speaker: 'Abel', character: 'abel_lssj', expression: 'shocked', useKeyPortrait: true, text: 'HANAAA!! EU NÃO VOU PERDOAR ISSO!!' },
      { type: 'setPlayable', hero: 'abel' },
      { type: 'remove', actor: 'cs_cjr' },
      { type: 'remove', actor: 'cs_hn_25' },
      { type: 'startBoss', spawnId: 'boss_cell_jr' },
    ],
  },

  cs_arc3_26_abel_lssj2_awaken: {
    id: 'cs_arc3_26_abel_lssj2_awaken',
    title: 'Abel Desperta o LSSJ 2!',
    onCompleteCutscene: 'cs_arc3_27_farewell_bulma',
    actions: [
      { type: 'music', track: 'lssj' },
      { type: 'tint', tint: 'storm', alpha: 0.46, duration: 0.6 },
      { type: 'camera', x: 13, y: 9, zoom: 2.6, duration: 0.7 },
      { type: 'anim', actor: 'player', anim: 'charge', duration: 0.8 },
      { type: 'effect', kind: 'lssj_lightning', x: 13, y: 9, duration: 1.4 },
      { type: 'effect', kind: 'shake', duration: 0.55 },
      { type: 'unlockAbelLssj2' },
      { type: 'dialogue', speaker: 'Abel', character: 'abel_lssj2', expression: 'angry', useKeyPortrait: true, text: 'Raios... fúria... eu não vou deixar ninguém machucar a Hana! Eu sou o Lendário Super Saiyajin 2! Acabou para o Cell Jr.!' },
      { type: 'effect', kind: 'flash', color: '#fef08a', duration: 0.4 },
      { type: 'dialogue', speaker: 'Cell Perfeito', character: 'cell_perfect', expression: 'shocked', text: 'Impossível!! Mesmo ferido eu não vou perder... SE EU NÃO POSSO VENCER, VOU EXPLODIR JUNTO COM ESTE PLANETA!' },
      { type: 'dialogue', speaker: 'Narrador', expression: 'worried', text: 'Encurralado, Cell começa a inflar o próprio corpo ameaçando destruir toda a Terra! Resta apenas uma escolha impossível...' },
    ],
  },

  // =========================================================
  // I) AS 5 DESPEDIDAS INDIVIDUAIS E O SACRIFÍCIO DE LIAM
  // =========================================================
  cs_arc3_27_farewell_bulma: {
    id: 'cs_arc3_27_farewell_bulma',
    title: 'Despedida 1/5 — Bulma',
    onCompleteCutscene: 'cs_arc3_28_farewell_trunks',
    actions: [
      { type: 'setPlayable', hero: 'liam' },
      { type: 'music', track: 'aftermath' },
      { type: 'tint', tint: 'warm_indoor', alpha: 0.25, duration: 0.7 },
      { type: 'spawn', actor: 'cs_bl_f', character: 'bulma', x: 11.4, y: 9, dir: 'right', name: 'Bulma' },
      { type: 'camera', x: 12, y: 9, zoom: 2.7, duration: 0.8 },
      { type: 'emote', actor: 'cs_bl_f', emote: 'heart', duration: 0.9 },
      { type: 'dialogue', speaker: 'Bulma', character: 'bulma', expression: 'crying', useKeyPortrait: true, text: 'Liam... por favor, não faz isso! Eu não quero perder você!' },
      { type: 'dialogue', speaker: 'Liam', character: 'liam', expression: 'affectionate', useKeyPortrait: true, text: 'Obrigado por me fazer o homem mais feliz da Terra, Bulma. Eu te amo... e nunca vou sair do seu coração.' },
      { type: 'remove', actor: 'cs_bl_f' },
    ],
  },

  cs_arc3_28_farewell_trunks: {
    id: 'cs_arc3_28_farewell_trunks',
    title: 'Despedida 2/5 — Trunks',
    onCompleteCutscene: 'cs_arc3_29_farewell_yoru',
    actions: [
      { type: 'spawn', actor: 'cs_tr_f', character: 'trunks_kid', x: 11.4, y: 9.2, dir: 'right', name: 'Trunks' },
      { type: 'move', actor: 'cs_tr_f', x: 12.1, y: 9.2, duration: 0.45, dir: 'right' },
      { type: 'camera', x: 12, y: 9.1, zoom: 2.65, duration: 0.6 },
      { type: 'anim', actor: 'player', anim: 'kneel', duration: 0.5, holdPose: true },
      { type: 'emote', actor: 'cs_tr_f', emote: 'heart', duration: 0.8 },
      { type: 'dialogue', speaker: 'Trunks', character: 'trunks_kid', expression: 'crying', text: 'Papai... você vai voltar logo?' },
      { type: 'dialogue', speaker: 'Liam', character: 'liam', expression: 'smiling', useKeyPortrait: true, text: 'Cuida bem da sua mãe, filho. Seja forte, gentil e orgulhoso de quem você é. Eu sempre vou olhar por você lá de cima.' },
      { type: 'remove', actor: 'cs_tr_f' },
    ],
  },

  cs_arc3_29_farewell_yoru: {
    id: 'cs_arc3_29_farewell_yoru',
    title: 'Despedida 3/5 — Yoru',
    onCompleteCutscene: 'cs_arc3_30_farewell_abel',
    actions: [
      { type: 'spawn', actor: 'cs_yr_f', character: 'yoru', x: 11.4, y: 9, dir: 'right', name: 'Yoru' },
      { type: 'move', actor: 'cs_yr_f', x: 12.0, y: 9, duration: 0.5, dir: 'right' },
      { type: 'camera', x: 12, y: 9, zoom: 2.65, duration: 0.6 },
      { type: 'emote', actor: 'cs_yr_f', emote: 'heart', duration: 1.0 },
      { type: 'dialogue', speaker: 'Yoru', character: 'yoru', expression: 'crying', useKeyPortrait: true, text: 'Meu menino... minha estrela que caiu do céu... sempre soube que você nasceu para iluminar este mundo.' },
      { type: 'dialogue', speaker: 'Liam', character: 'liam', expression: 'emotional', useKeyPortrait: true, text: 'Você me salvou naquela noite fria, mãe. Hoje eu devolvo o seu amor salvando o mundo que você tanto ama.' },
      { type: 'effect', kind: 'fireflies', duration: 1.0, async: true },
      { type: 'remove', actor: 'cs_yr_f' },
    ],
  },

  cs_arc3_30_farewell_abel: {
    id: 'cs_arc3_30_farewell_abel',
    title: 'Despedida 4/5 — Abel',
    onCompleteCutscene: 'cs_arc3_31_farewell_gohan',
    actions: [
      { type: 'spawn', actor: 'cs_ab_f', character: 'abel_lssj2', x: 11.4, y: 9, dir: 'right', name: 'Abel' },
      { type: 'camera', x: 11.8, y: 9, zoom: 2.5, duration: 0.55 },
      { type: 'emote', actor: 'cs_ab_f', emote: 'dots', duration: 0.9 },
      { type: 'dialogue', speaker: 'Abel', character: 'abel', expression: 'crying', useKeyPortrait: true, text: 'Irmão... deixa que eu vou! Você tem uma família inteira esperando!' },
      { type: 'dialogue', speaker: 'Liam', character: 'liam', expression: 'smiling', useKeyPortrait: true, text: 'E você agora também tem, Abel. Cuida da Hana, da mãe, da Bulma e do Trunks. Agora você é o #1 da Terra.' },
      { type: 'remove', actor: 'cs_ab_f' },
    ],
  },

  cs_arc3_31_farewell_gohan: {
    id: 'cs_arc3_31_farewell_gohan',
    title: 'Despedida 5/5 — Gohan',
    onCompleteCutscene: 'cs_arc3_32_liam_sacrifice',
    actions: [
      { type: 'spawn', actor: 'cs_gh_f', character: 'gohan', x: 11.4, y: 9, dir: 'right', name: 'Gohan' },
      { type: 'camera', x: 11.8, y: 9, zoom: 2.5, duration: 0.55 },
      { type: 'emote', actor: 'cs_gh_f', emote: '!', duration: 0.8 },
      { type: 'dialogue', speaker: 'Gohan', character: 'gohan', expression: 'crying', text: 'Tio Liam... primeiro meu pai... e agora você?!' },
      { type: 'dialogue', speaker: 'Liam', character: 'liam', expression: 'smiling', useKeyPortrait: true, text: 'Você é o futuro, Gohan. Quando a escuridão voltar, mostre a ela a luz que o seu pai e eu acreditamos em você.' },
      { type: 'remove', actor: 'cs_gh_f' },
    ],
  },

  cs_arc3_32_liam_sacrifice: {
    id: 'cs_arc3_32_liam_sacrifice',
    title: 'O Sacrifício de Liam',
    onCompleteFlag: 'arc3_cell_super_start',
    actions: [
      { type: 'music', track: 'aftermath' },
      { type: 'sky_cut', kind: 'liam_sacrifice_sky', duration: 3.4 },
      { type: 'sfx', id: 'explosion' },
      { type: 'effect', kind: 'flash', color: '#fef9c3', duration: 1.0 },
      { type: 'dialogue', speaker: 'Narrador', expression: 'sad', text: 'Em um clarão dourado que corta o céu, Liam se teleporta com Cell e entrega a própria vida para salvar a Terra.' },
      { type: 'dialogue', speaker: 'Narrador', expression: 'shocked', text: 'Porém, das cinzas do espaço, um núcleo sobrevive... e Super Cell Perfeito retorna ainda mais terrível!' },
      { type: 'setPlayable', hero: 'abel' },
      { type: 'startBoss', spawnId: 'boss_cell_super' },
    ],
  },

  // =========================================================
  // J) BATALHA FINAL — KAMEHAMEHA TRIO
  // =========================================================
  cs_arc3_33_trio_kamehameha: {
    id: 'cs_arc3_33_trio_kamehameha',
    title: 'O Kamehameha Trio!',
    onCompleteCutscene: 'cs_arc3_34_epilogue_grief',
    actions: [
      { type: 'music', track: 'lssj' },
      { type: 'unlockSkill', skillId: 'trio_kamehameha' },
      { type: 'spawn', actor: 'cs_gh_t', character: 'gohan', x: 10.5, y: 8.2, dir: 'right', name: 'Gohan' },
      { type: 'spawn', actor: 'cs_hn_t', character: 'hana', x: 10.5, y: 10.2, dir: 'right', name: 'Hana' },
      { type: 'spawn', actor: 'cs_ab_t', character: 'abel_lssj2', x: 10.2, y: 9.2, dir: 'right', name: 'Abel' },
      { type: 'dialogue', speaker: 'Abel', character: 'abel_lssj2', expression: 'determined', useKeyPortrait: true, text: 'Pelo meu irmão Liam... pelo Goku... juntos, agora!' },
      { type: 'dialogue', speaker: 'Gohan', character: 'gohan', expression: 'determined', text: 'KAME... HAME...' },
      { type: 'dialogue', speaker: 'Hana', character: 'hana', expression: 'determined', text: 'HAAA!!' },
      { type: 'sky_cut', kind: 'trio_kamehameha_sky', duration: 3.4 },
      { type: 'effect', kind: 'beam', x: 10.5, y: 9.2, tx: 18, ty: 9.2, color: '#38bdf8', duration: 1.5 },
      { type: 'effect', kind: 'explosion', x: 18, y: 9.2, duration: 1.4 },
      { type: 'dialogue', speaker: 'Narrador', expression: 'happy', text: 'Os três poderes se fundem em uma onda celestial. Cell é finalmente vaporizado — e a Terra está salva!' },
      { type: 'remove', actor: 'cs_gh_t' },
      { type: 'remove', actor: 'cs_hn_t' },
      { type: 'remove', actor: 'cs_ab_t' },
    ],
  },

  // =========================================================
  // K) EPÍLOGO COMPLETO — O LEGADO DE LIAM
  // =========================================================
  cs_arc3_34_epilogue_grief: {
    id: 'cs_arc3_34_epilogue_grief',
    title: 'Epílogo · O Silêncio da Residência Briefs',
    onCompleteCutscene: 'cs_arc3_35_epilogue_resolve',
    actions: [
      { type: 'teleport', mapId: 'briefs_home', x: 12, y: 10, dir: 'up' },
      { type: 'music', track: 'epilogue' },
      { type: 'tint', tint: 'dusk', alpha: 0.22, duration: 0.8 },
      { type: 'camera', x: 12, y: 9.2, zoom: 2.25, duration: 0.8 },
      { type: 'effect', kind: 'season_petals', duration: 2.0, async: true },
      { type: 'dialogue', speaker: 'Bulma', character: 'bulma', expression: 'crying', useKeyPortrait: true, text: 'A casa ficou tão grande sem a risada dele... mas toda vez que olho para o Trunks, vejo o sorriso do Liam.' },
      { type: 'dialogue', speaker: 'Yoru', character: 'yoru', expression: 'sad', useKeyPortrait: true, text: 'Ele nunca deixou de ser aquela criança gentil da floresta. Meu filho partiu como um herói.' },
    ],
  },

  cs_arc3_35_epilogue_resolve: {
    id: 'cs_arc3_35_epilogue_resolve',
    title: 'Epílogo · O Futuro de Abel, Gohan e Hana',
    onCompleteCutscene: 'cs_arc3_36_final_legacy',
    actions: [
      { type: 'spawn', actor: 'cs_ab_35', character: 'abel', x: 12.6, y: 10.2, dir: 'right', name: 'Abel' },
      { type: 'spawn', actor: 'cs_hn_35', character: 'hana', x: 13.8, y: 10.2, dir: 'left', name: 'Hana' },
      { type: 'spawn', actor: 'cs_gh_35', character: 'gohan', x: 15.2, y: 10.2, dir: 'left', name: 'Gohan' },
      { type: 'camera', x: 14, y: 10, zoom: 2.3, duration: 0.6 },
      { type: 'effect', kind: 'light_burst', x: 14, y: 10, color: '#fef08a', duration: 0.6 },
      { type: 'dialogue', speaker: 'Abel', character: 'abel', expression: 'determined', useKeyPortrait: true, text: 'Enquanto eu respirar, ninguém vai ameaçar este planeta. E você, Gohan... continue crescendo.' },
      { type: 'dialogue', speaker: 'Gohan', character: 'gohan', expression: 'smiling', text: 'Pode deixar, tio Abel. Eu vou honrar o meu pai e o tio Liam!' },
      { type: 'emote', actor: 'cs_hn_35', emote: 'heart', duration: 0.9 },
      { type: 'dialogue', speaker: 'Hana', character: 'hana', expression: 'smiling', text: 'Abel. Casa. Sempre juntos.' },
      { type: 'remove', actor: 'cs_ab_35' },
      { type: 'remove', actor: 'cs_hn_35' },
      { type: 'remove', actor: 'cs_gh_35' },
    ],
  },

  cs_arc3_36_final_legacy: {
    id: 'cs_arc3_36_final_legacy',
    title: 'O Legado de Liam · Fim da Saga',
    onCompleteFlag: 'arc3_epilogue_done',
    actions: [
      { type: 'setFlag', flag: 'arc3_epilogue_started', value: true },
      { type: 'tint', tint: 'dawn', alpha: 0.2, duration: 0.8 },
      { type: 'effect', kind: 'season_petals', duration: 2.0, async: true },
      { type: 'sky_cut', kind: 'family_dawn_sky', duration: 3.4 },
      { type: 'dialogue', speaker: 'Bulma', character: 'bulma', expression: 'smiling', useKeyPortrait: true, text: 'Obrigada por tudo, Liam. Onde quer que esteja... nossa família nunca vai te esquecer.' },
      { type: 'dialogue', speaker: 'Narrador', expression: 'smiling', text: 'Sob o céu dourado, o legado de Goku e Liam permanece vivo em Bulma, Trunks, Yoru, Abel, Gohan e Hana. Uma nova geração desperta — pronta para proteger o amanhã.' },
      { type: 'setFlag', flag: 'arc3_epilogue_done', value: true },
      { type: 'ending' },
    ],
  },

  cs_side_arc3_hana_garden: {
    id: 'cs_side_arc3_hana_garden',
    title: 'Flores para Hana',
    onCompleteFlag: 'side_arc3_hana_garden_done',
    actions: [
      { type: 'spawn', actor: 'cs_hg_hana', character: 'hana', name: 'Hana', x: 17.5, y: 10.5, dir: 'left' },
      { type: 'spawn', actor: 'cs_hg_yoru', character: 'yoru', name: 'Yoru', x: 15, y: 10.5, dir: 'right' },
      { type: 'move', actor: 'cs_hg_yoru', x: 16.3, y: 10.5, duration: 0.6, dir: 'right' },
      { type: 'emote', actor: 'cs_hg_hana', emote: 'spark', duration: 0.7 },
      { type: 'dialogue', speaker: 'Yoru', character: 'yoru', expression: 'smiling', useKeyPortrait: true, text: 'Veja só, Hana. Quando regamos com cuidado, mesmo depois da tempestade tudo volta a florecer.' },
      { type: 'emote', actor: 'cs_hg_hana', emote: 'heart', duration: 0.75 },
      { type: 'dialogue', speaker: 'Hana', character: 'hana', expression: 'smiling', text: 'Flor... bonita. Casa... quente. Quero proteger!' },
      { type: 'dialogue', speaker: 'Yoru', character: 'yoru', expression: 'happy', useKeyPortrait: true, text: 'Você já faz parte da nossa família há muito tempo, querida.' },
      { type: 'remove', actor: 'cs_hg_hana' },
      { type: 'remove', actor: 'cs_hg_yoru' },
    ],
  },

  cs_side_arc3_abel_trunks: {
    id: 'cs_side_arc3_abel_trunks',
    title: 'A Lição do Tio Abel',
    onCompleteFlag: 'side_arc3_abel_trunks_done',
    actions: [
      { type: 'spawn', actor: 'cs_at_abel', character: 'abel', name: 'Abel', x: 14, y: 11, dir: 'left' },
      { type: 'spawn', actor: 'cs_at_trunks', character: 'trunks_kid', name: 'Trunks', x: 11.5, y: 11, dir: 'right' },
      { type: 'anim', actor: 'cs_at_trunks', anim: 'ready', duration: 0.6 },
      { type: 'move', actor: 'cs_at_trunks', x: 12.8, y: 11, duration: 0.5, dir: 'right' },
      { type: 'dialogue', speaker: 'Abel', character: 'abel', expression: 'smiling', useKeyPortrait: true, text: 'Boa base, Trunks! Lembre-se do que seu pai sempre diz: o golpe mais forte é aquele que protege quem você ama.' },
      { type: 'emote', actor: 'cs_at_trunks', emote: 'spark', duration: 0.7 },
      { type: 'dialogue', speaker: 'Trunks', character: 'trunks_kid', expression: 'happy', text: 'Pode deixar, tio Abel! Eu vou ficar fortão pra cuidar da mamãe e da Hana!' },
      { type: 'remove', actor: 'cs_at_abel' },
      { type: 'remove', actor: 'cs_at_trunks' },
    ],
  },

  cs_side_arc3_cell_10days: {
    id: 'cs_side_arc3_cell_10days',
    title: 'Dez Dias Antes da Tempestade',
    onCompleteFlag: 'side_arc3_cell_10days_done',
    actions: [
      { type: 'tint', tint: 'dawn', alpha: 0.16, duration: 0.6 },
      { type: 'effect', kind: 'season_petals', duration: 1.6, async: true },
      { type: 'spawn', actor: 'cs_10_bulma', character: 'bulma', name: 'Bulma', x: 10.5, y: 8.5, dir: 'right' },
      { type: 'spawn', actor: 'cs_10_yoru', character: 'yoru', name: 'Yoru', x: 13.5, y: 8.5, dir: 'left' },
      { type: 'spawn', actor: 'cs_10_abel', character: 'abel', name: 'Abel', x: 12, y: 10, dir: 'up' },
      { type: 'dialogue', speaker: 'Bulma', character: 'bulma', expression: 'smiling', useKeyPortrait: true, text: 'Mesmo com a arena de Cell lá fora, hoje é o nosso dia de paz. Nada de falar de radar ou batalha à mesa!' },
      { type: 'dialogue', speaker: 'Yoru', character: 'yoru', expression: 'affectionate', useKeyPortrait: true, text: 'O segredo de voltar sempre para casa é nunca esquecer o motivo pelo qual lutamos.' },
      { type: 'emote', actor: 'cs_10_abel', emote: 'heart', duration: 0.75 },
      { type: 'dialogue', speaker: 'Abel', character: 'abel', expression: 'determined', useKeyPortrait: true, text: 'Prometo... vou proteger esse sorriso de cada um de vocês.' },
      { type: 'tint', tint: 'none', alpha: 0, duration: 0.45 },
      { type: 'remove', actor: 'cs_10_bulma' },
      { type: 'remove', actor: 'cs_10_yoru' },
      { type: 'remove', actor: 'cs_10_abel' },
    ],
  },

  cs_side_arc3_bulma_scanner: {
    id: 'cs_side_arc3_bulma_scanner',
    title: 'Calibrando o Scanner de Androides',
    onCompleteFlag: 'side_arc3_bulma_scanner_done',
    actions: [
      { type: 'spawn', actor: 'cs_bs_bulma', character: 'bulma', name: 'Bulma', x: 10.6, y: 8.4, dir: 'right' },
      { type: 'camera', x: 11.4, y: 8.8, zoom: 2.3, duration: 0.55 },
      { type: 'emote', actor: 'cs_bs_bulma', emote: 'spark', duration: 0.65 },
      { type: 'dialogue', speaker: 'Bulma', character: 'bulma', expression: 'determined', useKeyPortrait: true, text: 'Como os Androides não emitem Ki natural, ajustei o radar para captar assinaturas térmicas e ondas magnéticas!' },
      { type: 'effect', kind: 'light_burst', x: 10.6, y: 8.4, color: '#38bdf8', duration: 0.5 },
      { type: 'dialogue', speaker: 'Bulma', character: 'bulma', expression: 'worried', useKeyPortrait: true, text: 'Duas leituras fracas acenderam ao sul e uma terceira assinatura biológica estranha está sumindo perto das cidades...' },
      { type: 'dialogue', speaker: 'Bulma', character: 'bulma', expression: 'smiling', useKeyPortrait: true, text: 'Fiquem atentos. Não vou deixar ninguém entrar nessa luta sem preparo!' },
      { type: 'remove', actor: 'cs_bs_bulma' },
    ],
  },

  cs_side_arc3_hana_trust_walk: {
    id: 'cs_side_arc3_hana_trust_walk',
    title: 'Caminhada Sob as Estrelas',
    onCompleteFlag: 'side_arc3_hana_trust_done',
    actions: [
      { type: 'tint', tint: 'night', alpha: 0.34, duration: 0.7 },
      { type: 'effect', kind: 'fireflies', duration: 1.6, async: true },
      { type: 'spawn', actor: 'cs_ht_abel', character: 'abel', name: 'Abel', x: 15.2, y: 11.2, dir: 'right' },
      { type: 'spawn', actor: 'cs_ht_hana', character: 'hana', name: 'Hana', x: 17.6, y: 11.2, dir: 'left' },
      { type: 'camera', x: 16.4, y: 11.2, zoom: 2.35, duration: 0.6 },
      { type: 'dialogue', speaker: 'Hana', character: 'hana', expression: 'neutral', text: 'Estrelas... lembram espaço. Mas aqui... vento quente. Não frio.' },
      { type: 'move', actor: 'cs_ht_abel', x: 16.2, y: 11.2, duration: 0.6, dir: 'right' },
      { type: 'dialogue', speaker: 'Abel', character: 'abel', expression: 'affectionate', useKeyPortrait: true, text: 'Durante muito tempo eu também olhava o céu sem saber qual lugar era meu. Agora eu sei — é aqui, protegendo vocês.' },
      { type: 'emote', actor: 'cs_ht_hana', emote: 'heart', duration: 0.9 },
      { type: 'dialogue', speaker: 'Hana', character: 'hana', expression: 'smiling', text: 'Abel... bom companheiro. Lutar... lado a lado.' },
      { type: 'tint', tint: 'none', alpha: 0, duration: 0.5 },
      { type: 'remove', actor: 'cs_ht_abel' },
      { type: 'remove', actor: 'cs_ht_hana' },
    ],
  },
};

export const ARC3_DIALOGUES: Record<string, (flags: Record<string, boolean>, counters: Record<string, number>, ctx?: DialogueContext) => DialogueLine[]> = {
  arc3_bulma_home: (flags, _counters, ctx) => {
    const hero = ctx?.playableCharacter ?? 'liam';
    const postSacrifice = Boolean(flags.arc3_epilogue_done || flags.arc3_cell_super_start);
    const text = postSacrifice
      ? 'Trunks pergunta todos os dias como o pai era forte... eu sempre digo que o coração dele era ainda maior.'
      : hero === 'abel'
        ? 'Obrigada por estar sempre por perto, Abel. Ver você e a Hana encontrando paz aqui alegra demais esta casa!'
        : hero === 'hana'
          ? 'Se quiser mais lámen ou descansar no jardim, Hana, esta casa também é sua!'
          : 'Cuide bem do nosso menino, Liam! O laboratório nunca foi tão alegre desde que você chegou.';
    return [
      {
        speaker: 'Bulma',
        character: 'bulma',
        expression: postSacrifice ? 'emotional' : 'smiling',
        useKeyPortrait: true,
        text,
        choices: [
          ...(!flags.side_arc3_bulma_scanner_done
            ? [{ label: 'Calibrar scanner de Androides', startCutscene: 'cs_side_arc3_bulma_scanner', affection: 1, bondKey: 'bulmaBond' as const }]
            : []),
          ...(!flags.side_arc3_cell_10days_done
            ? [{ label: 'Reunir a família na calmaria', startCutscene: 'cs_side_arc3_cell_10days', affection: 1, bondKey: 'bulmaBond' as const }]
            : []),
          { label: 'Até logo, Bulma!' },
        ],
      },
    ];
  },
  arc3_trunks_home: (flags) => [
    {
      speaker: 'Trunks',
      character: 'trunks_kid',
      expression: 'happy',
      text: flags.arc3_epilogue_done
        ? 'Quando eu crescer vou proteger a mamãe e ficar forte igual ao papai e ao tio Abel!'
        : 'Quando eu crescer vou ser mais forte que o papai, que o tio Abel e que todo mundo!',
    },
  ],
  arc3_yoru_home: (flags, _counters, ctx) => {
    const hero = ctx?.playableCharacter ?? 'liam';
    const postSacrifice = Boolean(flags.arc3_epilogue_done || flags.arc3_cell_super_start);
    const text = postSacrifice
      ? 'A mesa continua posta para todos nós. O sorriso do meu menino vive em cada um de vocês.'
      : hero === 'hana'
        ? 'Coma devagar, Hana querida. Sempre há um prato quentinho esperando por você.'
        : hero === 'abel'
          ? 'Que orgulho ver você cuidando de todos com tanta paciência, Abel.'
          : 'Preparei uma mesa farta para todos. Não existe nada mais valioso que ver minha família reunida.';
    return [
      {
        speaker: 'Yoru',
        character: 'yoru',
        expression: postSacrifice ? 'sad' : 'affectionate',
        useKeyPortrait: true,
        text,
        choices: [
          ...(flags.arc4_started && !flags.s_a4_yoru_tea_done
            ? [{ label: 'Tomar chá de bambu e recordar o vale (Opcional)', setFlag: 's_a4_yoru_tea_done', affection: 1, bondKey: 'yoruBond' as const }]
            : []),
          { label: 'Obrigado por tudo, mãe.' },
        ],
      },
    ];
  },
  arc3_abel_home: (flags, _counters, ctx) => {
    const hero = ctx?.playableCharacter ?? 'liam';
    return [
      {
        speaker: 'Abel',
        character: 'abel',
        expression: 'determined',
        useKeyPortrait: true,
        text: hero === 'hana'
          ? 'Está se acostumando com a casa, Hana? Sempre que quiser treinar ou apenas caminhar no jardim, me chame.'
          : flags.arc3_hana_rescued
            ? 'Hana está evoluindo incrivelmente rápido. Ela merece conhecer o lado bom deste mundo.'
            : 'Estou pronto se qualquer nova ameaça surgir nas Planícies do Sul.',
        choices: [
          ...(!flags.side_arc3_abel_trunks_done
            ? [{ label: 'Acompanhar o treino com Trunks', startCutscene: 'cs_side_arc3_abel_trunks', affection: 1, bondKey: 'abelBond' as const }]
            : []),
          { label: 'Seguir em frente.' },
        ],
      },
    ];
  },
  arc3_hana_home: (flags) => [
    {
      speaker: 'Hana',
      character: 'hana',
      expression: 'smiling',
      text: flags.arc3_epilogue_done
        ? 'Abel. Casa. Sempre juntos.'
        : flags.arc3_hana_lessons_done
          ? 'Abel... amigo. Lámen... muito bom!'
          : '(Observa você com atenção silenciosa, segurando uma flor cuidadosamente.)',
      choices: [
        ...(!flags.side_arc3_hana_garden_done
          ? [{ label: 'Cuidar das flores com Hana', startCutscene: 'cs_side_arc3_hana_garden' }]
          : []),
        ...(!flags.side_arc3_hana_trust_done && flags.arc3_hana_lessons_done
          ? [{ label: 'Caminhar sob as estrelas com Abel e Hana', startCutscene: 'cs_side_arc3_hana_trust_walk', affection: 1, bondKey: 'abelBond' as const }]
          : []),
        ...(flags.arc4_started && !flags.arc4_hana_dead && !flags.s_a4_hana_garden_done
          ? [{ label: 'Cuidar das flores para o amanhã (Opcional)', setFlag: 's_a4_hana_garden_done', affection: 1, bondKey: 'abelBond' as const }]
          : []),
        { label: 'Sorrir para Hana.' },
      ],
    },
  ],
  arc3_future_trunks: () => [
    {
      speaker: 'Trunks do Futuro',
      character: 'trunks_future',
      expression: 'determined',
      text: 'Aquele futuro que conheço não precisa se repetir aqui. Protejam Hana e fiquem prontos para os Androides.',
    },
  ],
  arc3_hana_plains: () => [
    {
      speaker: 'Hana',
      character: 'hana',
      expression: 'determined',
      text: '(Bate os punhos de leve com confiança. Ela quer lutar para proteger seu novo lar.)',
    },
  ],
  arc3_gohan_cg: (flags, _counters, ctx) => {
    const hero = ctx?.playableCharacter ?? 'liam';
    const postSacrifice = Boolean(flags.arc3_epilogue_done || flags.arc3_cell_super_start);
    const text = postSacrifice || hero === 'abel'
      ? 'Eu estou pronto para lutar ao lado de você e da Hana, tio Abel! Pelo meu pai e pelo tio Liam!'
      : hero === 'hana'
        ? 'Vamos proteger todo mundo juntos, Hana!'
        : 'Eu estou pronto para lutar ao lado de vocês, tio Abel e tio Liam!';
    return [
      {
        speaker: 'Gohan',
        character: 'gohan',
        expression: 'determined',
        text,
      },
    ];
  },
  arc3_hana_cg: () => [
    {
      speaker: 'Hana',
      character: 'hana',
      expression: 'determined',
      text: 'Cell... não passa!',
    },
  ],
};
