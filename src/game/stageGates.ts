import type { StageGateQuestRef, StageGateSnapshot, StoryArc, WorldMapDef } from './types';
import type { QuestDef } from './types';

export interface StageGateDef {
  id: string;
  stageNumber: number;
  arc: StoryArc;
  title: string;
  entryFlag: string;
  exitFlag: string;
  nextStageId?: string;
  unlockCondition: string;
  blockedCutscenes: string[];
  blockedPortals?: string[];
  mandatoryQuestIds: string[];
}

export const ARC4_STAGE_GATES: StageGateDef[] = [
  {
    id: 'arc4_s01_seven_years',
    stageNumber: 1,
    arc: 'arc4_seven_years',
    title: 'Etapa 1 · Sete Anos Depois',
    entryFlag: 'arc4_started',
    exitFlag: 'arc4_s01_done',
    nextStageId: 'arc4_s02_reunion',
    unlockCondition: 'Conclua as 5 missões obrigatórias com Abel, Hana, Yoru, Bulma e Gohan.',
    blockedCutscenes: ['cs_arc4_03_reunion_intro'],
    mandatoryQuestIds: [
      'q_a4_s1_abel_hana_spar',
      'q_a4_s1_anniversary_gift',
      'q_a4_s1_trunks_check',
      'q_a4_s1_yoru_memory',
      'q_a4_s1_gohan_news',
    ],
  },
  {
    id: 'arc4_s02_reunion',
    stageNumber: 2,
    arc: 'arc4_reunion',
    title: 'Etapa 2 · O Reencontro',
    entryFlag: 'arc4_s01_done',
    exitFlag: 'arc4_s02_done',
    nextStageId: 'arc4_s03_tournament_25',
    unlockCondition: 'Conclua todos os 6 reencontros obrigatórios antes de partir para o 25º Torneio.',
    blockedCutscenes: ['cs_arc4_09_tourney_arrival'],
    blockedPortals: ['bh_to_wt25'],
    mandatoryQuestIds: [
      'q_a4_s2_liam_bulma',
      'q_a4_s2_liam_trunks',
      'q_a4_s2_liam_yoru',
      'q_a4_s2_liam_abel',
      'q_a4_s2_z_fighters',
      'q_a4_s2_abel_hana_promise',
    ],
  },
  {
    id: 'arc4_s03_tournament_25',
    stageNumber: 3,
    arc: 'arc4_tournament_25',
    title: 'Etapa 3 · 25º Torneio de Artes Marciais',
    entryFlag: 'arc4_s02_done',
    exitFlag: 'arc4_s03_done',
    nextStageId: 'arc4_s04_brothers_duel',
    unlockCondition: 'Conclua as 5 etapas obrigatórias do 25º Torneio (incluindo o Torneio Infantil e as lutas da Yoru).',
    blockedCutscenes: ['cs_arc4_14_brothers_intro'],
    mandatoryQuestIds: [
      'q_a4_s3_registration',
      'q_a4_s3_junior_bracket',
      'q_a4_s3_trunks_celebration',
      'q_a4_s3_yoru_farewell_matches',
      'q_a4_s3_interval_talks',
    ],
  },
  {
    id: 'arc4_s04_brothers_duel',
    stageNumber: 4,
    arc: 'arc4_brothers_duel',
    title: 'Etapa 4 · Liam vs. Abel',
    entryFlag: 'arc4_s03_done',
    exitFlag: 'arc4_s04_done',
    nextStageId: 'arc4_s05_kids_training',
    unlockCondition: 'Conclua as 5 missões obrigatórias do duelo entre os irmãos (Base, LSSJ, LSSJ2 e pós-luta).',
    blockedCutscenes: ['cs_arc4_18_lookout_kids_intro'],
    mandatoryQuestIds: [
      'q_a4_s4_prefight_banter',
      'q_a4_s4_phase_base',
      'q_a4_s4_phase_lssj',
      'q_a4_s4_phase_lssj2',
      'q_a4_s4_brothers_honor',
    ],
  },
  {
    id: 'arc4_s05_kids_training',
    stageNumber: 5,
    arc: 'arc4_kids_training',
    title: 'Etapa 5 · Treino de Trunks e Goten',
    entryFlag: 'arc4_s04_done',
    exitFlag: 'arc4_s05_done',
    nextStageId: 'arc4_s06_majin_buu',
    unlockCondition: 'Conclua os 5 treinos obrigatórios no Templo e acompanhe a despedida de Goku.',
    blockedCutscenes: ['cs_arc4_22_buu_threat_intro'],
    mandatoryQuestIds: [
      'q_a4_s5_liam_lesson',
      'q_a4_s5_abel_lesson',
      'q_a4_s5_ki_control_kids',
      'q_a4_s5_kids_spar',
      'q_a4_s5_goku_farewell',
    ],
  },
  {
    id: 'arc4_s06_majin_buu',
    stageNumber: 6,
    arc: 'arc4_majin_buu',
    title: 'Etapa 6 · Liam vs. Majin Buu (LSSJ3)',
    entryFlag: 'arc4_s05_done',
    exitFlag: 'arc4_s06_done',
    nextStageId: 'arc4_s07_abel_ikari',
    unlockCondition: 'Conclua as 5 missões obrigatórias do confronto com Majin Buu e da despedida de Liam.',
    blockedCutscenes: ['cs_arc4_26_abel_training_intro'],
    mandatoryQuestIds: [
      'q_a4_s6_buu_investigation',
      'q_a4_s6_evacuate_witnesses',
      'q_a4_s6_lssj3_duel',
      'q_a4_s6_reactions_council',
      'q_a4_s6_liam_farewell',
    ],
  },
  {
    id: 'arc4_s07_abel_ikari',
    stageNumber: 7,
    arc: 'arc4_abel_ikari',
    title: 'Etapa 7 · Abel e o Despertar do Ikari',
    entryFlag: 'arc4_s06_done',
    exitFlag: 'arc4_s07_done',
    nextStageId: 'arc4_s08_buutenks',
    unlockCondition: 'Conclua o arco emocional de Abel (treino, meditação, despedida de Hana e despertar do SSJ Ikari).',
    blockedCutscenes: ['cs_arc4_30_buutenks_intro'],
    mandatoryQuestIds: [
      'q_a4_s7_physical_grind',
      'q_a4_s7_ki_mastery',
      'q_a4_s7_meditation',
      'q_a4_s7_hana_last_moment',
      'q_a4_s7_grief_resolve',
    ],
  },
  {
    id: 'arc4_s08_buutenks',
    stageNumber: 8,
    arc: 'arc4_buutenks',
    title: 'Etapa 8 · Abel vs. Buutenks',
    entryFlag: 'arc4_s07_done',
    exitFlag: 'arc4_s08_done',
    nextStageId: 'arc4_s09_buuhan_fusion',
    unlockCondition: 'Conclua as 5 missões obrigatórias antes do retorno de Liam e do surgimento de Buuhan.',
    blockedCutscenes: ['cs_arc4_33_buuhan_return_intro'],
    mandatoryQuestIds: [
      'q_a4_s8_protect_survivors',
      'q_a4_s8_gohan_sync',
      'q_a4_s8_shine_break_charge',
      'q_a4_s8_buutenks_duel',
      'q_a4_s8_aftermath_absorption',
    ],
  },
  {
    id: 'arc4_s09_buuhan_fusion',
    stageNumber: 9,
    arc: 'arc4_buuhan_fusion',
    title: 'Etapa 9 · Buuhan, Vegetto & Liabel',
    entryFlag: 'arc4_s08_done',
    exitFlag: 'arc4_s09_done',
    nextStageId: 'arc4_s10_kid_buu',
    unlockCondition: 'Conclua as 6 missões obrigatórias da fusão Liabel, Vegetto e suporte ativo de Yoru.',
    blockedCutscenes: ['cs_arc4_38_kid_buu_intro'],
    blockedPortals: ['sp_to_kaioshin'],
    mandatoryQuestIds: [
      'q_a4_s9_goku_liam_return',
      'q_a4_s9_vegetto_arrival',
      'q_a4_s9_yoru_strategy',
      'q_a4_s9_fusion_sync',
      'q_a4_s9_liabel_buuhan',
      'q_a4_s9_rescue_allies',
    ],
  },
  {
    id: 'arc4_s10_kid_buu',
    stageNumber: 10,
    arc: 'arc4_kid_buu',
    title: 'Etapa 10 · Batalha Final: Kid Buu',
    entryFlag: 'arc4_s09_done',
    exitFlag: 'arc4_s10_done',
    nextStageId: 'arc4_s11_epilogue_reborn',
    unlockCondition: 'Conclua as 5 missões obrigatórias no Planeta dos Kaioshins até o Golpe do Dragão SSJ4.',
    blockedCutscenes: ['cs_arc4_43_epilogue_ten_years'],
    mandatoryQuestIds: [
      'q_a4_s10_kaioshin_prep',
      'q_a4_s10_yoru_endurance',
      'q_a4_s10_satan_good_buu',
      'q_a4_s10_genkidama_defense',
      'q_a4_s10_ssj4_finale',
    ],
  },
  {
    id: 'arc4_s11_epilogue_reborn',
    stageNumber: 11,
    arc: 'arc4_epilogue_reborn',
    title: 'Etapa 11 · Epílogo: O Lendário Renascido',
    entryFlag: 'arc4_s10_done',
    exitFlag: 'arc4_epilogue_done',
    unlockCondition: 'Visite as famílias e conclua as 5 celebrações obrigatórias de 10 anos depois.',
    blockedCutscenes: ['cs_arc4_45_final_credits'],
    mandatoryQuestIds: [
      'q_a4_s11_bulma_bra',
      'q_a4_s11_trunks_future_talk',
      'q_a4_s11_abel_hana_home',
      'q_a4_s11_renji_ayame',
      'q_a4_s11_reborn_outfit',
    ],
  },
];

