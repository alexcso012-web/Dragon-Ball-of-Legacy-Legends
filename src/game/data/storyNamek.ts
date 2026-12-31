import type { CutsceneDef, DialogueContext, DialogueLine } from '../types';

/**
 * Definitive Story Expansion:
 * - Complete cinematic remake of Liam's death (`cs_final_rebirth`)
 * - Aftermath & King Kai Training (10 animated cutscenes)
 * - Namek Saga AU with Abel, Piccolo, Bulma, Goku, Vegeta, Ginyu Force & Frieza (28 animated cutscenes)
 * - Epilogue on Earth (5 animated cutscenes)
 * Total: 43 brand-new animated cutscenes + 1 remade death cutscene = 44 cinematic sequences.
 */
export const NAMEK_CUTSCENES: Record<string, CutsceneDef> = {
  // ── COMPLETE CINEMATIC REMAKE: LIAM'S DEATH ──────────────────────────────
  cs_final_rebirth: {
    id: 'cs_final_rebirth',
    title: 'O Último Amanhecer de Liam',
    onCompleteFlag: 'arc5_done',
    onCompleteCutscene: 'cs_aftermath_battlefield',
    actions: [
      { type: 'music', track: 'rebirth' },
      { type: 'tint', tint: 'crimson', alpha: 0.24, duration: 0.8 },
      { type: 'banner', title: 'O PREÇO DA PROTEÇÃO', subtitle: '「再生」', duration: 2.8 },
      { type: 'spawn', actor: 'cs_veg', character: 'vegeta', x: 18, y: 10, dir: 'left', name: 'Vegeta' },
      { type: 'spawn', actor: 'cs_abel', character: 'abel', x: 11, y: 13, dir: 'up', name: 'Abel' },
      { type: 'spawn', actor: 'cs_bulma', character: 'bulma', x: 16, y: 14, dir: 'left', name: 'Bulma' },
      { type: 'spawn', actor: 'cs_gohan', character: 'gohan', x: 19, y: 13, dir: 'left', name: 'Gohan' },
      { type: 'spawn', actor: 'cs_kuririn', character: 'kuririn', x: 9, y: 12, dir: 'right', name: 'Kuririn' },
      { type: 'spawn', actor: 'cs_piccolo', character: 'piccolo', x: 12, y: 15, dir: 'up', name: 'Piccolo' },
      { type: 'camera', x: 15, y: 10, zoom: 2.4, duration: 0.9 },
      { type: 'anim', actor: 'cs_veg', anim: 'kneel', duration: 0.7, async: true },
      { type: 'effect', kind: 'smoke', x: 18, y: 10, color: '#94a3b8', duration: 0.8, async: true },
      { type: 'dialogue', speaker: 'Vegeta', character: 'vegeta', expression: 'injured', useKeyPortrait: true, text: 'Impossível... um classe baixa despedaçou meu Oozaru... acabe logo comigo!' },
      { type: 'move', actor: 'player', x: 16, y: 10, duration: 1.0, dir: 'right' },
      { type: 'anim', actor: 'player', anim: 'tired', duration: 0.8 },
      { type: 'dialogue', speaker: 'Liam', character: 'liam', expression: 'injured', useKeyPortrait: true, text: 'Não... vá para a sua cápsula, Vegeta. Talvez um dia entenda o que Yoru me ensinou.' },
      { type: 'emote', actor: 'cs_veg', emote: '!', duration: 0.8 },
      { type: 'dialogue', speaker: 'Vegeta', character: 'vegeta', expression: 'shocked', useKeyPortrait: true, text: '...Tolo. Um dia vou cobrar essa dívida.' },
      { type: 'prop', id: 'veg_pod', kind: 'saiyan_pod', x: 22, y: 8 },
      { type: 'fly_move', actor: 'cs_veg', x: 22, y: 8, duration: 1.0, dir: 'right' },
      { type: 'effect', kind: 'light_burst', x: 22, y: 8, color: '#f8fafc', duration: 0.6 },
      { type: 'remove', actor: 'cs_veg' },
      { type: 'prop', id: 'veg_pod', kind: 'saiyan_pod', x: 22, y: 8, remove: true },
      // Silence falls — the recoil hits Liam
      { type: 'tint', tint: 'dusk', alpha: 0.34, duration: 1.2 },
      { type: 'camera', x: 15, y: 11, zoom: 2.8, duration: 1.1 },
      { type: 'wait', duration: 0.9 },
      { type: 'effect', kind: 'shake', duration: 0.45, async: true },
      { type: 'anim', actor: 'player', anim: 'hit', duration: 0.5 },
      { type: 'emote', actor: 'player', emote: 'sweat', duration: 1.0 },
      { type: 'anim', actor: 'player', anim: 'kneel', duration: 1.2 },
      { type: 'effect', kind: 'smoke', x: 16, y: 10, color: '#4ade80', duration: 0.9, async: true },
      { type: 'dialogue', speaker: 'Liam', character: 'liam', expression: 'injured', useKeyPortrait: true, text: 'Argh... o recuo da Tempest Blast... a Ikari Form queimou tudo o que me restava...' },
      { type: 'emote', actor: 'cs_abel', emote: '!', duration: 0.7 },
      { type: 'move', actor: 'cs_abel', x: 14, y: 10, duration: 0.6, dir: 'right', run: true, async: true },
      { type: 'move', actor: 'cs_bulma', x: 17, y: 11, duration: 0.7, dir: 'left', run: true, async: true },
      { type: 'move', actor: 'cs_gohan', x: 18, y: 12, duration: 0.8, dir: 'left', run: true, async: true },
      { type: 'move', actor: 'cs_kuririn', x: 13, y: 11, duration: 0.8, dir: 'right', run: true },
      { type: 'move', actor: 'cs_piccolo', x: 14, y: 13, duration: 0.9, dir: 'up' },
      { type: 'anim', actor: 'cs_abel', anim: 'kneel', duration: 0.8, async: true },
      { type: 'anim', actor: 'cs_bulma', anim: 'kneel', duration: 0.8 },
      { type: 'dialogue', speaker: 'Abel', character: 'abel', expression: 'crying', useKeyPortrait: true, text: 'Liam! Não! Seu peito mal está subindo! Segure firme, irmão — por favor!' },
      { type: 'dialogue', speaker: 'Gohan', character: 'gohan', expression: 'crying', text: 'Kuririn, as Sementes dos Deuses! Cadê?!' },
      { type: 'anim', actor: 'cs_kuririn', anim: 'scared', duration: 0.7 },
      { type: 'dialogue', speaker: 'Kuririn', character: 'kuririn', expression: 'worried', text: 'Acabaram... não sobrou nenhuma! Liam, aguenta mais um pouco!' },
      { type: 'dialogue', speaker: 'Piccolo', character: 'piccolo', expression: 'sad', text: '...O Ki dele está se desfazendo como brasa ao vento. Ele deu tudo para nos salvar.' },
      { type: 'camera', x: 16, y: 10.5, zoom: 3.1, duration: 1.2 },
      { type: 'tint', tint: 'dawn', alpha: 0.28, duration: 1.4 },
      { type: 'dialogue', speaker: 'Bulma', character: 'bulma', expression: 'crying', useKeyPortrait: true, text: 'Olha pra mim, seu idiota! Você prometeu voltar pra jantar comigo! Você não pode me deixar aqui!' },
      { type: 'anim', actor: 'player', anim: 'smile', duration: 1.0 },
      { type: 'dialogue', speaker: 'Liam', character: 'liam', expression: 'smiling', useKeyPortrait: true, text: 'Bulma... eu sempre cumpri minhas promessas, não é? Mas hoje... todo mundo saiu vivo.' },
      { type: 'dialogue', speaker: 'Liam', character: 'liam', expression: 'emotional', useKeyPortrait: true, text: 'Abel... cuida deles por mim. Você é meu irmão. Eu sempre acreditei em você.' },
      { type: 'emote', actor: 'cs_abel', emote: 'dots', duration: 1.2 },
      { type: 'dialogue', speaker: 'Liam', character: 'liam', expression: 'smiling', useKeyPortrait: true, text: 'Diga à mamãe... que eu escolhi a Terra... e fui muito feliz.' },
      { type: 'wait', duration: 1.1 },
      { type: 'anim', actor: 'player', anim: 'sleep', duration: 1.5 },
      { type: 'effect', kind: 'fireflies', duration: 1.8, async: true },
      { type: 'sky_cut', kind: 'sunset_memorial', duration: 3.0 },
      { type: 'dialogue', speaker: 'Narrador', expression: 'sad', text: 'Sob a luz silenciosa da alvorada, Liam fecha os olhos sorrindo. A Terra foi salva — mas o coração dos Guerreiros Z se parte.' },
      { type: 'fade', to: 1, color: '#090d16', duration: 1.2 },
      { type: 'remove', actor: 'cs_abel' },
      { type: 'remove', actor: 'cs_bulma' },
      { type: 'remove', actor: 'cs_gohan' },
      { type: 'remove', actor: 'cs_kuririn' },
      { type: 'remove', actor: 'cs_piccolo' },
      { type: 'camera', x: 15, y: 11, reset: true, duration: 0.3 },
    ],
  },

  // ── AFTERMATH & KING KAI TRAINING (10 SCENES) ────────────────────────────
  cs_aftermath_battlefield: {
    id: 'cs_aftermath_battlefield',
    title: 'O Silêncio Depois da Batalha',
    onCompleteFlag: 'aftermath_started',
    onCompleteCutscene: 'cs_aftermath_abel_grief',
    actions: [
      { type: 'setPlayable', hero: 'abel' },
      { type: 'music', track: 'aftermath' },
      { type: 'tint', tint: 'dusk', alpha: 0.3, duration: 0.8 },
      { type: 'prop', id: 'mem_jacket', kind: 'liam_jacket', x: 16, y: 10 },
      { type: 'prop', id: 'mem_stone', kind: 'memorial_stone', x: 16, y: 9 },
      { type: 'spawn', actor: 'cs_pic', character: 'piccolo', x: 12, y: 12, dir: 'right', name: 'Piccolo' },
      { type: 'spawn', actor: 'cs_kur', character: 'kuririn', x: 18, y: 12, dir: 'left', name: 'Kuririn' },
      { type: 'spawn', actor: 'cs_goh', character: 'gohan', x: 19, y: 11, dir: 'left', name: 'Gohan' },
      { type: 'fade', to: 0, duration: 1.1 },
      { type: 'camera', x: 16, y: 10, zoom: 2.3, duration: 1.0 },
      { type: 'move', actor: 'player', x: 15, y: 10, duration: 1.2, dir: 'up' },
      { type: 'anim', actor: 'player', anim: 'kneel', duration: 0.9 },
      { type: 'dialogue', speaker: 'Abel', character: 'abel', expression: 'sad', useKeyPortrait: true, text: 'Ontem eu queria superá-lo a qualquer custo. Hoje... eu daria tudo para lutar mais uma vez ao lado dele.' },
      { type: 'move', actor: 'cs_pic', x: 13.5, y: 10.5, duration: 1.0, dir: 'right' },
      { type: 'dialogue', speaker: 'Piccolo', character: 'piccolo', expression: 'neutral', text: 'A culpa não o trará de volta, Saiyajin. Mas a sua determinação pode honrar o que ele protegeu.' },
      { type: 'effect', kind: 'season_leaves', duration: 1.2, async: true },
      { type: 'wait', duration: 0.8 },
    ],
  },

  cs_aftermath_abel_grief: {
    id: 'cs_aftermath_abel_grief',
    title: 'A Promessa de Abel',
    onCompleteCutscene: 'cs_aftermath_bulma_grief',
    actions: [
      { type: 'camera', x: 15, y: 10, zoom: 2.6, duration: 0.8 },
      { type: 'anim', actor: 'player', anim: 'stand', duration: 0.5 },
      { type: 'anim', actor: 'player', anim: 'charge', duration: 0.9 },
      { type: 'effect', kind: 'aura_burst', x: 15, y: 10, color: '#c084fc', duration: 0.7 },
      { type: 'dialogue', speaker: 'Abel', character: 'abel', expression: 'determined', useKeyPortrait: true, text: 'Eu nunca mais vou fugir ou me esconder atrás do orgulho. Enquanto você não volta, Liam... eu protejo a Terra.' },
      { type: 'emote', actor: 'cs_goh', emote: 'spark', duration: 0.8 },
      { type: 'move', actor: 'cs_goh', x: 17, y: 11, duration: 0.8, dir: 'left' },
      { type: 'dialogue', speaker: 'Gohan', character: 'gohan', expression: 'determined', text: 'Você não vai lutar sozinho, Abel! Nós somos um time agora!' },
    ],
  },

  cs_aftermath_bulma_grief: {
    id: 'cs_aftermath_bulma_grief',
    title: 'Lágrimas da Corporação Cápsula',
    onCompleteCutscene: 'cs_aftermath_silence',
    actions: [
      { type: 'spawn', actor: 'cs_bul', character: 'bulma', x: 16, y: 14, dir: 'up', name: 'Bulma' },
      { type: 'move', actor: 'cs_bul', x: 16, y: 11, duration: 1.3, dir: 'up' },
      { type: 'camera', x: 16, y: 10.5, zoom: 2.5, duration: 0.8 },
      { type: 'anim', actor: 'cs_bul', anim: 'kneel', duration: 0.7 },
      { type: 'dialogue', speaker: 'Bulma', character: 'bulma', expression: 'crying', useKeyPortrait: true, text: 'Ele sempre chegava sorrindo quando eu achava que tudo ia dar errado... eu ainda não consigo acreditar.' },
      { type: 'wait', duration: 0.8 },
      { type: 'anim', actor: 'cs_bul', anim: 'stand', duration: 0.5 },
      { type: 'face', actor: 'cs_bul', dir: 'left' },
      { type: 'dialogue', speaker: 'Bulma', character: 'bulma', expression: 'determined', useKeyPortrait: true, text: '...Mas eu sou Bulma Briefs. Se existem Esferas do Dragão em algum lugar deste universo, eu vou levar vocês até elas.' },
      { type: 'emote', actor: 'cs_kur', emote: '!', duration: 0.7 },
      { type: 'dialogue', speaker: 'Kuririn', character: 'kuririn', expression: 'happy', text: 'Espera... as Esferas de Namekusei! O planeta natal do Piccolo!' },
    ],
  },

  cs_aftermath_silence: {
    id: 'cs_aftermath_silence',
    title: 'Minuto de Silêncio',
    onCompleteCutscene: 'cs_aftermath_prep',
    actions: [
      { type: 'music', track: 'rebirth' },
      { type: 'tint', tint: 'night', alpha: 0.44, duration: 1.2 },
      { type: 'effect', kind: 'fireflies', duration: 2.0, async: true },
      { type: 'camera', x: 16, y: 10, zoom: 1.9, duration: 1.2 },
      { type: 'anim', actor: 'player', anim: 'bow', duration: 1.0, async: true },
      { type: 'anim', actor: 'cs_pic', anim: 'bow', duration: 1.0, async: true },
      { type: 'anim', actor: 'cs_kur', anim: 'bow', duration: 1.0, async: true },
      { type: 'anim', actor: 'cs_goh', anim: 'bow', duration: 1.0, async: true },
      { type: 'anim', actor: 'cs_bul', anim: 'bow', duration: 1.0 },
      { type: 'wait', duration: 1.0 },
      { type: 'dialogue', speaker: 'Gohan', character: 'gohan', expression: 'crying', text: 'Liam... ele nunca soltou a minha mão quando eu tive medo. Mesmo antes de cair, ele sorriu para me proteger.' },
      { type: 'dialogue', speaker: 'Kuririn', character: 'kuririn', expression: 'sad', text: 'Ele lutou como um herói de verdade. E não vamos deixar que o sacrifício dele tenha sido em vão.' },
      { type: 'dialogue', speaker: 'Bulma', character: 'bulma', expression: 'sad', useKeyPortrait: true, text: 'Eu não vou esquecer você, Liam. Nenhum de nós vai...' },
      { type: 'wait', duration: 0.7 },
      { type: 'dialogue', speaker: 'Piccolo', character: 'piccolo', expression: 'determined', text: 'Vamos à Plataforma Celeste. Kami-Sama sentiu um eco distante nas estrelas — ainda há esperança se chegarmos a Namekusei.' },
      { type: 'fade', to: 1, duration: 0.8 },
      { type: 'remove', actor: 'cs_pic' },
      { type: 'remove', actor: 'cs_kur' },
      { type: 'remove', actor: 'cs_goh' },
      { type: 'remove', actor: 'cs_bul' },
      { type: 'prop', id: 'mem_jacket', kind: 'liam_jacket', x: 16, y: 10, remove: true },
      { type: 'prop', id: 'mem_stone', kind: 'memorial_stone', x: 16, y: 9, remove: true },
    ],
  },

  cs_aftermath_prep: {
    id: 'cs_aftermath_prep',
    title: 'Subida à Plataforma Celeste',
    onCompleteFlag: 'aftermath_prep_done',
    actions: [
      { type: 'teleport', mapId: 'kame_lookout', x: 11, y: 13, dir: 'up' },
      { type: 'music', track: 'aftermath' },
      { type: 'tint', tint: 'dawn', alpha: 0.16, duration: 0.9 },
      { type: 'fade', to: 0, duration: 0.9 },
      { type: 'camera', x: 11, y: 8, zoom: 2.0, duration: 1.0 },
      { type: 'fly_move', actor: 'player', x: 11, y: 9, duration: 0.9, dir: 'up' },
      { type: 'dialogue', speaker: 'Abel', character: 'abel', expression: 'determined', useKeyPortrait: true, text: 'A Plataforma Celeste... sinto uma presença antiga aqui. Vamos falar com Kami-Sama.' },
      { type: 'camera', x: 11, y: 9, reset: true, duration: 0.5 },
    ],
  },

  cs_kami_warning: {
    id: 'cs_kami_warning',
    title: 'O Aviso de Kami-Sama',
    onCompleteFlag: 'kami_warning_seen',
    onCompleteCutscene: 'cs_aftermath_wish_plan',
    actions: [
      { type: 'music', track: 'aftermath' },
      { type: 'tint', tint: 'dawn', alpha: 0.2, duration: 0.8 },
      { type: 'camera', x: 11, y: 6, zoom: 2.4, duration: 0.9 },
      { type: 'move', actor: 'player', x: 11, y: 7, duration: 0.7, dir: 'up' },
      { type: 'emote', actor: 'kami_kl', emote: '!', duration: 0.7 },
      { type: 'dialogue', speaker: 'Kami-Sama', character: 'kami', expression: 'worried', text: 'Guerreiros da Terra... uma tempestade sombria se aproxima de Namekusei. O tirano Freeza já está lá.' },
      { type: 'move', actor: 'piccolo_kl', x: 13, y: 7, duration: 0.7, dir: 'up', async: true },
      { type: 'move', actor: 'bulma_kl', x: 9, y: 7, duration: 0.8, dir: 'up' },
      { type: 'dialogue', speaker: 'Piccolo', character: 'piccolo', expression: 'angry', text: 'Freeza?! Meu planeta natal não vai cair sem luta!' },
      { type: 'dialogue', speaker: 'Kami-Sama', character: 'kami', expression: 'neutral', text: 'As Esferas de Namekusei são ainda mais poderosas que as da Terra. Se reunirem todas, poderão trazer Liam de volta.' },
      { type: 'effect', kind: 'light_burst', x: 11, y: 5, color: '#fde047', duration: 0.6 },
    ],
  },

  cs_aftermath_wish_plan: {
    id: 'cs_aftermath_wish_plan',
    title: 'O Plano de Resgate',
    onCompleteCutscene: 'cs_snake_way_start',
    actions: [
      { type: 'camera', x: 11, y: 8, zoom: 2.1, duration: 0.8 },
      { type: 'move', actor: 'bulma_kl', x: 10.5, y: 8.2, duration: 0.6, dir: 'right', async: true },
      { type: 'move', actor: 'player', x: 11.8, y: 8.2, duration: 0.6, dir: 'left' },
      { type: 'emote', actor: 'bulma_kl', emote: 'spark', duration: 0.8 },
      { type: 'dialogue', speaker: 'Bulma', character: 'bulma', expression: 'determined', useKeyPortrait: true, text: 'Eu já deixei a Nave Cápsula pronta. Partimos assim que vocês estiverem prontos!' },
      { type: 'emote', actor: 'player', emote: 'dots', duration: 0.8 },
      { type: 'dialogue', speaker: 'Abel', character: 'abel', expression: 'determined', useKeyPortrait: true, text: 'Enquanto isso... espero que o Liam esteja bem onde quer que esteja. Nós vamos trazê-lo de volta.' },
      { type: 'fade', to: 1, color: '#fef08a', duration: 1.0 },
      { type: 'sky_cut', kind: 'otherworld_snake_way', duration: 2.6 },
    ],
  },

  cs_snake_way_start: {
    id: 'cs_snake_way_start',
    title: 'O Caminho da Serpente',
    onCompleteFlag: 'snake_way_started',
    actions: [
      { type: 'setPlayable', hero: 'liam' },
      { type: 'teleport', mapId: 'snake_way_map', x: 3, y: 8, dir: 'right' },
      { type: 'music', track: 'king_kai' },
      { type: 'tint', tint: 'otherworld', alpha: 0.22, duration: 0.7 },
      { type: 'fade', to: 0, duration: 0.8 },
      { type: 'banner', title: 'CAMINHO DA SERPENTE', subtitle: 'Outro Mundo · A Travessia', duration: 2.6 },
      { type: 'dialogue', speaker: 'Liam', character: 'liam', expression: 'shocked', useKeyPortrait: true, text: 'Então este é o Caminho da Serpente... nuvens infinitas abaixo de mim! Não posso parar — preciso chegar ao Senhor Kaioh!' },
      { type: 'dialogue', speaker: 'Liam', character: 'liam', expression: 'determined', useKeyPortrait: true, text: 'Vou superar os guardiões desta estrada e provar que mereço treinar no Outro Mundo.' },
      { type: 'camera', x: 8, y: 8, reset: true, duration: 0.45 },
    ],
  },

  cs_side_namek_elders_lore: {
    id: 'cs_side_namek_elders_lore',
    title: 'As Árvores Ajisa e a Memória de Namek',
    onCompleteFlag: 'side_namek_elders_done',
    actions: [
      { type: 'tint', tint: 'dawn', alpha: 0.18, duration: 0.6 },
      { type: 'spawn', actor: 'cs_ml_moori', character: 'moori', x: 12.2, y: 5.2, dir: 'down', name: 'Ancião Moori' },
      { type: 'spawn', actor: 'cs_ml_dende', character: 'dende', x: 14.4, y: 5.4, dir: 'left', name: 'Dende' },
      { type: 'camera', x: 13.2, y: 5.8, zoom: 2.25, duration: 0.6 },
      { type: 'dialogue', speaker: 'Ancião Moori', character: 'moori', expression: 'neutral', text: 'Antes de Freeza, nossa geração passou séculos replantando árvores ajisa depois de uma tempestade cósmica.' },
      { type: 'dialogue', speaker: 'Dende', character: 'dende', expression: 'happy', text: 'Cada árvore guarda o canto do vento de Namekusei. Quando vencermos, queremos mostrar a paz deste céu aos seus amigos!' },
      { type: 'dialogue', speaker: 'Ancião Moori', character: 'moori', expression: 'smiling', text: 'Vocês honram o sangue que corre também em Piccolo. Que a esperança guie seus passos.' },
      { type: 'tint', tint: 'none', alpha: 0, duration: 0.45 },
      { type: 'remove', actor: 'cs_ml_moori' },
      { type: 'remove', actor: 'cs_ml_dende' },
    ],
  },

  cs_otherworld_arrive: {
    id: 'cs_otherworld_arrive',
    title: 'Chegada ao Outro Mundo',
    onCompleteFlag: 'otherworld_arrived',
    actions: [
      { type: 'setPlayable', hero: 'liam' },
      { type: 'teleport', mapId: 'king_kai_planet', x: 11, y: 15, dir: 'up' },
      { type: 'music', track: 'king_kai' },
      { type: 'tint', tint: 'otherworld', alpha: 0.25, duration: 0.8 },
      { type: 'fade', to: 0, duration: 0.9 },
      { type: 'banner', title: 'PLANETA DO SR. KAIOH', subtitle: 'Gravidade 10x · Outro Mundo', duration: 2.8 },
      { type: 'anim', actor: 'player', anim: 'fall', duration: 0.7 },
      { type: 'effect', kind: 'impact', x: 11, y: 15, color: '#fde047', duration: 0.5 },
      { type: 'dialogue', speaker: 'Liam', character: 'liam', expression: 'shocked', useKeyPortrait: true, text: 'Whoa!! Que peso absurdo! Até respirar aqui é difícil!' },
      { type: 'fly_move', actor: 'player', x: 11, y: 12, duration: 1.1, dir: 'up' },
      { type: 'dialogue', speaker: 'Liam', character: 'liam', expression: 'determined', useKeyPortrait: true, text: 'Goku me falou deste planeta... se eu aprender a técnica do Senhor Kaioh, poderei ajudar quando voltar!' },
      { type: 'camera', x: 11, y: 12, reset: true, duration: 0.4 },
    ],
  },

  cs_king_kai_meet: {
    id: 'cs_king_kai_meet',
    title: 'Encontro com o Senhor Kaioh',
    onCompleteFlag: 'king_kai_met',
    onCompleteCutscene: 'cs_king_kai_training',
    actions: [
      { type: 'music', track: 'king_kai' },
      { type: 'camera', x: 11, y: 7, zoom: 2.4, duration: 0.9 },
      { type: 'move', actor: 'player', x: 11, y: 8, duration: 0.8, dir: 'up' },
      { type: 'anim', actor: 'kaiosama_kk', anim: 'laugh', duration: 0.8 },
      { type: 'dialogue', speaker: 'Sr. Kaioh', character: 'kaiosama', expression: 'happy', useKeyPortrait: true, text: 'Ho-ho-ho! Então você é o Liam! Um Saiyajin educado — raro por aqui!' },
      { type: 'emote', actor: 'player', emote: '?', duration: 0.7 },
      { type: 'dialogue', speaker: 'Sr. Kaioh', character: 'kaiosama', expression: 'determined', useKeyPortrait: true, text: 'Ouvi dizer que seus amigos estão indo para Namekusei. Freeza está lá, garoto... seu poder é aterrador.' },
      { type: 'dialogue', speaker: 'Liam', character: 'liam', expression: 'determined', useKeyPortrait: true, text: 'Então me treine! Não posso deixar Abel, Bulma e o resto enfrentarem esse monstro sozinhos!' },
    ],
  },

  cs_king_kai_training: {
    id: 'cs_king_kai_training',
    title: 'Treino de Gravidade 10x',
    onCompleteFlag: 'king_kai_spar_start',
    actions: [
      { type: 'prop', id: 'grav_ring', kind: 'gravity_ring', x: 11, y: 11, glow: true },
      { type: 'camera', x: 11, y: 10, zoom: 2.2, duration: 0.8 },
      { type: 'anim', actor: 'player', anim: 'charge', duration: 0.9 },
      { type: 'effect', kind: 'kaioken_burst', x: 11, y: 10, color: '#ef4444', duration: 0.8 },
      { type: 'dialogue', speaker: 'Sr. Kaioh', character: 'kaiosama', expression: 'smiling', useKeyPortrait: true, text: 'Ótimo espírito! Primeiro domine seu equilíbrio sob 10x de gravidade e vença meu teste de combate!' },
      { type: 'setKaioken', level: 2, maxUnlocked: 5 },
      { type: 'startBoss', spawnId: 'boss_king_kai' },
      { type: 'camera', x: 11, y: 10, reset: true, duration: 0.5 },
    ],
  },

  cs_king_kai_kaioken_mastery: {
    id: 'cs_king_kai_kaioken_mastery',
    title: 'O Domínio do Kaioken x25',
    onCompleteFlag: 'kaioken_mastered',
    onCompleteCutscene: 'cs_z_assembly',
    actions: [
      { type: 'music', track: 'ikari' },
      { type: 'camera', x: 11, y: 10, zoom: 2.5, duration: 0.8 },
      { type: 'setKaioken', level: 10, maxUnlocked: 25 },
      { type: 'effect', kind: 'kaioken_burst', x: 11, y: 10, color: '#ff2a55', duration: 0.9 },
      { type: 'dialogue', speaker: 'Liam', character: 'liam_kaioken', expression: 'determined', useKeyPortrait: true, text: 'KAIOKEN... x10!! x20... x25!! Meu corpo arde como fogo, mas eu aguento!' },
      { type: 'setKaioken', level: 25, maxUnlocked: 25 },
      { type: 'effect', kind: 'kaioken_burst', x: 11, y: 10, color: '#ff0040', duration: 1.0 },
      { type: 'unlockSkill', skillId: 'crimson_breaker' },
      { type: 'anim', actor: 'kaiosama_kk', anim: 'scared', duration: 0.8 },
      { type: 'dialogue', speaker: 'Sr. Kaioh', character: 'kaiosama', expression: 'shocked', useKeyPortrait: true, text: 'Céus!! Ele levou o Kaioken até x25! Tome cuidado, Liam — o recuo físico pode despedaçar seus músculos!' },
      { type: 'setKaioken', level: 0, maxUnlocked: 25 },
      { type: 'dialogue', speaker: 'Sr. Kaioh', character: 'kaiosama', expression: 'smiling', useKeyPortrait: true, text: 'Pressione [V] em combate para alternar os níveis do Kaioken. Agora volte seus olhos para Namekusei...' },
      { type: 'fade', to: 1, duration: 0.9 },
    ],
  },

  // ── PREPARATION & VOYAGE TO NAMEK (6 SCENES) ─────────────────────────────
  cs_z_assembly: {
    id: 'cs_z_assembly',
    title: 'A Equipe de Namekusei',
    onCompleteFlag: 'namek_ship_ready',
    onCompleteCutscene: 'cs_ship_launch',
    actions: [
      { type: 'setPlayable', hero: 'abel' },
      { type: 'teleport', mapId: 'kame_lookout', x: 11, y: 11, dir: 'up' },
      { type: 'music', track: 'aftermath' },
      { type: 'tint', tint: 'day', alpha: 0.08, duration: 0.8 },
      { type: 'fade', to: 0, duration: 0.9 },
      { type: 'prop', id: 'kl_ship', kind: 'capsule_ship', x: 19, y: 9 },
      { type: 'camera', x: 13, y: 9, zoom: 1.9, duration: 1.0 },
      { type: 'move', actor: 'piccolo_kl', x: 13, y: 10, duration: 0.8, dir: 'left', async: true },
      { type: 'move', actor: 'bulma_kl', x: 10, y: 11, duration: 0.8, dir: 'right', async: true },
      { type: 'move', actor: 'kuririn_kl', x: 12, y: 12, duration: 0.9, dir: 'up' },
      { type: 'dialogue', speaker: 'Bulma', character: 'bulma', expression: 'determined', useKeyPortrait: true, text: 'Equipe reunida: Piccolo, Abel, Kuririn, Gohan e eu. Chegou a hora de salvar Namekusei e trazer o Liam de volta!' },
      { type: 'dialogue', speaker: 'Piccolo', character: 'piccolo', expression: 'neutral', text: 'Vamos embarcar. Não há tempo a perder.' },
    ],
  },

  cs_ship_launch: {
    id: 'cs_ship_launch',
    title: 'Decolagem Rumo às Estrelas',
    actions: [
      { type: 'music', track: 'space_voyage' },
      { type: 'dialogue', speaker: 'Bulma', character: 'bulma', expression: 'determined', useKeyPortrait: true, text: 'Propulsores em cem por cento, reserva de oxigênio estável e cápsulas de comida dobradas! Segurem firme!' },
      { type: 'dialogue', speaker: 'Kuririn', character: 'kuririn', expression: 'smiling', text: 'Nunca pensei que ia atravessar a galáxia numa nave construída no quintal da Corporação Cápsula...' },
      { type: 'dialogue', speaker: 'Gohan', character: 'gohan', expression: 'determined', text: 'A gente vai trazer o Liam de volta. Eu prometo.' },
      { type: 'sfx', id: 'ship_launch' },
      { type: 'effect', kind: 'shake', duration: 0.55 },
      { type: 'sky_cut', kind: 'space_launch', duration: 2.8 },
      { type: 'sky_cut', kind: 'space_voyage', duration: 2.6 },
      { type: 'teleport', mapId: 'capsule_ship', x: 11, y: 9, dir: 'up' },
      { type: 'fade', to: 0, duration: 0.7 },
      { type: 'banner', title: 'NAVE CÁPSULA', subtitle: 'Rumo a Namekusei', duration: 2.5 },
      { type: 'dialogue', speaker: 'Abel', character: 'abel', expression: 'determined', useKeyPortrait: true, text: 'Enquanto essa nave voar, ninguém vai ficar parado. Vamos treinar até cada osso lembrar o porquê de estarmos indo.' },
      { type: 'camera', x: 11, y: 7, reset: true, duration: 0.4 },
    ],
  },

  cs_voyage_abel_piccolo_1: {
    id: 'cs_voyage_abel_piccolo_1',
    title: 'Parceria em Órbita',
    onCompleteCutscene: 'cs_voyage_bulma_memory',
    actions: [
      { type: 'music', track: 'space_voyage' },
      { type: 'tint', tint: 'space', alpha: 0.25, duration: 0.8 },
      { type: 'camera', x: 13, y: 7, zoom: 2.4, duration: 0.9 },
      { type: 'move', actor: 'player', x: 12, y: 7, duration: 0.8, dir: 'right' },
      { type: 'anim', actor: 'player', anim: 'attack', duration: 0.5 },
      { type: 'anim', actor: 'piccolo_ship', anim: 'attack', duration: 0.5 },
      { type: 'effect', kind: 'impact', x: 13, y: 7, color: '#a78bfa', duration: 0.4 },
      { type: 'dialogue', speaker: 'Piccolo', character: 'piccolo', expression: 'neutral', text: 'Sua guarda melhorou, Abel. Mas ainda hesita ao recuar — confie em quem luta ao seu lado.' },
      { type: 'dialogue', speaker: 'Abel', character: 'abel', expression: 'determined', useKeyPortrait: true, text: 'Eu lutei sozinho a vida inteira... é estranho, mas lutar ao lado de alguém como você faz sentido.' },
    ],
  },

  cs_voyage_bulma_memory: {
    id: 'cs_voyage_bulma_memory',
    title: 'A Jaqueta de Liam',
    onCompleteCutscene: 'cs_voyage_spar_coop',
    actions: [
      { type: 'music', track: 'aftermath' },
      { type: 'move', actor: 'player', x: 6, y: 5, duration: 1.1, dir: 'left' },
      { type: 'camera', x: 5, y: 4.5, zoom: 2.6, duration: 0.8 },
      { type: 'prop', id: 'ship_jacket', kind: 'liam_jacket', x: 5, y: 3.5 },
      { type: 'dialogue', speaker: 'Bulma', character: 'bulma', expression: 'sad', useKeyPortrait: true, text: 'Você também não consegue dormir, né, Abel? Eu trouxe a jaqueta dele... achei que me ajudaria a sentir que ele ainda está por perto.' },
      { type: 'dialogue', speaker: 'Abel', character: 'abel', expression: 'emotional', useKeyPortrait: true, text: 'Nós vamos trazê-lo de volta, Bulma. Eu juro pelo meu sangue Saiyajin.' },
      { type: 'emote', actor: 'bulma_ship', emote: 'heart', duration: 0.9 },
      { type: 'dialogue', speaker: 'Bulma', character: 'bulma', expression: 'smiling', useKeyPortrait: true, text: 'Obrigada. Agora vamos — os sensores acabaram de detectar o céu esmeralda de Namekusei!' },
      { type: 'prop', id: 'ship_jacket', kind: 'liam_jacket', x: 5, y: 3.5, remove: true },
    ],
  },

  cs_voyage_spar_coop: {
    id: 'cs_voyage_spar_coop',
    title: 'Aproximação de Namekusei',
    onCompleteFlag: 'voyage_done',
    actions: [
      { type: 'music', track: 'namek' },
      { type: 'effect', kind: 'aura_burst', x: 13, y: 7, color: '#38bdf8', duration: 0.6 },
      { type: 'anim', actor: 'player', anim: 'ready', duration: 0.5 },
      { type: 'dialogue', speaker: 'Abel', character: 'abel', expression: 'smiling', useKeyPortrait: true, text: 'Boa sequência! Se continuarmos nesse ritmo, nem a guarda de Freeza vai nos pegar desprevenidos.' },
      { type: 'dialogue', speaker: 'Kuririn', character: 'kuririn', expression: 'happy', text: 'Ali!! Dá pra ver o planeta inteiro pela janela — um céu todo verde e três sóis!' },
      { type: 'dialogue', speaker: 'Gohan', character: 'gohan', expression: 'shocked', text: 'Que lindo... mas eu também sinto Ki muito frio lá embaixo. Todo mundo alerta!' },
      { type: 'sky_cut', kind: 'namek_orbit', duration: 2.8 },
      { type: 'teleport', mapId: 'namek_landing', x: 14, y: 12, dir: 'up' },
      { type: 'fade', to: 0, duration: 0.8 },
      { type: 'camera', x: 14, y: 12, reset: true, duration: 0.4 },
    ],
  },

  // ── NAMEK EXPLORATION & EARLY BATTLES (8 SCENES) ─────────────────────────
  cs_namek_arrive: {
    id: 'cs_namek_arrive',
    title: 'Chegada a Namekusei',
    onCompleteFlag: 'namek_arrived',
    onCompleteCutscene: 'cs_namek_bulma_keepsake',
    actions: [
      { type: 'music', track: 'namek' },
      { type: 'tint', tint: 'namek_day', alpha: 0.16, duration: 0.9 },
      { type: 'banner', title: 'PLANETA NAMEKUSEI', subtitle: 'Três Sóis · Céu Esmeralda', duration: 2.8 },
      { type: 'prop', id: 'nl_ship', kind: 'capsule_ship', x: 11, y: 13 },
      { type: 'camera', x: 14, y: 11, zoom: 2.0, duration: 1.0 },
      { type: 'fly_move', actor: 'piccolo_nl', x: 15, y: 10, duration: 0.8, dir: 'up', async: true },
      { type: 'fly_move', actor: 'player', x: 13, y: 10, duration: 0.8, dir: 'up' },
      { type: 'dialogue', speaker: 'Piccolo', character: 'piccolo', expression: 'shocked', text: '...Este é o planeta dos meus ancestrais. Mas sinto vários Ki malignos espalhados pelas colinas.' },
      { type: 'dialogue', speaker: 'Gohan', character: 'gohan', expression: 'worried', text: 'Um deles é gigantesco... e frio como gelo!' },
    ],
  },

  cs_namek_bulma_keepsake: {
    id: 'cs_namek_bulma_keepsake',
    title: 'Base de Operações',
    actions: [
      { type: 'camera', x: 12.5, y: 13, zoom: 2.5, duration: 0.8 },
      { type: 'move', actor: 'player', x: 12.5, y: 12.5, duration: 0.7, dir: 'down' },
      { type: 'spawn', actor: 'cs_bul_k', character: 'bulma', x: 11.4, y: 13.6, dir: 'right', name: 'Bulma' },
      { type: 'emote', actor: 'cs_bul_k', emote: 'spark', duration: 0.8 },
      { type: 'dialogue', speaker: 'Bulma', character: 'bulma', expression: 'determined', useKeyPortrait: true, text: 'Eu fico na nave operando o Radar do Dragão e o transmissor! Vocês sigam para o norte até a vila — tomem cuidado!' },
      { type: 'dialogue', speaker: 'Abel', character: 'abel', expression: 'smiling', useKeyPortrait: true, text: 'Não se preocupe. Voltaremos com as Esferas — e com o meu irmão inteiro.' },
      { type: 'emote', actor: 'cs_bul_k', emote: 'heart', duration: 0.8 },
      { type: 'remove', actor: 'cs_bul_k' },
      { type: 'camera', x: 14, y: 12, reset: true, duration: 0.5 },
    ],
  },

  cs_namek_village_ruin: {
    id: 'cs_namek_village_ruin',
    title: 'Sombra Sobre a Vila',
    onCompleteFlag: 'namek_village_seen',
    onCompleteCutscene: 'cs_namek_meet_dende',
    actions: [
      { type: 'music', track: 'frieza' },
      { type: 'tint', tint: 'namek_storm', alpha: 0.28, duration: 0.9 },
      { type: 'prop', id: 'nv_smoke', kind: 'smoke_plume', x: 9, y: 11 },
      { type: 'prop', id: 'nv_scouter', kind: 'scouter_crack', x: 14, y: 13 },
      { type: 'camera', x: 13, y: 11, zoom: 2.1, duration: 1.0 },
      { type: 'effect', kind: 'explosion', x: 10, y: 12, duration: 0.6 },
      { type: 'dialogue', speaker: 'Kuririn', character: 'kuririn', expression: 'scared', text: 'Eles chegaram antes de nós! O exército de Freeza está atacando a vila!' },
      { type: 'anim', actor: 'player', anim: 'charge', duration: 0.7 },
      { type: 'dialogue', speaker: 'Abel', character: 'abel', expression: 'angry', useKeyPortrait: true, text: 'Covardes! Se encostarem em mais um habitante daqui, vão se arrepender!' },
    ],
  },

  cs_namek_meet_dende: {
    id: 'cs_namek_meet_dende',
    title: 'O Jovem Dende',
    onCompleteCutscene: 'cs_namek_dodoria',
    actions: [
      { type: 'camera', x: 14, y: 7, zoom: 2.4, duration: 0.8 },
      { type: 'move', actor: 'dende_nv', x: 14, y: 8, duration: 0.9, dir: 'down' },
      { type: 'emote', actor: 'dende_nv', emote: '!', duration: 0.7 },
      { type: 'move', actor: 'player', x: 13.6, y: 9.2, duration: 0.6, dir: 'up' },
      { type: 'dialogue', speaker: 'Dende', character: 'dende', expression: 'scared', text: 'Por favor, nos ajudem! O monstro rosa chamado Dodoria quer a nossa Esfera do Dragão!' },
      { type: 'anim', actor: 'player', anim: 'ready', duration: 0.45 },
      { type: 'dialogue', speaker: 'Abel', character: 'abel', expression: 'determined', useKeyPortrait: true, text: 'Fique atrás de mim, pequeno. Ninguém vai tocar em você nem na sua vila!' },
      { type: 'emote', actor: 'dende_nv', emote: 'spark', duration: 0.7 },
      { type: 'dialogue', speaker: 'Moori', character: 'moori', expression: 'determined', text: 'Guerreiros da Terra... protejam Dende e o futuro do nosso povo!' },
    ],
  },

  cs_namek_dodoria: {
    id: 'cs_namek_dodoria',
    title: 'A Chegada de Dodoria',
    onCompleteFlag: 'dodoria_fight_start',
    actions: [
      { type: 'spawn', actor: 'cs_dod', character: 'dodoria', x: 13, y: 13, dir: 'up', name: 'Dodoria' },
      { type: 'camera', x: 13, y: 12, zoom: 2.2, duration: 0.7 },
      { type: 'effect', kind: 'explosion', x: 13, y: 13, duration: 0.5 },
      { type: 'effect', kind: 'shake', duration: 0.35 },
      { type: 'dialogue', speaker: 'Dende', character: 'dende', expression: 'shocked', text: 'Não! É ele... ele estava na vila dos anciãos! Escondam o Ki, rápido!' },
      { type: 'dialogue', speaker: 'Dodoria', character: 'dodoria', expression: 'angry', text: 'Aha! Mais ratos espaciais querendo atrapalhar o Grande Freeza! E o pirralho Namekuseijin ainda teve a audácia de correr!' },
      { type: 'dialogue', speaker: 'Gohan', character: 'gohan', expression: 'determined', text: 'Não vamos deixar você encostar mais um dedo em ninguém!' },
      { type: 'remove', actor: 'cs_dod' },
      { type: 'startBoss', spawnId: 'boss_dodoria' },
      { type: 'camera', x: 13, y: 12, reset: true, duration: 0.4 },
    ],
  },

  cs_namek_abel_piccolo_combo: {
    id: 'cs_namek_abel_piccolo_combo',
    title: 'Golpe Combinado: Abel e Piccolo',
    onCompleteCutscene: 'cs_namek_zarbon_zenkai1',
    actions: [
      { type: 'music', track: 'ginyu' },
      { type: 'spawn', actor: 'cs_pic2', character: 'piccolo', x: 12, y: 11, dir: 'right', name: 'Piccolo' },
      { type: 'camera', x: 13.5, y: 11, zoom: 2.4, duration: 0.8 },
      { type: 'effect', kind: 'beam', x: 12, y: 11, tx: 17, ty: 11, color: '#a855f7', duration: 0.7, async: true },
      { type: 'effect', kind: 'beam', x: 14, y: 12, tx: 17, ty: 11, color: '#38bdf8', duration: 0.7 },
      { type: 'dialogue', speaker: 'Piccolo', character: 'piccolo', expression: 'smiling', text: 'Nada mal, Saiyajin. Agora sim você luta como um verdadeiro Guerreiro Z.' },
      { type: 'dialogue', speaker: 'Abel', character: 'abel', expression: 'smiling', useKeyPortrait: true, text: 'Foi ótimo cobrir suas costas, Piccolo! Espere... outro Ki está descendo!' },
      { type: 'remove', actor: 'cs_pic2' },
    ],
  },

  cs_namek_zarbon_zenkai1: {
    id: 'cs_namek_zarbon_zenkai1',
    title: 'Zarbon e o Primeiro Zenkai',
    onCompleteFlag: 'zarbon_fight_start',
    actions: [
      { type: 'spawn', actor: 'cs_zar', character: 'zarbon', x: 14, y: 9, dir: 'down', name: 'Zarbon' },
      { type: 'camera', x: 14, y: 10, zoom: 2.4, duration: 0.8 },
      { type: 'effect', kind: 'impact', x: 14, y: 11, color: '#c084fc', duration: 0.5 },
      { type: 'anim', actor: 'player', anim: 'hit', duration: 0.5 },
      { type: 'dialogue', speaker: 'Zarbon', character: 'zarbon', expression: 'smiling', text: 'Que selvageria deselegante... Dodoria caiu, mas eu não vou deixar você escapar.' },
      { type: 'grantZenkai', stage: 1, powerLevel: 95000 },
      { type: 'anim', actor: 'player', anim: 'charge', duration: 0.8 },
      { type: 'dialogue', speaker: 'Abel', character: 'abel', expression: 'determined', useKeyPortrait: true, text: 'Meu sangue Saiyajin está fervendo... estou ficando mais forte a cada batalha!' },
      { type: 'remove', actor: 'cs_zar' },
      { type: 'startBoss', spawnId: 'boss_zarbon' },
      { type: 'camera', x: 14, y: 10, reset: true, duration: 0.4 },
    ],
  },

  cs_namek_frieza_notices: {
    id: 'cs_namek_frieza_notices',
    title: 'Freeza Convoca a Força Ginyu',
    onCompleteCutscene: 'cs_namek_goku_arrive',
    actions: [
      { type: 'music', track: 'frieza' },
      { type: 'tint', tint: 'namek_storm', alpha: 0.36, duration: 0.9 },
      { type: 'prop', id: 'fz_ship_sky', kind: 'frieza_ship', x: 14, y: 5 },
      { type: 'spawn', actor: 'cs_fr1', character: 'frieza_1', x: 14, y: 7, dir: 'down', name: 'Freeza' },
      { type: 'camera', x: 14, y: 7, zoom: 2.5, duration: 0.9 },
      { type: 'dialogue', speaker: 'Freeza', character: 'frieza_1', expression: 'angry', useKeyPortrait: true, text: 'Dodoria e Zarbon derrotados? Que insulto delicioso... Não imaginei que macacos errantes soubessem usar os próprios dentes.' },
      { type: 'effect', kind: 'aura_burst', x: 14, y: 7, color: '#a855f7', duration: 0.65 },
      { type: 'dialogue', speaker: 'Freeza', character: 'frieza_1', expression: 'smiling', useKeyPortrait: true, text: 'Já chega de brincadeira. Acionem a Força Especial Ginyu imediatamente! Quero as Esferas antes que os três sóis mudem de cor.' },
      { type: 'dialogue', speaker: 'Narrador', expression: 'worried', text: 'Nos confins da órbita de Namekusei, cinco cápsulas se acendem como cometas carmesim em direção ao campo de batalha...' },
      { type: 'remove', actor: 'cs_fr1' },
      { type: 'prop', id: 'fz_ship_sky', kind: 'frieza_ship', x: 14, y: 5, remove: true },
    ],
  },

  // ── GINYU FORCE, FRIEZA FORMS 1–3 & FINAL (8 SCENES) ─────────────────────
  cs_namek_goku_arrive: {
    id: 'cs_namek_goku_arrive',
    title: 'A Chegada de Goku',
    onCompleteFlag: 'goku_namek_arrived',
    actions: [
      { type: 'music', track: 'tournament' },
      { type: 'sky_cut', kind: 'namek_orbit', duration: 1.8 },
      { type: 'effect', kind: 'light_burst', x: 14, y: 12, color: '#fef08a', duration: 0.7 },
      { type: 'spawn', actor: 'cs_goku_n', character: 'goku', x: 14, y: 12, dir: 'up', name: 'Goku' },
      { type: 'camera', x: 14, y: 12, zoom: 2.3, duration: 0.7 },
      { type: 'dialogue', speaker: 'Goku', character: 'goku', expression: 'smiling', text: 'Desculpem a demora! Eu treinei sob gravidade 100x... agora podem contar comigo!' },
      { type: 'dialogue', speaker: 'Goku', character: 'goku', expression: 'determined', text: 'E aí, Abel... vamos proteger Namekusei juntos! Sinto um Ki enorme perto da Fortaleza de Freeza!' },
      { type: 'remove', actor: 'cs_goku_n' },
      { type: 'camera', x: 14, y: 12, reset: true, duration: 0.4 },
    ],
  },

  cs_namek_ginyu_showdown: {
    id: 'cs_namek_ginyu_showdown',
    title: 'Força Especial Ginyu',
    onCompleteFlag: 'ginyu_fight_start',
    actions: [
      { type: 'music', track: 'ginyu' },
      { type: 'tint', tint: 'namek_day', alpha: 0.14, duration: 0.6 },
      { type: 'spawn', actor: 'cs_g1', character: 'ginyu', x: 15, y: 11, dir: 'down', name: 'Capitão Ginyu' },
      { type: 'spawn', actor: 'cs_g2', character: 'recoome', x: 12, y: 12, dir: 'down', name: 'Recoome' },
      { type: 'spawn', actor: 'cs_g3', character: 'burter', x: 18, y: 12, dir: 'down', name: 'Burter' },
      { type: 'spawn', actor: 'cs_g4', character: 'jeice', x: 10, y: 13, dir: 'down', name: 'Jeice' },
      { type: 'spawn', actor: 'cs_g5', character: 'guldo', x: 19, y: 13, dir: 'down', name: 'Guldo' },
      { type: 'camera', x: 15, y: 12, zoom: 1.9, duration: 0.9 },
      { type: 'effect', kind: 'aura_burst', x: 15, y: 11, color: '#a855f7', duration: 0.6 },
      { type: 'setFlag', flag: 'ginyu_extra_bounty', value: true },
      { type: 'dialogue', speaker: 'Capitão Ginyu', character: 'ginyu', expression: 'happy', text: 'Tokusentai!! Nós somos a Força Especial Ginyu! Que comece o espetáculo!' },
      { type: 'dialogue', speaker: 'Burter', character: 'burter', expression: 'smiling', text: 'Depois que o Guldo brincar, eu e o Jeice faremos a patrulha azul e vermelha neste planeta!' },
      { type: 'remove', actor: 'cs_g1' },
      { type: 'remove', actor: 'cs_g2' },
      { type: 'remove', actor: 'cs_g3' },
      { type: 'remove', actor: 'cs_g4' },
      { type: 'remove', actor: 'cs_g5' },
      { type: 'startBoss', spawnId: 'boss_guldo' },
      { type: 'camera', x: 15, y: 12, reset: true, duration: 0.4 },
    ],
  },

  cs_namek_abel_vs_frieza1: {
    id: 'cs_namek_abel_vs_frieza1',
    title: 'Abel vs. Freeza — 1ª Forma',
    onCompleteFlag: 'frieza1_fight_start',
    actions: [
      { type: 'music', track: 'frieza' },
      { type: 'tint', tint: 'namek_storm', alpha: 0.28, duration: 0.8 },
      { type: 'grantZenkai', stage: 2, powerLevel: 210000 },
      { type: 'spawn', actor: 'cs_fr1', character: 'frieza_1', x: 15, y: 10, dir: 'down', name: 'Freeza' },
      { type: 'camera', x: 15, y: 10, zoom: 2.3, duration: 0.8 },
      { type: 'dialogue', speaker: 'Freeza', character: 'frieza_1', expression: 'smiling', useKeyPortrait: true, text: 'Que surpresa adorável... um Saiyajin que derrubou Ginyu. Mostre-me o que sabe antes de desaparecer.' },
      { type: 'dialogue', speaker: 'Abel', character: 'abel', expression: 'determined', useKeyPortrait: true, text: 'Eu não vou cair hoje, Freeza! Esse poder é pelo meu irmão!' },
      { type: 'remove', actor: 'cs_fr1' },
      { type: 'startBoss', spawnId: 'boss_frieza_1' },
      { type: 'camera', x: 15, y: 10, reset: true, duration: 0.4 },
    ],
  },

  cs_namek_abel_vs_frieza2: {
    id: 'cs_namek_abel_vs_frieza2',
    title: 'A 2ª Forma do Tirano',
    onCompleteFlag: 'frieza2_fight_start',
    actions: [
      { type: 'music', track: 'frieza' },
      { type: 'tint', tint: 'crimson', alpha: 0.22, duration: 0.7 },
      { type: 'effect', kind: 'explosion', x: 15, y: 10, duration: 0.7 },
      { type: 'spawn', actor: 'cs_fr2', character: 'frieza_2', x: 15, y: 10, dir: 'down', name: 'Freeza (2ª Forma)' },
      { type: 'camera', x: 15, y: 10, zoom: 2.4, duration: 0.8 },
      { type: 'dialogue', speaker: 'Freeza', character: 'frieza_2', expression: 'angry', useKeyPortrait: true, text: 'Chega de brincadeiras. Meu poder agora ultrapassa UM MILHÃO!' },
      { type: 'grantZenkai', stage: 3, powerLevel: 580000 },
      { type: 'anim', actor: 'player', anim: 'charge', duration: 0.7 },
      { type: 'dialogue', speaker: 'Abel', character: 'abel', expression: 'determined', useKeyPortrait: true, text: 'Mesmo assim... não vou recuar um centímetro!' },
      { type: 'remove', actor: 'cs_fr2' },
      { type: 'startBoss', spawnId: 'boss_frieza_2' },
      { type: 'camera', x: 15, y: 10, reset: true, duration: 0.4 },
    ],
  },

  cs_namek_abel_vs_frieza3: {
    id: 'cs_namek_abel_vs_frieza3',
    title: 'A 3ª Forma e o Limite',
    onCompleteFlag: 'frieza3_fight_start',
    actions: [
      { type: 'music', track: 'frieza' },
      { type: 'tint', tint: 'namek_storm', alpha: 0.42, duration: 0.8 },
      { type: 'effect', kind: 'aura_burst', x: 15, y: 10, color: '#a855f7', duration: 0.8 },
      { type: 'spawn', actor: 'cs_fr3', character: 'frieza_3', x: 15, y: 10, dir: 'down', name: 'Freeza (3ª Forma)' },
      { type: 'camera', x: 15, y: 10, zoom: 2.3, duration: 0.8 },
      { type: 'dialogue', speaker: 'Freeza', character: 'frieza_3', expression: 'angry', useKeyPortrait: true, text: 'Você é mesmo teimoso, Saiyajin! Vamos ver quanto aguenta contra esta monstruosidade!' },
      { type: 'grantZenkai', stage: 4, powerLevel: 1450000 },
      { type: 'dialogue', speaker: 'Abel', character: 'abel', expression: 'injured', useKeyPortrait: true, text: 'Argh... meu corpo está no limite... mas ainda posso ganhar tempo para o Liam e o Goku!' },
      { type: 'remove', actor: 'cs_fr3' },
      { type: 'startBoss', spawnId: 'boss_frieza_3' },
      { type: 'camera', x: 15, y: 10, reset: true, duration: 0.4 },
    ],
  },

  cs_namek_frieza_final: {
    id: 'cs_namek_frieza_final',
    title: 'A Forma Final de Freeza',
    onCompleteCutscene: 'cs_namek_vegeta_death',
    actions: [
      { type: 'music', track: 'frieza' },
      { type: 'tint', tint: 'crimson', alpha: 0.36, duration: 0.9 },
      { type: 'effect', kind: 'flash', color: '#f3e8ff', duration: 0.5 },
      { type: 'effect', kind: 'explosion', x: 15, y: 9, duration: 0.8 },
      { type: 'spawn', actor: 'cs_frf', character: 'frieza_final', x: 15, y: 9, dir: 'down', name: 'Freeza (Forma Final)' },
      { type: 'camera', x: 15, y: 9.5, zoom: 2.6, duration: 0.9 },
      { type: 'dialogue', speaker: 'Freeza', character: 'frieza_final', expression: 'smiling', useKeyPortrait: true, text: 'Finalmente... minha verdadeira forma. Contemplem o imperador do universo.' },
      { type: 'effect', kind: 'death_beam', x: 15, y: 9, tx: 14, ty: 13, color: '#f43f5e', duration: 0.5 },
      { type: 'anim', actor: 'player', anim: 'kneel', duration: 0.9 },
      { type: 'dialogue', speaker: 'Abel', character: 'abel', expression: 'shocked', useKeyPortrait: true, text: 'Que velocidade... eu nem vi o ataque sair!' },
      { type: 'remove', actor: 'cs_frf' },
    ],
  },

  cs_namek_vegeta_death: {
    id: 'cs_namek_vegeta_death',
    title: 'As Lágrimas de Vegeta',
    onCompleteFlag: 'vegeta_namek_dead',
    onCompleteCutscene: 'cs_liam_resurrection',
    actions: [
      { type: 'music', track: 'aftermath' },
      { type: 'tint', tint: 'dusk', alpha: 0.4, duration: 1.0 },
      { type: 'spawn', actor: 'cs_veg_d', character: 'vegeta', x: 11, y: 12, dir: 'right', name: 'Vegeta' },
      { type: 'spawn', actor: 'cs_goku_d', character: 'goku', x: 13.8, y: 12, dir: 'left', name: 'Goku' },
      { type: 'camera', x: 12.2, y: 12, zoom: 2.7, duration: 0.9 },
      { type: 'anim', actor: 'cs_veg_d', anim: 'kneel', duration: 1.0 },
      { type: 'move', actor: 'cs_goku_d', x: 12.6, y: 12, duration: 0.7, dir: 'left' },
      { type: 'emote', actor: 'cs_veg_d', emote: 'dots', duration: 1.0 },
      { type: 'dialogue', speaker: 'Vegeta', character: 'vegeta', expression: 'crying', useKeyPortrait: true, text: 'Kakarotto... Freeza destruiu nosso planeta, nossos pais... ele nos transformou em armas!' },
      { type: 'dialogue', speaker: 'Vegeta', character: 'vegeta', expression: 'emotional', useKeyPortrait: true, text: 'Aquele órfão da Terra... Liam... ele me poupou quando eu só conhecia crueldade. Agora entendo o que é lutar por algo além do trono.' },
      { type: 'dialogue', speaker: 'Vegeta', character: 'vegeta', expression: 'emotional', useKeyPortrait: true, text: 'Por favor... você e os outros Saiyajins... derrotem Freeza com suas próprias mãos!' },
      { type: 'anim', actor: 'cs_veg_d', anim: 'sleep', duration: 1.2 },
      { type: 'effect', kind: 'fireflies', duration: 1.4, async: true },
      { type: 'dialogue', speaker: 'Goku', character: 'goku', expression: 'determined', text: 'Descanse em paz, Vegeta. Você também carregou o nosso sangue com orgulho até o fim. Eu juro que Freeza vai pagar.' },
      { type: 'remove', actor: 'cs_veg_d' },
      { type: 'remove', actor: 'cs_goku_d' },
    ],
  },

  cs_liam_resurrection: {
    id: 'cs_liam_resurrection',
    title: 'O Desejo a Porunga',
    onCompleteFlag: 'liam_resurrected',
    onCompleteCutscene: 'cs_namek_liam_goku_arrive',
    actions: [
      { type: 'setFlag', flag: 'namek_dragon_balls_gathered' },
      { type: 'sfx', id: 'porunga_roar' },
      { type: 'sky_cut', kind: 'porunga_sky', duration: 3.0 },
      { type: 'dialogue', speaker: 'Dende', character: 'dende', expression: 'determined', text: 'Takkaraput pop porunga pupiritt paro!! Grande Porunga, traga Liam de volta à vida e traga-o para Namekusei!' },
      { type: 'effect', kind: 'light_burst', x: 15, y: 12, color: '#fde047', duration: 0.9 },
      { type: 'dialogue', speaker: 'Narrador', expression: 'happy', text: 'As sete Esferas de Namekusei brilham como sóis. A alma de Liam retorna do Outro Mundo com o poder do Kaioken!' },
    ],
  },

  // ── CLIMAX, LSSJ AWAKENING & EPILOGUE (11 SCENES) ────────────────────────
  cs_namek_liam_goku_arrive: {
    id: 'cs_namek_liam_goku_arrive',
    title: 'O Retorno de Liam',
    actions: [
      { type: 'setPlayable', hero: 'liam' },
      { type: 'teleport', mapId: 'namek_frieza_zone', x: 15, y: 14, dir: 'up' },
      { type: 'music', track: 'ikari' },
      { type: 'fade', to: 0, duration: 0.7 },
      { type: 'setKaioken', level: 20, maxUnlocked: 25 },
      { type: 'effect', kind: 'kaioken_burst', x: 15, y: 14, color: '#ff2a55', duration: 0.8 },
      { type: 'spawn', actor: 'cs_ab_r', character: 'abel', x: 13, y: 14, dir: 'right', name: 'Abel' },
      { type: 'spawn', actor: 'cs_bul_r', character: 'bulma', x: 17, y: 14, dir: 'left', name: 'Bulma' },
      { type: 'camera', x: 15, y: 13.5, zoom: 2.5, duration: 0.9 },
      { type: 'dialogue', speaker: 'Liam', character: 'liam_kaioken', expression: 'smiling', useKeyPortrait: true, text: 'Desculpa a demora, pessoal. Eu prometi que ia voltar!' },
      { type: 'move', actor: 'cs_bul_r', x: 16, y: 14, duration: 0.5, dir: 'left', run: true, async: true },
      { type: 'emote', actor: 'cs_bul_r', emote: 'heart', duration: 0.9 },
      { type: 'dialogue', speaker: 'Bulma', character: 'bulma', expression: 'crying', useKeyPortrait: true, text: 'LIAM!! Seu idiota... nunca mais me dê um susto desses!' },
      { type: 'dialogue', speaker: 'Abel', character: 'abel', expression: 'smiling', useKeyPortrait: true, text: 'Sabia que você voltaria, irmão. Agora vamos acabar com Freeza!' },
      { type: 'setKaioken', level: 0, maxUnlocked: 25 },
      { type: 'remove', actor: 'cs_ab_r' },
      { type: 'remove', actor: 'cs_bul_r' },
    ],
    onCompleteCutscene: 'cs_namek_liam_promise',
  },

  cs_namek_liam_promise: {
    id: 'cs_namek_liam_promise',
    title: 'A Promessa de Liam',
    onCompleteFlag: 'liam_kimono_torn',
    onCompleteCutscene: 'cs_namek_duo_fight',
    actions: [
      { type: 'music', track: 'vegeta' },
      { type: 'tint', tint: 'namek_storm', alpha: 0.34, duration: 0.7 },
      { type: 'camera', x: 15, y: 12.8, zoom: 2.7, duration: 0.8 },
      { type: 'spawn', actor: 'cs_fr_p', character: 'frieza_final', x: 15, y: 8.4, dir: 'down', name: 'Freeza' },
      { type: 'spawn', actor: 'cs_gk_p', character: 'goku', x: 12.6, y: 13.0, dir: 'right', name: 'Goku' },
      { type: 'dialogue', speaker: 'Freeza', character: 'frieza_final', expression: 'smiling', text: 'Mais um macaco frágil vindo se juntar ao túmulo de Vegeta? Patético.' },
      { type: 'anim', actor: 'player', anim: 'charge', duration: 0.9 },
      { type: 'effect', kind: 'shake', duration: 0.4 },
      { type: 'prop', id: 'cs_torn_top', kind: 'torn_gi', x: 14.3, y: 13.6 },
      { type: 'setCharacter', actor: 'player', character: 'liam_torn' },
      { type: 'effect', kind: 'aura_burst', x: 15, y: 13.2, color: '#38bdf8', duration: 0.65 },
      { type: 'dialogue', speaker: 'Liam', character: 'liam_torn', expression: 'determined', useKeyPortrait: true, text: 'Eu cresci na Terra com o coração que a Yoru me deu... mas hoje eu rasgo este kimono e entro nessa luta como um verdadeiro Saiyajin!' },
      { type: 'dialogue', speaker: 'Liam', character: 'liam_torn', expression: 'angry', useKeyPortrait: true, text: 'Pelo Vegeta... pelo meu irmão Abel... e por cada vida que você tirou, Freeza!' },
      { type: 'emote', actor: 'cs_gk_p', emote: 'spark', duration: 0.8 },
      { type: 'dialogue', speaker: 'Goku', character: 'goku', expression: 'smiling', text: 'É esse o espírito, Liam! Vamos lutar juntos!' },
      { type: 'remove', actor: 'cs_fr_p' },
      { type: 'remove', actor: 'cs_gk_p' },
      { type: 'prop', id: 'cs_torn_top', kind: 'torn_gi', x: 14.3, y: 13.6, remove: true },
    ],
  },

  cs_namek_duo_fight: {
    id: 'cs_namek_duo_fight',
    title: 'Liam e Goku Contra Freeza',
    onCompleteCutscene: 'cs_namek_genkidama',
    actions: [
      { type: 'music', track: 'boss' },
      { type: 'tint', tint: 'namek_storm', alpha: 0.36, duration: 0.5 },
      { type: 'spawn', actor: 'cs_fr_duo', character: 'frieza_final', x: 15, y: 8.6, dir: 'down', name: 'Freeza' },
      { type: 'spawn', actor: 'cs_gk_duo', character: 'goku', x: 12.8, y: 12.4, dir: 'up', name: 'Goku' },
      { type: 'move', actor: 'player', x: 16.8, y: 12.4, duration: 0.3, dir: 'up' },
      { type: 'camera', x: 15, y: 10.6, zoom: 2.1, duration: 0.6 },
      { type: 'fly_move', actor: 'cs_gk_duo', x: 13.8, y: 9.8, duration: 0.35, dir: 'right', async: true },
      { type: 'fly_move', actor: 'player', x: 16.2, y: 9.8, duration: 0.35, dir: 'left' },
      { type: 'effect', kind: 'impact', x: 15, y: 9.2, color: '#38bdf8', duration: 0.45 },
      { type: 'effect', kind: 'shake', duration: 0.4 },
      { type: 'effect', kind: 'beam', x: 16.2, y: 9.8, tx: 15, ty: 8.6, color: '#60a5fa', duration: 0.55 },
      { type: 'effect', kind: 'beam', x: 13.8, y: 9.8, tx: 15, ty: 8.6, color: '#fbbf24', duration: 0.55 },
      { type: 'effect', kind: 'explosion', x: 15, y: 8.6, duration: 0.7 },
      { type: 'dialogue', speaker: 'Freeza', character: 'frieza_final', expression: 'shocked', text: 'Grr! Esses dois malditos coordenam cada golpe como um só!' },
      { type: 'dialogue', speaker: 'Goku', character: 'goku', expression: 'determined', text: 'Liam! Ganhe alguns segundos enquanto eu reúno toda a energia de Namek!' },
      { type: 'dialogue', speaker: 'Liam', character: 'liam_torn', expression: 'determined', useKeyPortrait: true, text: 'Pode deixar comigo, Goku! Eu seguro o monstro!' },
      { type: 'remove', actor: 'cs_fr_duo' },
      { type: 'remove', actor: 'cs_gk_duo' },
    ],
  },

  cs_namek_genkidama: {
    id: 'cs_namek_genkidama',
    title: 'A Genkidama Suprema',
    onCompleteCutscene: 'cs_namek_kuririn_death',
    actions: [
      { type: 'music', track: 'boss' },
      { type: 'tint', tint: 'namek_storm', alpha: 0.38, duration: 0.8 },
      { type: 'spawn', actor: 'cs_gk_g', character: 'goku', x: 13, y: 12, dir: 'up', name: 'Goku' },
      { type: 'spawn', actor: 'cs_fr_g', character: 'frieza_final', x: 15, y: 8, dir: 'down', name: 'Freeza' },
      { type: 'spawn', actor: 'cs_pic_g', character: 'piccolo', x: 11.4, y: 13.4, dir: 'up', name: 'Piccolo' },
      { type: 'spawn', actor: 'cs_gh_g', character: 'gohan', x: 16.6, y: 13.4, dir: 'up', name: 'Gohan' },
      { type: 'prop', id: 'genki_orb', kind: 'genkidama', x: 13, y: 9.5, glow: true },
      { type: 'camera', x: 14, y: 10.5, zoom: 2.0, duration: 0.9 },
      { type: 'effect', kind: 'genkidama_charge', x: 13, y: 9.5, duration: 1.2 },
      { type: 'emote', actor: 'cs_pic_g', emote: '!', duration: 0.7 },
      { type: 'dialogue', speaker: 'Goku', character: 'goku', expression: 'determined', text: 'Estrelas, oceanos, seres vivos... emprestem sua energia! Genkidama!' },
      { type: 'dialogue', speaker: 'Liam', character: 'liam_torn', expression: 'determined', useKeyPortrait: true, text: 'Segura firme, Goku! O céu inteiro está respondendo à sua voz!' },
      { type: 'sky_cut', kind: 'genkidama_sky', duration: 3.4 },
      { type: 'effect', kind: 'flash', color: '#e0f2fe', duration: 0.6 },
      { type: 'effect', kind: 'explosion', x: 15, y: 8, duration: 1.2 },
      { type: 'effect', kind: 'shake', duration: 0.9 },
      { type: 'prop', id: 'genki_orb', kind: 'genkidama', x: 13, y: 9.5, remove: true },
      { type: 'effect', kind: 'smoke', x: 15, y: 8, duration: 1.6, async: true },
      { type: 'setCharacter', actor: 'cs_fr_g', character: 'frieza_wounded' },
      { type: 'anim', actor: 'cs_fr_g', anim: 'tired', duration: 0.9, holdPose: true },
      { type: 'wait', duration: 0.8 },
      { type: 'dialogue', speaker: 'Narrador', expression: 'shocked', text: 'A fumaça se dissipa... Freeza está coberto de queimaduras, ofegante e sangrando — mas ainda de pé.' },
      { type: 'dialogue', speaker: 'Freeza', character: 'frieza_wounded', expression: 'injured', useKeyPortrait: true, text: 'Argh... malditos... quase... quase me mataram! Agora vocês vão implorar pela morte!' },
      { type: 'remove', actor: 'cs_gk_g' },
      { type: 'remove', actor: 'cs_fr_g' },
      { type: 'remove', actor: 'cs_pic_g' },
      { type: 'remove', actor: 'cs_gh_g' },
    ],
  },

  cs_namek_kuririn_death: {
    id: 'cs_namek_kuririn_death',
    title: 'A Queda de Kuririn',
    onCompleteCutscene: 'cs_namek_abel_death',
    actions: [
      { type: 'music', track: 'frieza' },
      { type: 'tint', tint: 'crimson', alpha: 0.36, duration: 0.6 },
      { type: 'spawn', actor: 'cs_fr_k', character: 'frieza_wounded', x: 15, y: 8, dir: 'down', name: 'Freeza' },
      { type: 'spawn', actor: 'cs_kr_k', character: 'kuririn', x: 17, y: 13, dir: 'up', name: 'Kuririn' },
      { type: 'spawn', actor: 'cs_gk_k', character: 'goku', x: 12, y: 13, dir: 'right', name: 'Goku' },
      { type: 'spawn', actor: 'cs_gh_k', character: 'gohan', x: 13.8, y: 14.2, dir: 'up', name: 'Gohan' },
      { type: 'camera', x: 15.5, y: 11, zoom: 2.3, duration: 0.6 },
      { type: 'dialogue', speaker: 'Freeza', character: 'frieza_final', expression: 'angry', useKeyPortrait: true, text: 'Achavam mesmo que uma Genkidama ia me apagar? Então assistam enquanto eu começo a exterminar vocês... pelo mais fraco!' },
      { type: 'emote', actor: 'cs_kr_k', emote: '!', duration: 0.65 },
      { type: 'dialogue', speaker: 'Kuririn', character: 'kuririn', expression: 'shocked', text: 'A-ah... eu não consigo me mexer! Goku!! Cuidado—!!' },
      { type: 'effect', kind: 'death_beam', x: 15, y: 8, tx: 17, ty: 13, color: '#f43f5e', duration: 0.5 },
      { type: 'effect', kind: 'shake', duration: 0.5 },
      { type: 'effect', kind: 'explosion', x: 17, y: 13, duration: 0.9 },
      { type: 'effect', kind: 'flash', color: '#fecdd3', duration: 0.35 },
      { type: 'remove', actor: 'cs_kr_k' },
      { type: 'wait', duration: 0.85 },
      { type: 'dialogue', speaker: 'Gohan', character: 'gohan', expression: 'crying', text: 'Sr. Kuririn!! Não... NÃO!!' },
      { type: 'move', actor: 'cs_gk_k', x: 13.5, y: 13, duration: 0.4, dir: 'right' },
      { type: 'anim', actor: 'cs_gk_k', anim: 'kneel', duration: 0.55 },
      { type: 'dialogue', speaker: 'Goku', character: 'goku', expression: 'shocked', text: 'Kuririn... ele não pode nem ser revivido de novo pelas esferas da Terra...' },
      { type: 'effect', kind: 'aura_burst', x: 13.5, y: 13, color: '#facc15', duration: 0.6 },
      { type: 'dialogue', speaker: 'Goku', character: 'goku', expression: 'angry', text: 'KURIRIIIN!! FREEZA... EU NUNCA, NUNCA VOU TE PERDOAR!!' },
      { type: 'remove', actor: 'cs_fr_k' },
      { type: 'remove', actor: 'cs_gk_k' },
      { type: 'remove', actor: 'cs_gh_k' },
    ],
  },

  cs_namek_abel_death: {
    id: 'cs_namek_abel_death',
    title: 'O Sacrifício de Abel',
    onCompleteCutscene: 'cs_namek_lssj_awaken',
    actions: [
      { type: 'music', track: 'aftermath' },
      { type: 'tint', tint: 'crimson', alpha: 0.44, duration: 0.7 },
      { type: 'spawn', actor: 'cs_fr_a', character: 'frieza_wounded', x: 15, y: 7.4, dir: 'down', name: 'Freeza' },
      { type: 'spawn', actor: 'cs_ab_d', character: 'abel', x: 12.6, y: 11.4, dir: 'right', name: 'Abel' },
      { type: 'spawn', actor: 'cs_pic_d', character: 'piccolo', x: 10.6, y: 13.2, dir: 'right', name: 'Piccolo' },
      { type: 'move', actor: 'player', x: 15, y: 14.0, duration: 0.25, dir: 'up' },
      { type: 'camera', x: 15, y: 11.6, zoom: 2.5, duration: 0.65 },
      { type: 'dialogue', speaker: 'Freeza', character: 'frieza_wounded', expression: 'angry', text: 'Agora é a sua vez, Saiyajin insolente! DESAPAREÇA!!' },
      { type: 'fly_move', actor: 'cs_ab_d', x: 15, y: 12.5, duration: 0.28, dir: 'up', async: true },
      { type: 'effect', kind: 'death_beam', x: 15, y: 7.4, tx: 15, ty: 12.6, color: '#ec4899', duration: 0.48 },
      { type: 'effect', kind: 'impact', x: 15, y: 12.5, color: '#f472b6', duration: 0.45 },
      { type: 'effect', kind: 'shake', duration: 0.38 },
      { type: 'anim', actor: 'cs_ab_d', anim: 'hit', duration: 0.5 },
      { type: 'effect', kind: 'explosion', x: 15, y: 12.5, duration: 0.55 },
      { type: 'move', actor: 'cs_ab_d', x: 15, y: 13.0, duration: 0.35, dir: 'up', async: true },
      { type: 'anim', actor: 'cs_ab_d', anim: 'sleep', duration: 0.6, holdPose: true },
      { type: 'dialogue', speaker: 'Piccolo', character: 'piccolo', expression: 'shocked', text: 'ABEEEEL!! Ele se jogou na frente do disparo para proteger o Liam!' },
      { type: 'move', actor: 'player', x: 15, y: 13.65, duration: 0.45, dir: 'up', run: true },
      { type: 'anim', actor: 'player', anim: 'kneel', duration: 0.6, holdPose: true },
      { type: 'dialogue', speaker: 'Liam', character: 'liam_torn', expression: 'shocked', useKeyPortrait: true, text: 'ABEL! Não... aguente firme, irmão! Por que você fez isso?!' },
      { type: 'dialogue', speaker: 'Abel', character: 'abel', expression: 'smiling', useKeyPortrait: true, text: 'Hehe... agora... estamos quites, irmão... não perca...' },
      { type: 'wait', duration: 0.9 },
      { type: 'remove', actor: 'cs_fr_a' },
      { type: 'remove', actor: 'cs_ab_d' },
      { type: 'remove', actor: 'cs_pic_d' },
    ],
  },

  cs_namek_lssj_awaken: {
    id: 'cs_namek_lssj_awaken',
    title: 'O Lendário Super Saiyajin',
    onCompleteCutscene: 'cs_namek_goku_ssj_duo',
    actions: [
      { type: 'music', track: 'lssj' },
      { type: 'tint', tint: 'namek_storm', alpha: 0.5, duration: 0.7 },
      { type: 'camera', x: 15, y: 13, zoom: 2.8, duration: 0.8 },
      { type: 'anim', actor: 'player', anim: 'kneel', duration: 0.6 },
      { type: 'dialogue', speaker: 'Liam', character: 'liam_torn', expression: 'sad', useKeyPortrait: true, text: '...A risada do Kuririn... o sorriso de despedida do Abel... a promessa que fiz para a Yoru de voltar para casa...' },
      { type: 'wait', duration: 0.5 },
      { type: 'effect', kind: 'shake', duration: 0.55 },
      { type: 'anim', actor: 'player', anim: 'charge', duration: 1.0 },
      { type: 'effect', kind: 'lssj_lightning', x: 15, y: 13, duration: 1.0 },
      { type: 'dialogue', speaker: 'Liam', character: 'liam_torn', expression: 'angry', useKeyPortrait: true, text: 'Chega... CHEGA!! Você tirou o meu passado, tentou quebrar o meu irmão... e agora acabou com tudo que eu amava!' },
      { type: 'sky_cut', kind: 'lssj_aura_sky', duration: 2.8 },
      { type: 'unlockLssj' },
      { type: 'effect', kind: 'aura_burst', x: 15, y: 13, color: '#86efac', duration: 0.8 },
      { type: 'dialogue', speaker: 'Liam', character: 'liam_lssj', expression: 'angry', useKeyPortrait: true, text: 'Freeza... eu sou o Lendário Super Saiyajin. E você vai pagar por cada lágrima derramada neste céu verde!' },
    ],
  },

  cs_namek_goku_ssj_duo: {
    id: 'cs_namek_goku_ssj_duo',
    title: 'Dois Super Saiyajins Contra o Imperador',
    onCompleteFlag: 'frieza_final_fight_start',
    actions: [
      { type: 'music', track: 'lssj' },
      { type: 'spawn', actor: 'cs_gk_ssj', character: 'goku', x: 13, y: 13, dir: 'up', name: 'Goku' },
      { type: 'camera', x: 14, y: 12.6, zoom: 2.5, duration: 0.7 },
      { type: 'anim', actor: 'cs_gk_ssj', anim: 'charge', duration: 0.8 },
      { type: 'effect', kind: 'flash', color: '#fef08a', duration: 0.45 },
      { type: 'setCharacter', actor: 'cs_gk_ssj', character: 'goku_ssj' },
      { type: 'dialogue', speaker: 'Goku', character: 'goku_ssj', expression: 'angry', text: 'Liam... eu também não vou perdoar o que ele fez com o Kuririn! Vamos acabar com isso agora!' },
      { type: 'dialogue', speaker: 'Liam', character: 'liam_lssj', expression: 'determined', useKeyPortrait: true, text: 'Lado a lado, Goku. Vamos mostrar o poder dos Saiyajins!' },
      { type: 'remove', actor: 'cs_gk_ssj' },
      { type: 'startBoss', spawnId: 'boss_frieza_final' },
      { type: 'camera', x: 15, y: 12, reset: true, duration: 0.4 },
    ],
  },

  cs_namek_frieza_defeat: {
    id: 'cs_namek_frieza_defeat',
    title: 'A Decisão de Goku',
    onCompleteFlag: 'frieza_defeated',
    onCompleteCutscene: 'cs_namek_goku_finishes',
    actions: [
      { type: 'music', track: 'aftermath' },
      { type: 'tint', tint: 'crimson', alpha: 0.28, duration: 0.7 },
      { type: 'camera', x: 15, y: 11, zoom: 2.3, duration: 0.8 },
      { type: 'spawn', actor: 'cs_gk_end', character: 'goku_ssj', x: 13.5, y: 11.5, dir: 'right', name: 'Goku' },
      { type: 'effect', kind: 'shake', duration: 0.9 },
      { type: 'effect', kind: 'explosion', x: 16, y: 9.5, duration: 0.7 },
      { type: 'dialogue', speaker: 'Narrador', expression: 'worried', text: 'Ferido e desesperado, Freeza destrói o núcleo de Namekusei! O planeta tem poucos minutos antes de explodir!' },
      { type: 'dialogue', speaker: 'Goku', character: 'goku_ssj', expression: 'determined', text: 'Escute, Liam... o chão inteiro está ruindo. Só temos tempo para uma escolha.' },
      { type: 'remove', actor: 'cs_gk_end' },
    ],
  },

  cs_namek_goku_finishes: {
    id: 'cs_namek_goku_finishes',
    title: 'A Hesitação de Liam',
    onCompleteCutscene: 'cs_namek_destruction',
    actions: [
      { type: 'music', track: 'aftermath' },
      { type: 'tint', tint: 'crimson', alpha: 0.3, duration: 0.7 },
      { type: 'spawn', actor: 'cs_gk_f', character: 'goku_ssj', x: 13.2, y: 11.6, dir: 'right', name: 'Goku' },
      { type: 'camera', x: 14.2, y: 11.6, zoom: 2.5, duration: 0.8 },
      { type: 'dialogue', speaker: 'Goku', character: 'goku_ssj', expression: 'determined', text: 'Liam! Leve a Bulma, o Gohan e os outros para a nave! Eu termino a luta com o Freeza sozinho!' },
      { type: 'emote', actor: 'player', emote: 'dots', duration: 0.9 },
      { type: 'dialogue', speaker: 'Liam', character: 'liam_lssj', expression: 'shocked', useKeyPortrait: true, text: 'Não... não posso te deixar aqui! Eu voltei da morte pra lutar do seu lado!' },
      { type: 'move', actor: 'cs_gk_f', x: 14.2, y: 11.6, duration: 0.55, dir: 'right' },
      { type: 'dialogue', speaker: 'Goku', character: 'goku_ssj', expression: 'smiling', text: 'A Bulma, a Yoru e o Abel precisam de você, Liam. Você é a luz de quem espera na Terra. Seja o pilar deles por mim!' },
      { type: 'anim', actor: 'player', anim: 'kneel', duration: 0.5 },
      { type: 'wait', duration: 0.7 },
      { type: 'dialogue', speaker: 'Liam', character: 'liam_lssj', expression: 'crying', useKeyPortrait: true, text: '...Volte vivo, Goku. É uma promessa.' },
      { type: 'fly_move', actor: 'player', x: 16.5, y: 14, duration: 0.7, dir: 'down' },
      { type: 'remove', actor: 'cs_gk_f' },
    ],
  },

  cs_namek_destruction: {
    id: 'cs_namek_destruction',
    title: 'Explosão de Namekusei',
    onCompleteCutscene: 'cs_epilogue_return',
    actions: [
      { type: 'sfx', id: 'explosion' },
      { type: 'effect', kind: 'shake', duration: 0.7 },
      { type: 'effect', kind: 'beam', x: 12, y: 11, tx: 16, ty: 8, color: '#fde047', duration: 0.9 },
      { type: 'effect', kind: 'flash', color: '#fef9c3', duration: 0.45 },
      { type: 'dialogue', speaker: 'Goku', character: 'goku_ssj', expression: 'angry', text: 'SEU IDIOTA!!' },
      { type: 'sky_cut', kind: 'namek_explosion', duration: 3.0 },
      { type: 'dialogue', speaker: 'Narrador', expression: 'sad', text: 'Goku derrota Freeza em um último choque lendário... mas desaparece junto com Namekusei em meio às chamas do espaço.' },
      { type: 'fade', to: 1, color: '#090d16', duration: 1.0 },
    ],
  },

  cs_epilogue_return: {
    id: 'cs_epilogue_return',
    title: 'Retorno à Terra',
    onCompleteFlag: 'namek_epilogue_started',
    onCompleteCutscene: 'cs_epilogue_abel_zfighter',
    actions: [
      { type: 'teleport', mapId: 'kame_lookout', x: 11, y: 10, dir: 'up' },
      { type: 'music', track: 'epilogue' },
      { type: 'tint', tint: 'dawn', alpha: 0.14, duration: 0.8 },
      { type: 'fade', to: 0, duration: 0.9 },
      { type: 'sky_cut', kind: 'shenron_sky', duration: 2.6 },
      { type: 'effect', kind: 'light_burst', x: 11, y: 9, color: '#fde047', duration: 0.7 },
      { type: 'emote', actor: 'bulma_kl', emote: 'heart', duration: 0.9 },
      { type: 'dialogue', speaker: 'Narrador', expression: 'happy', text: 'Na Terra, as Esferas do Dragão restauram Kuririn, Abel e todas as vítimas de Freeza. Goku, porém, continua desaparecido entre as estrelas.' },
    ],
  },

  cs_epilogue_abel_zfighter: {
    id: 'cs_epilogue_abel_zfighter',
    title: 'O Mais Novo Guerreiro Z',
    onCompleteCutscene: 'cs_epilogue_liam_bulma_1',
    actions: [
      { type: 'camera', x: 11.5, y: 9, zoom: 2.3, duration: 0.8 },
      { type: 'move', actor: 'piccolo_kl', x: 13, y: 9, duration: 0.8, dir: 'left', async: true },
      { type: 'move', actor: 'abel_kl', x: 10, y: 9, duration: 0.8, dir: 'right' },
      { type: 'dialogue', speaker: 'Piccolo', character: 'piccolo', expression: 'smiling', text: 'Abel... você enfrentou Freeza de frente e deu a vida pelo seu irmão. Você é oficialmente um Guerreiro Z.' },
      { type: 'dialogue', speaker: 'Abel', character: 'abel', expression: 'emotional', useKeyPortrait: true, text: 'Obrigado, Piccolo. Como o segundo guerreiro mais forte da Terra... vou proteger todos ao lado do Liam.' },
      { type: 'emote', actor: 'kuririn_kl', emote: 'music', duration: 0.9 },
      { type: 'dialogue', speaker: 'Kuririn', character: 'kuririn', expression: 'happy', text: 'Com Liam no topo e Abel logo atrás, a Terra está em boas mãos até Goku voltar!' },
    ],
  },

  cs_epilogue_liam_bulma_1: {
    id: 'cs_epilogue_liam_bulma_1',
    title: 'A Promessa Cumprida',
    onCompleteCutscene: 'cs_epilogue_liam_bulma_2',
    actions: [
      { type: 'music', track: 'epilogue' },
      { type: 'move', actor: 'bulma_kl', x: 11.5, y: 11, duration: 0.9, dir: 'up' },
      { type: 'move', actor: 'player', x: 10.5, y: 11, duration: 0.8, dir: 'right' },
      { type: 'camera', x: 11, y: 11, zoom: 2.8, duration: 0.9 },
      { type: 'effect', kind: 'fireflies', duration: 1.5, async: true },
      { type: 'emote', actor: 'bulma_kl', emote: 'heart', duration: 1.0 },
      { type: 'dialogue', speaker: 'Bulma', character: 'bulma', expression: 'smiling', useKeyPortrait: true, text: 'Ei, homem mais forte da Terra... você ainda me deve aquele jantar que prometeu.' },
      { type: 'dialogue', speaker: 'Liam', character: 'liam', expression: 'smiling', useKeyPortrait: true, text: 'Hoje, amanhã e todos os dias que vierem, Bulma.' },
    ],
  },

  cs_epilogue_liam_bulma_2: {
    id: 'cs_epilogue_liam_bulma_2',
    title: 'Um Novo Amanhecer · Início do Arco 3',
    onCompleteFlag: 'namek_epilogue_done',
    actions: [
      { type: 'tint', tint: 'dawn', alpha: 0.22, duration: 0.7 },
      { type: 'effect', kind: 'season_petals', duration: 1.8, async: true },
      { type: 'sky_cut', kind: 'dawn_couple', duration: 3.0 },
      { type: 'dialogue', speaker: 'Bulma', character: 'bulma', expression: 'smiling', useKeyPortrait: true, text: 'Sabe... olhando esse horizonte, sinto que finalmente podemos respirar e construir um futuro juntos.' },
      { type: 'dialogue', speaker: 'Liam', character: 'liam', expression: 'affectionate', useKeyPortrait: true, text: 'Com você, a mãe, o Abel e todos os nossos amigos... eu nunca tive medo do amanhã.' },
      { type: 'dialogue', speaker: 'Narrador', expression: 'smiling', text: 'Liam torna-se o #1 da Terra e começa a namorar Bulma. Abel torna-se o #2 e um Guerreiro Z. Goku permanece desaparecido... e alguns anos depois, uma nova geração está prestes a despertar.' },
      { type: 'setFlag', flag: 'arc3_unlocked', value: true },
      { type: 'teleport', mapId: 'briefs_home', x: 10, y: 10, dir: 'up' },
    ],
  },

  cs_side_namek_dende: {
    id: 'cs_side_namek_dende',
    title: 'A Água Sagrada de Namek',
    onCompleteFlag: 'side_namek_dende_done',
    actions: [
      { type: 'spawn', actor: 'cs_nd_dende', character: 'dende', name: 'Dende', x: 14, y: 5.5, dir: 'right' },
      { type: 'move', actor: 'player', x: 15.8, y: 5.5, duration: 0.55, dir: 'left' },
      { type: 'effect', kind: 'aura_burst', color: '#4ade80', duration: 0.65 },
      { type: 'dialogue', speaker: 'Dende', character: 'dende', expression: 'happy', text: 'As árvores ajisa que plantamos devolvem vida ao nosso planeta inteiro. Cuidar delas exige paciência.' },
      { type: 'emote', actor: 'cs_nd_dende', emote: 'spark', duration: 0.7 },
      { type: 'dialogue', speaker: 'Dende', character: 'dende', expression: 'smiling', text: 'Use esta infusão sagrada! Quando a batalha pesar, lembre-se de que Namekusei está torcendo por vocês.' },
      { type: 'remove', actor: 'cs_nd_dende' },
    ],
  },

  cs_side_namek_bulma_beacon: {
    id: 'cs_side_namek_bulma_beacon',
    title: 'O Sinal do Rastreador',
    onCompleteFlag: 'side_namek_bulma_done',
    actions: [
      { type: 'spawn', actor: 'cs_nb_bulma', character: 'bulma', name: 'Bulma', x: 11.5, y: 14, dir: 'right' },
      { type: 'move', actor: 'player', x: 13.2, y: 14, duration: 0.55, dir: 'left' },
      { type: 'emote', actor: 'cs_nb_bulma', emote: 'sweat', duration: 0.65 },
      { type: 'dialogue', speaker: 'Bulma', character: 'bulma', expression: 'sad', useKeyPortrait: true, text: 'Sabe, esse céu verde até parece bonito... mas toda vez que o radar apita perto do Vegeta meu coração gela.' },
      { type: 'dialogue', speaker: 'Bulma', character: 'bulma', expression: 'determined', useKeyPortrait: true, text: 'Eu não vou deixar vocês enfrentarem esse império sozinhos. Calibrei um kit de emergência — volta inteiro, combinado?' },
      { type: 'emote', actor: 'cs_nb_bulma', emote: 'heart', duration: 0.7 },
      { type: 'remove', actor: 'cs_nb_bulma' },
    ],
  },
};

