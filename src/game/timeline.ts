import type { CharacterId, StoryArc } from './types';

export type HistoricalPeriod =
  | 'origin'
  | 'childhood'
  | 'teen'
  | 'adult_pre_raditz'
  | 'post_raditz'
  | 'otherworld'
  | 'namek'
  | 'arc3_future'
  | 'arc3_androids'
  | 'arc3_cell_games'
  | 'arc3_epilogue'
  | 'arc4_seven_years'
  | 'arc4_buu'
  | 'arc4_epilogue';

export interface TimelineEventDef {
  id: string;
  order: number;
  period: HistoricalPeriod;
  arc: StoryArc;
  title: string;
  cutsceneId?: string;
  requiredFlags: string[];
  completionFlag: string;
  unlocksBosses?: string[];
  unlocksPlayable?: CharacterId[];
  unlocksTransforms?: string[];
}

/**
 * Fonte única da cronologia oficial de Dragon Ball Legends — O Legado Saiyajin.
 * Garante a ordem correta dos acontecimentos (especialmente Androides 19 e 20
 * antes de Androide 17/18/16 e Jogos de Cell) e serve como base para travas de
 * progressão e testes automatizados.
 */
export const TIMELINE_EVENTS: TimelineEventDef[] = [
  {
    id: 'tl_origin_arrival',
    order: 10,
    period: 'origin',
    arc: 'prologue',
    title: 'A Chegada de Liam à Terra',
    cutsceneId: 'cs_origin_arrival',
    requiredFlags: [],
    completionFlag: 'origin_done',
  },
  {
    id: 'tl_childhood_bulma_goku',
    order: 20,
    period: 'childhood',
    arc: 'prologue',
    title: 'Infância · Bulma e Goku Criança',
    cutsceneId: 'cs_child_goku_end',
    requiredFlags: ['prologue_talked_yoru'],
    completionFlag: 'goku_child_done',
    unlocksBosses: ['boss_goku_child_spar'],
  },
  {
    id: 'tl_teen_tournament',
    order: 30,
    period: 'teen',
    arc: 'arc1_tournament',
    title: 'Adolescência (16 anos) · Torneio Mundial',
    cutsceneId: 'cs_abel_victory',
    requiredFlags: ['timeskip_teen_done'],
    completionFlag: 'arc1_done',
    unlocksBosses: ['boss_abel_tourney'],
  },
  {
    id: 'tl_adult_raditz',
    order: 40,
    period: 'adult_pre_raditz',
    arc: 'arc2_raditz',
    title: 'Liam Adulto · A Chegada de Raditz',
    cutsceneId: 'cs_arc2_complete',
    requiredFlags: ['arc1_done'],
    completionFlag: 'arc2_raditz_done',
    unlocksBosses: ['boss_raditz'],
  },
  {
    id: 'tl_post_raditz_prep',
    order: 50,
    period: 'post_raditz',
    arc: 'arc2_raditz',
    title: 'Pós-Raditz · Treino com Gohan',
    cutsceneId: 'cs_arc2_gohan_intro',
    requiredFlags: ['arc2_raditz_done'],
    completionFlag: 'arc2_done',
    unlocksBosses: ['boss_gohan_spar'],
  },
  {
    id: 'tl_saiyan_invasion',
    order: 60,
    period: 'post_raditz',
    arc: 'arc3_invasion',
    title: 'Invasão Saiyajin · Nappa, Abel e Vegeta Oozaru',
    cutsceneId: 'cs_final_rebirth',
    requiredFlags: ['arc2_done'],
    completionFlag: 'arc5_done',
    unlocksBosses: ['boss_nappa', 'boss_abel_return', 'boss_great_ape'],
  },
  {
    id: 'tl_otherworld_snake_way',
    order: 70,
    period: 'otherworld',
    arc: 'arc2_king_kai',
    title: 'Outro Mundo · Travessia do Caminho da Serpente',
    cutsceneId: 'cs_snake_way_start',
    requiredFlags: ['arc5_done'],
    completionFlag: 'snake_way_cleared',
    unlocksPlayable: ['liam'],
  },
  {
    id: 'tl_otherworld_king_kai',
    order: 80,
    period: 'otherworld',
    arc: 'arc2_king_kai',
    title: 'Planeta do Sr. Kaioh · Domínio do Kaioken',
    cutsceneId: 'cs_king_kai_kaioken_mastery',
    requiredFlags: ['snake_way_cleared'],
    completionFlag: 'kaioken_mastered',
    unlocksBosses: ['boss_king_kai'],
    unlocksTransforms: ['kaioken'],
  },
  {
    id: 'tl_namek_saga',
    order: 90,
    period: 'namek',
    arc: 'arc2_namek',
    title: 'Saga de Namekusei · Ginyu, Ressurreição e Freeza',
    cutsceneId: 'cs_namek_epilogue_earth',
    requiredFlags: ['kaioken_mastered'],
    completionFlag: 'namek_epilogue_done',
    unlocksTransforms: ['lssj'],
  },
  {
    id: 'tl_arc3_mecha_and_hana',
    order: 100,
    period: 'arc3_future',
    arc: 'arc3_nova_geracao',
    title: 'Mecha Freeza, Rei Cold e Resgate de Hana',
    cutsceneId: 'cs_arc3_07_hana_spared',
    requiredFlags: ['arc3_started'],
    completionFlag: 'arc3_hana_rescued',
    unlocksBosses: ['boss_mecha_frieza', 'boss_king_cold'],
    unlocksPlayable: ['hana'],
  },
  {
    id: 'tl_arc3_hana_lessons',
    order: 110,
    period: 'arc3_future',
    arc: 'arc3_nova_geracao',
    title: 'Abel e Hana · Confiança e Costumes da Terra',
    cutsceneId: 'cs_arc3_13_quiet_trust',
    requiredFlags: ['arc3_hana_rescued'],
    completionFlag: 'arc3_hana_lessons_done',
  },
  {
    id: 'tl_arc3_android_omen',
    order: 120,
    period: 'arc3_androids',
    arc: 'arc3_androids',
    title: 'Sinais Artificiais nas Planícies do Sul',
    cutsceneId: 'cs_arc3_13b_android_omen',
    requiredFlags: ['arc3_hana_lessons_done'],
    completionFlag: 'arc3_android_omen_seen',
  },
  {
    id: 'tl_arc3_androids_19_20',
    order: 130,
    period: 'arc3_androids',
    arc: 'arc3_androids',
    title: 'Chegada dos Androides 19 e 20 · Abel LSSJ',
    cutsceneId: 'cs_arc3_16_androids_19_20_arrive',
    requiredFlags: ['arc3_android_omen_seen'],
    completionFlag: 'arc3_android20_defeated',
    unlocksBosses: ['boss_android_19', 'boss_android_20'],
    unlocksTransforms: ['abel_lssj'],
  },
  {
    id: 'tl_arc3_gero_awakens_17_18',
    order: 140,
    period: 'arc3_androids',
    arc: 'arc3_androids',
    title: 'Dr. Gero Recua e Desperta os Androides 17, 18 e 16',
    cutsceneId: 'cs_arc3_18b_gero_retreat_wake_17_18',
    requiredFlags: ['arc3_android20_defeated'],
    completionFlag: 'arc3_17_18_awakened',
  },
  {
    id: 'tl_arc3_android_17_vs_hana',
    order: 150,
    period: 'arc3_androids',
    arc: 'arc3_androids',
    title: 'Hana (Forma Base) vs. Androide 17',
    cutsceneId: 'cs_arc3_14_android_17_challenge',
    requiredFlags: ['arc3_17_18_awakened'],
    completionFlag: 'arc3_hana_vs_17_done',
    unlocksBosses: ['boss_android_17_spar'],
  },
  {
    id: 'tl_arc3_cell_announcement',
    order: 160,
    period: 'arc3_cell_games',
    arc: 'arc3_cell_games',
    title: 'A Transmissão de Cell e o LSSJ Poder Total',
    cutsceneId: 'cs_arc3_20_cell_announcement',
    requiredFlags: ['arc3_hana_vs_17_done'],
    completionFlag: 'arc3_lssj_fp_achieved',
    unlocksTransforms: ['lssj_fp'],
  },
  {
    id: 'tl_arc3_cell_games',
    order: 170,
    period: 'arc3_cell_games',
    arc: 'arc3_cell_games',
    title: 'Jogos de Cell, Abel LSSJ 2 e Kamehameha Trio',
    cutsceneId: 'cs_arc3_21_cell_arena_entry',
    requiredFlags: ['arc3_lssj_fp_achieved'],
    completionFlag: 'arc3_cell_super_defeated',
    unlocksBosses: ['boss_cell_perfect', 'boss_cell_jr', 'boss_cell_super'],
    unlocksTransforms: ['abel_lssj2'],
  },
  {
    id: 'tl_arc3_epilogue',
    order: 180,
    period: 'arc3_epilogue',
    arc: 'arc3_epilogue',
    title: 'Epílogo · O Legado de Liam',
    cutsceneId: 'cs_arc3_36_final_legacy',
    requiredFlags: ['arc3_cell_super_defeated'],
    completionFlag: 'arc3_epilogue_done',
  },
  {
    id: 'tl_arc4_seven_years',
    order: 190,
    period: 'arc4_seven_years',
    arc: 'arc4_seven_years',
    title: 'Sete Anos Depois · Reencontro e 25º Torneio',
    cutsceneId: 'cs_arc4_01_seven_years_intro',
    requiredFlags: ['arc3_epilogue_done'],
    completionFlag: 'arc4_s04_done',
    unlocksBosses: ['boss_jr_a', 'boss_jr_b', 'boss_yoru_1', 'boss_yoru_2', 'boss_abel_25_base', 'boss_abel_25_lssj', 'boss_abel_25_lssj2'],
  },
  {
    id: 'tl_arc4_majin_buu',
    order: 200,
    period: 'arc4_buu',
    arc: 'arc4_majin_buu',
    title: 'Majin Buu · Despertar do LSSJ3',
    cutsceneId: 'cs_arc4_23_lssj3_awaken',
    requiredFlags: ['arc4_s05_done'],
    completionFlag: 'arc4_s06_done',
    unlocksBosses: ['boss_majin_buu'],
    unlocksTransforms: ['lssj3'],
  },
  {
    id: 'tl_arc4_abel_ikari',
    order: 210,
    period: 'arc4_buu',
    arc: 'arc4_abel_ikari',
    title: 'O Sacrifício de Hana e o Super Saiyajin Ikari',
    cutsceneId: 'cs_arc4_29_ssj_ikari_awaken',
    requiredFlags: ['arc4_s06_done'],
    completionFlag: 'arc4_s07_done',
    unlocksTransforms: ['ssj_ikari'],
  },
  {
    id: 'tl_arc4_buutenks_buuhan',
    order: 220,
    period: 'arc4_buu',
    arc: 'arc4_buuhan_fusion',
    title: 'Buutenks, Buuhan, Vegetto & Fusão Liabel',
    cutsceneId: 'cs_arc4_35_liabel_fusion',
    requiredFlags: ['arc4_s07_done'],
    completionFlag: 'arc4_s09_done',
    unlocksBosses: ['boss_buutenks', 'boss_buuhan'],
    unlocksTransforms: ['lssj_ikari2'],
  },
  {
    id: 'tl_arc4_kid_buu_ssj4',
    order: 230,
    period: 'arc4_buu',
    arc: 'arc4_kid_buu',
    title: 'Planeta dos Kaioshins · Kid Buu e SSJ4',
    cutsceneId: 'cs_arc4_39_kid_buu_start',
    requiredFlags: ['arc4_s09_done'],
    completionFlag: 'arc4_s10_done',
    unlocksBosses: ['boss_kid_buu'],
    unlocksTransforms: ['ssj4'],
  },
  {
    id: 'tl_arc4_epilogue_reborn',
    order: 240,
    period: 'arc4_epilogue',
    arc: 'arc4_epilogue_reborn',
    title: 'Epílogo · Dez Anos Depois — O Lendário Renascido',
    cutsceneId: 'cs_arc4_45_final_credits',
    requiredFlags: ['arc4_s10_done'],
    completionFlag: 'arc4_epilogue_done',
  },
];

