import type { CutsceneDef, DialogueContext, DialogueLine } from '../types';
import { NAMEK_CUTSCENES, NAMEK_DIALOGUES } from './storyNamek';
import { ARC3_CUTSCENES, ARC3_DIALOGUES } from './storyArc3';
import { ARC4_CUTSCENES, ARC4_DIALOGUES } from './storyArc4';

export const CUTSCENES: Record<string, CutsceneDef> = {
  cs_origin_arrival: {
    id: 'cs_origin_arrival',
    title: 'A Noite em que o Céu Caiu',
    actions: [
      { type: 'fade', to: 1, duration: 0.05 },
      { type: 'tint', tint: 'night', alpha: 0.6, duration: 0.05 },
      { type: 'ambience', kind: 'night_forest' },
      { type: 'music', track: 'origin_night' },
      { type: 'spawn', actor: 'yoru_cs', character: 'yoru', x: 4.5, y: 7.5, dir: 'right', name: 'Yoru' },
      { type: 'camera', x: 9.5, y: 7.5, duration: 0.05, zoom: 2.0 },
      { type: 'effect', kind: 'fireflies', duration: 0.8, async: true },
      { type: 'fade', to: 0, duration: 1.1 },
      { type: 'banner', title: 'ANOS ATRÁS', subtitle: 'Floresta de Bambu · Noite Silenciosa', duration: 2.6 },
      { type: 'effect', kind: 'fireflies', duration: 0.8, async: true },
      { type: 'move', actor: 'yoru_cs', x: 8.6, y: 7.5, duration: 2.2, dir: 'right' },
      { type: 'wait', duration: 0.45 },
      { type: 'dialogue', speaker: 'Yoru', character: 'yoru', expression: 'tired', text: 'Finalmente silêncio... Só mais alguns minutos e chego em casa antes do orvalho esfriar.' },
      { type: 'sfx', id: 'pod_whistle' },
      { type: 'face', actor: 'yoru_cs', dir: 'up' },
      { type: 'emote', actor: 'yoru_cs', emote: '!', duration: 0.9 },
      { type: 'wait', duration: 0.35 },
      { type: 'dialogue', speaker: 'Yoru', character: 'yoru', expression: 'shocked', text: 'Espera... o que é aquela luz rasgando o céu?!' },
      { type: 'music', track: 'pod_tension' },
      { type: 'sky_cut', kind: 'night_sky_pod', duration: 2.8 },
      { type: 'camera', x: 13.5, y: 7.4, duration: 0.45, zoom: 1.85 },
      { type: 'pod_crash', x: 15, y: 7.5, duration: 1.65 },
      { type: 'prop', id: 'crater_light', kind: 'crater_glow', x: 15, y: 7.5, glow: true },
      { type: 'prop', id: 'smoke_a', kind: 'smoke_plume', x: 15, y: 6.9 },
      { type: 'effect', kind: 'smoke', x: 15, y: 7.4, duration: 0.6, async: true },
      { type: 'effect', kind: 'light_burst', x: 15, y: 7.4, color: '#fb923c', duration: 0.55, async: true },
      { type: 'emote', actor: 'yoru_cs', emote: '!', duration: 0.8 },
      { type: 'dialogue', speaker: 'Yoru', character: 'yoru', expression: 'scared', text: 'Caiu perto da clareira leste! Preciso ver o que é isso antes que o fogo se espalhe!' },
      { type: 'camera', x: 12.8, y: 7.5, duration: 0.9, zoom: 2.15 },
      { type: 'move', actor: 'yoru_cs', x: 13.1, y: 7.5, duration: 1.25, dir: 'right', run: true },
      { type: 'anim', actor: 'yoru_cs', anim: 'idle', duration: 0.25 },
      { type: 'camera', x: 14.3, y: 7.4, duration: 0.55, zoom: 2.45 },
      { type: 'emote', actor: 'yoru_cs', emote: '?', duration: 1.0 },
      { type: 'dialogue', speaker: 'Yoru', character: 'yoru', expression: 'shocked', text: 'Uma... esfera de metal? Isso não é nenhum avião ou cápsula que eu já tenha visto...' },
      { type: 'move', actor: 'yoru_cs', x: 14.1, y: 7.55, duration: 0.65, dir: 'right' },
      { type: 'sfx', id: 'chime' },
      { type: 'prop', id: 'pod_active', kind: 'saiyan_pod_wreck', x: 15, y: 7.5, open: true, glow: true },
      { type: 'effect', kind: 'smoke', x: 15, y: 7.3, duration: 0.45, async: true },
      { type: 'sfx', id: 'baby_cry' },
      { type: 'emote', actor: 'yoru_cs', emote: '!', duration: 1.1 },
      { type: 'wait', duration: 0.45 },
      { type: 'dialogue', speaker: 'Yoru', character: 'yoru', expression: 'shocked', text: 'Espera... tem alguém respirando lá dentro! Um... bebê?!' },
      { type: 'dialogue', speaker: 'Bebê', character: 'liam_baby', expression: 'crying', text: 'Uééé... uáá...' },
      { type: 'dialogue', speaker: 'Yoru', character: 'yoru', expression: 'worried', text: 'Ei, calma, calma... você está vivo. Como uma criança tão pequena veio parar dentro disso?' },
      { type: 'anim', actor: 'yoru_cs', anim: 'kneel', duration: 0.6 },
      { type: 'prop', id: 'pod_active', kind: 'saiyan_pod_wreck', x: 15, y: 7.5, open: true, glow: false },
      { type: 'setCharacter', actor: 'yoru_cs', character: 'yoru_holding_baby' },
      { type: 'anim', actor: 'yoru_cs', anim: 'cradle', duration: 1.2, async: true },
      { type: 'sfx', id: 'baby_giggle' },
      { type: 'emote', actor: 'yoru_cs', emote: 'dots', duration: 1.1 },
      { type: 'dialogue', speaker: 'Bebê', character: 'liam_baby', expression: 'smiling', text: '...Mmn... *agarra o colarinho de Yoru com a mãozinha*' },
      { type: 'music', track: 'origin_night' },
      { type: 'emote', actor: 'yoru_cs', emote: 'heart', duration: 1.2 },
      { type: 'dialogue', speaker: 'Yoru', character: 'yoru', expression: 'emotional', text: 'Olha só essas mãos pequenininhas... você está gelado. Eu não sei de onde você veio, pequeno... mas não vou deixar você sozinho nesta floresta.' },
      { type: 'camera', x: 12.6, y: 7.5, duration: 0.85, zoom: 1.95 },
      { type: 'move', actor: 'yoru_cs', x: 8.8, y: 7.5, duration: 2.0, dir: 'left' },
      { type: 'camera', x: 14.5, y: 7.5, duration: 1.1, zoom: 2.05 },
      { type: 'wait', duration: 0.6 },
      { type: 'fade', to: 1, duration: 0.9 },
      { type: 'remove', actor: 'yoru_cs' },
    ],
    onCompleteCutscene: 'cs_origin_first_days',
  },

  cs_origin_first_days: {
    id: 'cs_origin_first_days',
    title: 'Os Primeiros Dias',
    actions: [
      { type: 'teleport', mapId: 'yoru_home', x: 10, y: 9.5, dir: 'down' },
      { type: 'tint', tint: 'warm_indoor', alpha: 0.34, duration: 0.05 },
      { type: 'ambience', kind: 'indoor_warm' },
      { type: 'music', track: 'childhood' },
      { type: 'prop', id: 'crib_1', kind: 'crib', x: 10.7, y: 8.35, glow: false },
      { type: 'prop', id: 'lamp_1', kind: 'lantern', x: 9.2, y: 8.1 },
      { type: 'prop', id: 'blanket_1', kind: 'blanket', x: 10.1, y: 9.2 },
      { type: 'spawn', actor: 'yoru_cs', character: 'yoru_holding_baby', x: 9.7, y: 9.2, dir: 'right', name: 'Yoru' },
      { type: 'camera', x: 10.2, y: 8.6, duration: 0.05, zoom: 2.4 },
      { type: 'fade', to: 0, duration: 0.9 },
      { type: 'banner', title: 'PRIMEIROS DIAS', subtitle: 'Um Novo Lar no Vale', duration: 2.3 },
      { type: 'move', actor: 'yoru_cs', x: 10.35, y: 8.55, duration: 0.85, dir: 'right' },
      { type: 'prop', id: 'crib_1', kind: 'crib', x: 10.7, y: 8.35, glow: true },
      { type: 'setCharacter', actor: 'yoru_cs', character: 'yoru' },
      { type: 'emote', actor: 'yoru_cs', emote: 'sweat', duration: 1.0 },
      { type: 'dialogue', speaker: 'Yoru', character: 'yoru', expression: 'worried', text: 'Acho... acho que improvisei um berço decente. E esse paninho... pronto, agora não escorrega.' },
      { type: 'wait', duration: 0.35 },
      { type: 'tint', tint: 'night', alpha: 0.56, duration: 0.7 },
      { type: 'sfx', id: 'baby_cry' },
      { type: 'emote', actor: 'yoru_cs', emote: '!', duration: 0.9 },
      { type: 'anim', actor: 'yoru_cs', anim: 'tired', duration: 0.9, async: true },
      { type: 'dialogue', speaker: 'Yoru', character: 'yoru', expression: 'tired', text: 'De novo às três da manhã... *boceja* Eu mal fechei os olhos hoje...' },
      { type: 'move', actor: 'yoru_cs', x: 10.2, y: 8.45, duration: 0.55, dir: 'right' },
      { type: 'prop', id: 'crib_1', kind: 'crib', x: 10.7, y: 8.35, glow: false },
      { type: 'setCharacter', actor: 'yoru_cs', character: 'yoru_holding_baby' },
      { type: 'anim', actor: 'yoru_cs', anim: 'cradle', duration: 1.4, async: true },
      { type: 'wait', duration: 0.55 },
      { type: 'dialogue', speaker: 'Yoru', character: 'yoru', expression: 'affectionate', text: 'Shhh... estou aqui, pequeno. Tá tudo bem. Não tem mais frio nem fumaça aqui fora.' },
      { type: 'sfx', id: 'baby_giggle' },
      { type: 'emote', actor: 'yoru_cs', emote: 'heart', duration: 1.2 },
      { type: 'dialogue', speaker: 'Yoru', character: 'yoru', expression: 'smiling', text: 'Vou te chamar de Liam. Um nome simples, firme... pra combinar com alguém que caiu do céu e decidiu ficar.' },
      { type: 'fade', to: 1, duration: 0.75 },
      { type: 'remove', actor: 'yoru_cs' },
    ],
    onCompleteCutscene: 'cs_origin_first_months',
  },

  cs_origin_first_months: {
    id: 'cs_origin_first_months',
    title: 'Os Primeiros Meses',
    actions: [
      { type: 'tint', tint: 'dawn', alpha: 0.16, duration: 0.05 },
      { type: 'prop', id: 'crib_1', kind: 'crib', x: 11.4, y: 8.1, glow: false },
      { type: 'prop', id: 'lamp_1', kind: 'lantern', x: 9.0, y: 8.1, remove: true },
      { type: 'prop', id: 'blanket_1', kind: 'blanket', x: 10.1, y: 9.1 },
      { type: 'prop', id: 'toy_1', kind: 'toy_ball', x: 10.7, y: 9.25, glow: true },
      { type: 'prop', id: 'bowl_1', kind: 'bowl', x: 9.4, y: 8.85 },
      { type: 'prop', id: 'tea_1', kind: 'tea_set', x: 8.6, y: 8.2 },
      { type: 'spawn', actor: 'baby_cs', character: 'liam_baby', x: 10.0, y: 9.15, dir: 'up', name: 'Liam' },
      { type: 'spawn', actor: 'yoru_cs', character: 'yoru', x: 8.9, y: 8.5, dir: 'down', name: 'Yoru' },
      { type: 'camera', x: 10.1, y: 8.75, duration: 0.05, zoom: 2.4 },
      { type: 'fade', to: 0, duration: 0.8 },
      { type: 'banner', title: 'PRIMEIROS MESES', subtitle: 'Risos, Caos e Rotina', duration: 2.2 },
      { type: 'anim', actor: 'baby_cs', anim: 'reach', duration: 0.9, async: true },
      { type: 'sfx', id: 'baby_giggle' },
      { type: 'emote', actor: 'baby_cs', emote: 'music', duration: 1.0 },
      { type: 'dialogue', speaker: 'Liam', character: 'liam_baby', expression: 'happy', text: 'Gaaah! *estica os bracinhos rindo ao reconhecer Yoru*' },
      { type: 'move', actor: 'yoru_cs', x: 9.7, y: 8.75, duration: 0.55, dir: 'down' },
      { type: 'anim', actor: 'yoru_cs', anim: 'smile', duration: 0.6, async: true },
      { type: 'dialogue', speaker: 'Yoru', character: 'yoru', expression: 'affectionate', text: 'Olha quem já lembra do rosto da mamãe! E ei — tira o pé da tigela de arroz, seu pestinha!' },
      { type: 'emote', actor: 'yoru_cs', emote: 'anger', duration: 0.9 },
      { type: 'dialogue', speaker: 'Yoru', character: 'yoru', expression: 'annoyed', text: 'Incrível... você derrubou a tigela, enrolou a cauda no meu pulso e ainda tá rindo da minha cara!' },
      { type: 'sfx', id: 'baby_giggle' },
      { type: 'emote', actor: 'baby_cs', emote: 'heart', duration: 1.0 },
      { type: 'dialogue', speaker: 'Yoru', character: 'yoru', expression: 'happy', text: 'Haha... tá bom, não consigo ficar brava por muito tempo. Quando você dormir, finalmente vou tomar meu chá em paz.' },
      { type: 'anim', actor: 'baby_cs', anim: 'sleep', duration: 2.2, async: true },
      { type: 'move', actor: 'yoru_cs', x: 8.65, y: 8.5, duration: 0.7, dir: 'up' },
      { type: 'anim', actor: 'yoru_cs', anim: 'sit', duration: 1.0, async: true },
      { type: 'tint', tint: 'warm_indoor', alpha: 0.25, duration: 0.65 },
      { type: 'dialogue', speaker: 'Yoru', character: 'yoru', expression: 'tired', text: 'Eu tinha uma vida tão calma antes... Mas quando ele ficou com febre semana passada, percebi o quanto eu já não queria perder esse menino por nada.' },
      { type: 'fade', to: 1, duration: 0.75 },
      { type: 'remove', actor: 'baby_cs' },
      { type: 'remove', actor: 'yoru_cs' },
    ],
    onCompleteCutscene: 'cs_origin_first_years',
  },

  cs_origin_first_years: {
    id: 'cs_origin_first_years',
    title: 'Os Primeiros Anos',
    actions: [
      { type: 'tint', tint: 'day', alpha: 0.0, duration: 0.05 },
      { type: 'prop', id: 'crib_1', kind: 'crib', x: 11.4, y: 8.1, remove: true },
      { type: 'prop', id: 'blanket_1', kind: 'blanket', x: 10.1, y: 9.1, remove: true },
      { type: 'prop', id: 'bowl_1', kind: 'bowl', x: 9.4, y: 8.85, remove: true },
      { type: 'prop', id: 'tea_1', kind: 'tea_set', x: 8.6, y: 8.2, remove: true },
      { type: 'prop', id: 'toy_1', kind: 'toy_ball', x: 11.1, y: 9.25, glow: true },
      { type: 'spawn', actor: 'toddler_cs', character: 'liam_toddler', x: 9.0, y: 9.25, dir: 'right', name: 'Liam' },
      { type: 'spawn', actor: 'yoru_cs', character: 'yoru', x: 10.9, y: 8.95, dir: 'left', name: 'Yoru' },
      { type: 'camera', x: 10.1, y: 8.9, duration: 0.05, zoom: 2.35 },
      { type: 'fade', to: 0, duration: 0.8 },
      { type: 'banner', title: 'PRIMEIROS ANOS', subtitle: 'Passos, Palavras e Descobertas', duration: 2.2 },
      { type: 'anim', actor: 'toddler_cs', anim: 'crawl', duration: 1.0, async: true },
      { type: 'move', actor: 'toddler_cs', x: 9.8, y: 9.25, duration: 1.05, dir: 'right' },
      { type: 'anim', actor: 'toddler_cs', anim: 'wobble_walk', duration: 1.15, async: true },
      { type: 'move', actor: 'toddler_cs', x: 10.55, y: 9.1, duration: 1.15, dir: 'right' },
      { type: 'emote', actor: 'yoru_cs', emote: 'spark', duration: 1.0 },
      { type: 'dialogue', speaker: 'Yoru', character: 'yoru', expression: 'happy', text: 'Isso, Liam! Um passinho de cada vez — tô aqui!' },
      { type: 'sfx', id: 'baby_giggle' },
      { type: 'anim', actor: 'toddler_cs', anim: 'laugh', duration: 0.7, async: true },
      { type: 'dialogue', speaker: 'Liam', character: 'liam_toddler', expression: 'happy', text: 'Ma... mãe! Bola!' },
      { type: 'emote', actor: 'yoru_cs', emote: 'heart', duration: 1.2 },
      { type: 'dialogue', speaker: 'Yoru', character: 'yoru', expression: 'emotional', text: 'Ah, você falou... falou "mãe"! Vem cá!' },
      { type: 'anim', actor: 'toddler_cs', anim: 'leap', duration: 0.45, async: true },
      { type: 'effect', kind: 'impact', x: 11.1, y: 9.2, color: '#fde047', duration: 0.35 },
      { type: 'emote', actor: 'yoru_cs', emote: 'sweat', duration: 0.9 },
      { type: 'dialogue', speaker: 'Yoru', character: 'yoru', expression: 'shocked', text: 'Espera... você acabou de quicar essa bola por cima do telhado com um toque?! E ainda tem essa força toda...' },
      { type: 'tint', tint: 'storm', alpha: 0.42, duration: 0.55 },
      { type: 'sfx', id: 'thunder' },
      { type: 'effect', kind: 'shake', duration: 0.35 },
      { type: 'anim', actor: 'toddler_cs', anim: 'scared', duration: 0.9, async: true },
      { type: 'emote', actor: 'toddler_cs', emote: '!', duration: 0.9 },
      { type: 'dialogue', speaker: 'Liam', character: 'liam_toddler', expression: 'scared', text: 'M-mãe! Barulho alto!' },
      { type: 'move', actor: 'toddler_cs', x: 10.65, y: 9.0, duration: 0.45, dir: 'right', run: true },
      { type: 'move', actor: 'yoru_cs', x: 10.75, y: 9.0, duration: 0.3, dir: 'left' },
      { type: 'anim', actor: 'yoru_cs', anim: 'kneel', duration: 1.0, async: true },
      { type: 'dialogue', speaker: 'Yoru', character: 'yoru', expression: 'affectionate', text: 'É só o trovão, meu filho. Pode segurar firme... mesmo alguém tão forte pode ter medo às vezes.' },
      { type: 'tint', tint: 'dusk', alpha: 0.24, duration: 0.9 },
      { type: 'anim', actor: 'yoru_cs', anim: 'sit', duration: 1.4, async: true },
      { type: 'anim', actor: 'toddler_cs', anim: 'sit', duration: 1.4, async: true },
      { type: 'wait', duration: 0.7 },
      { type: 'dialogue', speaker: 'Narrador', expression: 'neutral', text: 'Entre quedas bobas, noites mal dormidas e tardes calmas sob o pôr do sol, uma estranha visita do espaço virou família.' },
      { type: 'fade', to: 1, duration: 0.8 },
      { type: 'remove', actor: 'toddler_cs' },
      { type: 'remove', actor: 'yoru_cs' },
    ],
    onCompleteCutscene: 'cs_origin_to_childhood',
  },

  cs_origin_to_childhood: {
    id: 'cs_origin_to_childhood',
    title: 'As Estações Passam',
    onCompleteFlag: 'origin_seen',
    onCompleteCutscene: 'cs_prologue_opening',
    actions: [
      { type: 'music', track: 'village' },
      { type: 'prop', id: 'toy_1', kind: 'toy_ball', x: 11.1, y: 9.25, remove: true },
      { type: 'prop', id: 'stick_1', kind: 'training_stick', x: 11.3, y: 9.0 },
      { type: 'sky_cut', kind: 'home_seasons_spring', duration: 1.15 },
      { type: 'effect', kind: 'season_petals', duration: 0.5, async: true },
      { type: 'sky_cut', kind: 'home_seasons_summer', duration: 1.05 },
      { type: 'sky_cut', kind: 'home_seasons_autumn', duration: 1.05 },
      { type: 'effect', kind: 'season_leaves', duration: 0.5, async: true },
      { type: 'sky_cut', kind: 'home_seasons_winter', duration: 1.1 },
      { type: 'effect', kind: 'season_snow', duration: 0.5, async: true },
      { type: 'tint', tint: 'dawn', alpha: 0.14, duration: 0.3 },
      { type: 'spawn', actor: 'yoru_cs', character: 'yoru', x: 10.0, y: 8.5, dir: 'down', name: 'Yoru' },
      { type: 'camera', x: 10.5, y: 9.0, duration: 0.05, zoom: 2.15 },
      { type: 'fade', to: 0, duration: 0.9 },
      { type: 'move', actor: 'player', x: 10.0, y: 9.65, duration: 0.85, dir: 'up', run: true },
      { type: 'emote', actor: 'player', emote: 'music', duration: 1.0 },
      { type: 'dialogue', speaker: 'Liam', character: 'liam_child', expression: 'happy', text: 'Mãe! Já acordei! Hoje vamos treinar de verdade no pátio?' },
      { type: 'emote', actor: 'yoru_cs', emote: 'heart', duration: 1.1 },
      { type: 'dialogue', speaker: 'Yoru', character: 'yoru', expression: 'smiling', useKeyPortrait: true, text: 'Só depois do café, pequeno foguete! Você cresceu rápido demais...' },
      { type: 'remove', actor: 'yoru_cs' },
      { type: 'prop', id: 'stick_1', kind: 'training_stick', x: 11.3, y: 9.0, remove: true },
    ],
  },

  cs_prologue_opening: {
    id: 'cs_prologue_opening',
    title: 'Prólogo — Uma Nova Manhã',
    onCompleteFlag: 'opening_seen',
    actions: [
      { type: 'music', track: 'village' },
      { type: 'banner', title: 'PRÓLOGO', subtitle: 'A Criança que Caiu na Terra', duration: 2.4 },
      { type: 'camera', x: 11, y: 8.6, duration: 0.5, zoom: 1.95 },
      { type: 'face', actor: 'player', dir: 'right' },
      { type: 'emote', actor: 'player', emote: 'dots', duration: 0.9 },
      { type: 'wait', duration: 0.35 },
      { type: 'move', actor: 'yoru_home_npc', x: 10, y: 8.5, duration: 0.55, dir: 'down', async: true },
      { type: 'emote', actor: 'yoru_home_npc', emote: 'music', duration: 1.1 },
      { type: 'dialogue', speaker: 'Yoru', character: 'yoru', expression: 'happy', useKeyPortrait: true, text: 'Bom dia, Liam! Ainda olhando as estrelas antes do café? Já disse que esse vento da manhã esfria o arroz!' },
      { type: 'emote', actor: 'player', emote: '!', duration: 0.8 },
      { type: 'move', actor: 'player', x: 10, y: 9.6, duration: 0.48, dir: 'up' },
      { type: 'anim', actor: 'player', anim: 'smile', duration: 0.45, async: true },
      { type: 'dialogue', speaker: 'Liam', character: 'liam_child', expression: 'smiling', text: 'Bom dia, mãe! Sonhei com luzes caindo do céu de novo... e com outro garoto que tinha exatamente o meu rosto.' },
      { type: 'face', actor: 'yoru_home_npc', dir: 'down' },
      { type: 'emote', actor: 'yoru_home_npc', emote: 'dots', duration: 1.2 },
      { type: 'dialogue', speaker: 'Yoru', character: 'yoru', expression: 'emotional', useKeyPortrait: true, text: '...A força sozinha não torna uma vida completa, meu filho. O que importa é o coração por trás das suas escolhas.' },
      { type: 'anim', actor: 'yoru_home_npc', anim: 'smile', duration: 0.4, async: true },
      { type: 'emote', actor: 'yoru_home_npc', emote: 'heart', duration: 1.0 },
      { type: 'dialogue', speaker: 'Yoru', character: 'yoru', expression: 'smiling', useKeyPortrait: true, text: 'Agora vá aquecer no boneco de madeira a leste. Depois quero treinar com você — não pense que vai escapar!' },
      { type: 'camera', x: 17, y: 9, duration: 0.65, zoom: 2.0 },
      { type: 'wait', duration: 0.35 },
      { type: 'camera', x: 11, y: 9, duration: 0.35, reset: true },
      { type: 'setFlag', flag: 'prologue_talked_yoru' },
    ],
  },

  cs_child_meal_scene: {
    id: 'cs_child_meal_scene',
    title: 'A Marmita de Yoru',
    onCompleteFlag: 'child_meal_seen',
    actions: [
      { type: 'music', track: 'village' },
      { type: 'camera', x: 10, y: 8, duration: 0.35, zoom: 2.3 },
      { type: 'move', actor: 'player', x: 10, y: 9.3, duration: 0.4, dir: 'up', async: true },
      { type: 'move', actor: 'yoru_home_npc', x: 10, y: 8.1, duration: 0.4, dir: 'down' },
      { type: 'emote', actor: 'yoru_home_npc', emote: '?', duration: 0.9 },
      { type: 'dialogue', speaker: 'Yoru', character: 'yoru', expression: 'shocked', useKeyPortrait: true, text: 'Liam... eu acabei de fazer uma panela inteira de arroz! Onde você enfiou quatro tigelas em menos de dois minutos?' },
      { type: 'emote', actor: 'player', emote: 'sweat', duration: 1.0 },
      { type: 'anim', actor: 'player', anim: 'smile', duration: 0.45, async: true },
      { type: 'dialogue', speaker: 'Liam', character: 'liam_child', expression: 'happy', text: 'Hehe... é que treinar abre um buraco na barriga! E o tempero da senhora é imbatível!' },
      { type: 'emote', actor: 'yoru_home_npc', emote: 'heart', duration: 1.1 },
      { type: 'dialogue', speaker: 'Yoru', character: 'yoru', expression: 'smiling', useKeyPortrait: true, text: 'Seu pequeno esfomeado... Que bom que eu separei esta Marmita da Mamãe para a sua mochila. Cuide bem dela, tá?' },
      { type: 'dialogue', speaker: 'Liam', character: 'liam_child', expression: 'happy', text: 'Pode deixar! Um dia vou proteger você e esse vale inteiro!' },
      { type: 'camera', x: 10, y: 8, duration: 0.3, reset: true },
    ],
  },

  cs_child_morning_chore: {
    id: 'cs_child_morning_chore',
    title: 'A Postura da Mãe',
    onCompleteFlag: 'child_chore_seen',
    actions: [
      { type: 'music', track: 'village' },
      { type: 'camera', x: 10.5, y: 8.6, duration: 0.4, zoom: 2.2 },
      { type: 'move', actor: 'player', x: 11.1, y: 9.2, duration: 0.4, dir: 'left', async: true },
      { type: 'move', actor: 'yoru_home_npc', x: 9.6, y: 9.0, duration: 0.4, dir: 'right' },
      { type: 'anim', actor: 'yoru_home_npc', anim: 'ready', duration: 0.8, async: true },
      { type: 'dialogue', speaker: 'Yoru', character: 'yoru', expression: 'determined', useKeyPortrait: true, text: 'Pés firmes, ombros relaxados! Muita gente acha que eu só sei cozinhar... mas também já defendi estradas antes de adotar você.' },
      { type: 'anim', actor: 'player', anim: 'ready', duration: 0.65, async: true },
      { type: 'emote', actor: 'player', emote: 'spark', duration: 0.9 },
      { type: 'dialogue', speaker: 'Liam', character: 'liam_child', expression: 'happy', text: 'Sério, mãe?! Então é de você que eu puxei a mania de nunca recuar!' },
      { type: 'anim', actor: 'yoru_home_npc', anim: 'wave', duration: 0.55, async: true },
      { type: 'emote', actor: 'yoru_home_npc', emote: 'music', duration: 1.0 },
      { type: 'dialogue', speaker: 'Yoru', character: 'yoru', expression: 'smiling', useKeyPortrait: true, text: 'Haha! Puxou a teimosia também! Agora faça uma reverência direito — respeito vem antes da força.' },
      { type: 'anim', actor: 'player', anim: 'bow', duration: 0.65, async: true },
      { type: 'anim', actor: 'yoru_home_npc', anim: 'bow', duration: 0.65 },
      { type: 'camera', x: 10.5, y: 8.6, duration: 0.3, reset: true },
    ],
  },

  cs_child_bedtime: {
    id: 'cs_child_bedtime',
    title: 'Sob as Estrelas do Vale',
    onCompleteFlag: 'child_bedtime_seen',
    actions: [
      { type: 'music', track: 'village' },
      { type: 'camera', x: 10.2, y: 8.5, duration: 0.55, zoom: 2.3 },
      { type: 'move', actor: 'yoru_home_npc', x: 9.8, y: 8.5, duration: 0.45, dir: 'down', async: true },
      { type: 'move', actor: 'player', x: 10.8, y: 8.7, duration: 0.45, dir: 'down' },
      { type: 'anim', actor: 'yoru_home_npc', anim: 'sit', duration: 1.6, async: true },
      { type: 'anim', actor: 'player', anim: 'sit', duration: 1.6, async: true },
      { type: 'wait', duration: 0.35 },
      { type: 'emote', actor: 'player', emote: 'dots', duration: 1.1 },
      { type: 'dialogue', speaker: 'Liam', character: 'liam_child', expression: 'neutral', text: 'Mãe... quando você me achou na cratera, ficou com medo?' },
      { type: 'emote', actor: 'yoru_home_npc', emote: 'dots', duration: 1.1 },
      { type: 'dialogue', speaker: 'Yoru', character: 'yoru', expression: 'sad', useKeyPortrait: true, text: 'No primeiro segundo, sim. O céu ainda estava cortado por fumaça... mas quando você abriu os olhos e segurou meu dedo, todo o medo sumiu.' },
      { type: 'dialogue', speaker: 'Yoru', character: 'yoru', expression: 'smiling', useKeyPortrait: true, text: 'Eu não sei de qual estrela você veio, Liam. Mas sei exatamente onde é o seu lar. Sempre que o mundo ficar pesado, volte aqui.' },
      { type: 'emote', actor: 'player', emote: 'heart', duration: 1.1 },
      { type: 'anim', actor: 'player', anim: 'smile', duration: 0.6, async: true },
      { type: 'dialogue', speaker: 'Liam', character: 'liam_child', expression: 'happy', text: 'Pode deixar, mãe. Não importa quão forte eu fique... você sempre vai ser a minha casa.' },
      { type: 'anim', actor: 'yoru_home_npc', anim: 'stand', duration: 0.35, async: true },
      { type: 'anim', actor: 'player', anim: 'stand', duration: 0.35 },
      { type: 'camera', x: 10.2, y: 8.5, duration: 0.35, reset: true },
    ],
  },

  cs_child_yoru_spar_end: {
    id: 'cs_child_yoru_spar_end',
    title: 'Lição de Mãe',
    onCompleteFlag: 'yoru_spar_done',
    onCompleteMap: { mapId: 'yoru_home', x: 11, y: 9, dir: 'left' },
    actions: [
      { type: 'music', track: 'village' },
      { type: 'healFull' },
      { type: 'spawn', actor: 'yoru_cs', character: 'yoru', x: 10, y: 9, dir: 'right', name: 'Yoru' },
      { type: 'camera', x: 10.5, y: 9, duration: 0.35, zoom: 2.35 },
      { type: 'anim', actor: 'yoru_cs', anim: 'hit', duration: 0.25, async: true },
      { type: 'effect', kind: 'impact', x: 10.5, y: 9, color: '#fde047', duration: 0.35 },
      { type: 'emote', actor: 'yoru_cs', emote: '!', duration: 0.9 },
      { type: 'dialogue', speaker: 'Yoru', character: 'yoru', expression: 'shocked', useKeyPortrait: true, text: 'Ufa! Esse último passo quase me pegou de guarda aberta!' },
      { type: 'emote', actor: 'player', emote: 'sweat', duration: 0.9 },
      { type: 'dialogue', speaker: 'Liam', character: 'liam_child', expression: 'happy', text: 'Nossa, mãe... você nem suou direito! Como consegue ser tão rápida?' },
      { type: 'move', actor: 'yoru_cs', x: 10.4, y: 9, duration: 0.4, dir: 'right' },
      { type: 'emote', actor: 'yoru_cs', emote: 'heart', duration: 1.2 },
      { type: 'dialogue', speaker: 'Yoru', character: 'yoru', expression: 'smiling', useKeyPortrait: true, text: 'Anos cuidando deste vale — e de um garoto teimoso! Lembre-se: lutar bem não é bater mais forte, é nunca perder a calma.' },
      { type: 'dialogue', speaker: 'Yoru', character: 'yoru', expression: 'happy', useKeyPortrait: true, text: 'Acho que você está pronto para conhecer mais do mundo lá fora. Ouvi um barulho metálico vindo da Trilha da Montanha a leste — vá dar uma olhada com cuidado!' },
      { type: 'remove', actor: 'yoru_cs' },
      { type: 'camera', x: 10.5, y: 9, duration: 0.3, reset: true },
    ],
  },

  cs_child_bulma_meet: {
    id: 'cs_child_bulma_meet',
    title: 'A Garota da Cápsula',
    onCompleteFlag: 'bulma_child_met',
    actions: [
      { type: 'music', track: 'city' },
      { type: 'prop', id: 'cs_bulma_car', kind: 'capsule_car', x: 12.6, y: 8.1, glow: true },
      { type: 'prop', id: 'cs_road_boulder', kind: 'road_boulder', x: 11.75, y: 8.2 },
      { type: 'camera', x: 12.2, y: 8.35, duration: 0.4, zoom: 2.3 },
      { type: 'emote', actor: 'bulma_teen_mt', emote: 'anger', duration: 1.0 },
      { type: 'move', actor: 'bulma_teen_mt', x: 13.0, y: 7.7, duration: 0.3, dir: 'left', async: true },
      { type: 'dialogue', speaker: 'Bulma', character: 'bulma_teen', expression: 'angry', text: 'Argh! Essa estrada ridícula quebrou o eixo da minha cápsula! Cadê um guincho no meio dessa floresta?!' },
      { type: 'move', actor: 'player', x: 10.6, y: 8.4, duration: 0.55, dir: 'right' },
      { type: 'emote', actor: 'player', emote: '?', duration: 0.9 },
      { type: 'dialogue', speaker: 'Liam', character: 'liam_child', expression: 'neutral', text: 'Oi... você precisa de ajuda com essa pedra na frente da roda?' },
      { type: 'face', actor: 'bulma_teen_mt', dir: 'left' },
      { type: 'emote', actor: 'bulma_teen_mt', emote: '!', duration: 0.8 },
      { type: 'dialogue', speaker: 'Bulma', character: 'bulma_teen', expression: 'shocked', text: 'Espera, garoto! Não toca nisso, essa rocha pesa pelo menos trezentos quilos—' },
      { type: 'move', actor: 'player', x: 11.4, y: 8.25, duration: 0.32, dir: 'right' },
      { type: 'anim', actor: 'player', anim: 'attack', duration: 0.25, async: true },
      { type: 'effect', kind: 'impact', x: 11.75, y: 8.2, color: '#cbd5e1', duration: 0.4 },
      { type: 'effect', kind: 'smoke', x: 11.75, y: 8.2, color: '#94a3b8', duration: 0.55 },
      { type: 'effect', kind: 'shake', duration: 0.28 },
      { type: 'prop', id: 'cs_road_boulder', kind: 'road_boulder', x: 11.75, y: 8.2, remove: true },
      { type: 'emote', actor: 'bulma_teen_mt', emote: 'spark', duration: 1.2 },
      { type: 'dialogue', speaker: 'Bulma', character: 'bulma_teen', expression: 'shocked', text: 'O QUÊ?! Você simplesmente estilhaçou e jogou o pedregulho para o lado como se fosse uma almofada?!' },
      { type: 'anim', actor: 'player', anim: 'smile', duration: 0.4, async: true },
      { type: 'dialogue', speaker: 'Liam', character: 'liam_child', expression: 'smiling', text: 'Sou Liam! Treino todo dia com a minha mãe perto da Floresta de Bambu.' },
      { type: 'emote', actor: 'bulma_teen_mt', emote: 'music', duration: 1.0 },
      { type: 'dialogue', speaker: 'Bulma', character: 'bulma_teen', expression: 'smiling', text: 'Muito prazer, pequeno monstrinho! Sou Bulma, da Corporação Cápsula. Se ouvir falar de esferas laranjas brilhantes — ou de outro garoto maluco com rabo andando na floresta — me avisa, hein?' },
      { type: 'dialogue', speaker: 'Liam', character: 'liam_child', expression: 'shocked', text: 'Um garoto... com rabo? Na minha floresta?! Vou dar uma olhada lá!' },
      { type: 'prop', id: 'cs_bulma_car', kind: 'capsule_car', x: 12.6, y: 8.1, remove: true },
      { type: 'camera', x: 12, y: 8.5, duration: 0.3, reset: true },
    ],
  },

  cs_child_goku_meet: {
    id: 'cs_child_goku_meet',
    title: 'O Garoto do Monte Paozu',
    onCompleteFlag: 'goku_child_met',
    actions: [
      { type: 'music', track: 'tournament' },
      { type: 'camera', x: 13.5, y: 8, duration: 0.4, zoom: 2.25 },
      { type: 'spawn', actor: 'goku_cs', character: 'goku_child', x: 18, y: 7, dir: 'left', name: 'Goku' },
      { type: 'anim', actor: 'goku_cs', anim: 'leap', duration: 0.55, async: true },
      { type: 'move', actor: 'goku_cs', x: 15, y: 8, duration: 0.65, dir: 'left' },
      { type: 'emote', actor: 'goku_cs', emote: '!', duration: 0.8 },
      { type: 'dialogue', speaker: 'Goku', character: 'goku_child', expression: 'happy', text: 'Ei! Ei! Você tem um cheiro engraçado... parece alguém super forte!' },
      { type: 'move', actor: 'player', x: 12.6, y: 8, duration: 0.4, dir: 'right' },
      { type: 'emote', actor: 'player', emote: '?', duration: 0.8 },
      { type: 'dialogue', speaker: 'Liam', character: 'liam_child', expression: 'shocked', text: 'Nossa, você tem um bastão vermelho e uma cauda?! A Bulma tinha razão!' },
      { type: 'emote', actor: 'goku_cs', emote: 'music', duration: 1.0 },
      { type: 'dialogue', speaker: 'Goku', character: 'goku_child', expression: 'smiling', text: 'Sou Goku! Moro no Monte Paozu! Meu avô me ensinou artes marciais... e também a sempre comer bem depois!' },
      { type: 'move', actor: 'goku_cs', x: 13.8, y: 8, duration: 0.25, dir: 'left', async: true },
      { type: 'move', actor: 'player', x: 13.2, y: 8, duration: 0.25, dir: 'right' },
      { type: 'effect', kind: 'impact', x: 13.5, y: 8, color: '#fbbf24', duration: 0.35 },
      { type: 'anim', actor: 'goku_cs', anim: 'attack', duration: 0.22, async: true },
      { type: 'anim', actor: 'player', anim: 'attack', duration: 0.22 },
      { type: 'dialogue', speaker: 'Goku', character: 'goku_child', expression: 'happy', text: 'Uau! Você segurou o meu soco rindo! Vamos brincar de lutar agora?! Só um pouquinho!' },
      { type: 'remove', actor: 'goku_cs' },
      { type: 'setFlag', flag: 'goku_child_spar_start' },
      { type: 'camera', x: 13.5, y: 8, duration: 0.25, reset: true },
      { type: 'startBoss', spawnId: 'boss_goku_child_spar' },
    ],
  },

  cs_child_goku_end: {
    id: 'cs_child_goku_end',
    title: 'Promessa de Amigos',
    onCompleteFlag: 'goku_child_done',
    onCompleteMap: { mapId: 'bamboo_forest', x: 12, y: 8, dir: 'right' },
    actions: [
      { type: 'music', track: 'village' },
      { type: 'healFull' },
      { type: 'spawn', actor: 'goku_cs', character: 'goku_child', x: 14, y: 8, dir: 'left', name: 'Goku' },
      { type: 'camera', x: 13, y: 8, duration: 0.35, zoom: 2.3 },
      { type: 'anim', actor: 'goku_cs', anim: 'smile', duration: 0.5, async: true },
      { type: 'emote', actor: 'goku_cs', emote: 'music', duration: 1.2 },
      { type: 'dialogue', speaker: 'Goku', character: 'goku_child', expression: 'happy', text: 'Hahaha! Você é MUITO legal, Liam! Eu nunca conheci outro garoto que pula tão alto quanto eu!' },
      { type: 'emote', actor: 'player', emote: 'heart', duration: 1.0 },
      { type: 'dialogue', speaker: 'Liam', character: 'liam_child', expression: 'smiling', text: 'E você nunca fica sem energia! Minha mãe sempre diz que o coração é a melhor parte da luta.' },
      { type: 'dialogue', speaker: 'Goku', character: 'goku_child', expression: 'smiling', text: 'A minha barriga tá roncando agora... Ei, promete que quando ficarmos maiores a gente se encontra no grande Torneio de Artes Marciais?!' },
      { type: 'dialogue', speaker: 'Liam', character: 'liam_child', expression: 'determined', text: 'Promessa feita, Goku! Até lá vou treinar muito!' },
      { type: 'anim', actor: 'goku_cs', anim: 'leap', duration: 0.5, async: true },
      { type: 'move', actor: 'goku_cs', x: 19, y: 7, duration: 0.65, dir: 'right' },
      { type: 'remove', actor: 'goku_cs' },
      { type: 'dialogue', speaker: 'Narrador', expression: 'neutral', text: 'A tarde cai sobre o bambuzal. Volte para a Casa de Yoru e aproveite a última noite da infância antes da grande jornada.' },
      { type: 'camera', x: 13, y: 8, duration: 0.25, reset: true },
    ],
  },

  cs_child_farewell: {
    id: 'cs_child_farewell',
    title: 'A Última Noite no Vale',
    onCompleteFlag: 'childhood_done',
    actions: [
      { type: 'music', track: 'rebirth' },
      { type: 'camera', x: 10.5, y: 8.5, duration: 0.5, zoom: 2.35 },
      { type: 'move', actor: 'player', x: 10, y: 9.5, duration: 0.55, dir: 'up', async: true },
      { type: 'move', actor: 'yoru_home_npc', x: 10, y: 8.3, duration: 0.55, dir: 'down' },
      { type: 'emote', actor: 'yoru_home_npc', emote: 'dots', duration: 1.2 },
      { type: 'dialogue', speaker: 'Yoru', character: 'yoru', expression: 'sad', useKeyPortrait: true, text: 'Sabe, Liam... você chegou aqui pequeno o bastante para caber nos meus braços. Agora mal alcanço o topo do seu cabelo.' },
      { type: 'dialogue', speaker: 'Liam', character: 'liam_child', expression: 'smiling', text: 'Não importa o quanto eu cresça, mãe. Esta casa sempre vai ser o meu lugar favorito no mundo.' },
      { type: 'emote', actor: 'yoru_home_npc', emote: 'heart', duration: 1.3 },
      { type: 'dialogue', speaker: 'Yoru', character: 'yoru', expression: 'smiling', useKeyPortrait: true, text: 'Costurei este kimono com o kanji 「再生」 — Renascimento. Não importa de onde você veio nas estrelas... aqui, você sempre terá uma mãe.' },
      { type: 'effect', kind: 'flash', color: '#fef3c7', duration: 0.4 },
      { type: 'timeskip', stage: 'teen', powerLevel: 320, levelBoost: 2 },
      { type: 'banner', title: 'ALGUNS ANOS DEPOIS', subtitle: 'Liam · 16 Anos · Rumo ao Torneio Mundial', duration: 2.8 },
      { type: 'dialogue', speaker: 'Narrador', expression: 'neutral', text: 'Os anos passaram em paz entre treinos, risadas e refeições quentinhas. Agora, aos dezesseis anos, Liam veste o kimono 「再生」 e parte para o Torneio Mundial de Artes Marciais!' },
      { type: 'dialogue', speaker: 'Liam', character: 'liam_teen', expression: 'determined', text: 'Obrigado por tudo, mãe. Prometo voltar cheio de histórias — e com um troféu!' },
      { type: 'camera', x: 10.5, y: 8.5, duration: 0.35, reset: true },
    ],
  },

  cs_crater_memory: {
    id: 'cs_crater_memory',
    title: 'Ecos da Cápsula',
    onCompleteFlag: 'crater_seen',
    actions: [
      { type: 'camera', x: 9, y: 5, duration: 0.45, zoom: 2.25 },
      { type: 'move', actor: 'player', x: 9, y: 6.2, duration: 0.65, dir: 'up' },
      { type: 'effect', kind: 'pod_land', x: 9, y: 4.5, color: '#fef08a', duration: 0.7 },
      { type: 'effect', kind: 'shake', duration: 0.45 },
      { type: 'emote', actor: 'player', emote: '!', duration: 0.9 },
      { type: 'dialogue', speaker: 'Liam', character: 'liam_child', expression: 'shocked', text: 'Essa cratera... a pedra ainda parece morna depois de todos esses anos. Foi aqui que a mamãe me encontrou.' },
      { type: 'emote', actor: 'player', emote: 'dots', duration: 1.0 },
      { type: 'dialogue', speaker: 'Liam', character: 'liam_child', expression: 'determined', text: 'Não importa quem me enviou das estrelas... a Terra é meu lar agora. Yoru é a minha família.' },
      { type: 'camera', x: 9, y: 5, duration: 0.3, reset: true },
    ],
  },

  cs_arc1_arrive: {
    id: 'cs_arc1_arrive',
    title: 'Arco 1 — O Torneio',
    onCompleteFlag: 'arrived_tournament',
    actions: [
      { type: 'music', track: 'tournament' },
      { type: 'banner', title: 'ARCO 1 · O TORNEIO', subtitle: 'Liam — 16 Anos · Ilha Papaya', duration: 2.5 },
      { type: 'move', actor: 'player', x: 11, y: 12, duration: 0.6, dir: 'up', async: true },
      { type: 'move', actor: 'yoru_tg', x: 12.6, y: 11.4, duration: 0.6, dir: 'left' },
      { type: 'emote', actor: 'yoru_tg', emote: 'heart', duration: 1.0 },
      { type: 'dialogue', speaker: 'Yoru', character: 'yoru', expression: 'smiling', useKeyPortrait: true, text: 'Olhe só essa multidão! Use o kanji 「再生」 com orgulho, Liam. Renascimento significa que cada dia é uma nova escolha.' },
      { type: 'face', actor: 'player', dir: 'left' },
      { type: 'emote', actor: 'player', emote: '!', duration: 0.9 },
      { type: 'dialogue', speaker: 'Liam', character: 'liam_teen', expression: 'determined', text: 'Não vou esquecer nenhuma lição sua. Espera... aquele lutador perto do pilar esquerdo...' },
      { type: 'camera', x: 7, y: 11, duration: 0.55, zoom: 2.5 },
      { type: 'emote', actor: 'abel_tg', emote: 'dots', duration: 1.1 },
      { type: 'dialogue', speaker: 'Estranho', character: 'abel', expression: 'neutral', useKeyPortrait: true, text: '...' },
      { type: 'camera', x: 11, y: 12, duration: 0.4, zoom: 2.0 },
      { type: 'dialogue', speaker: 'Liam', character: 'liam_teen', expression: 'shocked', text: 'Ele... tem exatamente os meus olhos.' },
      { type: 'camera', x: 11, y: 12, duration: 0.25, reset: true },
    ],
  },

  cs_tourney_friends: {
    id: 'cs_tourney_friends',
    title: 'Velhos Amigos na Torcida',
    onCompleteFlag: 'tourney_friends_seen',
    actions: [
      { type: 'music', track: 'tournament' },
      { type: 'camera', x: 15, y: 12.5, duration: 0.35, zoom: 2.3 },
      { type: 'move', actor: 'goku_child_tg', x: 14.5, y: 12.8, duration: 0.4, dir: 'up', async: true },
      { type: 'face', actor: 'bulma_teen_tg', dir: 'left' },
      { type: 'emote', actor: 'goku_child_tg', emote: 'music', duration: 1.0 },
      { type: 'dialogue', speaker: 'Goku', character: 'goku_child', expression: 'happy', text: 'LIAAAM! Você cresceu demais! Ainda bem que guardou lugar na minha torcida!' },
      { type: 'emote', actor: 'bulma_teen_tg', emote: 'spark', duration: 1.0 },
      { type: 'dialogue', speaker: 'Bulma', character: 'bulma_teen', expression: 'smiling', text: 'E olha esse kimono chique! Tô quase acreditando que você deixou de derrubar pedregulho só pra chamar atenção!' },
      { type: 'emote', actor: 'player', emote: 'sweat', duration: 0.9 },
      { type: 'dialogue', speaker: 'Liam', character: 'liam_teen', expression: 'smiling', text: 'Hahaha! É bom demais ver vocês dois aqui. Torçam por mim lá na Arena!' },
      { type: 'dialogue', speaker: 'Goku', character: 'goku_child', expression: 'happy', text: 'Só não perde antes de eu comer meu espetinho!' },
      { type: 'camera', x: 15, y: 12.5, duration: 0.25, reset: true },
    ],
  },

  cs_tourney_r1_intro: {
    id: 'cs_tourney_r1_intro',
    onCompleteFlag: 'tourney_r1_start',
    actions: [
      { type: 'music', track: 'tournament' },
      { type: 'banner', title: '1ª RODADA', subtitle: 'Liam vs. Tsubasa · Vento Cortante', duration: 2.0 },
      { type: 'spawn', actor: 'tsubasa_cs', character: 'fighter_c', x: 11, y: 3, dir: 'down', name: 'Tsubasa' },
      { type: 'anim', actor: 'tsubasa_cs', anim: 'leap', duration: 0.45, async: true },
      { type: 'move', actor: 'tsubasa_cs', x: 11, y: 6, duration: 0.5, dir: 'down' },
      { type: 'effect', kind: 'impact', x: 11, y: 6, color: '#38bdf8', duration: 0.35 },
      { type: 'dialogue', speaker: 'Apresentador', character: 'announcer', expression: 'happy', text: 'Senhoras e senhores! Começa a grande chave do Torneio Mundial! Do lado sul, o jovem do kimono Renascimento — Liam! Contra o acrobata veloz, Tsubasa!' },
      { type: 'emote', actor: 'tsubasa_cs', emote: 'spark', duration: 0.9 },
      { type: 'dialogue', speaker: 'Tsubasa', character: 'fighter_c', expression: 'determined', text: 'Tente acompanhar a velocidade do vento, novato!' },
      { type: 'remove', actor: 'tsubasa_cs' },
      { type: 'startBoss', spawnId: 'boss_tourney_0' },
    ],
  },

  cs_tourney_baku_intro: {
    id: 'cs_tourney_baku_intro',
    onCompleteFlag: 'tourney_baku_start',
    actions: [
      { type: 'healFull' },
      { type: 'banner', title: '2ª RODADA', subtitle: 'Liam vs. Baku · Punho de Bronze', duration: 2.0 },
      { type: 'spawn', actor: 'baku_cs', character: 'fighter_d', x: 11, y: 3, dir: 'down', name: 'Baku' },
      { type: 'move', actor: 'baku_cs', x: 11, y: 6, duration: 0.65, dir: 'down' },
      { type: 'effect', kind: 'aura_burst', x: 11, y: 6, color: '#f59e0b', duration: 0.45 },
      { type: 'dialogue', speaker: 'Apresentador', character: 'announcer', expression: 'happy', text: 'Que velocidade incrível de Liam! Tsubasa está fora! Agora entra o monge inabalável, Baku — Punho de Bronze!' },
      { type: 'dialogue', speaker: 'Baku', character: 'fighter_d', expression: 'neutral', text: 'Sua chama é jovem e brilhante. Vamos ver se ela quebra a minha guarda de bronze.' },
      { type: 'remove', actor: 'baku_cs' },
      { type: 'startBoss', spawnId: 'boss_tourney_1b' },
    ],
  },

  cs_tourney_goro_intro: {
    id: 'cs_tourney_goro_intro',
    onCompleteFlag: 'tourney_goro_start',
    actions: [
      { type: 'healFull' },
      { type: 'banner', title: 'QUARTAS DE FINAL', subtitle: 'Liam vs. Goro, o Rochedo', duration: 2.0 },
      { type: 'spawn', actor: 'goro_cs', character: 'fighter_a', x: 11, y: 3, dir: 'down', name: 'Goro' },
      { type: 'move', actor: 'goro_cs', x: 11, y: 6, duration: 0.6, dir: 'down' },
      { type: 'effect', kind: 'shake', duration: 0.4 },
      { type: 'dialogue', speaker: 'Apresentador', character: 'announcer', expression: 'happy', text: 'A plateia vai à loucura! Agora, nas quartas de final — Goro, o Rochedo!' },
      { type: 'emote', actor: 'goro_cs', emote: 'anger', duration: 0.9 },
      { type: 'dialogue', speaker: 'Goro', character: 'fighter_a', expression: 'angry', text: 'Nenhum garoto de kimono caseiro vai me derrubar deste ringue!' },
      { type: 'remove', actor: 'goro_cs' },
      { type: 'startBoss', spawnId: 'boss_tourney_1' },
    ],
  },

  cs_tourney_r2_intro: {
    id: 'cs_tourney_r2_intro',
    onCompleteFlag: 'tourney_r2_start',
    actions: [
      { type: 'healFull' },
      { type: 'banner', title: 'SEMIFINAL', subtitle: 'Liam vs. Renji · Passo Duplo', duration: 2.0 },
      { type: 'spawn', actor: 'renji_cs', character: 'fighter_b', x: 11, y: 3, dir: 'down', name: 'Renji' },
      { type: 'move', actor: 'renji_cs', x: 11, y: 6, duration: 0.55, dir: 'down' },
      { type: 'camera', x: 16.5, y: 14, duration: 0.4, zoom: 2.2 },
      { type: 'emote', actor: 'goku_ring', emote: 'music', duration: 0.9 },
      { type: 'emote', actor: 'bulma_ring', emote: 'heart', duration: 0.9 },
      { type: 'camera', x: 11, y: 8, duration: 0.35, zoom: 2.0 },
      { type: 'dialogue', speaker: 'Apresentador', character: 'announcer', expression: 'happy', text: 'Goro caiu!! Agora é a semifinal contra o lendário Renji da escola Passo Duplo!' },
      { type: 'dialogue', speaker: 'Renji', character: 'fighter_b', expression: 'determined', text: 'Sua postura é serena, Liam. Mostre-me a disciplina que seu mestre forjou em você!' },
      { type: 'remove', actor: 'renji_cs' },
      { type: 'startBoss', spawnId: 'boss_tourney_2' },
    ],
  },

  cs_arc1_abel_reveal: {
    id: 'cs_arc1_abel_reveal',
    onCompleteFlag: 'tourney_final_start',
    actions: [
      { type: 'healFull' },
      { type: 'music', track: 'boss' },
      { type: 'banner', title: 'FINAL DO TORNEIO', subtitle: 'Irmãos Gêmeos em Colisão', duration: 2.4 },
      { type: 'effect', kind: 'flash', duration: 0.25 },
      { type: 'spawn', actor: 'abel_cs', character: 'abel', x: 11, y: 2.5, dir: 'down', name: 'Abel' },
      { type: 'anim', actor: 'abel_cs', anim: 'leap', duration: 0.55, async: true },
      { type: 'move', actor: 'abel_cs', x: 11, y: 6, duration: 0.55, dir: 'down' },
      { type: 'effect', kind: 'impact', x: 11, y: 6, color: '#a855f7', duration: 0.45 },
      { type: 'camera', x: 11, y: 7.5, duration: 0.45, zoom: 2.35 },
      { type: 'dialogue', speaker: 'Apresentador', character: 'announcer', expression: 'shocked', text: 'A grande final — esperem! Esses dois lutadores são quase idênticos!' },
      { type: 'emote', actor: 'player', emote: '!', duration: 0.9 },
      { type: 'dialogue', speaker: 'Abel', character: 'abel', expression: 'angry', useKeyPortrait: true, text: 'Finalmente encontrei você, Liam. Meu irmão gêmeo biológico.' },
      { type: 'dialogue', speaker: 'Liam', character: 'liam_teen', expression: 'shocked', text: 'Irmão...? Quer dizer que nós somos—' },
      { type: 'dialogue', speaker: 'Abel', character: 'abel', expression: 'determined', useKeyPortrait: true, text: 'Somos Saiyajins. Um império guerreiro esmagado sob o domínio de um tirano. Junte-se a mim! Juntos podemos reerguer nosso povo das cinzas!' },
      { type: 'move', actor: 'player', x: 11, y: 8.6, duration: 0.35, dir: 'up' },
      { type: 'camera', x: 11, y: 7.4, duration: 0.45, zoom: 2.2 },
      { type: 'anim', actor: 'player', anim: 'ready', duration: 0.45, async: true },
      { type: 'emote', actor: 'abel_cs', emote: 'anger', duration: 0.8 },
      { type: 'dialogue', speaker: 'Abel', character: 'abel', expression: 'angry', useKeyPortrait: true, text: 'Você usa o nome de um guerreiro, mas se esconde atrás de abraços e camponeses. Quando me enviaram sozinho ao espaço, eu só pensava no irmão que deixei para trás!' },
      { type: 'dialogue', speaker: 'Liam', character: 'liam_teen', expression: 'sad', text: 'Eu não pedi para ser separado de você, Abel! Se quiser conhecer quem eu sou... não tente me arrastar para uma guerra contra o meu lar!' },
      { type: 'dialogue', speaker: 'Abel', character: 'abel', expression: 'determined', useKeyPortrait: true, text: 'Então vamos resolver isso com o sangue Saiyajin. Se você vencer, eu ouço a sua verdade. Se perder... vem comigo!' },
      { type: 'dialogue', speaker: 'Liam', character: 'liam_teen', expression: 'determined', text: 'Feito! Pela Yoru, pela Bulma e por quem eu escolhi proteger — eu não vou recuar!' },
      { type: 'anim', actor: 'player', anim: 'charge', duration: 0.7 },
      { type: 'unlockSkill', skillId: 'dragon_pulse' },
      { type: 'effect', kind: 'aura_burst', color: '#fbbf24', duration: 0.55 },
      { type: 'sfx', id: 'dragon_pulse' },
      { type: 'dialogue', speaker: 'Liam', character: 'liam_teen', expression: 'angry', text: 'Sinta a força que nasceu neste vale — DRAGON PULSE!!' },
      { type: 'remove', actor: 'abel_cs' },
      { type: 'camera', x: 11, y: 8, duration: 0.25, reset: true },
      { type: 'startBoss', spawnId: 'boss_abel_t' },
    ],
  },

  cs_arc1_ending: {
    id: 'cs_arc1_ending',
    onCompleteFlag: 'arc1_done',
    onCompleteMap: { mapId: 'yoru_home', x: 10, y: 9, dir: 'up' },
    actions: [
      { type: 'music', track: 'rebirth' },
      { type: 'spawn', actor: 'abel_cs', character: 'abel', x: 11, y: 6, dir: 'down', name: 'Abel' },
      { type: 'effect', kind: 'beam', x: 11, y: 9.5, tx: 11, ty: 5.5, color: '#fbbf24', duration: 0.6 },
      { type: 'effect', kind: 'flash', duration: 0.35 },
      { type: 'sfx', id: 'dragon_pulse' },
      { type: 'anim', actor: 'abel_cs', anim: 'fall', duration: 0.65, async: true },
      { type: 'dialogue', speaker: 'Liam', character: 'liam_teen', expression: 'determined', text: 'DRAGON PULSE!!' },
      { type: 'effect', kind: 'shake', duration: 0.55 },
      { type: 'anim', actor: 'abel_cs', anim: 'kneel', duration: 1.4, async: true },
      { type: 'dialogue', speaker: 'Abel', character: 'abel', expression: 'injured', useKeyPortrait: true, text: 'Argh...! Essa espiral dourada... onde um Saiyajin criado na Terra aprendeu um poder assim?' },
      { type: 'move', actor: 'player', x: 11, y: 7.4, duration: 0.55, dir: 'up' },
      { type: 'dialogue', speaker: 'Liam', character: 'liam_teen', expression: 'sad', text: 'Vá, Abel. Não vou prender o meu próprio irmão. Quando estiver pronto para ver a Terra sem olhos de conquistador... me procure.' },
      { type: 'dialogue', speaker: 'Abel', character: 'abel', expression: 'angry', useKeyPortrait: true, text: 'Misericórdia é uma corrente, Liam. Vai se arrepender de me poupar quando eu voltar mais forte.' },
      { type: 'anim', actor: 'abel_cs', anim: 'leap', duration: 0.5, async: true },
      { type: 'move', actor: 'abel_cs', x: 11, y: 2, duration: 0.55, dir: 'up' },
      { type: 'remove', actor: 'abel_cs' },
      { type: 'tint', tint: 'dawn', alpha: 0.22, duration: 0.6 },
      { type: 'banner', title: 'JUNTOS', subtitle: 'De Volta ao Vale', duration: 2.0 },
      { type: 'spawn', actor: 'yoru_end', character: 'yoru', x: 11, y: 6.2, dir: 'down', name: 'Yoru' },
      { type: 'move', actor: 'yoru_end', x: 11, y: 7.4, duration: 0.55, dir: 'down' },
      { type: 'emote', actor: 'yoru_end', emote: 'heart', duration: 0.9 },
      { type: 'dialogue', speaker: 'Yoru', character: 'yoru', expression: 'happy', useKeyPortrait: true, text: 'Você teve todos os motivos para derrubá-lo, mas escolheu a contenção. Nunca senti tanto orgulho de chamá-lo de meu filho.' },
      { type: 'remove', actor: 'yoru_end' },
      { type: 'tint', tint: 'none', alpha: 0, duration: 0.4 },
      { type: 'healFull' },
    ],
  },

  cs_timeskip: {
    id: 'cs_timeskip',
    title: 'Nove Anos Depois',
    onCompleteFlag: 'timeskip_seen',
    actions: [
      { type: 'music', track: 'title' },
      { type: 'timeskip', stage: 'adult', powerLevel: 12800, levelBoost: 5 },
      { type: 'banner', title: 'NOVE ANOS DEPOIS', subtitle: 'Liam · 25 Anos · Poder de Luta: 12.800', duration: 3.0 },
      { type: 'dialogue', speaker: 'Narrador', expression: 'neutral', text: 'Nove anos se passam entre manhãs de treino no bambuzal, consertos com Bulma e jantares ao redor da fogueira de Yoru. Liam carrega o kimono 「再生」 com cicatrizes de maturidade e Poder de Luta de 12.800.' },
      { type: 'effect', kind: 'shake', duration: 0.35 },
      { type: 'emote', actor: 'yoru_home_npc', emote: '!', duration: 0.9 },
      { type: 'dialogue', speaker: 'Yoru', character: 'yoru', expression: 'smiling', useKeyPortrait: true, text: 'Você nunca deixou de olhar para as estrelas quando acha que estou dormindo... Um clarão acabou de cruzar o céu ao sul, Liam.' },
      { type: 'dialogue', speaker: 'Liam', character: 'liam', expression: 'sad', useKeyPortrait: true, text: 'Eu sempre tive medo de que um dia o meu passado viesse cobrar o preço dessa paz.' },
      { type: 'dialogue', speaker: 'Yoru', character: 'yoru', expression: 'happy', useKeyPortrait: true, text: 'Então enfrente de cabeça erguida. O menino que encontrei na floresta nunca deixou ninguém para trás.' },
      { type: 'dialogue', speaker: 'Liam', character: 'liam', expression: 'determined', useKeyPortrait: true, text: 'Obrigado, mãe. Um Ki frio está indo para as Planícies Rochosas. Eu já volto.' },
    ],
  },

  cs_arc2_raditz_intro: {
    id: 'cs_arc2_raditz_intro',
    onCompleteFlag: 'raditz_fight_start',
    actions: [
      { type: 'setFlag', flag: 'arrived_raditz_plains' },
      { type: 'music', track: 'boss' },
      { type: 'banner', title: 'ARCO 2 · RADITZ', subtitle: 'O Estranho das Estrelas', duration: 2.4 },
      { type: 'effect', kind: 'pod_land', x: 13, y: 6, color: '#ef4444', duration: 0.7 },
      { type: 'spawn', actor: 'raditz_cs', character: 'raditz', x: 13, y: 6, dir: 'down', name: 'Raditz' },
      { type: 'emote', actor: 'raditz_cs', emote: '!', duration: 0.9 },
      { type: 'dialogue', speaker: 'Raditz', character: 'raditz', expression: 'shocked', text: 'ESPERA! Meu rastreador... está com defeito! Quem é esse terceiro Saiyajin?! Doze mil e oitocentos?!' },
      { type: 'dialogue', speaker: 'Goku', character: 'goku', expression: 'determined', text: 'Uau! Espera — LIAM?! É você mesmo?! Que Ki incrível — e você ainda está do nosso lado!' },
      { type: 'dialogue', speaker: 'Piccolo', character: 'piccolo', expression: 'shocked', text: 'Ainda mais forte que Raditz... mantenham a guarda alta!' },
      { type: 'dialogue', speaker: 'Liam', character: 'liam', expression: 'determined', useKeyPortrait: true, text: 'Vamos acabar com essa ameaça juntos — antes que ele machuque o seu filho, Goku!' },
      { type: 'remove', actor: 'raditz_cs' },
      { type: 'startBoss', spawnId: 'boss_raditz' },
    ],
  },

  cs_arc2_goku_sacrifice: {
    id: 'cs_arc2_goku_sacrifice',
    onCompleteFlag: 'arc2_raditz_done',
    onCompleteMap: { mapId: 'west_city_outskirts', x: 10, y: 9, dir: 'up' },
    actions: [
      { type: 'music', track: 'rebirth' },
      { type: 'effect', kind: 'beam', x: 15, y: 11, tx: 13, ty: 6, color: '#facc15', duration: 0.65 },
      { type: 'effect', kind: 'flash', duration: 0.3 },
      { type: 'dialogue', speaker: 'Raditz', character: 'raditz', expression: 'injured', text: 'Quebrou minha armadura... então vão cair comigo! Outros dois Saiyajins chegarão em um ano — monstros muito piores que eu!' },
      { type: 'dialogue', speaker: 'Goku', character: 'goku', expression: 'determined', text: 'Eu estou segurando ele! Piccolo — dispare AGORA!' },
      { type: 'dialogue', speaker: 'Liam', character: 'liam', expression: 'shocked', useKeyPortrait: true, text: 'Goku, NÃO — sai daí!!' },
      { type: 'effect', kind: 'shake', duration: 0.6 },
      { type: 'sfx', id: 'explosion' },
      { type: 'dialogue', speaker: 'Goku', character: 'goku', expression: 'smiling', text: 'Heh... foi ótimo lutar com você de novo, Liam. Cuide do Gohan por mim até eu voltar, tá bom?' },
      { type: 'dialogue', speaker: 'Liam', character: 'liam', expression: 'sad', useKeyPortrait: true, text: '...Eu prometo, Goku. Não vou deixar levarem mais ninguém.' },
      { type: 'dialogue', speaker: 'Narrador', expression: 'neutral', text: 'Fiel ao seu destino, Goku deu a vida para deter Raditz. Siga para os Arredores da Cidade do Oeste e encontre Bulma e os Guerreiros Z.' },
      { type: 'healFull' },
    ],
  },

  cs_arc2_bulma_intro: {
    id: 'cs_arc2_bulma_intro',
    onCompleteFlag: 'arc2_bulma_met',
    actions: [
      { type: 'music', track: 'city' },
      { type: 'camera', x: 8.5, y: 7, duration: 0.4, zoom: 2.3 },
      { type: 'emote', actor: 'bulma_wc', emote: '!', duration: 0.9 },
      { type: 'move', actor: 'bulma_wc', x: 8.5, y: 6.8, duration: 0.35, dir: 'down' },
      { type: 'dialogue', speaker: 'Bulma', character: 'bulma', expression: 'shocked', useKeyPortrait: true, text: 'Espera aí... para tudo! Esse sorriso e esse kimono 「再生」 — é o LIAM?! O garotinho que levantou o pedregulho na Trilha da Montanha?!' },
      { type: 'emote', actor: 'player', emote: 'music', duration: 1.0 },
      { type: 'dialogue', speaker: 'Liam', character: 'liam', expression: 'happy', useKeyPortrait: true, text: 'Faz anos, Bulma! Parece que você não perdeu nem um pouco o jeito mandão — e continua sendo a pessoa mais brilhante da Terra.' },
      { type: 'emote', actor: 'bulma_wc', emote: 'heart', duration: 1.1 },
      { type: 'dialogue', speaker: 'Bulma', character: 'bulma', expression: 'smiling', useKeyPortrait: true, text: 'Hmph! Elogios ainda funcionam mais rápido que rajadas de Ki! Agora que o mundo tá de cabeça para baixo... fique por perto quando terminar seus treinos, tá?' },
      { type: 'dialogue', speaker: 'Bulma', character: 'bulma', expression: 'neutral', useKeyPortrait: true, text: 'Ah, e o Gohan está esperando ao norte, no Planalto de Treinamento. Ele já admira você.' },
      { type: 'camera', x: 8.5, y: 7, duration: 0.25, reset: true },
    ],
  },

  cs_arc2_gohan_intro: {
    id: 'cs_arc2_gohan_intro',
    onCompleteFlag: 'arrived_lookout',
    actions: [
      { type: 'move', actor: 'gohan_lt', x: 11, y: 10.5, duration: 0.45, dir: 'down' },
      { type: 'emote', actor: 'gohan_lt', emote: 'music', duration: 0.9 },
      { type: 'dialogue', speaker: 'Gohan', character: 'gohan', expression: 'happy', text: 'Liam! Você veio mesmo treinar comigo?' },
      { type: 'dialogue', speaker: 'Liam', character: 'liam', expression: 'smiling', useKeyPortrait: true, text: 'Claro, garotão. Não estou aqui para substituir seu pai — ninguém poderia. Vim ajudar você a encontrar a própria coragem.' },
      { type: 'dialogue', speaker: 'Gohan', character: 'gohan', expression: 'determined', text: 'Tá bom! Não pegue leve... quer dizer, pega só um pouquinho!' },
      { type: 'setFlag', flag: 'gohan_spar_start' },
    ],
  },

  cs_arc2_complete: {
    id: 'cs_arc2_complete',
    onCompleteFlag: 'arc2_done',
    actions: [
      { type: 'music', track: 'village' },
      { type: 'tint', tint: 'dawn', alpha: 0.2, duration: 0.6 },
      { type: 'spawn', actor: 'gohan_c2', character: 'gohan', x: 12.2, y: 9.8, dir: 'left', name: 'Gohan' },
      { type: 'move', actor: 'player', x: 10.2, y: 9.8, duration: 0.45, dir: 'right' },
      { type: 'camera', x: 11.2, y: 9.8, duration: 0.5, zoom: 2.3 },
      { type: 'anim', actor: 'gohan_c2', anim: 'attack', duration: 0.45, async: true },
      { type: 'effect', kind: 'impact', x: 11.2, y: 9.8, color: '#38bdf8', duration: 0.35 },
      { type: 'emote', actor: 'gohan_c2', emote: 'spark', duration: 0.9 },
      { type: 'healFull' },
      { type: 'dialogue', speaker: 'Gohan', character: 'gohan', expression: 'happy', text: 'Eu consegui bloquear o seu combo! Espera só até o papai ver como ficamos fortes!' },
      { type: 'dialogue', speaker: 'Liam', character: 'liam', expression: 'smiling', useKeyPortrait: true, text: 'Você tem mais coração que metade dos lutadores do Torneio. Até Piccolo e Bulma notaram o quanto seu Ki firmou. Mas ainda temos um ano inteiro até os Saiyajins chegarem — que tal intensificar o treino em etapas?' },
      { type: 'remove', actor: 'gohan_c2' },
      { type: 'tint', tint: 'none', alpha: 0, duration: 0.4 },
      { type: 'camera', x: 11.2, y: 9.8, duration: 0.35, reset: true },
      { type: 'banner', title: 'CAMINHO ABERTO', subtitle: 'Cânion Desolado Desbloqueado · Treino em 4 Etapas Disponível', duration: 2.4 },
    ],
  },

  cs_child_forest_walk: {
    id: 'cs_child_forest_walk',
    title: 'Lições do Vento no Bambuzal',
    onCompleteFlag: 'child_wind_lesson_seen',
    actions: [
      { type: 'music', track: 'village' },
      { type: 'camera', x: 10.5, y: 8.5, duration: 0.4, zoom: 2.2 },
      { type: 'prop', id: 'cs_wind_lantern', kind: 'lantern', x: 12.2, y: 7.4, glow: true },
      { type: 'spawn', actor: 'yoru_wind', character: 'yoru', x: 11.4, y: 8.6, dir: 'left', name: 'Yoru' },
      { type: 'move', actor: 'player', x: 9.8, y: 8.6, duration: 0.4, dir: 'right' },
      { type: 'dialogue', speaker: 'Yoru', character: 'yoru', expression: 'smiling', useKeyPortrait: true, text: 'Quando era pequeno, você corria atrás das folhas achando que eram vagalumes. Lembra do que eu disse?' },
      { type: 'dialogue', speaker: 'Liam', character: 'liam_child', expression: 'happy', text: 'Que sentir o vento no rosto ajuda a saber de onde o golpe vem antes de abrir os olhos!' },
      { type: 'emote', actor: 'yoru_wind', emote: 'heart', duration: 1.0 },
      { type: 'dialogue', speaker: 'Yoru', character: 'yoru', expression: 'happy', useKeyPortrait: true, text: 'Isso mesmo, meu filho. A força de um guerreiro começa na calma — e cada pequeno passo constrói o amanhã.' },
      { type: 'prop', id: 'cs_wind_lantern', kind: 'lantern', x: 12.2, y: 7.4, remove: true },
      { type: 'remove', actor: 'yoru_wind' },
      { type: 'camera', x: 10.5, y: 8.5, duration: 0.3, reset: true },
    ],
  },

  cs_teen_after_tourney: {
    id: 'cs_teen_after_tourney',
    title: 'Dias Calmos Após o Torneio',
    onCompleteFlag: 'teen_life_seen',
    actions: [
      { type: 'music', track: 'village' },
      { type: 'tint', tint: 'dusk', alpha: 0.2, duration: 0.5 },
      { type: 'prop', id: 'cs_tea_post', kind: 'tea_set', x: 11.0, y: 8.2 },
      { type: 'spawn', actor: 'yoru_post', character: 'yoru', x: 11.8, y: 8.5, dir: 'left', name: 'Yoru' },
      { type: 'move', actor: 'player', x: 10.0, y: 8.5, duration: 0.45, dir: 'right' },
      { type: 'camera', x: 10.9, y: 8.4, duration: 0.45, zoom: 2.25 },
      { type: 'dialogue', speaker: 'Yoru', character: 'yoru', expression: 'smiling', useKeyPortrait: true, text: 'Os vizinhos ainda falam sobre a final do Torneio... Mas você voltou aqui para tomar chá, treinar até o pôr do sol e consertar a cerca como sempre.' },
      { type: 'dialogue', speaker: 'Liam', character: 'liam_teen', expression: 'smiling', text: 'Fama nenhuma muda o gosto do seu arroz, mãe. Mas... às vezes acordo de madrugada pensando no olhar do Abel.' },
      { type: 'dialogue', speaker: 'Yoru', character: 'yoru', expression: 'sad', useKeyPortrait: true, text: 'Ele cresceu sem ninguém que segurasse a mão dele quando caía, meu filho. Raiva é fácil de aprender; confiar dá muito mais trabalho.' },
      { type: 'dialogue', speaker: 'Liam', character: 'liam_teen', expression: 'determined', text: 'Então eu vou ficar forte o bastante para nunca desistir dele. Um dia quero sentar nessa mesma mesa com o meu irmão.' },
      { type: 'emote', actor: 'yoru_post', emote: 'music', duration: 1.0 },
      { type: 'dialogue', speaker: 'Yoru', character: 'yoru', expression: 'happy', useKeyPortrait: true, text: 'Quando esse dia chegar, vai ter lugar sobrando e o kimono 「再生」 vai lembrar vocês de quem realmente são.' },
      { type: 'prop', id: 'cs_tea_post', kind: 'tea_set', x: 11.0, y: 8.2, remove: true },
      { type: 'remove', actor: 'yoru_post' },
      { type: 'tint', tint: 'none', alpha: 0, duration: 0.4 },
      { type: 'camera', x: 10.9, y: 8.4, duration: 0.3, reset: true },
    ],
  },

  cs_gohan_year_stage2: {
    id: 'cs_gohan_year_stage2',
    title: 'Ano de Treino · Etapa 2: Resistência',
    onCompleteFlag: 'gohan_stage2_done',
    actions: [
      { type: 'music', track: 'training' },
      { type: 'tint', tint: 'day', alpha: 0.12, duration: 0.4 },
      { type: 'spawn', actor: 'gohan_s2', character: 'gohan', x: 11.8, y: 9.8, dir: 'left', name: 'Gohan' },
      { type: 'move', actor: 'player', x: 9.8, y: 9.8, duration: 0.4, dir: 'right' },
      { type: 'camera', x: 10.8, y: 9.8, duration: 0.4, zoom: 2.2 },
      { type: 'anim', actor: 'gohan_s2', anim: 'charge', duration: 0.65, async: true },
      { type: 'effect', kind: 'aura_burst', x: 11.8, y: 9.8, color: '#fbbf24', duration: 0.5 },
      { type: 'dialogue', speaker: 'Gohan', character: 'gohan', expression: 'determined', text: 'Três meses de corrida e esquiva na serra! Agora consigo sentir seu Ki antes mesmo de você atacar!' },
      { type: 'dialogue', speaker: 'Liam', character: 'liam', expression: 'smiling', useKeyPortrait: true, text: 'Excelente evolução, Gohan! Manter a defesa firme sob pressão vai salvar sua vida quando os Saiyajins chegarem.' },
      { type: 'healFull' },
      { type: 'remove', actor: 'gohan_s2' },
      { type: 'camera', x: 10.8, y: 9.8, duration: 0.3, reset: true },
    ],
  },

  cs_gohan_year_stage3: {
    id: 'cs_gohan_year_stage3',
    title: 'Ano de Treino · Etapa 3: Controle de Ki',
    onCompleteFlag: 'gohan_stage3_done',
    actions: [
      { type: 'music', track: 'training' },
      { type: 'tint', tint: 'dusk', alpha: 0.22, duration: 0.5 },
      { type: 'spawn', actor: 'gohan_s3', character: 'gohan', x: 12.2, y: 9.8, dir: 'left', name: 'Gohan' },
      { type: 'move', actor: 'player', x: 9.4, y: 9.8, duration: 0.4, dir: 'right' },
      { type: 'camera', x: 10.8, y: 9.8, duration: 0.4, zoom: 2.25 },
      { type: 'effect', kind: 'beam', x: 12.2, y: 9.8, tx: 9.8, ty: 9.8, color: '#facc15', duration: 0.55 },
      { type: 'effect', kind: 'impact', x: 10.2, y: 9.8, color: '#38bdf8', duration: 0.4 },
      { type: 'effect', kind: 'shake', duration: 0.3 },
      { type: 'dialogue', speaker: 'Gohan', character: 'gohan', expression: 'happy', text: 'EU CONSEGUI!! Meu Masenko não explodiu sem querer dessa vez!' },
      { type: 'dialogue', speaker: 'Liam', character: 'liam', expression: 'happy', useKeyPortrait: true, text: 'Incrível, garotão! Até o meu braço formigou! Falta apenas o teste final antes do prazo acabar.' },
      { type: 'healFull' },
      { type: 'remove', actor: 'gohan_s3' },
      { type: 'tint', tint: 'none', alpha: 0, duration: 0.3 },
      { type: 'camera', x: 10.8, y: 9.8, duration: 0.3, reset: true },
    ],
  },

  cs_gohan_year_stage4: {
    id: 'cs_gohan_year_stage4',
    title: 'Ano de Treino · Etapa 4: Promessa Sob o Céu',
    onCompleteFlag: 'gohan_stage4_done',
    actions: [
      { type: 'music', track: 'rebirth' },
      { type: 'tint', tint: 'dawn', alpha: 0.25, duration: 0.6 },
      { type: 'spawn', actor: 'gohan_s4', character: 'gohan', x: 11.4, y: 9.8, dir: 'left', name: 'Gohan' },
      { type: 'move', actor: 'player', x: 10.0, y: 9.8, duration: 0.4, dir: 'right' },
      { type: 'camera', x: 10.7, y: 9.8, duration: 0.45, zoom: 2.3 },
      { type: 'dialogue', speaker: 'Gohan', character: 'gohan', expression: 'determined', text: 'Um ano inteiro se passou... Ainda fico nervoso, Liam, mas não vou fugir. Vou lutar ao lado de vocês!' },
      { type: 'dialogue', speaker: 'Liam', character: 'liam', expression: 'smiling', useKeyPortrait: true, text: 'Seu pai teria um orgulho enorme de você, Gohan. Agora vá ao sul — a invasão Saiyajin está prestes a começar.' },
      { type: 'emote', actor: 'gohan_s4', emote: 'spark', duration: 1.0 },
      { type: 'healFull' },
      { type: 'remove', actor: 'gohan_s4' },
      { type: 'tint', tint: 'none', alpha: 0, duration: 0.3 },
      { type: 'camera', x: 10.7, y: 9.8, duration: 0.3, reset: true },
    ],
  },

  cs_arc3_invasion_intro: {
    id: 'cs_arc3_invasion_intro',
    onCompleteFlag: 'nappa_fight_start',
    actions: [
      { type: 'music', track: 'boss' },
      { type: 'banner', title: 'ARCO 3 · A INVASÃO SAIYAJIN', subtitle: 'Ninguém Morre Hoje', duration: 2.6 },
      { type: 'effect', kind: 'pod_land', x: 12, y: 7, color: '#f97316', duration: 0.65, async: true },
      { type: 'effect', kind: 'pod_land', x: 16, y: 7, color: '#ef4444', duration: 0.7 },
      { type: 'dialogue', speaker: 'Nappa', character: 'nappa', expression: 'angry', text: 'Plantem os Saibamen! Vamos varrer esses insetos dessa rocha!' },
      { type: 'effect', kind: 'explosion', x: 12, y: 10, duration: 0.45 },
      { type: 'sfx', id: 'explosion' },
      { type: 'dialogue', speaker: 'Kuririn', character: 'kuririn', expression: 'determined', text: 'Nem pensar! HOJE NÃO! RAJADA DISPERSA!!' },
      { type: 'effect', kind: 'beam', x: 10, y: 12, tx: 14, ty: 9, color: '#38bdf8', duration: 0.5 },
      { type: 'effect', kind: 'flash', duration: 0.35 },
      { type: 'effect', kind: 'shake', duration: 0.5 },
      { type: 'sfx', id: 'heavy_hit' },
      { type: 'dialogue', speaker: 'Narrador', expression: 'neutral', text: 'Num golpe brilhante de pura maestria, Kuririn derrota todos os Saibamen! Nenhum Guerreiro Z cai em batalha!' },
      { type: 'spawn', actor: 'pic_inv', character: 'piccolo', x: 9.5, y: 12.2, dir: 'up', name: 'Piccolo' },
      { type: 'emote', actor: 'pic_inv', emote: 'spark', duration: 0.8 },
      { type: 'dialogue', speaker: 'Piccolo', character: 'piccolo', expression: 'determined', text: 'Nada mal, careca. Agora segurem a linha — o verdadeiro monstro está descendo!' },
      { type: 'dialogue', speaker: 'Nappa', character: 'nappa', expression: 'shocked', text: 'Tsc... sementes inúteis! Ótimo, eu mesmo vou esmagar todos vocês!' },
      { type: 'dialogue', speaker: 'Liam', character: 'liam', expression: 'determined', useKeyPortrait: true, text: 'Fiquem atrás de mim! Nenhum de vocês vai morrer nas mãos de Nappa hoje!' },
      { type: 'remove', actor: 'pic_inv' },
      { type: 'startBoss', spawnId: 'boss_nappa' },
    ],
  },

  cs_arc4_brothers_intro: {
    id: 'cs_arc4_brothers_intro',
    onCompleteFlag: 'abel_return_start',
    actions: [
      { type: 'timeskip', stage: 'adult', powerLevel: 45300, levelBoost: 4 },
      { type: 'music', track: 'boss' },
      { type: 'banner', title: 'ARCO 4 · O RETORNO DOS IRMÃOS', subtitle: 'Poder de Luta: 45.300', duration: 2.8 },
      { type: 'dialogue', speaker: 'Nappa', character: 'nappa', expression: 'injured', text: 'Im-impossível... derrotado por um Saiyajin criado na Terra...!' },
      { type: 'dialogue', speaker: 'Goku', character: 'goku', expression: 'determined', text: 'Eu cuido do Vegeta, Liam! Vá resolver as contas com seu irmão!' },
      { type: 'spawn', actor: 'abel_cs', character: 'abel', x: 14, y: 7, dir: 'down', name: 'Abel' },
      { type: 'camera', x: 14, y: 8.5, duration: 0.55, zoom: 2.3 },
      { type: 'effect', kind: 'aura_burst', x: 14, y: 7, color: '#a855f7', duration: 0.5 },
      { type: 'emote', actor: 'abel_cs', emote: 'dots', duration: 0.8 },
      { type: 'dialogue', speaker: 'Abel', character: 'abel', expression: 'angry', useKeyPortrait: true, text: 'Nove anos, Liam. Treinei sob céus brutais para provar que o caminho Saiyajin era o certo. Rastreador marca 45.300... impressionante.' },
      { type: 'dialogue', speaker: 'Abel', character: 'abel', expression: 'sad', useKeyPortrait: true, text: 'Enquanto você crescia com uma mãe gentil... eu ouvia só ordens de sangue e conquista. Hoje quero saber qual de nós dois estava errado!' },
      { type: 'dialogue', speaker: 'Liam', character: 'liam', expression: 'determined', useKeyPortrait: true, text: 'Você está errado, Abel. Tudo o que conquistei veio de defender quem eu amo — não de dominar ninguém.' },
      { type: 'unlockSkill', skillId: 'tempest_blast' },
      { type: 'effect', kind: 'aura_burst', color: '#60a5fa', duration: 0.55 },
      { type: 'sfx', id: 'tempest_blast' },
      { type: 'dialogue', speaker: 'Liam', character: 'liam', expression: 'angry', useKeyPortrait: true, text: 'Prepare-se! TEMPEST BLAST — Rajada Tempestuosa desbloqueada em [I]!' },
      { type: 'remove', actor: 'abel_cs' },
      { type: 'camera', x: 14, y: 8.5, duration: 0.3, reset: true },
      { type: 'healFull' },
      { type: 'startBoss', spawnId: 'boss_abel_return' },
    ],
  },

  cs_arc5_great_ape_intro: {
    id: 'cs_arc5_great_ape_intro',
    onCompleteFlag: 'great_ape_start',
    actions: [
      { type: 'music', track: 'rebirth' },
      { type: 'effect', kind: 'beam', x: 14, y: 12, tx: 14, ty: 8, color: '#60a5fa', duration: 0.55 },
      { type: 'effect', kind: 'flash', duration: 0.3 },
      { type: 'sfx', id: 'tempest_blast' },
      { type: 'dialogue', speaker: 'Liam', character: 'liam', expression: 'injured', useKeyPortrait: true, text: 'TEMPEST BLAST...!!' },
      { type: 'dialogue', speaker: 'Abel', character: 'abel', expression: 'injured', useKeyPortrait: true, text: '...Então o coração que você protegeu... era mesmo mais forte que um império. Me perdoa... irmão.' },
      { type: 'dialogue', speaker: 'Liam', character: 'liam', expression: 'smiling', useKeyPortrait: true, text: 'Não há nada para perdoar. Fique ao meu lado — olhe para cima!' },
      { type: 'music', track: 'ikari' },
      { type: 'banner', title: 'ARCO 5 · O OOZARU', subtitle: 'Desperte a Ikari Form [T]', duration: 2.8 },
      { type: 'effect', kind: 'shake', duration: 0.7 },
      { type: 'dialogue', speaker: 'Vegeta', character: 'great_ape_vegeta', expression: 'angry', text: 'ROOOAAAR!! TODOS VOCÊS SERÃO ESMAGADOS PELO OOZARU!!' },
      { type: 'unlockSkill', skillId: 'ikari_form' },
      { type: 'tint', tint: 'dusk', alpha: 0.28, duration: 0.5 },
      { type: 'anim', actor: 'player', anim: 'charge', duration: 0.65 },
      { type: 'anim', actor: 'player', anim: 'transform', duration: 1.0 },
      { type: 'effect', kind: 'aura_burst', color: '#22c55e', duration: 0.7 },
      { type: 'sfx', id: 'transform' },
      { type: 'dialogue', speaker: 'Liam', character: 'liam_ikari', expression: 'angry', text: 'A fúria dos nossos antepassados... não vai me controlar. Eu vou usá-la para proteger! ESTA É A MINHA IKARI FORM! Pressione [T] quando quiser despertá-la!' },
      { type: 'tint', tint: 'none', alpha: 0, duration: 0.35 },
      { type: 'healFull' },
      { type: 'startBoss', spawnId: 'boss_great_ape' },
    ],
  },

  cs_final_rebirth: {
    id: 'cs_final_rebirth',
    onCompleteFlag: 'arc5_done',
    actions: [
      { type: 'music', track: 'rebirth' },
      { type: 'banner', title: 'ARCO FINAL · RENASCIMENTO', subtitle: '「再生」', duration: 3.0 },
      { type: 'dialogue', speaker: 'Vegeta', character: 'vegeta', expression: 'injured', useKeyPortrait: true, text: 'C-como... um órfão de classe baixa despedaçou minha forma Oozaru... acabe comigo logo!' },
      { type: 'dialogue', speaker: 'Liam', character: 'liam', expression: 'injured', useKeyPortrait: true, text: 'Não. Entre na sua cápsula e vá embora, Vegeta. Talvez um dia entenda o que Yoru me ensinou: a força não define quem você é.' },
      { type: 'dialogue', speaker: 'Vegeta', character: 'vegeta', expression: 'shocked', useKeyPortrait: true, text: '...Tolo. Lembre-se do meu nome. Eu voltarei.' },
      { type: 'anim', actor: 'player', anim: 'kneel', duration: 1.0 },
      { type: 'dialogue', speaker: 'Abel', character: 'abel', expression: 'sad', useKeyPortrait: true, text: 'Liam! O seu peito — o recuo da Tempest Blast e da Ikari Form — o seu corpo está falhando!' },
      { type: 'dialogue', speaker: 'Gohan', character: 'gohan', expression: 'sad', text: 'Liam, por favor, não feche os olhos! Nós temos Sementes dos Deuses—!' },
      { type: 'dialogue', speaker: 'Bulma', character: 'bulma', expression: 'sad', useKeyPortrait: true, text: 'Segure minha mão, seu idiota. Você prometeu jantar comigo quando tudo acabasse...' },
      { type: 'dialogue', speaker: 'Liam', character: 'liam', expression: 'smiling', useKeyPortrait: true, text: 'Heh... ninguém morreu hoje, certo? Nem Kuririn, nem Gohan, nem Piccolo... nem o meu irmão.' },
      { type: 'dialogue', speaker: 'Liam', character: 'liam', expression: 'smiling', useKeyPortrait: true, text: 'Diga à mamãe... que o kimono 「再生」 dela me trouxe até aqui. Fico feliz por ter escolhido a Terra.' },
      { type: 'dialogue', speaker: 'Narrador', expression: 'neutral', text: 'Cercado pela família que lutou para proteger — olhando para os Guerreiros Z e para o irmão reconciliado — Liam morre sorrindo sob a alvorada dourada.' },
      { type: 'setFlag', flag: 'arc5_done', value: true },
      { type: 'ending' },
    ],
  },

  cs_side_child_errand: {
    id: 'cs_side_child_errand',
    title: 'Um Favor para Taro e Yoru',
    onCompleteFlag: 'side_child_errand_done',
    actions: [
      { type: 'spawn', actor: 'cs_sc_yoru', character: 'yoru', name: 'Yoru', x: 9, y: 10, dir: 'right' },
      { type: 'spawn', actor: 'cs_sc_taro', character: 'villager_kid', name: 'Taro', x: 14, y: 10, dir: 'left' },
      { type: 'move', actor: 'cs_sc_yoru', x: 11, y: 10, duration: 0.65, dir: 'right' },
      { type: 'move', actor: 'cs_sc_taro', x: 12.2, y: 10, duration: 0.65, dir: 'left' },
      { type: 'emote', actor: 'cs_sc_taro', emote: 'heart', duration: 0.7 },
      { type: 'dialogue', speaker: 'Taro', character: 'villager_kid', expression: 'happy', text: 'Esses bolinhos de arroz ainda estão quentinhos! Obrigado mesmo, tia Yoru e Liam!' },
      { type: 'dialogue', speaker: 'Yoru', character: 'yoru', expression: 'smiling', useKeyPortrait: true, text: 'Cuidar de quem caminha ao nosso lado também é uma forma de treinar o coração, filho.' },
      { type: 'anim', actor: 'cs_sc_taro', anim: 'wave', duration: 0.6 },
      { type: 'remove', actor: 'cs_sc_yoru' },
      { type: 'remove', actor: 'cs_sc_taro' },
    ],
  },

  cs_side_child_first_ki: {
    id: 'cs_side_child_first_ki',
    title: 'A Primeira Faísca de Ki',
    onCompleteFlag: 'side_child_first_ki_done',
    actions: [
      { type: 'tint', tint: 'dusk', alpha: 0.25, duration: 0.6 },
      { type: 'spawn', actor: 'cs_ki_yoru', character: 'yoru', name: 'Yoru', x: 10, y: 9, dir: 'right' },
      { type: 'move', actor: 'player', x: 12, y: 9, duration: 0.5, dir: 'left' },
      { type: 'dialogue', speaker: 'Yoru', character: 'yoru', expression: 'neutral', useKeyPortrait: true, text: 'Feche os olhos, Liam. Não force os músculos — escute a respiração antes da força.' },
      { type: 'anim', actor: 'player', anim: 'charge', duration: 0.9 },
      { type: 'effect', kind: 'aura_burst', color: '#38bdf8', duration: 0.7 },
      { type: 'sfx', id: 'power_up' },
      { type: 'emote', actor: 'cs_ki_yoru', emote: 'spark', duration: 0.8 },
      { type: 'dialogue', speaker: 'Yoru', character: 'yoru', expression: 'happy', useKeyPortrait: true, text: 'Viu só? Essa faísca azul nasceu da sua calma. Guarde esse sentimento para os dias difíceis.' },
      { type: 'tint', tint: 'none', alpha: 0, duration: 0.45 },
      { type: 'remove', actor: 'cs_ki_yoru' },
    ],
  },

  cs_side_teen_bulma_capsule: {
    id: 'cs_side_teen_bulma_capsule',
    title: 'A Cápsula do Tempo',
    onCompleteFlag: 'side_teen_bulma_capsule_done',
    actions: [
      { type: 'spawn', actor: 'cs_tb_bulma', character: 'bulma_teen', name: 'Bulma', x: 13, y: 8, dir: 'left' },
      { type: 'move', actor: 'player', x: 11, y: 8, duration: 0.55, dir: 'right' },
      { type: 'emote', actor: 'cs_tb_bulma', emote: 'sweat', duration: 0.65 },
      { type: 'dialogue', speaker: 'Bulma', character: 'bulma_teen', expression: 'neutral', text: 'Segura essa chave inglesa! Se o estabilizador queimar de novo, eu vou a pé até a Cidade do Oeste!' },
      { type: 'anim', actor: 'cs_tb_bulma', anim: 'wave', duration: 0.5 },
      { type: 'dialogue', speaker: 'Liam', character: 'liam_teen', expression: 'smiling', useKeyPortrait: true, text: 'Sempre achei incrível como você enxerga soluções onde ninguém vê nada. Parece até mágica.' },
      { type: 'emote', actor: 'cs_tb_bulma', emote: 'heart', duration: 0.7 },
      { type: 'dialogue', speaker: 'Bulma', character: 'bulma_teen', expression: 'smiling', text: 'É ciência, bobinho! Toma esta cápsula médica — quando for ao torneio, vê se não perde na primeira luta!' },
      { type: 'dialogue', speaker: 'Liam', character: 'liam_teen', expression: 'neutral', useKeyPortrait: true, text: 'Às vezes tenho um sonho estranho sobre um céu vermelho e alguém me esperando lá em cima... mas estar aqui com você e minha mãe me lembra quem eu realmente sou.' },
      { type: 'dialogue', speaker: 'Bulma', character: 'bulma_teen', expression: 'affectionate', text: 'Ei... se algum dia descobrir de onde veio, não esquece de voltar pra cá me ajudar com a próxima moto, tá?' },
      { type: 'remove', actor: 'cs_tb_bulma' },
    ],
  },

  cs_side_tourney_abel_echo: {
    id: 'cs_side_tourney_abel_echo',
    title: 'Ecos Antes da Final',
    onCompleteFlag: 'side_tourney_abel_echo_done',
    actions: [
      { type: 'tint', tint: 'dusk', alpha: 0.22, duration: 0.55 },
      { type: 'spawn', actor: 'cs_te_abel', character: 'abel', name: 'Estranho', x: 7, y: 10.5, dir: 'right' },
      { type: 'move', actor: 'player', x: 9.2, y: 10.5, duration: 0.6, dir: 'left' },
      { type: 'effect', kind: 'aura_burst', color: '#ef4444', duration: 0.55 },
      { type: 'sfx', id: 'power_up' },
      { type: 'dialogue', speaker: 'Estranho', character: 'abel', expression: 'neutral', useKeyPortrait: true, text: 'Sua postura não tem a arrogância da elite... mas o seu Ki carrega algo familiar demais.' },
      { type: 'dialogue', speaker: 'Liam', character: 'liam_teen', expression: 'determined', useKeyPortrait: true, text: 'Quem é você? Por que me olha como se já tivéssemos nos encontrado?' },
      { type: 'dialogue', speaker: 'Estranho', character: 'abel', expression: 'determined', useKeyPortrait: true, text: 'Guarde suas perguntas para o ringue. Sobreviva até a final... irmão.' },
      { type: 'tint', tint: 'none', alpha: 0, duration: 0.4 },
      { type: 'remove', actor: 'cs_te_abel' },
    ],
  },

  cs_side_saiyan_kuririn: {
    id: 'cs_side_saiyan_kuririn',
    title: 'Estratégia de Sobrevivência',
    onCompleteFlag: 'side_saiyan_kuririn_done',
    actions: [
      { type: 'spawn', actor: 'cs_sk_kur', character: 'kuririn', name: 'Kuririn', x: 10, y: 11.5, dir: 'right' },
      { type: 'move', actor: 'player', x: 11.8, y: 11.5, duration: 0.55, dir: 'left' },
      { type: 'anim', actor: 'cs_sk_kur', anim: 'ready', duration: 0.6 },
      { type: 'dialogue', speaker: 'Kuririn', character: 'kuririn', expression: 'determined', text: 'Presta atenção: contra inimigos maiores que nós, esconder o Ki e golpear no flanco vale mais que força bruta.' },
      { type: 'dialogue', speaker: 'Kuririn', character: 'kuririn', expression: 'smiling', text: 'Na ilha do Mestre Kame aprendi a ler os passos do oponente antes do chute sair. Hoje eu cubro a sua retaguarda!' },
      { type: 'emote', actor: 'cs_sk_kur', emote: 'spark', duration: 0.65 },
      { type: 'dialogue', speaker: 'Narrador', expression: 'neutral', text: 'Você revisou técnicas de flanqueamento e defesa ao lado de Kuririn. O grupo se sente mais unido!' },
      { type: 'remove', actor: 'cs_sk_kur' },
    ],
  },

  cs_side_year_piccolo_watch: {
    id: 'cs_side_year_piccolo_watch',
    title: 'A Vigília de Piccolo',
    onCompleteFlag: 'side_year_piccolo_done',
    actions: [
      { type: 'tint', tint: 'dusk', alpha: 0.24, duration: 0.5 },
      { type: 'spawn', actor: 'cs_yp_pic', character: 'piccolo', name: 'Piccolo', x: 16.5, y: 14, dir: 'left' },
      { type: 'move', actor: 'player', x: 14.5, y: 14, duration: 0.55, dir: 'right' },
      { type: 'dialogue', speaker: 'Piccolo', character: 'piccolo', expression: 'neutral', text: 'Durante aquele ano no deserto, achei que Gohan não passaria da primeira semana.' },
      { type: 'dialogue', speaker: 'Piccolo', character: 'piccolo', expression: 'smiling', text: 'Estava enganado. Ele caiu, chorou, mas voltou a ficar de pé todas as vezes. Foi ele quem me lembrou de não desistir.' },
      { type: 'anim', actor: 'cs_yp_pic', anim: 'ready', duration: 0.55 },
      { type: 'dialogue', speaker: 'Piccolo', character: 'piccolo', expression: 'determined', text: 'Não me faça lamentar esse treinamento. Proteja o garoto quando a poeira subir.' },
      { type: 'tint', tint: 'none', alpha: 0, duration: 0.4 },
      { type: 'remove', actor: 'cs_yp_pic' },
    ],
  },

  cs_side_year_z_drill: {
    id: 'cs_side_year_z_drill',
    title: 'O Último Ensaio da Terra',
    onCompleteFlag: 'side_year_z_drill_done',
    actions: [
      { type: 'spawn', actor: 'cs_zd_gh', character: 'gohan', name: 'Gohan', x: 10, y: 9, dir: 'right' },
      { type: 'spawn', actor: 'cs_zd_kr', character: 'kuririn', name: 'Kuririn', x: 13, y: 9, dir: 'left' },
      { type: 'effect', kind: 'aura_burst', color: '#fbbf24', duration: 0.65 },
      { type: 'sfx', id: 'power_up' },
      { type: 'move', actor: 'cs_zd_gh', x: 11, y: 9, duration: 0.45, dir: 'right' },
      { type: 'move', actor: 'cs_zd_kr', x: 12.1, y: 9, duration: 0.45, dir: 'left' },
      { type: 'dialogue', speaker: 'Gohan', character: 'gohan', expression: 'happy', text: 'Conseguimos sincronizar o avanço sem abrir a guarda! Agora não tenho mais medo dos Saiyajins!' },
      { type: 'dialogue', speaker: 'Kuririn', character: 'kuririn', expression: 'smiling', text: 'Com essa confiança, Yamcha e Tenshinhan vão até ficar com inveja quando nos virem em ação!' },
      { type: 'emote', actor: 'cs_zd_gh', emote: 'spark', duration: 0.7 },
      { type: 'remove', actor: 'cs_zd_gh' },
      { type: 'remove', actor: 'cs_zd_kr' },
    ],
  },
  ...NAMEK_CUTSCENES,
  ...ARC3_CUTSCENES,
  ...ARC4_CUTSCENES,
};