export const NAMEK_DIALOGUES: Record<string, (flags: Record<string, boolean>, counters: Record<string, number>, ctx?: DialogueContext) => DialogueLine[]> = {
  kami_lookout: (flags) => [
    {
      speaker: 'Kami-Sama',
      character: 'kami',
      expression: flags.kami_warning_seen ? 'neutral' : 'worried',
      text: flags.namek_epilogue_done
        ? 'A Terra repousa em paz graças a Liam e Abel. Um dia Goku encontrará o caminho de volta.'
        : flags.kami_warning_seen
          ? 'A Nave Cápsula está pronta ao leste. Reúnam as Esferas de Namekusei e tragam a luz de volta.'
          : 'Aproxime-se do altar central. Preciso compartilhar uma visão urgente sobre Namekusei.',
    },
  ],
  piccolo_lookout: (flags, _counters, ctx) => {
    const hero = ctx?.playableCharacter ?? (flags.namek_epilogue_done ? 'liam' : 'abel');
    const text = hero === 'abel'
      ? (flags.namek_epilogue_done
        ? 'Treine duro, Abel. Você conquistou seu lugar entre os Guerreiros Z.'
        : 'Estou pronto para partir ao seu lado, Abel.')
      : hero === 'hana'
        ? 'Mantenha o foco, Hana. Sua força cresce a cada dia.'
        : (flags.namek_epilogue_done
          ? 'Treine duro, Liam. Abel já está quase no seu ritmo.'
          : 'Estamos contando com você para liderar, Liam.');
    return [{ speaker: 'Piccolo', character: 'piccolo', expression: 'neutral', text }];
  },
  abel_lookout: (flags, _counters, ctx) => {
    const hero = ctx?.playableCharacter ?? (flags.namek_epilogue_done ? 'liam' : 'abel');
    return [
      {
        speaker: 'Abel',
        character: 'abel',
        expression: 'determined',
        useKeyPortrait: true,
        text: hero === 'abel'
          ? 'Eu jurei proteger a Terra enquanto o meu irmão não volta. Não vou recuar.'
          : flags.namek_epilogue_done
            ? 'Segundo mais forte da Terra... por enquanto, irmão! Quando quiser treinar, é só chamar.'
            : 'Nunca mais vamos deixar alguém cair sem lutar.',
      },
    ];
  },
  bulma_lookout: (flags, _counters, ctx) => {
    const hero = ctx?.playableCharacter ?? (flags.namek_epilogue_done ? 'liam' : 'abel');
    const text = hero === 'liam'
      ? (flags.namek_epilogue_done
        ? 'O jantar está reservado! E nada de chegar atrasado, viu, Sr. Lendário Super Saiyajin?'
        : 'A Nave Cápsula está calibrada ao máximo. Confia em mim, Liam!')
      : hero === 'abel'
        ? (flags.namek_epilogue_done
          ? 'Obrigada por cuidar de todo mundo em Namekusei, Abel. A nave e o laboratório estão sempre abertos para você!'
          : 'A Nave Cápsula está calibrada ao máximo. Vamos trazer o seu irmão de volta, Abel!')
        : 'A Nave Cápsula está calibrada ao máximo. Confia em mim!';
    return [
      {
        speaker: 'Bulma',
        character: 'bulma',
        expression: flags.namek_epilogue_done ? 'happy' : 'determined',
        useKeyPortrait: true,
        text,
      },
    ];
  },
  kuririn_lookout: () => [
    { speaker: 'Kuririn', character: 'kuririn', expression: 'happy', text: 'Se precisar de reforço, é só gritar! Kienzan sempre pronto!' },
  ],
  gohan_lookout: (flags, _counters, ctx) => {
    const hero = ctx?.playableCharacter ?? (flags.namek_epilogue_done ? 'liam' : 'abel');
    return [
      {
        speaker: 'Gohan',
        character: 'gohan',
        expression: 'determined',
        text: hero === 'abel'
          ? 'Eu também vou ficar forte como você e o tio Liam!'
          : 'Eu também vou ficar forte como você e o tio Abel!',
      },
    ];
  },
  kaiosama_planet: (flags) => [
    {
      speaker: 'Sr. Kaioh',
      character: 'kaiosama',
      expression: 'happy',
      useKeyPortrait: true,
      text: flags.kaioken_mastered
        ? 'Use o Kaioken [V] com sabedoria, garoto! Quer repetir o desafio do Bubbles ou descansar?'
        : 'Tente acompanhar o veloz Bubbles sob gravidade 10x ou venha me enfrentar no centro do planeta!',
      choices: [
        { label: 'Desafio: Perseguição ao Bubbles (Z-Orbs)', trainingChallenge: 'bubbles_chase' },
        { label: 'Descansar e recuperar Vida/Ki', action: 'heal' },
        { label: 'Entendido!' },
      ],
    },
  ],
  bulma_ship: () => [
    { speaker: 'Bulma', character: 'bulma', expression: 'smiling', useKeyPortrait: true, text: 'Os motores de gravidade estão estáveis. Logo entraremos na órbita de Namekusei!' },
  ],
  piccolo_ship: (_flags, _counters, ctx) => {
    const hero = ctx?.playableCharacter ?? 'abel';
    const name = hero === 'liam' ? 'Liam' : hero === 'hana' ? 'Hana' : hero === 'gohan' ? 'Gohan' : 'Abel';
    return [{ speaker: 'Piccolo', character: 'piccolo', expression: 'neutral', text: `Aproveite a viagem para afiar seus reflexos, ${name}.` }];
  },
  kuririn_ship: () => [
    { speaker: 'Kuririn', character: 'kuririn', expression: 'happy', text: 'Incrível estar viajando pelo espaço numa nave da Corporação Cápsula!' },
  ],
  gohan_ship: (_flags, _counters, ctx) => {
    const hero = ctx?.playableCharacter ?? 'abel';
    return [
      {
        speaker: 'Gohan',
        character: 'gohan',
        expression: 'determined',
        text: hero === 'liam'
          ? 'Vamos proteger Namekusei juntos, Liam!'
          : 'Vamos salvar o Sr. Piccolo de novo se precisar — e trazer o Liam de volta!',
      },
    ];
  },
  bulma_namek: (flags) => [
    {
      speaker: 'Bulma',
      character: 'bulma',
      expression: 'determined',
      useKeyPortrait: true,
      text: 'Estou monitorando os sinais das Esferas pelo Radar! Precisando de suprimentos, é só falar.',
      choices: [
        { label: 'Recuperar Vida/Ki na nave', action: 'heal' },
        { label: 'Abrir loja de cápsulas', action: 'shop' },
        ...(!flags.side_namek_bulma_done
          ? [{ label: 'Calibrar o sinalizador com Bulma', startCutscene: 'cs_side_namek_bulma_beacon', affection: 1, bondKey: 'bulmaBond' as const }]
          : []),
        { label: 'Valeu, Bulma!' },
      ],
    },
  ],
  kuririn_namek: () => [
    { speaker: 'Kuririn', character: 'kuririn', expression: 'determined', text: 'As patrulhas de Freeza estão por toda parte. Vamos avançar com cautela!' },
  ],
  gohan_namek: () => [
    { speaker: 'Gohan', character: 'gohan', expression: 'determined', text: 'A vila de Namekusei fica ao norte. Sinto muitos Ki lá!' },
  ],
  piccolo_namek: () => [
    { speaker: 'Piccolo', character: 'piccolo', expression: 'neutral', text: 'Mantenha o foco. Aqui o ar é calmo, mas a tempestade já começou.' },
  ],
  moori_village: (flags) => [
    {
      speaker: 'Ancião Moori',
      character: 'moori',
      expression: 'neutral',
      text: 'Obrigado por defenderem nossa vila, guerreiros da Terra. A Fortaleza de Freeza fica ao norte.',
      choices: [
        ...(!flags.side_namek_elders_done
          ? [{ label: 'Ouvir a história das árvores ajisa', startCutscene: 'cs_side_namek_elders_lore' }]
          : []),
        { label: 'Seguiremos protegendo Namek!' },
      ],
    },
  ],
  sw_oni_guard: (flags) => [
    {
      speaker: 'Ogro Guardião',
      character: 'elder',
      expression: flags.snake_way_cleared ? 'happy' : 'determined',
      text: flags.snake_way_cleared
        ? 'Você já provou sua determinação! Siga para o leste até o Planeta do Senhor Kaioh.'
        : 'Alto lá, viajante! Muitos desistem no meio do Caminho da Serpente. Você promete nunca cair da estrada nem desistir da Terra?',
      choices: flags.snake_way_cleared
        ? [{ label: 'Obrigado pela passagem!' }]
        : [
            { label: 'Eu juro atravessar até o fim!', setFlag: 'snake_way_cleared', heal: true },
            { label: 'Ainda estou recuperando o fôlego.' },
          ],
    },
  ],
  dende_village: (flags) => [
    {
      speaker: 'Dende',
      character: 'dende',
      expression: 'happy',
      text: 'Posso curar seus ferimentos com a minha energia Namekuseijin!',
      choices: [
        { label: 'Curar Vida e Ki completamente', action: 'heal' },
        ...(!flags.side_namek_dende_done
          ? [{ label: 'Ouvir sobre a Água Sagrada de Namek', startCutscene: 'cs_side_namek_dende' }]
          : []),
        { label: 'Obrigado, Dende!' },
      ],
    },
  ],
  vegeta_namek: () => [
    { speaker: 'Vegeta', character: 'vegeta', expression: 'angry', useKeyPortrait: true, text: 'Hmph! Não atrapalhe meu caminho. As Esferas de Namekusei serão minhas!' },
  ],
  goku_namek: () => [
    { speaker: 'Goku', character: 'goku', expression: 'smiling', text: 'Pronto pra derrubar o Freeza? Vamos dar tudo o que temos!' },
  ],
};