export function getTimelineEvent(id: string): TimelineEventDef | undefined {
  return TIMELINE_EVENTS.find((ev) => ev.id === id);
}

export function getTimelineOrder(id: string): number {
  return getTimelineEvent(id)?.order ?? -1;
}

export function validateTimelineOrder(): { ok: boolean; errors: string[] } {
  const errors: string[] = [];
  let prevOrder = -Infinity;
  const seenIds = new Set<string>();
  for (const ev of TIMELINE_EVENTS) {
    if (seenIds.has(ev.id)) {
      errors.push(`ID duplicado na cronologia: ${ev.id}`);
    }
    seenIds.add(ev.id);
    if (ev.order <= prevOrder) {
      errors.push(`Ordem inválida em ${ev.id} (${ev.order} <= ${prevOrder})`);
    }
    prevOrder = ev.order;
  }

  // Regras estruturais explícitas da cronologia
  const a1920 = getTimelineOrder('tl_arc3_androids_19_20');
  const wake1718 = getTimelineOrder('tl_arc3_gero_awakens_17_18');
  const a17Hana = getTimelineOrder('tl_arc3_android_17_vs_hana');
  const cell = getTimelineOrder('tl_arc3_cell_announcement');
  const snake = getTimelineOrder('tl_otherworld_snake_way');
  const kingKai = getTimelineOrder('tl_otherworld_king_kai');

  if (!(a1920 > 0 && wake1718 > a1920 && a17Hana > wake1718 && cell > a17Hana)) {
    errors.push('Inversão cronológica: 19/20 devem preceder despertar de 17/18/16, duelo Hana vs 17 e anúncio de Cell.');
  }
  if (!(snake > 0 && kingKai > snake)) {
    errors.push('Inversão cronológica: Caminho da Serpente deve preceder o Planeta do Sr. Kaioh.');
  }

  const buuOrder = getTimelineOrder('tl_arc4_majin_buu');
  const ikariOrder = getTimelineOrder('tl_arc4_abel_ikari');
  const kidBuuOrder = getTimelineOrder('tl_arc4_kid_buu_ssj4');
  const arc4EndOrder = getTimelineOrder('tl_arc4_epilogue_reborn');
  if (!(buuOrder > 0 && ikariOrder > buuOrder && kidBuuOrder > ikariOrder && arc4EndOrder > kidBuuOrder)) {
    errors.push('Inversão cronológica no Arco 4: Majin Buu deve preceder Ikari, Kid Buu e Epílogo.');
  }

  return { ok: errors.length === 0, errors };
}