export const DIALOGUES: Record<string, (flags: Record<string, boolean>, counters: Record<string, number>, ctx?: DialogueContext) => DialogueLine[]> = {
  yoru_home: (flags, counters, ctx) => {
    const hero = ctx?.playableCharacter ?? 'liam';
    if (hero !== 'liam') {
      const heroName = hero === 'abel' ? 'Abel' : hero === 'hana' ? 'Hana' : 'Gohan';
      return [
        {
          speaker: 'Yoru',
          character: 'yoru',
          expression: 'smiling',
          useKeyPortrait: true,
          text: `Entre e descanse um pouco, ${heroName}. Sempre há chá quente esperando na cozinha para a nossa família.`,
          choices: [{ label: 'Descansar e restaurar Vida/Ki', action: 'heal' }, { label: 'Obrigado, Yoru!' }],
        },
      ];
    }
    if (!flags.prologue_talked_yoru) {
      return [
        { speaker: 'Yoru', character: 'yoru', expression: 'happy', useKeyPortrait: true, text: 'Teste seus golpes no boneco de madeira a leste, Liam! Quero ver sua postura.' },
      ];
    }
    if (flags.dummy_defeated && !flags.prologue_done) {
      return [
        { speaker: 'Yoru', character: 'yoru', expression: 'smiling', useKeyPortrait: true, text: 'Golpes firmes, respiração serena! Isso já não é mais só aquecimento.' },
        {
          speaker: 'Yoru',
          character: 'yoru',
          expression: 'happy',
          useKeyPortrait: true,
          text: 'Que tal agora um treino de verdade comigo? Ou quer dar uma pausa na cozinha primeiro?',
          choices: [
            { label: 'Vamos treinar, mãe!', setFlag: 'prologue_done', giveItem: 'tournament_pass', affection: 1, bondKey: 'yoruBond' },
            { label: 'Quero ajudar na cozinha primeiro', setFlag: 'prologue_done', startCutscene: 'cs_child_meal_scene', giveItem: 'yoru_bento', affection: 2, bondKey: 'yoruBond' },
            { label: 'Aceitar também missão das ervas', setFlag: 'quest_herbs_started', giveItem: 'tournament_pass', affection: 1, bondKey: 'yoruBond' },
          ],
        },
      ];
    }
    if (flags.prologue_done && !flags.yoru_spar_done) {
      return [
        {
          speaker: 'Yoru',
          character: 'yoru',
          expression: 'smiling',
          useKeyPortrait: true,
          text: 'Pronto para o treino de mãe e filho no pátio, Liam? Não vou pegar leve!',
          choices: [
            { label: 'Começar treino com Yoru!', action: 'start_spar', setFlag: 'yoru_spar_start', affection: 1, bondKey: 'yoruBond' },
            ...(!flags.child_meal_seen ? [{ label: 'Antes, comer a Marmita da Mamãe', startCutscene: 'cs_child_meal_scene', giveItem: 'yoru_bento', affection: 2, bondKey: 'yoruBond' as const }] : []),
            ...(!flags.side_child_errand_done ? [{ label: 'Ajudar com a entrega para Taro', startCutscene: 'cs_side_child_errand', affection: 1, bondKey: 'yoruBond' as const }] : []),
            ...(!flags.side_child_first_ki_done ? [{ label: 'Aprender a primeira faísca de Ki', startCutscene: 'cs_side_child_first_ki', affection: 1, bondKey: 'yoruBond' as const }] : []),
            { label: 'Me dê um instante' },
          ],
        },
      ];
    }
    if (flags.quest_herbs_started && !flags.quest_herbs_done && (counters.herbs_gathered ?? 0) >= 3) {
      return [
        {
          speaker: 'Yoru',
          character: 'yoru',
          expression: 'happy',
          useKeyPortrait: true,
          text: 'Ah, Ervas de Bambu Prateado fresquinhas! Obrigada, Liam. Leve este Chá de Ervas para a estrada.',
          choices: [
            { label: 'Obrigado, mãe!', setFlag: 'quest_herbs_done', giveItem: 'herb_tea', affection: 2, bondKey: 'yoruBond' },
          ],
        },
      ];
    }
    if (!flags.child_meal_seen) {
      return [
        {
          speaker: 'Yoru',
          character: 'yoru',
          expression: 'smiling',
          useKeyPortrait: true,
          text: 'Fiz uma panela gigante de arroz hoje. Quer comer agora ou descansar?',
          choices: [
            { label: 'Ajudar no almoço!', startCutscene: 'cs_child_meal_scene', giveItem: 'yoru_bento', affection: 2, bondKey: 'yoruBond' },
            { label: 'Descansar e restaurar Vida/Ki', action: 'heal' },
            ...(flags.prologue_done && !flags.quest_herbs_started && !flags.quest_herbs_done
              ? [{ label: 'Aceitar missão das ervas', setFlag: 'quest_herbs_started' }]
              : []),
          ],
        },
      ];
    }
    return [
      {
        speaker: 'Yoru',
        character: 'yoru',
        expression: 'smiling',
        useKeyPortrait: true,
        text: flags.arc1_done
          ? 'Descanse sempre que precisar, Liam. Sempre há chá quente esperando na cozinha.'
          : flags.childhood_done
            ? 'O Torneio fica ao norte, depois da Trilha da Montanha. Lembre-se de respirar antes de golpear.'
            : 'Que bom ter você por perto, meu filho. Explore o vale e aprenda com cada encontro.',
        choices: [
          { label: 'Descansar e restaurar Vida/Ki', action: 'heal' },
          { label: 'Desafio: Fundamentos de Yoru (Z-Orbs)', trainingChallenge: 'yoru_basics', affection: 1, bondKey: 'yoruBond' },
          ...(!flags.child_chore_seen
            ? [{ label: 'Treinar postura com a mãe', startCutscene: 'cs_child_morning_chore', affection: 1, bondKey: 'yoruBond' as const }]
            : []),
          ...(!flags.child_wind_lesson_seen
            ? [{ label: 'Ouvir a lição do vento', startCutscene: 'cs_child_forest_walk', affection: 1, bondKey: 'yoruBond' as const }]
            : []),
          ...(flags.prologue_done && !flags.child_bedtime_seen
            ? [{ label: 'Conversar sob as estrelas', startCutscene: 'cs_child_bedtime', affection: 2, bondKey: 'yoruBond' as const }]
            : []),
          ...(flags.arc1_done && !flags.teen_life_seen
            ? [{ label: 'Tomar chá pós-torneio', startCutscene: 'cs_teen_after_tourney', affection: 2, bondKey: 'yoruBond' as const }]
            : []),
          ...(!flags.quest_herbs_started && !flags.quest_herbs_done
            ? [{ label: 'Aceitar missão das ervas', setFlag: 'quest_herbs_started' }]
            : []),
          { label: 'Até logo' },
        ],
      },
    ];
  },

  taro_home: () => [
    { speaker: 'Taro', character: 'villager_kid', expression: 'happy', text: 'Liam! Quando eu crescer quero treinar com a dona Yoru e ficar forte igual a você!' },
  ],

  taro_forest: (flags) => {
    if (flags.taro_charm_found && !flags.quest_taro_done) {
      return [
        {
          speaker: 'Taro',
          character: 'villager_kid',
          expression: 'happy',
          text: 'Você achou o meu Amuleto de Madeira perto da ponte! Muito obrigado, Liam — você é o meu herói!',
          choices: [
            { label: 'Pode ficar com o amuleto, mas obrigado!', setFlag: 'quest_taro_done' },
          ],
        },
      ];
    }
    return [
      { speaker: 'Taro', character: 'villager_kid', expression: 'sad', text: 'Eu derrubei meu baú de amuleto perto da ponte leste... mas tenho medo dos lobos! Você me ajuda a encontrar?' },
    ];
  },

  bulma_child_trail: (flags) => [
    {
      speaker: 'Bulma',
      character: 'bulma_teen',
      expression: 'smiling',
      text: flags.goku_child_met
        ? 'Ah, você achou mesmo aquele menino de rabo?! Aposto que ele queria comer tudo!'
        : 'Se vir um garoto com cauda pela Floresta de Bambu ao sul, manda ele devolver meu sanduíche de cápsula!',
      choices: [
        ...(!flags.side_teen_bulma_capsule_done
          ? [{ label: 'Ajudar a consertar a moto cápsula', startCutscene: 'cs_side_teen_bulma_capsule', affection: 1, bondKey: 'bulmaBond' as const }]
          : []),
        { label: 'Pode deixar!' },
      ],
    },
  ],

  goku_child_bf: () => [
    {
      speaker: 'Goku',
      character: 'goku_child',
      expression: 'happy',
      text: 'E aí, Liam! Quer lutar de novo comigo agora?',
      choices: [
        { label: 'Vamos nessa!', action: 'start_spar', setFlag: 'goku_child_spar_start' },
        { label: 'Daqui a pouco!' },
      ],
    },
  ],

  elder_forest: (flags) => [
    {
      speaker: 'Velho Ken',
      character: 'elder',
      expression: 'neutral',
      text: flags.quest_herbs_done
        ? 'Seu espírito emana bondade, jovem lutador. Boa sorte na estrada da montanha.'
        : 'Procure os arbustos medicinais brilhantes no fundo do bambuzal. E cuidado com os Lobos Presa-de-Ferro!',
    },
  ],

  merchant_camp: () => [
    {
      speaker: 'Mercador da Trilha',
      character: 'merchant',
      expression: 'happy',
      text: 'Longa estrada até a Cidade do Oeste ou o Torneio! Precisa de suprimentos ou faixas?',
      choices: [
        { label: 'Ver Suprimentos', action: 'shop' },
        { label: 'Sair' },
      ],
    },
  ],

  merchant_city: () => [
    {
      speaker: 'Vendedor Cápsula',
      character: 'merchant',
      expression: 'happy',
      text: 'Equipamentos da Corporação Cápsula, Kimonos Pesados e Sementes dos Deuses!',
      choices: [
        { label: 'Abrir Loja', action: 'shop' },
        { label: 'Sair' },
      ],
    },
  ],

  announcer_reg: (flags) => {
    if (flags.arc1_done) {
      return [
        { speaker: 'Apresentador', character: 'announcer', expression: 'happy', text: 'Que lenda! Aquele final com o Pulso do Dragão vai ficar na história por décadas!' },
      ];
    }
    if (flags.tournament_registered) {
      return [
        { speaker: 'Apresentador', character: 'announcer', expression: 'happy', text: 'Você já está inscrito! Entre pelo portão norte para chegar à Grande Arena!' },
      ];
    }
    return [
      {
        speaker: 'Apresentador',
        character: 'announcer',
        expression: 'happy',
        text: 'Bem-vindo ao Torneio Mundial de Artes Marciais! Pronto para colocar seu nome na chave?',
        choices: [
          { label: 'Inscrever-se no Torneio', action: 'register_tournament', setFlag: 'tournament_registered' },
          { label: 'Dar uma olhada antes' },
        ],
      },
    ];
  },

  tsubasa_pre: () => [
    { speaker: 'Tsubasa', character: 'fighter_c', expression: 'determined', text: 'Aposto que nem consegue acompanhar a minha sombra! Nos vemos na primeira rodada!' },
  ],
  baku_pre: () => [
    { speaker: 'Baku', character: 'fighter_d', expression: 'neutral', text: 'Muitos confiam na pressa. No ringue, apenas a guarda paciente permanece de pé.' },
  ],
  goro_pre: () => [
    { speaker: 'Goro', character: 'fighter_a', expression: 'angry', text: 'Espero que seja resistente, garoto. Eu quebro rochas antes do café da manhã!' },
  ],
  renji_pre: () => [
    { speaker: 'Renji', character: 'fighter_b', expression: 'determined', text: 'Uma luta limpa, nada menos que isso. Que vença a disciplina mais afiada.' },
  ],
  yoru_tourney: () => [
    { speaker: 'Yoru', character: 'yoru', expression: 'smiling', useKeyPortrait: true, text: 'Vou torcer na primeira fila, Liam. Vencendo ou perdendo, lute como você mesmo.' },
  ],
  bulma_tourney: (flags) => [
    {
      speaker: 'Bulma',
      character: 'bulma_teen',
      expression: 'smiling',
      text: flags.tourney_friends_seen
        ? 'Boa sorte na Arena, Liam! Tô apostando em você!'
        : 'Olha só quem apareceu! Quer conversar com a gente antes da sua luta?',
      choices: flags.tourney_friends_seen
        ? undefined
        : [{ label: 'Claro, vamos conversar!', startCutscene: 'cs_tourney_friends' }, { label: 'Volto já!' }],
    },
  ],
  goku_tourney: (flags) => [
    {
      speaker: 'Goku',
      character: 'goku_child',
      expression: 'happy',
      text: flags.tourney_friends_seen
        ? 'Manda ver lá dentro, Liam! Vou gritar bem alto!'
        : 'Ei, Liam! A Bulma tá ali do lado! Vamos bater um papo!',
      choices: flags.tourney_friends_seen
        ? undefined
        : [{ label: 'Chamar o pessoal!', startCutscene: 'cs_tourney_friends' }, { label: 'Depois!' }],
    },
  ],
  abel_foreshadow: (flags) => [
    {
      speaker: 'Estranho',
      character: 'abel',
      expression: 'neutral',
      useKeyPortrait: true,
      text: 'Conversaremos direito dentro do ringue. Não perca antes disso.',
      choices: [
        ...(!flags.side_tourney_abel_echo_done
          ? [{ label: 'Sentir a aura do estranho', startCutscene: 'cs_side_tourney_abel_echo' }]
          : []),
        { label: 'Até o ringue.' },
      ],
    },
  ],
  announcer_ring: () => [
    { speaker: 'Apresentador', character: 'announcer', expression: 'happy', text: 'Avance até o centro do ringue para começar a próxima luta!' },
  ],
  bulma_city: (flags, counters, ctx) => {
    const hero = ctx?.playableCharacter ?? 'liam';
    if (hero !== 'liam') {
      const heroName = hero === 'abel' ? 'Abel' : hero === 'hana' ? 'Hana' : 'Gohan';
      return [
        {
          speaker: 'Bulma',
          character: 'bulma',
          expression: 'smiling',
          useKeyPortrait: true,
          text: `Precisando recarregar as energias ou ajustar equipamentos, ${heroName}? O laboratório está sempre aberto!`,
          choices: [{ label: 'Descansar no Laboratório Cápsula', action: 'heal' }, { label: 'Valeu, Bulma!' }],
        },
      ];
    }
    if (flags.quest_radar_started && !flags.quest_radar_done && (counters.coils_gathered ?? 0) >= 2) {
      return [
        {
          speaker: 'Bulma',
          character: 'bulma',
          expression: 'happy',
          useKeyPortrait: true,
          text: 'Você conseguiu mesmo as duas bobinas! Sabe, Liam, desde aquele dia na Trilha da Montanha você nunca deixou ninguém na mão.',
          choices: [
            { label: 'Fico feliz em ajudar, Bulma', setFlag: 'quest_radar_done', affection: 2, bondKey: 'bulmaBond', giveItem: 'capsule_gauntlets' },
          ],
        },
      ];
    }
    return [
      {
        speaker: 'Bulma',
        character: 'bulma',
        expression: 'smiling',
        useKeyPortrait: true,
        text: flags.arc2_done
          ? 'Por favor, volte inteiro daquele cânion, Liam. O jantar fica por minha conta quando voltar.'
          : 'Se encontrar 2 Bobinas de Rastreador em caixas na Trilha da Montanha ou nas Planícies Rochosas, traga para mim — vou fabricar algo especial para seus pulsos!',
        choices: flags.quest_radar_started
          ? [
              { label: 'Descansar no Laboratório Cápsula', action: 'heal', affection: 1, bondKey: 'bulmaBond' },
              { label: 'Até logo' },
            ]
          : [
              { label: 'Vou procurar as bobinas', setFlag: 'quest_radar_started', affection: 1, bondKey: 'bulmaBond' },
              { label: 'Descansar no Laboratório Cápsula', action: 'heal' },
            ],
      },
    ];
  },
  kuririn_city: () => [
    { speaker: 'Kuririn', character: 'kuririn', expression: 'determined', text: 'Tenho treinado minha Rajada Dispersa sem parar. Ninguém vai ser pego de surpresa da próxima vez!' },
  ],
  civ_wc_2: () => [
    { speaker: 'Mina', character: 'civilian_b', expression: 'happy', text: 'Viu a nave cápsula estacionada atrás do laboratório? A Bulma não dorme nunca!' },
  ],
  goku_rp: () => [
    { speaker: 'Goku', character: 'goku', expression: 'determined', text: 'Vamos avançar juntos! Vamos salvar o Gohan!' },
  ],
  piccolo_rp: () => [
    { speaker: 'Piccolo', character: 'piccolo', expression: 'angry', text: 'Concentre-se. Raditz luta sujo.' },
  ],
  gohan_training: (flags, _counters, ctx) => {
    const hero = ctx?.playableCharacter ?? 'liam';
    const heroLabel = hero === 'abel' ? 'tio Abel' : hero === 'hana' ? 'Hana' : 'Liam';
    return [
    {
      speaker: 'Gohan',
      character: 'gohan',
      expression: 'determined',
      text: !flags.arc2_done
        ? `Pronto para a Etapa 1 do nosso ano de treino, ${heroLabel}?`
        : !flags.gohan_stage2_done
          ? 'Vamos para a Etapa 2: Resistência sob pressão!'
          : !flags.gohan_stage3_done
            ? 'Vamos para a Etapa 3: Controle de Ki e Masenko!'
            : !flags.gohan_stage4_done
              ? 'Chegou a Etapa 4 — nosso teste final antes dos Saiyajins!'
              : 'Quer repetir o desafio prático de Ki para ganhar mais Z-Orbs?',
      choices: [
        ...(!flags.arc2_done
          ? [{ label: 'Etapa 1: Combate prático com Gohan', action: 'start_spar' as const, setFlag: 'gohan_spar_start', affection: 2, bondKey: 'gohanBond' as const }]
          : []),
        ...(flags.arc2_done && !flags.gohan_stage2_done
          ? [{ label: 'Etapa 2: Treino de Resistência', startCutscene: 'cs_gohan_year_stage2', affection: 1, bondKey: 'gohanBond' as const }]
          : []),
        ...(flags.gohan_stage2_done && !flags.gohan_stage3_done
          ? [{ label: 'Etapa 3: Controle de Ki', startCutscene: 'cs_gohan_year_stage3', affection: 1, bondKey: 'gohanBond' as const }]
          : []),
        ...(flags.gohan_stage3_done && !flags.gohan_stage4_done
          ? [{ label: 'Etapa 4: Promessa Sob o Céu', startCutscene: 'cs_gohan_year_stage4', affection: 2, bondKey: 'gohanBond' as const }]
          : []),
        ...(!flags.side_year_z_drill_done && flags.arc2_raditz_done
          ? [{ label: 'Ensaio coletivo com os Guerreiros Z', startCutscene: 'cs_side_year_z_drill', affection: 1, bondKey: 'gohanBond' as const }]
          : []),
        { label: 'Desafio de Ki e Velocidade (Z-Orbs)', trainingChallenge: 'gohan_ki_drill', affection: 1, bondKey: 'gohanBond' },
        { label: 'Me dê um minuto' },
      ],
    },
    ];
  },
  kuririn_wb: (flags) => [
    {
      speaker: 'Kuririn',
      character: 'kuririn',
      expression: 'happy',
      text: 'Todos os Saibamen já eram! Vai cuidar do Nappa — nós cobrimos você!',
      choices: [
        ...(!flags.side_saiyan_kuririn_done
          ? [{ label: 'Revisar estratégia de flanco', startCutscene: 'cs_side_saiyan_kuririn' }]
          : []),
        { label: 'Valeu, Kuririn!' },
      ],
    },
  ],
  gohan_wb: () => [
    { speaker: 'Gohan', character: 'gohan', expression: 'determined', text: 'Não estou mais com medo, Liam! Vou proteger todo mundo!' },
  ],
  piccolo_wb: (flags) => [
    {
      speaker: 'Piccolo',
      character: 'piccolo',
      expression: 'neutral',
      text: 'Você superou todas as expectativas, Saiyajin. Não hesite agora.',
      choices: [
        ...(!flags.side_year_piccolo_done
          ? [{ label: 'Perguntar sobre o treino de Gohan', startCutscene: 'cs_side_year_piccolo_watch' }]
          : []),
        { label: 'Entendido.' },
      ],
    },
  ],
  goku_wb: () => [
    { speaker: 'Goku', character: 'goku', expression: 'determined', text: 'O Vegeta é todo meu! Termine essa luta com seu irmão!' },
  ],
  abel_after: () => [
    { speaker: 'Abel', character: 'abel', expression: 'sad', useKeyPortrait: true, text: '...Passei anos alimentando raiva em vez de entender o que você protegia. Não caia aqui, irmão.' },
  ],
  ...NAMEK_DIALOGUES,
  ...ARC3_DIALOGUES,
  ...ARC4_DIALOGUES,
};