export function getStageGateById(stageId: string): StageGateDef | undefined {
  return ARC4_STAGE_GATES.find((g) => g.id === stageId);
}

export function getStageGateStatus(
  stageId: string,
  flags: Record<string, boolean>,
  quests: QuestDef[],
  maps?: Record<string, WorldMapDef>
): StageGateSnapshot | null {
  const stage = getStageGateById(stageId);
  if (!stage) return null;

  const pendingQuests: StageGateQuestRef[] = [];
  const completedQuests: StageGateQuestRef[] = [];
  const missingSafetyWarnings: string[] = [];

  for (const qId of stage.mandatoryQuestIds) {
    const q = quests.find((item) => item.id === qId);
    if (!q) {
      missingSafetyWarnings.push(`Missão ausente no catálogo: ${qId}`);
      continue;
    }
    const done = Boolean(flags[q.completedWhenFlag]);
    const ref: StageGateQuestRef = {
      id: q.id,
      title: q.title,
      completed: done,
      locationName: q.locationName ?? q.targetMap ?? 'Mapa Atual',
      targetMap: q.targetMap ?? 'briefs_home',
      targetNpc: q.targetNpc,
      targetNpcName: q.targetNpcName,
      involvedCharacters: q.involvedCharacters ?? (q.targetNpcName ? [q.targetNpcName] : []),
      objective: q.objective,
    };
    if (done) {
      completedQuests.push(ref);
    } else {
      pendingQuests.push(ref);
      // Softlock safety check: verify target map & NPC definition exist
      if (maps && ref.targetMap) {
        const m = maps[ref.targetMap];
        if (!m) {
          missingSafetyWarnings.push(`Mapa "${ref.targetMap}" não encontrado para "${q.title}".`);
        } else if (ref.targetNpc) {
          const npcExists = m.npcs.some((n) => n.id === ref.targetNpc);
          if (!npcExists) {
            missingSafetyWarnings.push(
              `NPC "${ref.targetNpcName ?? ref.targetNpc}" ausente em ${m.name} para "${q.title}".`
            );
          }
        }
      }
    }
  }

  const totalCount = stage.mandatoryQuestIds.length;
  const completedCount = completedQuests.length;
  return {
    stageId: stage.id,
    stageNumber: stage.stageNumber,
    title: stage.title,
    unlockCondition: stage.unlockCondition,
    completedCount,
    totalCount,
    allMandatoryDone: completedCount >= totalCount && totalCount > 0,
    pendingQuests,
    completedQuests,
    missingSafetyWarnings,
  };
}