export function isTimelineEventUnlocked(id: string, flags: Record<string, boolean>): boolean {
  const ev = getTimelineEvent(id);
  if (!ev) return false;
  return ev.requiredFlags.every((f) => Boolean(flags[f]));
}

export function getCurrentPeriod(flags: Record<string, boolean>): HistoricalPeriod {
  if (flags.arc4_s10_done || flags.arc4_epilogue_done) return 'arc4_epilogue';
  if (flags.arc4_s05_done) return 'arc4_buu';
  if (flags.arc4_started) return 'arc4_seven_years';
  if (flags.arc3_epilogue_done) return 'arc3_epilogue';
  if (flags.arc3_hana_vs_17_done || flags.arc3_cell_games_started) return 'arc3_cell_games';
  if (flags.arc3_hana_lessons_done || flags.arc3_android_omen_seen || flags.arc3_android19_start) return 'arc3_androids';
  if (flags.arc3_started || flags.namek_epilogue_done) return 'arc3_future';
  if (flags.namek_arrived) return 'namek';
  if (flags.arc5_done) return 'otherworld';
  if (flags.arc2_raditz_done) return 'post_raditz';
  if (flags.arc1_done) return 'adult_pre_raditz';
  if (flags.timeskip_teen_done) return 'teen';
  if (flags.origin_done) return 'childhood';
  return 'origin';
}