export function canProceedPastStage(stageId: string, flags: Record<string, boolean>, quests: QuestDef[]): boolean {
  const stage = getStageGateById(stageId);
  if (!stage) return true;
  return stage.mandatoryQuestIds.every((qId) => {
    const q = quests.find((item) => item.id === qId);
    return q ? Boolean(flags[q.completedWhenFlag]) : false;
  });
}

export function getActiveArc4StageGate(
  flags: Record<string, boolean>,
  quests: QuestDef[],
  maps?: Record<string, WorldMapDef>
): StageGateSnapshot | null {
  if (!flags.arc4_started || flags.arc4_epilogue_done) return null;
  for (const stage of ARC4_STAGE_GATES) {
    if (!flags[stage.exitFlag]) {
      return getStageGateStatus(stage.id, flags, quests, maps);
    }
  }
  return null;
}

export function getBlockingGateForCutscene(
  cutsceneId: string,
  flags: Record<string, boolean>,
  quests: QuestDef[]
): { gate: StageGateDef; status: StageGateSnapshot } | null {
  if (!flags.arc4_started) return null;
  for (const stage of ARC4_STAGE_GATES) {
    if (!stage.blockedCutscenes.includes(cutsceneId)) continue;
    if (!canProceedPastStage(stage.id, flags, quests)) {
      const status = getStageGateStatus(stage.id, flags, quests);
      if (status) return { gate: stage, status };
    }
  }
  return null;
}

export function getBlockingGateForPortal(
  portalId: string,
  flags: Record<string, boolean>,
  quests: QuestDef[]
): { gate: StageGateDef; status: StageGateSnapshot } | null {
  if (!flags.arc4_started) return null;
  for (const stage of ARC4_STAGE_GATES) {
    if (!stage.blockedPortals?.includes(portalId)) continue;
    if (!canProceedPastStage(stage.id, flags, quests)) {
      const status = getStageGateStatus(stage.id, flags, quests);
      if (status) return { gate: stage, status };
    }
  }
  return null;
}
