import type { CharacterId, Direction, TileType } from './types';

interface Palette {
  hair: string;
  hairHi: string;
  skin: string;
  skinShade: string;
  top: string;
  topShade: string;
  belt: string;
  pants: string;
  boots: string;
  accent?: string;
  hasKanji?: boolean;
  hasArmor?: boolean;
  hasCape?: boolean;
  hasScouter?: boolean;
  scale?: number;
  bald?: boolean;
  greenSkin?: boolean;
  tallHair?: boolean;
  longHair?: boolean;
  ikariAura?: boolean;
  mustache?: boolean;
  hasTail?: boolean;
  hasPowerPole?: boolean;
  hasHeadband?: boolean;
  hasBeads?: boolean;
  kaiokenAura?: boolean;
  lssjAura?: boolean;
  lssj2Aura?: boolean;
  friezaCrown?: 'horn1' | 'horn2' | 'alien3' | 'dome';
  antennae?: boolean;
  sunglasses?: boolean;
  namekian?: boolean;
}

const CHAR_PALETTES: Record<CharacterId, Palette> = {
  liam_baby: {
    hair: '#141824',
    hairHi: '#334155',
    skin: '#f6ceb0',
    skinShade: '#d99e75',
    top: '#fef3c7',
    topShade: '#e7d29d',
    belt: '#3b82f6',
    pants: '#bfdbfe',
    boots: '#f6ceb0',
    accent: '#ef4444',
    hasTail: true,
    scale: 1,
  },
  liam_toddler: {
    hair: '#141824',
    hairHi: '#3b4a66',
    skin: '#f5cbab',
    skinShade: '#d99e75',
    top: '#3b82f6',
    topShade: '#1d4ed8',
    belt: '#fef08a',
    pants: '#1e3a5f',
    boots: '#92400e',
    accent: '#fef3c7',
    hasTail: true,
    scale: 1,
  },
  liam_child: {
    hair: '#141824',
    hairHi: '#3b4d6b',
    skin: '#f5c9a4',
    skinShade: '#d69c72',
    top: '#2a4f7c',
    topShade: '#1a3556',
    belt: '#dc2626',
    pants: '#223f63',
    boots: '#7c2d12',
    accent: '#facc15',
    hasKanji: false,
    scale: 1,
  },
  liam_teen: {
    hair: '#121826',
    hairHi: '#3a4c6e',
    skin: '#f2c39d',
    skinShade: '#cf9568',
    top: '#1e3a5f',
    topShade: '#132640',
    belt: '#dc2626',
    pants: '#1e3a5f',
    boots: '#3b1d0c',
    accent: '#f59e0b',
    hasKanji: true,
    scale: 1,
  },
  liam: {
    hair: '#0f1420',
    hairHi: '#3b4e70',
    skin: '#efc098',
    skinShade: '#c98e62',
    top: '#1b3a6a',
    topShade: '#102443',
    belt: '#dc2626',
    pants: '#1b3a6a',
    boots: '#1e293b',
    accent: '#f59e0b',
    hasKanji: true,
    scale: 1,
  },
  liam_ikari: {
    hair: '#0a1216',
    hairHi: '#4ade80',
    skin: '#efc098',
    skinShade: '#c2865a',
    top: '#112a50',
    topShade: '#091a34',
    belt: '#ef4444',
    pants: '#112a50',
    boots: '#0f172a',
    accent: '#22c55e',
    hasKanji: true,
    ikariAura: true,
    tallHair: true,
    scale: 1,
  },
  yoru: {
    hair: '#3a2b2c',
    hairHi: '#785a58',
    skin: '#f4ceb0',
    skinShade: '#d5a380',
    top: '#4e7a68',
    topShade: '#2e4e44',
    belt: '#fef3c7',
    pants: '#2f4b44',
    boots: '#451a03',
    accent: '#fde68a',
    scale: 1,
  },
  yoru_holding_baby: {
    hair: '#3a2b2c',
    hairHi: '#785a58',
    skin: '#f4ceb0',
    skinShade: '#d5a380',
    top: '#4e7a68',
    topShade: '#2e4e44',
    belt: '#fef3c7',
    pants: '#2f4b44',
    boots: '#451a03',
    accent: '#fde68a',
    scale: 1,
  },
  abel: {
    hair: '#0f172a',
    hairHi: '#475569',
    skin: '#ebc09c',
    skinShade: '#c7936a',
    top: '#2d3b4f',
    topShade: '#192332',
    belt: '#991b1b',
    pants: '#1e293b',
    boots: '#e2e8f0',
    accent: '#cbd5e1',
    hasArmor: true,
    hasCape: true,
    scale: 1.04,
  },
  goku: {
    hair: '#0d1320',
    hairHi: '#334155',
    skin: '#f4c7a1',
    skinShade: '#d99e75',
    top: '#ea580c',
    topShade: '#c2410c',
    belt: '#1d4ed8',
    pants: '#ea580c',
    boots: '#1e3a8a',
    accent: '#1d4ed8',
    scale: 1.04,
  },
  goku_child: {
    hair: '#0f172a',
    hairHi: '#334155',
    skin: '#f7cfb0',
    skinShade: '#d6a17a',
    top: '#1d4ed8',
    topShade: '#1e3a8a',
    belt: '#f8fafc',
    pants: '#1d4ed8',
    boots: '#1e293b',
    accent: '#f97316',
    hasTail: true,
    hasPowerPole: true,
    scale: 0.88,
  },
  piccolo: {
    hair: '#f8fafc',
    hairHi: '#e2e8f0',
    skin: '#4ade80',
    skinShade: '#16a34a',
    top: '#6b21a8',
    topShade: '#4c1d95',
    belt: '#0ea5e9',
    pants: '#6b21a8',
    boots: '#92400e',
    accent: '#ffffff',
    hasCape: true,
    bald: true,
    greenSkin: true,
    scale: 1.12,
  },
  gohan: {
    hair: '#1e1b4b',
    hairHi: '#4338ca',
    skin: '#f7cfb0',
    skinShade: '#d8a580',
    top: '#f59e0b',
    topShade: '#b45309',
    belt: '#1e3a8a',
    pants: '#1d4ed8',
    boots: '#7c2d12',
    accent: '#ef4444',
    scale: 0.78,
  },
  bulma: {
    hair: '#0d9488',
    hairHi: '#5eead4',
    skin: '#f9d6bc',
    skinShade: '#dba582',
    top: '#f8fafc',
    topShade: '#cbd5e1',
    belt: '#ef4444',
    pants: '#2563eb',
    boots: '#1e293b',
    accent: '#facc15',
    scale: 1,
  },
  bulma_teen: {
    hair: '#0d9488',
    hairHi: '#5eead4',
    skin: '#fae0c8',
    skinShade: '#dda985',
    top: '#fb7185',
    topShade: '#be123c',
    belt: '#fde047',
    pants: '#1e293b',
    boots: '#7c2d12',
    accent: '#fef08a',
    scale: 0.96,
  },
  kuririn: {
    hair: '#f4c7a1',
    hairHi: '#f8d7be',
    skin: '#f4c7a1',
    skinShade: '#d99e75',
    top: '#ea580c',
    topShade: '#c2410c',
    belt: '#1e3a8a',
    pants: '#ea580c',
    boots: '#1e293b',
    accent: '#1e3a8a',
    bald: true,
    scale: 0.88,
  },
  raditz: {
    hair: '#111827',
    hairHi: '#374151',
    skin: '#e8b994',
    skinShade: '#be8b64',
    top: '#1f2937',
    topShade: '#111827',
    belt: '#991b1b',
    pants: '#1f2937',
    boots: '#78350f',
    accent: '#d4a373',
    hasArmor: true,
    hasScouter: true,
    longHair: true,
    scale: 1.12,
  },
  nappa: {
    hair: '#111827',
    hairHi: '#374151',
    skin: '#e8b994',
    skinShade: '#be8b64',
    top: '#78350f',
    topShade: '#451a03',
    belt: '#fbbf24',
    pants: '#111827',
    boots: '#451a03',
    accent: '#fbbf24',
    hasArmor: true,
    bald: true,
    mustache: true,
    scale: 1.24,
  },
  vegeta: {
    hair: '#0f172a',
    hairHi: '#334155',
    skin: '#f1c29a',
    skinShade: '#c7936a',
    top: '#f8fafc',
    topShade: '#cbd5e1',
    belt: '#f59e0b',
    pants: '#1d4ed8',
    boots: '#f8fafc',
    accent: '#f59e0b',
    hasArmor: true,
    hasScouter: true,
    tallHair: true,
    scale: 0.94,
  },
  great_ape_vegeta: {
    hair: '#451a03',
    hairHi: '#78350f',
    skin: '#7c2d12',
    skinShade: '#451a03',
    top: '#f8fafc',
    topShade: '#cbd5e1',
    belt: '#f59e0b',
    pants: '#451a03',
    boots: '#451a03',
    hasArmor: true,
    scale: 2.0,
  },
  announcer: {
    hair: '#fbbf24',
    hairHi: '#fef08a',
    skin: '#f4c7a1',
    skinShade: '#d99e75',
    top: '#1e293b',
    topShade: '#0f172a',
    belt: '#dc2626',
    pants: '#1e293b',
    boots: '#0f172a',
    accent: '#ffffff',
  },
  merchant: {
    hair: '#57534e',
    hairHi: '#a8a29e',
    skin: '#e8c19e',
    skinShade: '#c4966e',
    top: '#b45309',
    topShade: '#78350f',
    belt: '#fef3c7',
    pants: '#44403c',
    boots: '#292524',
  },
  elder: {
    hair: '#e2e8f0',
    hairHi: '#f8fafc',
    skin: '#e8c19e',
    skinShade: '#c4966e',
    top: '#3f6212',
    topShade: '#1a2e05',
    belt: '#fde047',
    pants: '#365314',
    boots: '#422006',
  },
  fighter_a: {
    hair: '#292524',
    hairHi: '#57534e',
    skin: '#e8b994',
    skinShade: '#bf8f69',
    top: '#b91c1c',
    topShade: '#7f1d1d',
    belt: '#fef08a',
    pants: '#991b1b',
    boots: '#1c1917',
    scale: 1.08,
  },
  fighter_b: {
    hair: '#0f766e',
    hairHi: '#2dd4bf',
    skin: '#f1c6a4',
    skinShade: '#cc9b76',
    top: '#f8fafc',
    topShade: '#cbd5e1',
    belt: '#0f766e',
    pants: '#334155',
    boots: '#0f172a',
  },
  fighter_c: {
    hair: '#0c4a6e',
    hairHi: '#38bdf8',
    skin: '#f4c7a1',
    skinShade: '#cb9062',
    top: '#0284c7',
    topShade: '#0369a1',
    belt: '#f8fafc',
    pants: '#0f172a',
    boots: '#38bdf8',
    accent: '#f8fafc',
    hasHeadband: true,
    scale: 0.97,
  },
  fighter_d: {
    hair: '#f1c29a',
    hairHi: '#f8d7be',
    skin: '#e8b994',
    skinShade: '#be8962',
    top: '#b45309',
    topShade: '#78350f',
    belt: '#fde047',
    pants: '#92400e',
    boots: '#451a03',
    accent: '#fde047',
    bald: true,
    hasBeads: true,
    scale: 1.07,
  },
  villager_kid: {
    hair: '#451a03',
    hairHi: '#92400e',
    skin: '#f7cfb0',
    skinShade: '#d6a17a',
    top: '#15803d',
    topShade: '#166534',
    belt: '#fef08a',
    pants: '#334155',
    boots: '#7c2d12',
    accent: '#fef08a',
    scale: 0.8,
  },
  civilian_a: {
    hair: '#78350f',
    hairHi: '#b45309',
    skin: '#f4c7a1',
    skinShade: '#d99e75',
    top: '#2563eb',
    topShade: '#1d4ed8',
    belt: '#f8fafc',
    pants: '#475569',
    boots: '#1e293b',
  },
  civilian_b: {
    hair: '#9d174d',
    hairHi: '#ec4899',
    skin: '#f6cfaf',
    skinShade: '#d8a67e',
    top: '#d97706',
    topShade: '#92400e',
    belt: '#fef3c7',
    pants: '#475569',
    boots: '#1e293b',
  },
  liam_kaioken: {
    hair: '#0f1420',
    hairHi: '#f87171',
    skin: '#f4b596',
    skinShade: '#c26b58',
    top: '#7f1d1d',
    topShade: '#450a0a',
    belt: '#ef4444',
    pants: '#450a0a',
    boots: '#1e293b',
    accent: '#fca5a5',
    hasKanji: true,
    kaiokenAura: true,
    scale: 1.03,
  },
  liam_lssj: {
    hair: '#6ee7b7',
    hairHi: '#fef08a',
    skin: '#f2c8a2',
    skinShade: '#c48d63',
    top: '#1b3a6a',
    topShade: '#0d1f3a',
    belt: '#dc2626',
    pants: '#1b3a6a',
    boots: '#1e293b',
    accent: '#fef08a',
    hasKanji: true,
    tallHair: true,
    lssjAura: true,
    scale: 1.12,
  },
  kaiosama: {
    hair: '#1e1b4b',
    hairHi: '#4338ca',
    skin: '#38bdf8',
    skinShade: '#0284c7',
    top: '#312e81',
    topShade: '#1e1b4b',
    belt: '#facc15',
    pants: '#1e1b4b',
    boots: '#f8fafc',
    accent: '#facc15',
    antennae: true,
    sunglasses: true,
    mustache: true,
    scale: 1.04,
  },
  kami: {
    hair: '#f8fafc',
    hairHi: '#e2e8f0',
    skin: '#4ade80',
    skinShade: '#15803d',
    top: '#f8fafc',
    topShade: '#cbd5e1',
    belt: '#dc2626',
    pants: '#f1f5f9',
    boots: '#1e293b',
    accent: '#fbbf24',
    greenSkin: true,
    bald: true,
    namekian: true,
    hasCape: true,
    scale: 1.04,
  },
  dende: {
    hair: '#4ade80',
    hairHi: '#86efac',
    skin: '#4ade80',
    skinShade: '#16a34a',
    top: '#7c2d12',
    topShade: '#431407',
    belt: '#f59e0b',
    pants: '#fef3c7',
    boots: '#7c2d12',
    accent: '#38bdf8',
    greenSkin: true,
    bald: true,
    namekian: true,
    scale: 0.78,
  },
  moori: {
    hair: '#22c55e',
    hairHi: '#4ade80',
    skin: '#22c55e',
    skinShade: '#15803d',
    top: '#1e3a8a',
    topShade: '#172554',
    belt: '#fbbf24',
    pants: '#334155',
    boots: '#1e293b',
    accent: '#fef08a',
    greenSkin: true,
    bald: true,
    namekian: true,
    mustache: true,
    scale: 1.02,
  },
  frieza_1: {
    hair: '#a855f7',
    hairHi: '#d8b4fe',
    skin: '#f8fafc',
    skinShade: '#cbd5e1',
    top: '#7e22ce',
    topShade: '#581c87',
    belt: '#0f172a',
    pants: '#e2e8f0',
    boots: '#f8fafc',
    accent: '#facc15',
    hasArmor: true,
    hasTail: true,
    friezaCrown: 'horn1',
    scale: 0.92,
  },
  frieza_2: {
    hair: '#a855f7',
    hairHi: '#d8b4fe',
    skin: '#f8fafc',
    skinShade: '#cbd5e1',
    top: '#e2e8f0',
    topShade: '#94a3b8',
    belt: '#6b21a8',
    pants: '#f8fafc',
    boots: '#f8fafc',
    accent: '#a855f7',
    hasTail: true,
    friezaCrown: 'horn2',
    scale: 1.24,
  },
  frieza_3: {
    hair: '#e2e8f0',
    hairHi: '#f8fafc',
    skin: '#f1f5f9',
    skinShade: '#94a3b8',
    top: '#e2e8f0',
    topShade: '#64748b',
    belt: '#581c87',
    pants: '#f1f5f9',
    boots: '#cbd5e1',
    accent: '#a855f7',
    hasTail: true,
    friezaCrown: 'alien3',
    scale: 1.2,
  },
  frieza_final: {
    hair: '#9333ea',
    hairHi: '#c084fc',
    skin: '#f8fafc',
    skinShade: '#cbd5e1',
    top: '#f8fafc',
    topShade: '#e2e8f0',
    belt: '#7e22ce',
    pants: '#f8fafc',
    boots: '#f8fafc',
    accent: '#ef4444',
    hasTail: true,
    friezaCrown: 'dome',
    scale: 0.96,
  },
  dodoria: {
    hair: '#ec4899',
    hairHi: '#f9a8d4',
    skin: '#ec4899',
    skinShade: '#be185d',
    top: '#1e293b',
    topShade: '#0f172a',
    belt: '#f8fafc',
    pants: '#0f172a',
    boots: '#f8fafc',
    accent: '#facc15',
    hasArmor: true,
    hasScouter: true,
    bald: true,
    scale: 1.18,
  },
  zarbon: {
    hair: '#15803d',
    hairHi: '#4ade80',
    skin: '#5eead4',
    skinShade: '#14b8a6',
    top: '#1e3a8a',
    topShade: '#0f172a',
    belt: '#fbbf24',
    pants: '#0f172a',
    boots: '#f8fafc',
    accent: '#dc2626',
    hasArmor: true,
    hasCape: true,
    longHair: true,
    hasScouter: true,
    scale: 1.04,
  },
  ginyu: {
    hair: '#a855f7',
    hairHi: '#d8b4fe',
    skin: '#a855f7',
    skinShade: '#7e22ce',
    top: '#0f172a',
    topShade: '#020617',
    belt: '#f8fafc',
    pants: '#0f172a',
    boots: '#f8fafc',
    accent: '#facc15',
    hasArmor: true,
    hasScouter: true,
    bald: true,
    scale: 1.12,
  },
  recoome: {
    hair: '#f97316',
    hairHi: '#fdba74',
    skin: '#f4c7a1',
    skinShade: '#c68b59',
    top: '#0f172a',
    topShade: '#020617',
    belt: '#f8fafc',
    pants: '#0f172a',
    boots: '#f8fafc',
    accent: '#ef4444',
    hasArmor: true,
    tallHair: true,
    scale: 1.24,
  },
  burter: {
    hair: '#2563eb',
    hairHi: '#60a5fa',
    skin: '#2563eb',
    skinShade: '#1d4ed8',
    top: '#0f172a',
    topShade: '#020617',
    belt: '#f8fafc',
    pants: '#0f172a',
    boots: '#f8fafc',
    accent: '#ef4444',
    hasArmor: true,
    bald: true,
    scale: 1.2,
  },
  jeice: {
    hair: '#f8fafc',
    hairHi: '#e2e8f0',
    skin: '#ef4444',
    skinShade: '#b91c1c',
    top: '#0f172a',
    topShade: '#020617',
    belt: '#f8fafc',
    pants: '#0f172a',
    boots: '#f8fafc',
    accent: '#fbbf24',
    hasArmor: true,
    longHair: true,
    hasScouter: true,
    scale: 1.0,
  },
  guldo: {
    hair: '#84cc16',
    hairHi: '#bef264',
    skin: '#84cc16',
    skinShade: '#4d7c0f',
    top: '#0f172a',
    topShade: '#020617',
    belt: '#f8fafc',
    pants: '#0f172a',
    boots: '#f8fafc',
    accent: '#facc15',
    hasArmor: true,
    bald: true,
    scale: 0.78,
  },
  frieza_soldier: {
    hair: '#64748b',
    hairHi: '#94a3b8',
    skin: '#7dd3fc',
    skinShade: '#0284c7',
    top: '#334155',
    topShade: '#1e293b',
    belt: '#f8fafc',
    pants: '#0f172a',
    boots: '#f8fafc',
    accent: '#ef4444',
    hasArmor: true,
    hasScouter: true,
    bald: true,
    scale: 1.0,
  },
  liam_torn: {
    hair: '#0f1420',
    hairHi: '#3b4e70',
    skin: '#efc098',
    skinShade: '#c98e62',
    top: '#d6a076',
    topShade: '#b57f56',
    belt: '#dc2626',
    pants: '#1b3a6a',
    boots: '#1e293b',
    accent: '#f59e0b',
    hasKanji: false,
    scale: 1.02,
  },
  liam_lssj_fp: {
    hair: '#a7f3d0',
    hairHi: '#fef9c3',
    skin: '#f2c8a2',
    skinShade: '#c48d63',
    top: '#1b3a6a',
    topShade: '#0d1f3a',
    belt: '#dc2626',
    pants: '#1b3a6a',
    boots: '#1e293b',
    accent: '#facc15',
    hasKanji: true,
    tallHair: true,
    lssjAura: true,
    scale: 1.15,
  },
  liam_lssj2: {
    hair: '#bef264',
    hairHi: '#fef9c3',
    skin: '#f2c8a2',
    skinShade: '#c48d63',
    top: '#16305a',
    topShade: '#0a1830',
    belt: '#dc2626',
    pants: '#16305a',
    boots: '#0f172a',
    accent: '#38bdf8',
    hasKanji: true,
    tallHair: true,
    lssjAura: true,
    lssj2Aura: true,
    scale: 1.16,
  },
  abel_lssj: {
    hair: '#6ee7b7',
    hairHi: '#fef08a',
    skin: '#ebc09c',
    skinShade: '#c7936a',
    top: '#2d3b4f',
    topShade: '#192332',
    belt: '#991b1b',
    pants: '#1e293b',
    boots: '#e2e8f0',
    accent: '#86efac',
    hasArmor: true,
    tallHair: true,
    lssjAura: true,
    scale: 1.12,
  },
  abel_lssj2: {
    hair: '#bef264',
    hairHi: '#fef9c3',
    skin: '#ebc09c',
    skinShade: '#c7936a',
    top: '#243449',
    topShade: '#101824',
    belt: '#991b1b',
    pants: '#1e293b',
    boots: '#f8fafc',
    accent: '#38bdf8',
    hasArmor: true,
    tallHair: true,
    lssjAura: true,
    lssj2Aura: true,
    scale: 1.15,
  },
  goku_ssj: {
    hair: '#fde047',
    hairHi: '#fef9c3',
    skin: '#f4c7a1',
    skinShade: '#d99e75',
    top: '#ea580c',
    topShade: '#c2410c',
    belt: '#1d4ed8',
    pants: '#ea580c',
    boots: '#1e3a8a',
    accent: '#fef08a',
    tallHair: true,
    lssjAura: true,
    scale: 1.06,
  },
  trunks_kid: {
    hair: '#c4b5fd',
    hairHi: '#ede9fe',
    skin: '#fae0c8',
    skinShade: '#dba582',
    top: '#15803d',
    topShade: '#14532d',
    belt: '#f59e0b',
    pants: '#1e293b',
    boots: '#7c2d12',
    accent: '#facc15',
    scale: 0.72,
  },
  trunks_future: {
    hair: '#a78bfa',
    hairHi: '#ddd6fe',
    skin: '#f6d2b4',
    skinShade: '#d4a07a',
    top: '#1d4ed8',
    topShade: '#1e3a8a',
    belt: '#1e293b',
    pants: '#0f172a',
    boots: '#ca8a04',
    accent: '#f8fafc',
    hasCape: false,
    scale: 1.03,
  },
  hana: {
    hair: '#1e1b2e',
    hairHi: '#4c466e',
    skin: '#f1c6a4',
    skinShade: '#cb9062',
    top: '#991b1b',
    topShade: '#450a0a',
    belt: '#f59e0b',
    pants: '#1f2937',
    boots: '#451a03',
    accent: '#fca5a5',
    longHair: true,
    hasTail: true,
    scale: 0.96,
  },
  frieza_wounded: {
    hair: '#9333ea',
    hairHi: '#6b21a8',
    skin: '#e2e8f0',
    skinShade: '#94a3b8',
    top: '#cbd5e1',
    topShade: '#64748b',
    belt: '#581c87',
    pants: '#cbd5e1',
    boots: '#94a3b8',
    accent: '#991b1b',
    hasTail: true,
    friezaCrown: 'dome',
    scale: 0.95,
  },
  mecha_frieza: {
    hair: '#94a3b8',
    hairHi: '#e2e8f0',
    skin: '#cbd5e1',
    skinShade: '#64748b',
    top: '#475569',
    topShade: '#1e293b',
    belt: '#7e22ce',
    pants: '#e2e8f0',
    boots: '#64748b',
    accent: '#ef4444',
    hasArmor: true,
    hasTail: true,
    friezaCrown: 'dome',
    scale: 1.02,
  },
  king_cold: {
    hair: '#4c1d95',
    hairHi: '#a855f7',
    skin: '#e2e8f0',
    skinShade: '#94a3b8',
    top: '#1e293b',
    topShade: '#020617',
    belt: '#facc15',
    pants: '#e2e8f0',
    boots: '#1e293b',
    accent: '#dc2626',
    hasArmor: true,
    hasCape: true,
    hasTail: true,
    friezaCrown: 'horn2',
    scale: 1.38,
  },
  android_17: {
    hair: '#0f172a',
    hairHi: '#334155',
    skin: '#f6d2b4',
    skinShade: '#d4a07a',
    top: '#111827',
    topShade: '#020617',
    belt: '#f97316',
    pants: '#2563eb',
    boots: '#166534',
    accent: '#f97316',
    longHair: true,
    scale: 0.96,
  },
  android_19: {
    hair: '#f8fafc',
    hairHi: '#cbd5e1',
    skin: '#f8fafc',
    skinShade: '#cbd5e1',
    top: '#1e293b',
    topShade: '#020617',
    belt: '#facc15',
    pants: '#f97316',
    boots: '#dc2626',
    accent: '#ef4444',
    bald: true,
    scale: 1.08,
  },
  android_20: {
    hair: '#e2e8f0',
    hairHi: '#f8fafc',
    skin: '#f4ceb0',
    skinShade: '#c99974',
    top: '#1f2937',
    topShade: '#111827',
    belt: '#dc2626',
    pants: '#0f172a',
    boots: '#92400e',
    accent: '#facc15',
    mustache: true,
    longHair: true,
    scale: 1.04,
  },
  cell_perfect: {
    hair: '#14532d',
    hairHi: '#4ade80',
    skin: '#e2e8f0',
    skinShade: '#94a3b8',
    top: '#15803d',
    topShade: '#052e16',
    belt: '#0f172a',
    pants: '#166534',
    boots: '#14532d',
    accent: '#a855f7',
    hasArmor: true,
    hasCape: true,
    friezaCrown: 'horn1',
    scale: 1.2,
  },
  cell_jr: {
    hair: '#0284c7',
    hairHi: '#38bdf8',
    skin: '#bae6fd',
    skinShade: '#38bdf8',
    top: '#0369a1',
    topShade: '#0c4a6e',
    belt: '#0f172a',
    pants: '#0284c7',
    boots: '#0369a1',
    accent: '#0f172a',
    friezaCrown: 'horn1',
    scale: 0.72,
  },
  // =========================================================
  // ARCO 4 — O ÚLTIMO LEGADO
  // =========================================================
  liam_lssj3: {
    hair: '#fde047',
    hairHi: '#bef264',
    skin: '#f3c59e',
    skinShade: '#ce9266',
    top: '#1d3a68',
    topShade: '#0f2342',
    belt: '#dc2626',
    pants: '#1d3a68',
    boots: '#1e293b',
    accent: '#d97706',
    hasKanji: true,
    longHair: true,
    ikariAura: true,
    tallHair: true,
    scale: 1.12,
  },
  liam_ssj4: {
    // Dragon Ball Daima-inspired: unified red/magenta head hair + body fur, red eyes + crimson rim, primal compact retro silhouette
    hair: '#be123c',
    hairHi: '#fb7185',
    skin: '#f4c7a1',
    skinShade: '#d5a078',
    top: '#be123c', // red/magenta furred torso
    topShade: '#881337',
    belt: '#facc15',
    pants: '#1e3a8a',
    boots: '#1e293b',
    accent: '#f4c7a1',
    hasTail: true,
    longHair: true,
    tallHair: true,
    scale: 1.03,
  },
  liam_reborn: {
    // Mature adult evolution honoring Yoru's childhood outfit: black, crimson red, gold trim + back kanji 「再生」
    hair: '#0f172a',
    hairHi: '#334155',
    skin: '#f1c29a',
    skinShade: '#c88c60',
    top: '#111827',
    topShade: '#020617',
    belt: '#dc2626',
    pants: '#18181b',
    boots: '#0f172a',
    accent: '#eab308',
    hasKanji: true,
    scale: 1.1,
  },
  abel_ssj_ikari: {
    // SSJ Full Power + Ikari (wild controlled golden-emerald aura & dark/crimson Saiyan armor)
    hair: '#facc15',
    hairHi: '#4ade80',
    skin: '#ebc09c',
    skinShade: '#c7936a',
    top: '#1f2937',
    topShade: '#0f172a',
    belt: '#991b1b',
    pants: '#111827',
    boots: '#e2e8f0',
    accent: '#facc15',
    hasArmor: true,
    hasCape: true,
    ikariAura: true,
    scale: 1.08,
  },
  liabel: {
    // Metamoru fusion of Liam & Abel: dark navy/gold padded vest + crimson sash
    hair: '#0f172a',
    hairHi: '#475569',
    skin: '#f2c49c',
    skinShade: '#cb9368',
    top: '#1e293b',
    topShade: '#0f172a',
    belt: '#dc2626',
    pants: '#f8fafc',
    boots: '#1e293b',
    accent: '#facc15',
    tallHair: true,
    scale: 1.12,
  },
  liabel_lssj_ikari2: {
    // Exclusive Liabel evolution: crimson + emerald legend aura
    hair: '#bef264',
    hairHi: '#f43f5e',
    skin: '#f2c49c',
    skinShade: '#cb9368',
    top: '#1e293b',
    topShade: '#0f172a',
    belt: '#dc2626',
    pants: '#f8fafc',
    boots: '#1e293b',
    accent: '#facc15',
    ikariAura: true,
    tallHair: true,
    scale: 1.15,
  },
  goten: {
    hair: '#0f172a',
    hairHi: '#334155',
    skin: '#f7cfb0',
    skinShade: '#d8a580',
    top: '#ea580c',
    topShade: '#c2410c',
    belt: '#1d4ed8',
    pants: '#ea580c',
    boots: '#1e3a8a',
    accent: '#1d4ed8',
    scale: 0.76,
  },
  bra: {
    hair: '#14b8a6',
    hairHi: '#5eead4',
    skin: '#fae0c8',
    skinShade: '#dda985',
    top: '#f43f5e',
    topShade: '#be123c',
    belt: '#facc15',
    pants: '#f8fafc',
    boots: '#7c2d12',
    accent: '#fde047',
    longHair: true,
    scale: 0.74,
  },
  ayame: {
    // 6-year-old daughter of Abel & Hana (subtle latent power shimmer)
    hair: '#1f2937',
    hairHi: '#991b1b',
    skin: '#fae0c8',
    skinShade: '#dba582',
    top: '#fef3c7',
    topShade: '#d6c596',
    belt: '#dc2626',
    pants: '#7f1d1d',
    boots: '#451a03',
    accent: '#f59e0b',
    longHair: true,
    scale: 0.68,
  },
  renji_kid: {
    // 10-year-old rebellious son of Abel & Hana
    hair: '#0f172a',
    hairHi: '#7f1d1d',
    skin: '#f1c29a',
    skinShade: '#cc956c',
    top: '#7f1d1d',
    topShade: '#450a0a',
    belt: '#facc15',
    pants: '#1e293b',
    boots: '#e2e8f0',
    accent: '#dc2626',
    tallHair: true,
    scale: 0.84,
  },
  majin_buu: {
    hair: '#f9a8d4',
    hairHi: '#fbcfe8',
    skin: '#f472b6',
    skinShade: '#db2777',
    top: '#1e293b',
    topShade: '#0f172a',
    belt: '#facc15',
    pants: '#f8fafc',
    boots: '#92400e',
    accent: '#facc15',
    hasCape: true,
    bald: true,
    scale: 1.24,
  },
  good_buu: {
    hair: '#fbcfe8',
    hairHi: '#fce7f3',
    skin: '#f9a8d4',
    skinShade: '#ec4899',
    top: '#1e293b',
    topShade: '#0f172a',
    belt: '#facc15',
    pants: '#f8fafc',
    boots: '#92400e',
    accent: '#facc15',
    hasCape: true,
    bald: true,
    scale: 1.2,
  },
  buutenks: {
    hair: '#f472b6',
    hairHi: '#fbcfe8',
    skin: '#f472b6',
    skinShade: '#db2777',
    top: '#1e293b',
    topShade: '#0f172a',
    belt: '#facc15',
    pants: '#f8fafc',
    boots: '#1e293b',
    accent: '#facc15',
    bald: true,
    scale: 1.18,
  },
  buuhan: {
    hair: '#f472b6',
    hairHi: '#fbcfe8',
    skin: '#ec4899',
    skinShade: '#be185d',
    top: '#ea580c',
    topShade: '#9a3412',
    belt: '#1d4ed8',
    pants: '#f8fafc',
    boots: '#1e293b',
    accent: '#1d4ed8',
    bald: true,
    scale: 1.22,
  },
  kid_buu: {
    hair: '#f472b6',
    hairHi: '#fbcfe8',
    skin: '#f472b6',
    skinShade: '#be185d',
    top: '#f472b6',
    topShade: '#db2777',
    belt: '#0f172a',
    pants: '#f8fafc',
    boots: '#1e293b',
    accent: '#facc15',
    bald: true,
    scale: 0.9,
  },
  vegetto: {
    hair: '#0f172a',
    hairHi: '#334155',
    skin: '#f4c7a1',
    skinShade: '#d5a078',
    top: '#1d4ed8',
    topShade: '#1e3a8a',
    belt: '#0ea5e9',
    pants: '#1d4ed8',
    boots: '#f8fafc',
    accent: '#ea580c',
    tallHair: true,
    scale: 1.09,
  },
  mr_satan: {
    hair: '#1f2937',
    hairHi: '#4b5563',
    skin: '#f3c59e',
    skinShade: '#cc956c',
    top: '#78350f',
    topShade: '#451a03',
    belt: '#facc15',
    pants: '#f8fafc',
    boots: '#451a03',
    accent: '#facc15',
    hasCape: true,
    mustache: true,
    scale: 1.12,
  },
  junior_fighter_a: {
    hair: '#334155',
    hairHi: '#64748b',
    skin: '#f4c7a1',
    skinShade: '#d5a078',
    top: '#0284c7',
    topShade: '#0c4a6e',
    belt: '#facc15',
    pants: '#0284c7',
    boots: '#1e293b',
    accent: '#facc15',
    scale: 0.78,
  },
  junior_fighter_b: {
    hair: '#7c2d12',
    hairHi: '#ea580c',
    skin: '#f4c7a1',
    skinShade: '#d5a078',
    top: '#16a34a',
    topShade: '#14532d',
    belt: '#f8fafc',
    pants: '#16a34a',
    boots: '#1e293b',
    accent: '#f8fafc',
    scale: 0.8,
  },
  yoru_tourney_rival: {
    hair: '#475569',
    hairHi: '#94a3b8',
    skin: '#e8bc96',
    skinShade: '#c48f68',
    top: '#334155',
    topShade: '#0f172a',
    belt: '#facc15',
    pants: '#1e293b',
    boots: '#111827',
    accent: '#f59e0b',
    mustache: true,
    scale: 1.06,
  },
};

function px(ctx: CanvasRenderingContext2D, x: number, y: number, w: number, h: number, color: string) {
  ctx.fillStyle = color;
  ctx.fillRect(Math.round(x), Math.round(y), Math.round(w), Math.round(h));
}

function tileBg(ctx: CanvasRenderingContext2D, x: number, y: number, color: string) {
  ctx.fillStyle = color;
  ctx.fillRect(Math.floor(x), Math.floor(y), 33, 33);
}

export interface SpriteDrawOpts {
  attacking?: boolean;
  attackStep?: number;
  charging?: boolean;
  hurtFlash?: boolean;
  blocking?: boolean;
  kneeling?: boolean;
  leaping?: boolean;
  smiling?: boolean;
  sitting?: boolean;
  falling?: boolean;
  ready?: boolean;
  bowing?: boolean;
  waving?: boolean;
  running?: boolean;
  holdingBaby?: boolean;
  crawling?: boolean;
  wobbling?: boolean;
  sleeping?: boolean;
  crying?: boolean;
  reaching?: boolean;
  tired?: boolean;
  scared?: boolean;
  laughing?: boolean;
  kaiokenLevel?: number;
  lssj?: boolean;
  lssj2?: boolean;
  time?: number;
}

function drawSwaddledBabyBundle(
  ctx: CanvasRenderingContext2D,
  bx: number,
  by: number,
  t: number,
  opts?: { sleeping?: boolean; crying?: boolean; laughing?: boolean }
) {
  const wiggle = opts?.crying ? Math.sin(t * 24) * 1.2 : opts?.laughing ? Math.sin(t * 14) * 1.0 : Math.sin(t * 3.5) * 0.4;
  ctx.save();
  ctx.translate(bx, by + wiggle);
  // Blanket body
  px(ctx, -6, -4, 13, 8, '#0a0f1a');
  px(ctx, -5, -3, 11, 6, '#fef3c7');
  px(ctx, -5, 1, 11, 2, '#f5d0a9');
  // Blue ribbon band
  px(ctx, -2, -3, 3, 6, '#3b82f6');
  // Tiny tail peeking out
  const wag = Math.sin(t * 6) * 1.5;
  px(ctx, 6, 0 + wag * 0.4, 4, 2, '#78350f');
  // Baby head
  px(ctx, -8, -7, 8, 7, '#0a0f1a');
  px(ctx, -7, -6, 6, 5, '#f6ceb0');
  // Rosy cheeks
  px(ctx, -7, -3, 2, 1, '#fda4af');
  px(ctx, -3, -3, 2, 1, '#fda4af');
  // Hair tuft
  px(ctx, -7, -8, 6, 2, '#141824');
  px(ctx, -6, -9, 2, 2, '#141824');
  px(ctx, -3, -9, 2, 1, '#141824');
  if (opts?.sleeping) {
    px(ctx, -6, -4, 2, 1, '#3b2416');
    px(ctx, -3, -4, 2, 1, '#3b2416');
  } else if (opts?.crying) {
    px(ctx, -6, -4, 2, 1, '#111827');
    px(ctx, -3, -4, 2, 1, '#111827');
    px(ctx, -5, -2, 2, 1, '#b91c1c');
    // tiny tears
    px(ctx, -7, -3, 1, 2, '#60a5fa');
    px(ctx, -2, -3, 1, 2, '#60a5fa');
  } else {
    px(ctx, -6, -5, 2, 2, '#0f172a');
    px(ctx, -3, -5, 2, 2, '#0f172a');
    px(ctx, -6, -5, 1, 1, '#ffffff');
    px(ctx, -3, -5, 1, 1, '#ffffff');
  }
  ctx.restore();
}

function drawLiamBabySprite(ctx: CanvasRenderingContext2D, x: number, y: number, dir: Direction, opts?: SpriteDrawOpts) {
  const t = opts?.time ?? 0;
  ctx.save();
  ctx.translate(Math.round(x), Math.round(y));

  // Soft shadow
  ctx.fillStyle = 'rgba(0,0,0,0.28)';
  ctx.beginPath();
  ctx.ellipse(0, 4, 9, 3.5, 0, 0, Math.PI * 2);
  ctx.fill();

  const bounce = opts?.crying ? Math.sin(t * 22) * 1.2 : opts?.laughing ? Math.abs(Math.sin(t * 10)) * 2.5 : Math.sin(t * 3.5) * 0.5;
  ctx.translate(0, -bounce);

  if (opts?.sleeping) {
    drawSwaddledBabyBundle(ctx, 0, -2, t, { sleeping: true });
    // tiny Zzz
    const zy = (t * 10) % 10;
    ctx.fillStyle = '#fef08a';
    ctx.font = 'bold 6px monospace';
    ctx.fillText('z', 7, -8 - zy * 0.6);
    ctx.restore();
    return;
  }

  // Tail peeking & wagging
  const wag = Math.sin(t * 6.5) * 2.2;
  const tailX = dir === 'left' ? 5 : -10;
  px(ctx, tailX, -4 + wag * 0.3, 5, 2, '#78350f');
  px(ctx, tailX + (dir === 'left' ? 3 : -2), -6 + wag, 3, 3, '#92400e');

  // Chubby swaddled/romper body
  if (opts?.crawling) {
    px(ctx, -8, -7, 15, 8, '#0a0f1a');
    px(ctx, -7, -6, 13, 6, '#fef3c7');
    px(ctx, -2, -6, 3, 6, '#93c5fd');
    const handStep = Math.sin(t * 8) * 2;
    px(ctx, dir === 'left' ? -10 : 5, -2 + handStep * 0.4, 4, 3, '#f6ceb0');
    px(ctx, dir === 'left' ? 5 : -9, -1 - handStep * 0.4, 4, 3, '#f6ceb0');
  } else {
    px(ctx, -6, -8, 12, 9, '#0a0f1a');
    px(ctx, -5, -7, 10, 7, '#fef3c7');
    px(ctx, -5, -2, 10, 2, '#93c5fd');
    // Tiny hands
    const reachY = opts?.reaching ? -4 : 0;
    px(ctx, -8, -7 + reachY, 3, 4, '#f6ceb0');
    px(ctx, 5, -7 + reachY, 3, 4, '#f6ceb0');
    // Tiny feet
    px(ctx, -5, 0, 4, 3, '#f6ceb0');
    px(ctx, 1, 0, 4, 3, '#f6ceb0');
  }

  // Oversized round baby head (~48% of silhouette!)
  const hx = opts?.crawling ? (dir === 'left' ? -4 : 4) : 0;
  const hy = opts?.crawling ? -12 : -15;
  px(ctx, hx - 7, hy - 6, 14, 12, '#0a0f1a');
  px(ctx, hx - 6, hy - 5, 12, 10, '#f6ceb0');
  px(ctx, hx - 5, hy + 3, 10, 2, '#e2b08d');
  // Rosy cheeks
  px(ctx, hx - 5, hy + 1, 2, 2, '#fda4af');
  px(ctx, hx + 3, hy + 1, 2, 2, '#fda4af');
  // Cute spiky newborn tuft
  px(ctx, hx - 6, hy - 7, 12, 3, '#141824');
  px(ctx, hx - 4, hy - 10, 3, 4, '#141824');
  px(ctx, hx + 1, hy - 11, 3, 5, '#141824');
  px(ctx, hx - 9, hy - 6, 4, 3, '#141824');
  px(ctx, hx + 5, hy - 6, 4, 3, '#141824');
  px(ctx, hx - 1, hy - 8, 3, 2, '#3b4a66');

  if (dir !== 'up') {
    if (opts?.crying) {
      px(ctx, hx - 4, hy - 1, 3, 1, '#111827');
      px(ctx, hx + 1, hy - 1, 3, 1, '#111827');
      px(ctx, hx - 2, hy + 1, 4, 3, '#991b1b');
      px(ctx, hx - 5, hy, 2, 4, '#38bdf8');
      px(ctx, hx + 3, hy, 2, 4, '#38bdf8');
    } else if (opts?.laughing || opts?.smiling) {
      px(ctx, hx - 4, hy - 1, 3, 1, '#0f172a');
      px(ctx, hx + 1, hy - 1, 3, 1, '#0f172a');
      px(ctx, hx - 2, hy + 2, 4, 2, '#be123c');
    } else {
      // Big sparkling newborn eyes
      px(ctx, hx - 4, hy - 2, 3, 3, '#ffffff');
      px(ctx, hx + 1, hy - 2, 3, 3, '#ffffff');
      px(ctx, hx - 3, hy - 2, 2, 3, '#0f172a');
      px(ctx, hx + 2, hy - 2, 2, 3, '#0f172a');
      px(ctx, hx - 3, hy - 2, 1, 1, '#ffffff');
      px(ctx, hx + 2, hy - 2, 1, 1, '#ffffff');
    }
  }
  ctx.restore();
}

function drawLiamToddlerSprite(ctx: CanvasRenderingContext2D, x: number, y: number, dir: Direction, walkPhase: number, opts?: SpriteDrawOpts) {
  const t = opts?.time ?? 0;
  ctx.save();
  ctx.translate(Math.round(x), Math.round(y));

  ctx.fillStyle = 'rgba(0,0,0,0.3)';
  ctx.beginPath();
  ctx.ellipse(0, 5, 9.5, 3.8, 0, 0, Math.PI * 2);
  ctx.fill();

  const wobble = opts?.wobbling ? Math.sin(t * 10) * 0.16 : 0;
  const scareShake = opts?.scared ? Math.sin(t * 32) * 1.4 : 0;
  const bob = opts?.sitting || opts?.crawling ? 3 : Math.abs(Math.sin(walkPhase * Math.PI * 2)) * 2.2;
  ctx.translate(scareShake, -bob);
  if (wobble) ctx.rotate(wobble);

  // Wagging Saiyan tail
  const wag = Math.sin(t * 7) * 3;
  const tailX = dir === 'left' ? 5 : -11;
  px(ctx, tailX, -4 + wag * 0.3, 6, 2, '#78350f');
  px(ctx, tailX + (dir === 'left' ? 4 : -3), -8 + wag, 4, 4, '#92400e');

  if (opts?.crawling) {
    // Low crawling toddler pose
    px(ctx, -8, -8, 16, 8, '#0a0f1a');
    px(ctx, -7, -7, 14, 6, '#3b82f6');
    px(ctx, -2, -7, 4, 6, '#fef3c7');
    const step = Math.sin(walkPhase * Math.PI * 2 + t * 8) * 2;
    px(ctx, dir === 'left' ? -10 : 6, -2 + step * 0.5, 4, 4, '#f5cbab');
    px(ctx, dir === 'left' ? 6 : -10, -2 - step * 0.5, 4, 4, '#92400e');
  } else {
    const stride = opts?.sitting ? 0 : Math.sin(walkPhase * Math.PI * 2) * 2.8;
    // Chubby short toddler legs
    px(ctx, -5, -1 + stride * 0.6, 4, 5, '#0a0f1a');
    px(ctx, -4, -1 + stride * 0.6, 2, 3, '#1e3a5f');
    px(ctx, -5, 2 + stride * 0.6, 4, 2, '#92400e');
    px(ctx, 1, -1 - stride * 0.6, 4, 5, '#0a0f1a');
    px(ctx, 2, -1 - stride * 0.6, 2, 3, '#1e3a5f');
    px(ctx, 1, 2 - stride * 0.6, 4, 2, '#92400e');
    // Round toddler tunic body
    px(ctx, -7, -12, 14, 11, '#0a0f1a');
    px(ctx, -6, -11, 12, 9, '#3b82f6');
    px(ctx, -3, -11, 6, 3, '#fef3c7');
    px(ctx, -6, -4, 12, 2, '#fef08a'); // little sash
    // Arms (flailing for balance on wobble walk!)
    const armLift = opts?.wobbling ? -5 : opts?.reaching ? -6 : opts?.scared ? -4 : 0;
    px(ctx, -10, -11 + armLift, 4, 6, '#0a0f1a');
    px(ctx, -9, -10 + armLift, 2, 4, '#f5cbab');
    px(ctx, 6, -11 + armLift, 4, 6, '#0a0f1a');
    px(ctx, 7, -10 + armLift, 2, 4, '#f5cbab');
  }

  // Big expressive toddler head
  const hx = opts?.crawling ? (dir === 'left' ? -5 : 5) : 0;
  const hy = opts?.crawling ? -14 : -19;
  px(ctx, hx - 7, hy - 5, 14, 11, '#0a0f1a');
  px(ctx, hx - 6, hy - 4, 12, 9, '#f5cbab');
  px(ctx, hx - 5, hy + 2, 2, 2, '#fda4af');
  px(ctx, hx + 3, hy + 2, 2, 2, '#fda4af');
  // Spiky toddler hair
  px(ctx, hx - 8, hy - 7, 16, 4, '#0a0f1a');
  px(ctx, hx - 7, hy - 6, 14, 3, '#141824');
  ctx.fillStyle = '#141824';
  ctx.beginPath();
  ctx.moveTo(hx - 6, hy - 6); ctx.lineTo(hx - 12, hy - 8); ctx.lineTo(hx - 7, hy - 2); ctx.fill();
  ctx.beginPath();
  ctx.moveTo(hx + 6, hy - 6); ctx.lineTo(hx + 12, hy - 8); ctx.lineTo(hx + 7, hy - 2); ctx.fill();
  ctx.beginPath();
  ctx.moveTo(hx - 4, hy - 6); ctx.lineTo(hx - 1, hy - 12); ctx.lineTo(hx + 3, hy - 6); ctx.fill();
  ctx.beginPath();
  ctx.moveTo(hx + 1, hy - 6); ctx.lineTo(hx + 5, hy - 11); ctx.lineTo(hx + 6, hy - 6); ctx.fill();
  px(ctx, hx - 2, hy - 8, 3, 2, '#3b4a66');

  if (dir !== 'up') {
    if (opts?.laughing || opts?.smiling) {
      px(ctx, hx - 4, hy - 1, 3, 1, '#0f172a');
      px(ctx, hx + 1, hy - 1, 3, 1, '#0f172a');
      px(ctx, hx - 2, hy + 2, 4, 2, '#b91c1c');
    } else if (opts?.crying) {
      px(ctx, hx - 4, hy - 1, 3, 1, '#111827');
      px(ctx, hx + 1, hy - 1, 3, 1, '#111827');
      px(ctx, hx - 5, hy, 2, 3, '#38bdf8');
      px(ctx, hx + 3, hy, 2, 3, '#38bdf8');
      px(ctx, hx - 2, hy + 2, 4, 2, '#991b1b');
    } else {
      px(ctx, hx - 4, hy - 2, 3, 3, '#ffffff');
      px(ctx, hx + 1, hy - 2, 3, 3, '#ffffff');
      px(ctx, hx - 3, hy - 2, 2, 3, '#0f172a');
      px(ctx, hx + 2, hy - 2, 2, 3, '#0f172a');
      px(ctx, hx - 3, hy - 2, 1, 1, '#ffffff');
      px(ctx, hx + 2, hy - 2, 1, 1, '#ffffff');
    }
  }
  ctx.restore();
}

export function drawCharacterSprite(
  ctx: CanvasRenderingContext2D,
  id: CharacterId,
  x: number,
  y: number,
  dir: Direction,
  walkPhase: number,
  opts?: SpriteDrawOpts
) {
  const pal = CHAR_PALETTES[id] || CHAR_PALETTES.liam;
  const t = opts?.time ?? 0;

  if (id === 'great_ape_vegeta') {
    drawGreatApe(ctx, x, y, dir, walkPhase, opts?.hurtFlash ?? false, t);
    return;
  }
  if (id === 'liam_baby') {
    drawLiamBabySprite(ctx, x, y, dir, opts);
    return;
  }
  if (id === 'liam_toddler') {
    drawLiamToddlerSprite(ctx, x, y, dir, walkPhase, opts);
    return;
  }

  type BodyBuild = 'child' | 'teen' | 'adult_male' | 'muscular' | 'adult_female' | 'slender' | 'compact';
  const BODY_BUILD_MAP: Partial<Record<CharacterId, BodyBuild>> = {
    liam_child: 'child',
    gohan: 'child',
    trunks_kid: 'child',
    villager_kid: 'child',
    dende: 'child',
    goku_child: 'child',
    guldo: 'child',
    cell_jr: 'child',
    liam_teen: 'teen',
    bulma_teen: 'teen',
    yoru: 'adult_female',
    yoru_holding_baby: 'adult_female',
    bulma: 'adult_female',
    hana: 'adult_female',
    nappa: 'muscular',
    recoome: 'muscular',
    dodoria: 'muscular',
    burter: 'muscular',
    king_cold: 'muscular',
    frieza_2: 'muscular',
    frieza_3: 'muscular',
    cell_perfect: 'muscular',
    liam_lssj: 'muscular',
    liam_lssj_fp: 'muscular',
    liam_lssj2: 'muscular',
    abel_lssj: 'muscular',
    abel_lssj2: 'muscular',
    fighter_a: 'muscular',
    fighter_d: 'muscular',
    android_19: 'muscular',
    frieza_1: 'slender',
    frieza_final: 'slender',
    frieza_wounded: 'slender',
    mecha_frieza: 'slender',
    zarbon: 'slender',
    android_17: 'slender',
    trunks_future: 'slender',
    kami: 'slender',
    kuririn: 'compact',
    kaiosama: 'compact',
    moori: 'compact',
    elder: 'compact',
  };
  const build: BodyBuild = BODY_BUILD_MAP[id] ?? 'adult_male';

  const isYoru = id === 'yoru' || id === 'yoru_holding_baby';
  const isHoldingBaby = id === 'yoru_holding_baby' || Boolean(opts?.holdingBaby);
  const isBulma = id === 'bulma' || id === 'bulma_teen';
  const isHana = id === 'hana';
  const isLiamChild = id === 'liam_child';
  const isLiamTeen = id === 'liam_teen';
  const isLiamAdult =
    id === 'liam' ||
    id === 'liam_ikari' ||
    id === 'liam_kaioken' ||
    id === 'liam_lssj' ||
    id === 'liam_lssj_fp' ||
    id === 'liam_lssj2' ||
    id === 'liam_lssj3' ||
    id === 'liam_ssj4' ||
    id === 'liam_reborn' ||
    id === 'liam_torn';
  const isAbelGroup = id === 'abel' || id === 'abel_lssj' || id === 'abel_lssj2' || id === 'abel_ssj_ikari';
  const isLiabelGroup = id === 'liabel' || id === 'liabel_lssj_ikari2';
  const isSsj4 = id === 'liam_ssj4';
  const isSuperHair =
    id === 'liam_lssj' ||
    id === 'liam_lssj_fp' ||
    id === 'liam_lssj2' ||
    id === 'liam_lssj3' ||
    id === 'abel_lssj' ||
    id === 'abel_lssj2' ||
    id === 'abel_ssj_ikari' ||
    id === 'liabel_lssj_ikari2' ||
    id === 'goku_ssj';
  const isPiccolo = id === 'piccolo';
  const isVegeta = id === 'vegeta';
  const isCell = id === 'cell_perfect' || id === 'cell_jr';
  const isFriezaClan =
    id === 'frieza_1' ||
    id === 'frieza_2' ||
    id === 'frieza_3' ||
    id === 'frieza_final' ||
    id === 'frieza_wounded' ||
    id === 'mecha_frieza' ||
    id === 'king_cold';

  const sc = pal.scale ?? 1;
  const breathe = Math.sin(t * 2.8 + x * 0.05) * 0.65;
  const runFactor = opts?.running ? 1.55 : 1;
  const leapLift = opts?.leaping ? Math.abs(Math.sin(t * 14)) * 18 + 6 : 0;
  const smileHop = opts?.smiling || opts?.laughing ? Math.abs(Math.sin(t * 7)) * 2.2 : 0;
  const readyDip = opts?.ready ? -2.4 + Math.sin(t * 8) * 0.8 : 0;
  const tiredSlump = opts?.tired ? 2.5 : 0;
  const scareShake = opts?.scared ? Math.sin(t * 32) * 1.2 : 0;
  const bob =
    (opts?.kneeling || opts?.sitting || opts?.falling ? 5 : Math.abs(Math.sin(walkPhase * Math.PI * 2)) * (opts?.running ? 3.5 : 2.0)) -
    breathe * 0.35 +
    leapLift +
    smileHop +
    readyDip -
    tiredSlump;
  const stride =
    opts?.sitting || opts?.falling || opts?.bowing ? 0 : Math.sin(walkPhase * Math.PI * 2) * (opts?.running ? 5.2 : 3.4);

  // GBA Legacy of Goku II / Buu's Fury inspired anatomical templates (~3.5-4 heads tall)
  const buildSpecs: Record<
    BodyBuild,
    { shoulderW: number; waistW: number; hipW: number; torsoH: number; headW: number; headH: number; legW: number; legH: number; armW: number }
  > = {
    child: { shoulderW: 13, waistW: 11, hipW: 12, torsoH: 10, headW: 15, headH: 12, legW: 4, legH: 6, armW: 3 },
    teen: { shoulderW: 15, waistW: 11, hipW: 12, torsoH: 13, headW: 14, headH: 11, legW: 5, legH: 7, armW: 4 },
    adult_female: { shoulderW: 13, waistW: 10, hipW: 14, torsoH: 13, headW: 13, headH: 11, legW: 4, legH: 7, armW: 3 },
    slender: { shoulderW: 15, waistW: 10, hipW: 12, torsoH: 14, headW: 14, headH: 11, legW: 4, legH: 8, armW: 3 },
    compact: { shoulderW: 15, waistW: 13, hipW: 14, torsoH: 12, headW: 14, headH: 11, legW: 5, legH: 6, armW: 4 },
    adult_male: { shoulderW: 18, waistW: 12, hipW: 14, torsoH: 14, headW: 14, headH: 11, legW: 5, legH: 8, armW: 4 },
    muscular: { shoulderW: 21, waistW: 13, hipW: 15, torsoH: 15, headW: 14, headH: 11, legW: 6, legH: 8, armW: 5 },
  };
  const spec = buildSpecs[build];
  const { shoulderW, waistW, hipW, torsoH, headW, headH, legW, legH, armW } = spec;
  const halfSw = shoulderW / 2;
  const halfWw = waistW / 2;
  const halfHwTorso = hipW / 2;
  const torsoTop = -torsoH - 4;
  const neckY = torsoTop - 2;
  const headY = neckY - headH;

  ctx.save();
  ctx.translate(Math.round(x + scareShake), Math.round(y));

  // Contact shadow
  ctx.fillStyle = 'rgba(0,0,0,0.36)';
  ctx.beginPath();
  ctx.ellipse(0, 6, (shoulderW * 0.56) * sc, 4.4 * sc, 0, 0, Math.PI * 2);
  ctx.fill();

  // Transformation / Kaioken / LSSJ / Ikari aura glow
  const kLvl = opts?.kaiokenLevel ?? 0;
  const showLssj2 = Boolean(pal.lssj2Aura || opts?.lssj2);
  const showLssj = Boolean(pal.lssjAura || opts?.lssj || showLssj2);
  const showKaioken = Boolean(pal.kaiokenAura || kLvl > 0);
  if (showLssj) {
    const pulse = 1 + Math.sin(t * (showLssj2 ? 28 : 22)) * (showLssj2 ? 0.24 : 0.18);
    const g = ctx.createRadialGradient(0, -14 * sc, 4, 0, -14 * sc, (showLssj2 ? 42 : 36) * sc * pulse);
    g.addColorStop(0, showLssj2 ? 'rgba(254, 249, 195, 0.85)' : 'rgba(254, 240, 138, 0.72)');
    g.addColorStop(0.5, showLssj2 ? 'rgba(132, 204, 22, 0.48)' : 'rgba(52, 211, 153, 0.42)');
    g.addColorStop(1, 'rgba(16, 185, 129, 0)');
    ctx.fillStyle = g;
    ctx.beginPath();
    ctx.arc(0, -14 * sc, (showLssj2 ? 42 : 36) * sc * pulse, 0, Math.PI * 2);
    ctx.fill();
    const sparks = showLssj2 ? 12 : 8;
    for (let i = 0; i < sparks; i++) {
      const ang = t * (showLssj2 ? 14 : 11) + i * ((Math.PI * 2) / sparks);
      const sx = Math.cos(ang) * (showLssj2 ? 22 : 19) * sc;
      const sy = -10 * sc - ((t * 84 + i * 13) % 36);
      px(ctx, sx, sy, 2, showLssj2 ? 11 : 9, i % 2 === 0 ? '#fef08a' : showLssj2 ? '#bef264' : '#6ee7b7');
    }
    ctx.strokeStyle = '#fef9c3';
    ctx.lineWidth = showLssj2 ? 1.8 : 1.4;
    ctx.beginPath();
    const lx0 = Math.sin(t * 31) * 16;
    const ly0 = -28 + Math.cos(t * 27) * 6;
    ctx.moveTo(lx0, ly0);
    ctx.lineTo(lx0 + 6, ly0 + 10);
    ctx.lineTo(lx0 - 4, ly0 + 18);
    ctx.lineTo(lx0 + 5, ly0 + 27);
    ctx.stroke();
    if (showLssj2) {
      ctx.strokeStyle = '#38bdf8';
      ctx.lineWidth = 1.6;
      ctx.beginPath();
      const rx0 = Math.cos(t * 37) * 18;
      const ry0 = -30 + Math.sin(t * 29) * 7;
      ctx.moveTo(rx0, ry0);
      ctx.lineTo(rx0 - 7, ry0 + 9);
      ctx.lineTo(rx0 + 5, ry0 + 17);
      ctx.lineTo(rx0 - 6, ry0 + 29);
      ctx.stroke();
    }
  } else if (showKaioken) {
    const intensity = Math.min(1, 0.45 + (kLvl > 0 ? Math.log2(kLvl) * 0.14 : 0.35));
    const spread = 1 + (kLvl >= 20 ? 0.36 : kLvl >= 10 ? 0.24 : kLvl >= 5 ? 0.14 : 0.06);
    const pulse = 1 + Math.sin(t * 20) * 0.16;
    ctx.fillStyle = `rgba(239, 68, 68, ${0.32 + intensity * 0.28})`;
    ctx.beginPath();
    ctx.ellipse(0, -13 * sc, 20 * sc * spread * pulse, 28 * sc * spread * pulse, 0, 0, Math.PI * 2);
    ctx.fill();
    ctx.fillStyle = `rgba(254, 202, 202, ${0.26 + intensity * 0.18})`;
    ctx.beginPath();
    ctx.ellipse(0, -13 * sc, 12 * sc * spread * pulse, 18 * sc * spread * pulse, 0, 0, Math.PI * 2);
    ctx.fill();
    const flames = kLvl >= 20 ? 10 : kLvl >= 10 ? 8 : 6;
    for (let i = 0; i < flames; i++) {
      const ang = t * 10 + i * ((Math.PI * 2) / flames);
      const sx = Math.cos(ang) * 16 * sc * spread;
      const sy = -10 * sc - ((t * 72 + i * 11) % 30);
      px(ctx, sx, sy, 2, 8, i % 3 === 0 ? '#fecaca' : '#ef4444');
    }
  } else if (pal.ikariAura || opts?.charging) {
    const auraColor = pal.ikariAura ? 'rgba(34, 197, 94, 0.36)' : 'rgba(56, 189, 248, 0.30)';
    const rimColor = pal.ikariAura ? '#86efac' : '#bae6fd';
    const pulse = 1 + Math.sin(t * 16) * 0.14;
    ctx.fillStyle = auraColor;
    ctx.beginPath();
    ctx.ellipse(0, -12 * sc, 19 * sc * pulse, 26 * sc * pulse, 0, 0, Math.PI * 2);
    ctx.fill();
    for (let i = 0; i < (pal.ikariAura ? 6 : 4); i++) {
      const ang = t * 7 + i * (Math.PI / (pal.ikariAura ? 3 : 2));
      const sx = Math.cos(ang) * 15 * sc;
      const sy = -11 * sc - ((t * 54 + i * 11) % 26);
      px(ctx, sx, sy, 2, 7, rimColor);
    }
  }

  ctx.scale(sc, sc);
  if (opts?.kneeling || opts?.sitting) ctx.translate(0, 5);
  if (opts?.falling) {
    ctx.translate(0, 8);
    ctx.rotate(dir === 'left' ? -1.15 : 1.15);
  } else if (opts?.bowing) {
    ctx.translate(dir === 'left' ? -1 : dir === 'right' ? 1 : 0, 2.5);
    ctx.rotate(dir === 'left' ? -0.2 : 0.2);
  } else if (opts?.running) {
    ctx.rotate(dir === 'left' ? -0.14 : dir === 'right' ? 0.14 : 0);
  } else if (opts?.ready) {
    ctx.scale(1.06, 0.94);
  }
  const lean = opts?.attacking ? (dir === 'left' ? -3 : dir === 'right' ? 3 : 0) : 0;
  ctx.translate(lean, -bob);

  // Cell insectoid wings behind shoulders
  if (isCell) {
    const wingW = id === 'cell_jr' ? 7 : 10;
    const wingH = id === 'cell_jr' ? 12 : 17;
    ctx.fillStyle = '#0a0f1a';
    ctx.beginPath();
    ctx.moveTo(-4, torsoTop + 2);
    ctx.lineTo(-4 - wingW, torsoTop - 3);
    ctx.lineTo(-5 - wingW * 0.85, torsoTop + wingH);
    ctx.lineTo(-3, torsoTop + 10);
    ctx.closePath();
    ctx.fill();
    ctx.beginPath();
    ctx.moveTo(4, torsoTop + 2);
    ctx.lineTo(4 + wingW, torsoTop - 3);
    ctx.lineTo(5 + wingW * 0.85, torsoTop + wingH);
    ctx.lineTo(3, torsoTop + 10);
    ctx.closePath();
    ctx.fill();
    ctx.fillStyle = id === 'cell_jr' ? '#0c4a6e' : '#0f172a';
    ctx.beginPath();
    ctx.moveTo(-4, torsoTop + 3);
    ctx.lineTo(-3 - wingW, torsoTop - 1);
    ctx.lineTo(-4 - wingW * 0.78, torsoTop + wingH - 2);
    ctx.lineTo(-3, torsoTop + 9);
    ctx.closePath();
    ctx.fill();
    ctx.beginPath();
    ctx.moveTo(4, torsoTop + 3);
    ctx.lineTo(3 + wingW, torsoTop - 1);
    ctx.lineTo(4 + wingW * 0.78, torsoTop + wingH - 2);
    ctx.lineTo(3, torsoTop + 9);
    ctx.closePath();
    ctx.fill();
  }

  // Future Trunks sword & sheath across back
  if (id === 'trunks_future') {
    ctx.save();
    ctx.rotate(-0.62);
    px(ctx, -2, -30, 4, 29, '#0a0f1a');
    px(ctx, -1, -29, 2, 23, '#dc2626'); // red scabbard
    px(ctx, -2, -32, 4, 4, '#facc15'); // crossguard
    px(ctx, -1, -36, 2, 4, '#334155'); // hilt grip
    ctx.restore();
  }

  // Back long hair (Raditz / Hana / Zarbon / Jeice / Android 17 / Android 20)
  if (pal.longHair) {
    const hairBackH = id === 'raditz' ? 28 : isHana ? 20 : id === 'android_17' ? 14 : 21;
    const hairBackW = id === 'raditz' ? 22 : isHana ? 16 : 18;
    ctx.fillStyle = '#0a0f1a';
    ctx.beginPath();
    ctx.moveTo(-hairBackW / 2, headY + 2);
    ctx.lineTo(-hairBackW / 2 - 2, headY + hairBackH);
    ctx.lineTo(0, headY + hairBackH + (id === 'raditz' ? 4 : 1));
    ctx.lineTo(hairBackW / 2 + 2, headY + hairBackH);
    ctx.lineTo(hairBackW / 2, headY + 2);
    ctx.closePath();
    ctx.fill();
    ctx.fillStyle = pal.hair;
    ctx.beginPath();
    ctx.moveTo(-hairBackW / 2 + 1, headY + 3);
    ctx.lineTo(-hairBackW / 2, headY + hairBackH - 1);
    ctx.lineTo(0, headY + hairBackH + (id === 'raditz' ? 2 : -1));
    ctx.lineTo(hairBackW / 2, headY + hairBackH - 1);
    ctx.lineTo(hairBackW / 2 - 1, headY + 3);
    ctx.closePath();
    ctx.fill();
  }

  // Flowing Cape (Piccolo / Abel / Kami / Zarbon / King Cold)
  if (pal.hasCape && dir !== 'up' && !isCell) {
    const capeCol = isPiccolo || id === 'kami' ? '#f8fafc' : id === 'zarbon' ? '#1e40af' : '#7f1d1d';
    const capeShade = isPiccolo || id === 'kami' ? '#cbd5e1' : id === 'zarbon' ? '#1e3a8a' : '#450a0a';
    const capeTrim = isPiccolo || id === 'kami' ? '#e2e8f0' : id === 'king_cold' ? '#facc15' : '#ef4444';
    const sway = Math.sin(t * 4.2 + x * 0.04) * 1.4;
    ctx.fillStyle = '#0a0f1a';
    ctx.beginPath();
    ctx.moveTo(-halfSw - 2, torsoTop + 1);
    ctx.lineTo(halfSw + 2, torsoTop + 1);
    ctx.lineTo(halfSw + 4 + sway, torsoTop + torsoH + 5);
    ctx.lineTo(-halfSw - 4 + sway, torsoTop + torsoH + 5);
    ctx.closePath();
    ctx.fill();
    ctx.fillStyle = capeCol;
    ctx.beginPath();
    ctx.moveTo(-halfSw - 1, torsoTop + 2);
    ctx.lineTo(halfSw + 1, torsoTop + 2);
    ctx.lineTo(halfSw + 3 + sway, torsoTop + torsoH + 3);
    ctx.lineTo(-halfSw - 3 + sway, torsoTop + torsoH + 3);
    ctx.closePath();
    ctx.fill();
    px(ctx, -halfSw - 1 + sway * 0.6, torsoTop + 2, 4, torsoH + 1, capeShade);
    px(ctx, -halfSw - 2 + sway, torsoTop + torsoH + 2, shoulderW + 4, 2, capeTrim);
  }

  // Dynamic Saiyan / Frieza Tail
  if (pal.hasTail) {
    const wag = Math.sin(t * 5.2 + x * 0.04) * 2.8;
    const tx = dir === 'left' ? 7 : -12;
    const tailCol = isFriezaClan ? pal.skin : isHana ? '#5c2d16' : '#78350f';
    const tailHi = isFriezaClan ? pal.accent || '#a855f7' : '#92400e';
    px(ctx, tx, -6 + wag * 0.3, 6, 3, '#0a0f1a');
    px(ctx, tx + 1, -5 + wag * 0.3, 5, 2, tailCol);
    px(ctx, tx + (dir === 'left' ? 4 : -4), -9 + wag, 5, 4, '#0a0f1a');
    px(ctx, tx + (dir === 'left' ? 5 : -3), -8 + wag, 3, 2, tailHi);
  }

  // Power Pole (Kid Goku)
  if (pal.hasPowerPole) {
    ctx.save();
    ctx.rotate(-0.55);
    px(ctx, -2, -29, 4, 30, '#0a0f1a');
    px(ctx, -1, -28, 2, 28, '#dc2626');
    ctx.restore();
  }

  // Sculpted athletic legs & boots (wide combat stance with knee highlight & boot cuffs)
  const leftLegY = (dir === 'up' || dir === 'down' ? stride * 0.5 : stride * 0.72) * (runFactor > 1 ? 1.15 : 1);
  const rightLegY = -leftLegY;
  const legSpread = build === 'muscular' ? 7 : build === 'adult_male' ? 6 : build === 'child' ? 4 : 5;
  const drawLeg = (lx: number, ly: number, isRight: boolean) => {
    // Dark outline
    px(ctx, lx - 1, -4 + ly, legW + 2, legH + 1, '#0a0f1a');
    // Baggy martial pants upper + knee shade
    px(ctx, lx, -3 + ly, legW, legH - 3, pal.pants);
    px(ctx, lx + (isRight ? legW - 2 : 0), -3 + ly, 2, legH - 3, pal.topShade);
    if (legW >= 5) px(ctx, lx + 1, -2 + ly, 1, 2, '#94a3b8'); // subtle fabric crease sheen
    // Rounded combat boot with toe & cuff trim
    const bootY = legH - 6 + ly;
    px(ctx, lx - (isRight ? 0 : 1), bootY, legW + 1, 4, '#0a0f1a');
    px(ctx, lx, bootY + 1, legW, 2, pal.boots);
    px(ctx, lx + (isRight ? 1 : 0), bootY, legW - 1, 1, pal.accent || '#cbd5e1');
  };
  drawLeg(-legSpread, leftLegY, false);
  drawLeg(legSpread - legW, rightLegY, true);

  // Yoru's graceful kimono skirt panel / Bulma short pleated edge / Hana wild sash
  if (isYoru) {
    ctx.fillStyle = '#0a0f1a';
    ctx.beginPath();
    ctx.moveTo(-halfWw - 1, -7);
    ctx.lineTo(halfWw + 1, -7);
    ctx.lineTo(halfHwTorso + 2, 1);
    ctx.lineTo(-halfHwTorso - 2, 1);
    ctx.closePath();
    ctx.fill();
    ctx.fillStyle = '#3b5d50';
    ctx.beginPath();
    ctx.moveTo(-halfWw, -6);
    ctx.lineTo(halfWw, -6);
    ctx.lineTo(halfHwTorso + 1, 0);
    ctx.lineTo(-halfHwTorso - 1, 0);
    ctx.closePath();
    ctx.fill();
    px(ctx, -1, -6, 2, 6, '#fef3c7');
  } else if (isHana) {
    px(ctx, -halfWw - 2, -6, waistW + 4, 5, '#0a0f1a');
    px(ctx, -halfWw - 1, -5, waistW + 2, 3, '#7f1d1d');
    px(ctx, -2, -5, 4, 4, '#f59e0b');
  }

  // Sculpted V-taper torso polygon (replaces flat rectangle!)
  ctx.fillStyle = '#0a0f1a';
  ctx.beginPath();
  ctx.moveTo(-halfSw - 1, torsoTop);
  ctx.lineTo(halfSw + 1, torsoTop);
  ctx.lineTo(halfWw + 2, -4);
  ctx.lineTo(halfHwTorso + 1, -2);
  ctx.lineTo(-halfHwTorso - 1, -2);
  ctx.lineTo(-halfWw - 2, -4);
  ctx.closePath();
  ctx.fill();

  ctx.fillStyle = pal.top;
  ctx.beginPath();
  ctx.moveTo(-halfSw, torsoTop + 1);
  ctx.lineTo(halfSw, torsoTop + 1);
  ctx.lineTo(halfWw + 1, -4);
  ctx.lineTo(halfHwTorso, -3);
  ctx.lineTo(-halfHwTorso, -3);
  ctx.lineTo(-halfWw - 1, -4);
  ctx.closePath();
  ctx.fill();

  // Left-side 3-tone shading cluster (classic pixel-art form lighting)
  ctx.fillStyle = pal.topShade;
  ctx.beginPath();
  ctx.moveTo(-halfSw, torsoTop + 1);
  ctx.lineTo(-halfSw + 4, torsoTop + 1);
  ctx.lineTo(-halfWw + 3, -3);
  ctx.lineTo(-halfHwTorso, -3);
  ctx.lineTo(-halfWw - 1, -4);
  ctx.closePath();
  ctx.fill();

  // Subtle upper-chest highlight cluster for muscular/heroic builds
  if (build === 'muscular' || build === 'adult_male') {
    px(ctx, 1, torsoTop + 2, 3, 2, 'rgba(255,255,255,0.16)');
    if (dir === 'down') px(ctx, -1, torsoTop + 4, 2, 4, pal.topShade); // sternum/pectoral crease
  }

  // Distinct character outfit details
  if (isYoru) {
    px(ctx, -4, torsoTop + 1, 8, 4, '#fef3c7');
    px(ctx, -1, torsoTop + 3, 2, 5, '#3b5d50');
    px(ctx, -halfWw - 1, -7, waistW + 2, 3, '#fef3c7');
    px(ctx, -2, -7, 4, 3, '#fde68a');
    if (dir === 'up') px(ctx, -4, -8, 8, 4, '#fde68a'); // obi bow
  } else if (id === 'bulma') {
    px(ctx, -halfSw + 1, torsoTop + 1, shoulderW - 2, torsoH - 4, '#f8fafc');
    px(ctx, -halfSw + 1, torsoTop + 1, 3, torsoH - 4, '#cbd5e1');
    px(ctx, -3, torsoTop + 1, 6, 4, '#ef4444');
    px(ctx, 2, torsoTop + 3, 3, 3, '#facc15');
    px(ctx, -halfWw - 1, -6, waistW + 2, 3, '#ef4444');
  } else if (id === 'bulma_teen') {
    px(ctx, -halfSw + 1, torsoTop + 1, shoulderW - 2, torsoH - 3, '#fb7185');
    px(ctx, -3, torsoTop + 1, 6, 3, '#fef08a');
    px(ctx, -halfWw - 1, -6, waistW + 2, 3, '#fef08a');
    px(ctx, -1, -6, 2, 4, '#be123c');
  } else if (id === 'trunks_future') {
    // Iconic cropped blue Capsule Corp jacket over black tank
    px(ctx, -3, torsoTop + 1, 6, torsoH - 3, '#0f172a'); // black inner tee
    px(ctx, -halfSw, torsoTop + 1, 4, 7, '#1d4ed8');
    px(ctx, halfSw - 4, torsoTop + 1, 4, 7, '#1d4ed8');
    px(ctx, -halfSw + 1, torsoTop + 1, 2, 3, '#facc15'); // CC arm emblem hint
    px(ctx, -halfWw - 1, -6, waistW + 2, 2, '#f8fafc');
  } else if (id === 'android_17') {
    // Black vest, white sleeves, orange scarf/bandana
    px(ctx, -halfSw, torsoTop + 1, shoulderW, 3, '#f97316'); // iconic orange scarf
    px(ctx, -2, torsoTop + 3, 4, 3, '#ea580c');
    px(ctx, -halfWw, -6, waistW, 2, '#78350f');
    px(ctx, 0, -6, 2, 2, '#facc15'); // belt buckle
  } else if (id === 'android_19' || id === 'android_20') {
    // RR ribbon vest trim
    px(ctx, -halfSw + 2, torsoTop + 1, shoulderW - 4, 4, id === 'android_19' ? '#1e293b' : '#334155');
    px(ctx, -2, torsoTop + 2, 4, 3, '#dc2626'); // Red Ribbon badge
    px(ctx, -halfWw - 1, -6, waistW + 2, 2, '#facc15');
  } else if (isCell) {
    // Speckled emerald bio-armor + purple chest core
    px(ctx, -halfSw + 2, torsoTop + 2, shoulderW - 4, 6, '#052e16');
    px(ctx, -3, torsoTop + 2, 6, 4, id === 'cell_jr' ? '#0284c7' : '#a855f7');
    px(ctx, -halfSw + 2, torsoTop + 4, 2, 2, '#0a0f1a'); // bio-spots
    px(ctx, halfSw - 4, torsoTop + 5, 2, 2, '#0a0f1a');
    px(ctx, -halfWw - 1, -6, waistW + 2, 2, '#0f172a');
  } else if (isLiamChild) {
    px(ctx, -3, torsoTop + 1, 6, 3, '#facc15');
    px(ctx, -halfSw + 1, torsoTop + 1, 2, torsoH - 2, '#facc15');
    px(ctx, halfSw - 3, torsoTop + 1, 2, torsoH - 2, '#facc15');
    px(ctx, -halfWw - 1, -6, waistW + 2, 3, pal.belt);
    if (dir === 'down') px(ctx, -2, -4, 4, 4, pal.belt);
  } else if (id === 'liam_torn') {
    // Battle-worn torn Rebirth gi exposing shoulder/chest bruises
    px(ctx, -halfSw + 1, torsoTop + 1, shoulderW - 2, torsoH - 2, '#1b3a6a');
    px(ctx, -halfSw + 1, torsoTop + 1, 6, 6, pal.skin);
    px(ctx, -halfSw + 3, torsoTop + 3, 2, 1, '#991b1b'); // scratch mark
    px(ctx, -halfWw - 1, -6, waistW + 2, 3, '#dc2626');
  } else if (pal.hasArmor) {
    // Sculpted Saiyan / Imperial Armor pauldrons & chestplate
    const armorPlate = isAbelGroup ? '#e2e8f0' : id === 'frieza_1' ? '#7e22ce' : pal.accent || '#cbd5e1';
    const trimCol = isAbelGroup ? '#991b1b' : id === 'ginyu' || id === 'recoome' ? '#f8fafc' : pal.accent || '#cbd5e1';
    // Shoulder pauldrons
    px(ctx, -halfSw - 3, torsoTop - 1, 6, 6, '#0a0f1a');
    px(ctx, -halfSw - 2, torsoTop, 4, 4, armorPlate);
    px(ctx, halfSw - 3, torsoTop - 1, 6, 6, '#0a0f1a');
    px(ctx, halfSw - 2, torsoTop, 4, 4, armorPlate);
    // Chestplate bevel & ribbed waist
    px(ctx, -halfSw + 2, torsoTop + 1, shoulderW - 4, 8, pal.top);
    px(ctx, -halfSw + 3, torsoTop + 2, shoulderW - 6, 2, trimCol);
    px(ctx, -halfWw, -6, waistW, 2, '#0f172a');
    if (isAbelGroup) px(ctx, -4, torsoTop - 2, 8, 2, '#991b1b');
    if (id === 'ginyu') px(ctx, -1, torsoTop + 4, 3, 2, '#facc15'); // Ginyu badge
  } else {
    // Traditional DBZ martial gi V-neck & inner undershirt
    if (pal.accent) {
      px(ctx, -3, torsoTop + 1, 6, 4, pal.accent);
      px(ctx, -1, torsoTop + 2, 2, 3, pal.skin);
    }
    // Rebirth kanji 「再生」 emblem on teen/adult/reborn Liam's back
    if (pal.hasKanji && dir === 'up') {
      const boxCol = id === 'liam_reborn' ? '#eab308' : '#fef3c7';
      const innerCol = id === 'liam_reborn' ? '#991b1b' : '#dc2626';
      px(ctx, -4, torsoTop + 3, 8, 8, boxCol);
      px(ctx, -3, torsoTop + 4, 6, 6, innerCol);
      px(ctx, -2, torsoTop + 5, 4, 1, '#fef3c7');
      px(ctx, 0, torsoTop + 5, 1, 4, '#fef3c7');
      px(ctx, -2, torsoTop + 7, 4, 1, '#fef3c7');
    }
    // Liabel Metamoru fusion padded gold shoulder trim
    if (isLiabelGroup) {
      px(ctx, -halfSw - 1, torsoTop, 4, 3, '#facc15');
      px(ctx, halfSw - 3, torsoTop, 4, 3, '#facc15');
      px(ctx, -2, torsoTop + 2, 4, torsoH - 3, pal.skin);
    }
    // SSJ4 Daima chest fur framing
    if (isSsj4 && dir === 'down') {
      px(ctx, -2, torsoTop + 2, 4, torsoH - 3, pal.skin);
      px(ctx, -halfSw, torsoTop + 1, 3, 2, pal.hairHi);
      px(ctx, halfSw - 3, torsoTop + 1, 3, 2, pal.hairHi);
    }
    px(ctx, -halfWw - 1, -6, waistW + 2, 3, pal.belt);
    if (dir === 'down') px(ctx, -2, -4, 4, 4, pal.belt);
  }

  // Monk prayer beads
  if (pal.hasBeads && dir !== 'up') {
    for (let i = -4; i <= 4; i += 2) px(ctx, i, torsoTop + 1 + Math.abs(i) * 0.4, 2, 2, '#fde047');
  }

  // Cape on back when facing up
  if (pal.hasCape && dir === 'up' && !isCell) {
    const capeCol = isPiccolo || id === 'kami' ? '#f8fafc' : id === 'zarbon' ? '#1e40af' : '#7f1d1d';
    px(ctx, -halfSw - 2, torsoTop, shoulderW + 4, torsoH + 4, '#0a0f1a');
    px(ctx, -halfSw - 1, torsoTop + 1, shoulderW + 2, torsoH + 2, capeCol);
  }

  // Sculpted arms: deltoid cap, muscular forearm, wristband, and clenched fist
  const punchOffset = opts?.attacking ? 6 : 0;
  const wristCol = isLiamAdult || isLiamTeen ? '#dc2626' : isHana ? '#fca5a5' : id === 'goku' || id === 'goku_ssj' ? '#1d4ed8' : null;
  if (isHoldingBaby) {
    px(ctx, -halfSw - 2, torsoTop + 2, 4, 7, '#0a0f1a');
    px(ctx, -halfSw - 1, torsoTop + 3, 2, 5, pal.top);
    px(ctx, halfSw - 2, torsoTop + 2, 4, 7, '#0a0f1a');
    px(ctx, halfSw - 1, torsoTop + 3, 2, 5, pal.top);
    drawSwaddledBabyBundle(ctx, dir === 'left' ? -2 : dir === 'right' ? 2 : 0, torsoTop + 8, t, {
      sleeping: opts?.sleeping,
      crying: opts?.crying,
      laughing: opts?.laughing,
    });
  } else if (dir === 'right' || dir === 'left') {
    const sign = dir === 'right' ? 1 : -1;
    const isExtended = Boolean(opts?.attacking || opts?.ready || opts?.waving || opts?.reaching);
    if (isExtended) {
      const ext = punchOffset + (opts?.reaching ? 3 : 0);
      if (dir === 'right') {
        px(ctx, halfSw - 3, torsoTop + 1, armW + 3 + ext, 5, '#0a0f1a');
        px(ctx, halfSw - 2, torsoTop + 2, armW + 1 + ext, 3, pal.skin);
        px(ctx, halfSw - 2, torsoTop + 1, 3, 2, pal.skinShade);
        if (wristCol) px(ctx, halfSw - 1 + ext, torsoTop + 2, 2, 3, wristCol);
        px(ctx, halfSw + 1 + ext, torsoTop + 2, 2, 3, pal.skin);
      } else {
        px(ctx, -halfSw - armW - ext, torsoTop + 1, armW + 3 + ext, 5, '#0a0f1a');
        px(ctx, -halfSw - armW + 1 - ext, torsoTop + 2, armW + 1 + ext, 3, pal.skin);
        if (wristCol) px(ctx, -halfSw - 1 - ext, torsoTop + 2, 2, 3, wristCol);
        px(ctx, -halfSw - armW - 1 - ext, torsoTop + 2, 2, 3, pal.skin);
      }
    } else {
      // Natural downward resting arm at torso side with subtle walk swing
      const swing = Math.round(Math.sin(walkPhase) * 2 * sign);
      const ax = dir === 'right' ? -1 + swing : -armW + 1 + swing;
      px(ctx, ax - 1, torsoTop + 1, armW + 2, 10, '#0a0f1a');
      px(ctx, ax, torsoTop + 2, armW, 4, id === 'bulma' || id === 'trunks_future' || id === 'yoru' ? pal.top : pal.skin);
      px(ctx, ax, torsoTop + 6, armW, 4, pal.skin);
      if (wristCol) px(ctx, ax, torsoTop + 6, armW, 2, wristCol);
    }
  } else {
    // Left arm with sculpted shoulder & wrist
    px(ctx, -halfSw - armW, torsoTop + 1, armW + 2, 9, '#0a0f1a');
    px(ctx, -halfSw - armW + 1, torsoTop + 2, armW, 4, id === 'bulma' || id === 'trunks_future' || id === 'yoru' ? pal.top : pal.skin);
    px(ctx, -halfSw - armW + 1, torsoTop + 6, armW, 3, pal.skin);
    if (wristCol) px(ctx, -halfSw - armW + 1, torsoTop + 6, armW, 2, wristCol);
    // Right arm (wave / ready guard / resting)
    if (opts?.waving) {
      const waveY = Math.sin(t * 14) * 2.5;
      px(ctx, halfSw - 2, torsoTop - 8 + waveY, armW + 2, 11, '#0a0f1a');
      px(ctx, halfSw - 1, torsoTop - 7 + waveY, armW, 9, pal.skin);
    } else if (opts?.ready) {
      px(ctx, halfSw - 2, torsoTop - 2, armW + 2, 8, '#0a0f1a');
      px(ctx, halfSw - 1, torsoTop - 1, armW, 6, pal.skin);
      if (wristCol) px(ctx, halfSw - 1, torsoTop + 2, armW, 2, wristCol);
    } else {
      const ay = opts?.attacking ? -2 : 0;
      px(ctx, halfSw - 2, torsoTop + 1 + ay, armW + 2, 9, '#0a0f1a');
      px(ctx, halfSw - 1, torsoTop + 2 + ay, armW, 4, id === 'bulma' || id === 'trunks_future' || id === 'yoru' ? pal.top : pal.skin);
      px(ctx, halfSw - 1, torsoTop + 6 + ay, armW, 3, pal.skin);
      if (wristCol) px(ctx, halfSw - 1, torsoTop + 6 + ay, armW, 2, wristCol);
    }
  }

  // Sculpted neck with chin shadow
  px(ctx, -3, neckY - 1, 6, 4, '#0a0f1a');
  px(ctx, -2, neckY, 4, 3, pal.skinShade);

  // Sculpted head with rounded jaw (not sharp box!)
  const halfHeadW = Math.round(headW / 2);
  px(ctx, -halfHeadW - 1, headY, headW + 2, headH - 1, '#0a0f1a');
  px(ctx, -halfHeadW, headY - 1, headW, headH + 2, '#0a0f1a');
  px(ctx, -halfHeadW, headY, headW, headH - 1, pal.skin);
  px(ctx, -halfHeadW + 2, headY + headH - 2, headW - 4, 2, pal.skin);
  px(ctx, -halfHeadW + 1, headY + headH - 3, headW - 2, 2, pal.skinShade);
  // Subtle forehead highlight cluster
  px(ctx, -2, headY + 1, 4, 2, 'rgba(255,255,255,0.14)');

  // Adult Liam battle scar on cheek
  if (isLiamAdult && dir !== 'up') {
    px(ctx, 2, headY + 7, 3, 1, '#b56e52');
  }

  // Piccolo / Namekian pointed ears & antennae
  if (isPiccolo || pal.namekian) {
    px(ctx, -halfHeadW - 2, headY + 3, 3, 4, pal.skinShade);
    px(ctx, halfHeadW - 1, headY + 3, 3, 4, pal.skinShade);
    px(ctx, -4, headY - 4, 2, 5, '#4ade80');
    px(ctx, 2, headY - 4, 2, 5, '#4ade80');
  }
  // King Kai antennae & sunglasses
  if (pal.antennae) {
    px(ctx, -5, headY - 6, 2, 6, '#0284c7');
    px(ctx, 3, headY - 6, 2, 6, '#0284c7');
    px(ctx, -6, headY - 7, 3, 2, '#7dd3fc');
    px(ctx, 3, headY - 7, 3, 2, '#7dd3fc');
    if (dir !== 'up' && pal.sunglasses) {
      px(ctx, -5, headY + 3, 4, 3, '#020617');
      px(ctx, 1, headY + 3, 4, 3, '#020617');
      px(ctx, -1, headY + 4, 2, 1, '#020617');
    }
  }
  // Frieza / Cell bio-armor crown & horns
  if (pal.friezaCrown) {
    const crownBase = isCell ? (id === 'cell_jr' ? '#0284c7' : '#14532d') : '#7e22ce';
    const crownHi = isCell ? (id === 'cell_jr' ? '#38bdf8' : '#4ade80') : '#c084fc';
    px(ctx, -5, headY - 2, 10, 4, crownBase);
    px(ctx, -3, headY - 1, 6, 2, crownHi);
    if (isCell) {
      // Cell tall angled winged crown
      ctx.fillStyle = '#0a0f1a';
      ctx.beginPath();
      ctx.moveTo(-halfHeadW - 1, headY + 1);
      ctx.lineTo(-halfHeadW - 3, headY - 10);
      ctx.lineTo(-1, headY - 4);
      ctx.lineTo(1, headY - 4);
      ctx.lineTo(halfHeadW + 3, headY - 10);
      ctx.lineTo(halfHeadW + 1, headY + 1);
      ctx.closePath();
      ctx.fill();
      ctx.fillStyle = id === 'cell_jr' ? '#0369a1' : '#15803d';
      ctx.beginPath();
      ctx.moveTo(-halfHeadW, headY + 1);
      ctx.lineTo(-halfHeadW - 2, headY - 8);
      ctx.lineTo(-1, headY - 3);
      ctx.lineTo(1, headY - 3);
      ctx.lineTo(halfHeadW + 2, headY - 8);
      ctx.lineTo(halfHeadW, headY + 1);
      ctx.closePath();
      ctx.fill();
    } else if (pal.friezaCrown === 'horn1') {
      px(ctx, -halfHeadW - 3, headY - 2, 4, 2, '#1e293b');
      px(ctx, halfHeadW - 1, headY - 2, 4, 2, '#1e293b');
    } else if (pal.friezaCrown === 'horn2') {
      px(ctx, -halfHeadW - 4, headY - 6, 3, 7, '#0f172a');
      px(ctx, halfHeadW + 1, headY - 6, 3, 7, '#0f172a');
    } else if (pal.friezaCrown === 'alien3') {
      px(ctx, -4, headY - 7, 8, 6, '#cbd5e1');
      px(ctx, -2, headY - 8, 4, 2, '#94a3b8');
    }
  }

  // Signature Hair & Hats
  if (!pal.bald && !isCell) {
    if (dir === 'up') {
      // Full back-of-head hair coverage so characters never show a blank skin square from behind
      px(ctx, -halfHeadW - 1, headY - 3, headW + 2, headH + 1, '#0a0f1a');
      px(ctx, -halfHeadW, headY - 2, headW, headH - 1, pal.hair);
      px(ctx, -halfHeadW + 1, headY + headH - 4, headW - 2, 2, '#0a0f1a');
      px(ctx, -halfHeadW + 1, headY + headH - 5, headW - 2, 2, pal.hair);
      px(ctx, -halfHeadW + 2, headY - 1, Math.max(4, headW - 4), 2, pal.hairHi);
      if (isYoru) {
        // Low ivory hair ribbon wrap tucked beneath Yoru's bun from behind
        px(ctx, -4, headY - 1, 8, 2, '#fef3c7');
      }
    } else {
      px(ctx, -halfHeadW - 1, headY - 3, headW + 2, 6, '#0a0f1a');
      px(ctx, -halfHeadW, headY - 2, headW, 5, pal.hair);
      px(ctx, -4, headY - 2, 6, 2, pal.hairHi);
    }

    if (id === 'goku' || id === 'goku_child') {
      ctx.fillStyle = pal.hair;
      ctx.beginPath();
      ctx.moveTo(-6, headY); ctx.lineTo(-15, headY - 1); ctx.lineTo(-8, headY + 5); ctx.fill();
      ctx.beginPath();
      ctx.moveTo(-6, headY - 1); ctx.lineTo(-13, headY - 9); ctx.lineTo(-3, headY - 2); ctx.fill();
      ctx.beginPath();
      ctx.moveTo(6, headY); ctx.lineTo(14, headY - 2); ctx.lineTo(8, headY + 4); ctx.fill();
      ctx.beginPath();
      ctx.moveTo(6, headY - 1); ctx.lineTo(13, headY - 7); ctx.lineTo(3, headY - 2); ctx.fill();
      ctx.beginPath();
      ctx.moveTo(-4, headY - 2); ctx.lineTo(-1, headY - 11); ctx.lineTo(3, headY - 2); ctx.fill();
      ctx.beginPath();
      ctx.moveTo(1, headY - 2); ctx.lineTo(6, headY - 10); ctx.lineTo(6, headY - 2); ctx.fill();
    } else if (isSuperHair) {
      // Sweeping upturned SSJ / LSSJ / LSSJ2 flame spikes with 3-tone highlights
      const extraH = id === 'liam_lssj2' || id === 'abel_lssj2' ? 11 : 9;
      ctx.fillStyle = '#0a0f1a';
      ctx.beginPath();
      ctx.moveTo(-8, headY); ctx.lineTo(-14, headY - 7); ctx.lineTo(-7, headY - 6);
      ctx.lineTo(-5, headY - 8 - extraH); ctx.lineTo(-1, headY - 7); ctx.lineTo(2, headY - 10 - extraH);
      ctx.lineTo(6, headY - 6); ctx.lineTo(14, headY - 9); ctx.lineTo(8, headY + 2);
      ctx.closePath();
      ctx.fill();
      ctx.fillStyle = pal.hair;
      ctx.beginPath();
      ctx.moveTo(-7, headY); ctx.lineTo(-12, headY - 6); ctx.lineTo(-6, headY - 5);
      ctx.lineTo(-4, headY - 6 - extraH); ctx.lineTo(0, headY - 6); ctx.lineTo(2, headY - 8 - extraH);
      ctx.lineTo(5, headY - 5); ctx.lineTo(12, headY - 7); ctx.lineTo(7, headY + 1);
      ctx.closePath();
      ctx.fill();
      ctx.fillStyle = pal.hairHi;
      ctx.beginPath();
      ctx.moveTo(-4, headY - 2); ctx.lineTo(-3, headY - 4 - extraH * 0.75); ctx.lineTo(1, headY - 2); ctx.fill();
      ctx.beginPath();
      ctx.moveTo(1, headY - 2); ctx.lineTo(2, headY - 6 - extraH * 0.7); ctx.lineTo(5, headY - 2); ctx.fill();
      // Sharp SSJ bang
      px(ctx, -1, headY + 1, 2, 4, pal.hair);
    } else if (id === 'gohan') {
      // Youth Gohan rounded wild bangs
      ctx.fillStyle = pal.hair;
      ctx.beginPath();
      ctx.moveTo(-8, headY); ctx.lineTo(-12, headY - 5); ctx.lineTo(-5, headY - 2); ctx.fill();
      ctx.beginPath();
      ctx.moveTo(8, headY); ctx.lineTo(12, headY - 5); ctx.lineTo(5, headY - 2); ctx.fill();
      ctx.beginPath();
      ctx.moveTo(-4, headY - 2); ctx.lineTo(0, headY - 9); ctx.lineTo(4, headY - 2); ctx.fill();
      px(ctx, -4, headY + 1, 3, 2, pal.hair);
      px(ctx, 2, headY + 1, 3, 2, pal.hair);
    } else if (id === 'trunks_future' || id === 'trunks_kid') {
      // Iconic parted lavender curtains
      px(ctx, -halfHeadW - 2, headY - 2, 5, id === 'trunks_future' ? 8 : 6, pal.hair);
      px(ctx, halfHeadW - 3, headY - 2, 5, id === 'trunks_future' ? 8 : 6, pal.hair);
      px(ctx, -halfHeadW, headY - 1, 4, 2, pal.hairHi);
      px(ctx, 2, headY - 1, 4, 2, pal.hairHi);
      if (dir === 'down') {
        px(ctx, -5, headY + 1, 3, 4, pal.hair);
        px(ctx, 2, headY + 1, 3, 4, pal.hair);
      }
    } else if (isHana) {
      // Fierce dark wild hair with crimson hairband & spiky side locks
      px(ctx, -halfHeadW - 2, headY - 1, 4, 9, pal.hair);
      px(ctx, halfHeadW - 2, headY - 1, 4, 9, pal.hair);
      px(ctx, -halfHeadW, headY - 2, headW, 2, '#dc2626'); // crimson headband
      ctx.fillStyle = pal.hair;
      ctx.beginPath();
      ctx.moveTo(-3, headY - 2); ctx.lineTo(0, headY - 10); ctx.lineTo(4, headY - 2); ctx.fill();
      px(ctx, -3, headY + 1, 2, 3, pal.hair);
    } else if (id === 'android_17') {
      // Sleek parted black shoulder-length curtains
      px(ctx, -halfHeadW - 2, headY - 2, 4, 10, pal.hair);
      px(ctx, halfHeadW - 2, headY - 2, 4, 10, pal.hair);
      px(ctx, -4, headY + 1, 2, 4, pal.hair);
      px(ctx, 2, headY + 1, 2, 4, pal.hair);
      px(ctx, -3, headY - 2, 6, 1, pal.hairHi);
    } else if (id === 'android_20') {
      // Tall white android dome hat + RR mark
      px(ctx, -halfHeadW, headY - 7, headW, 6, '#f8fafc');
      px(ctx, -halfHeadW + 1, headY - 6, headW - 2, 2, '#cbd5e1');
      px(ctx, -2, headY - 5, 4, 3, '#dc2626');
    } else if (id === 'recoome') {
      // Orange tall mohawk
      px(ctx, -3, headY - 11, 6, 10, '#0a0f1a');
      px(ctx, -2, headY - 10, 4, 9, pal.hair);
      px(ctx, -1, headY - 10, 2, 4, pal.hairHi);
    } else if (isLiamChild) {
      ctx.fillStyle = pal.hair;
      ctx.beginPath();
      ctx.moveTo(-7, headY); ctx.lineTo(-13, headY - 2); ctx.lineTo(-7, headY + 4); ctx.fill();
      ctx.beginPath();
      ctx.moveTo(7, headY); ctx.lineTo(13, headY - 2); ctx.lineTo(7, headY + 4); ctx.fill();
      ctx.beginPath();
      ctx.moveTo(-6, headY - 2); ctx.lineTo(-3, headY - 9); ctx.lineTo(1, headY - 2); ctx.fill();
      ctx.beginPath();
      ctx.moveTo(-1, headY - 2); ctx.lineTo(4, headY - 10); ctx.lineTo(6, headY - 2); ctx.fill();
      px(ctx, -3, headY - 3, 5, 2, pal.hairHi);
    } else if (isLiamTeen || isLiamAdult || isAbelGroup) {
      const spikeH = pal.tallHair ? 8 : isLiamAdult ? 6 : 4;
      ctx.fillStyle = pal.hair;
      ctx.beginPath();
      ctx.moveTo(-6, headY); ctx.lineTo(-14, headY - 1); ctx.lineTo(-8, headY + 4); ctx.fill();
      ctx.beginPath();
      ctx.moveTo(-6, headY - 1); ctx.lineTo(-12, headY - 8); ctx.lineTo(-3, headY - 2); ctx.fill();
      ctx.beginPath();
      ctx.moveTo(6, headY); ctx.lineTo(14, headY - 1); ctx.lineTo(8, headY + 4); ctx.fill();
      ctx.beginPath();
      ctx.moveTo(6, headY - 1); ctx.lineTo(12, headY - 8); ctx.lineTo(3, headY - 2); ctx.fill();
      ctx.beginPath();
      ctx.moveTo(-5, headY - 2); ctx.lineTo(-2, headY - 8 - spikeH); ctx.lineTo(2, headY - 2); ctx.fill();
      ctx.beginPath();
      ctx.moveTo(0, headY - 2); ctx.lineTo(4, headY - 9 - spikeH); ctx.lineTo(6, headY - 2); ctx.fill();
      ctx.fillStyle = pal.hairHi;
      ctx.beginPath();
      ctx.moveTo(-2, headY - 3); ctx.lineTo(-1, headY - 7 - spikeH * 0.6); ctx.lineTo(1, headY - 3); ctx.fill();
      px(ctx, -2, headY + 1, 2, isLiamAdult ? 5 : 4, pal.hair);
      px(ctx, 2, headY + 1, 1, 3, pal.hair);
    } else if (isVegeta) {
      ctx.fillStyle = pal.hair;
      ctx.beginPath();
      ctx.moveTo(-7, headY); ctx.lineTo(-6, headY - 13); ctx.lineTo(0, headY - 8); ctx.lineTo(6, headY - 13); ctx.lineTo(7, headY); ctx.fill();
      px(ctx, -1, headY + 1, 2, 3, pal.hair);
      px(ctx, -3, headY - 10, 4, 3, pal.hairHi);
    } else if (id === 'raditz') {
      ctx.fillStyle = pal.hair;
      ctx.beginPath();
      ctx.moveTo(-7, headY); ctx.lineTo(-12, headY - 9); ctx.lineTo(-4, headY - 4);
      ctx.lineTo(0, headY - 11); ctx.lineTo(4, headY - 4); ctx.lineTo(12, headY - 9); ctx.lineTo(7, headY); ctx.fill();
      px(ctx, -1, headY + 1, 2, 4, pal.hair); // fierce widow's peak
    } else if (isBulma) {
      px(ctx, -halfHeadW - 2, headY - 1, 4, 11, pal.hair);
      px(ctx, halfHeadW - 2, headY - 1, 4, 11, pal.hair);
      px(ctx, -halfHeadW, headY - 2, headW, 2, id === 'bulma_teen' ? '#fb7185' : '#ef4444');
      px(ctx, -halfHeadW + 1, headY, headW - 2, 2, pal.hairHi);
      px(ctx, -2, headY - 5, 4, 3, id === 'bulma_teen' ? '#fef08a' : '#ef4444');
      if (dir !== 'up') {
        px(ctx, -halfHeadW - 1, headY + 7, 2, 2, '#facc15');
        px(ctx, halfHeadW - 1, headY + 7, 2, 2, '#facc15');
      }
    } else if (isYoru) {
      px(ctx, -halfHeadW - 1, headY, 2, 7, pal.hair);
      px(ctx, halfHeadW - 1, headY, 2, 7, pal.hair);
      px(ctx, -4, headY - 7, 8, 5, pal.hair);
      px(ctx, -3, headY - 6, 5, 2, pal.hairHi);
      if (dir === 'up') {
        px(ctx, -3, headY - 2, 6, 2, '#fef3c7');
        px(ctx, -2, headY - 2, 4, 1, '#fde68a');
      } else {
        px(ctx, -3, headY - 3, 6, 1, '#fef3c7');
        if (dir === 'down') {
          px(ctx, 4, headY - 2, 2, 4, '#fef3c7');
        } else if (dir === 'right') {
          px(ctx, -5, headY - 2, 2, 4, '#fef3c7');
        } else {
          px(ctx, 3, headY - 2, 2, 4, '#fef3c7');
        }
      }
    } else if (pal.hasHeadband) {
      px(ctx, -halfHeadW, headY + 1, headW, 2, '#f8fafc');
      const tailWave = Math.sin(t * 9) * 2;
      px(ctx, dir === 'left' ? halfHeadW : -halfHeadW - 5, headY + 1 + tailWave, 5, 2, '#38bdf8');
    }
  } else if (isPiccolo) {
    px(ctx, -halfHeadW - 1, headY - 4, headW + 2, 6, '#f8fafc');
    px(ctx, -halfHeadW, headY - 2, headW, 2, '#e2e8f0');
    px(ctx, -1, headY - 4, 2, 4, '#cbd5e1');
  } else if (id === 'android_19') {
    // Iconic white/gold android hat
    px(ctx, -halfHeadW, headY - 6, headW, 5, '#f8fafc');
    px(ctx, -halfHeadW, headY - 2, headW, 1, '#facc15');
    px(ctx, -1, headY - 5, 3, 3, '#dc2626');
  } else if (id === 'kuririn') {
    px(ctx, -2, headY, 4, 1, '#fef3c7'); // bald highlight
    px(ctx, -3, headY + 2, 1, 1, '#7c2d12');
    px(ctx, 0, headY + 2, 1, 1, '#7c2d12');
    px(ctx, 2, headY + 2, 1, 1, '#7c2d12');
    px(ctx, -3, headY + 4, 1, 1, '#7c2d12');
    px(ctx, 0, headY + 4, 1, 1, '#7c2d12');
    px(ctx, 2, headY + 4, 1, 1, '#7c2d12');
  } else if (pal.bald && !isCell) {
    px(ctx, -3, headY + 1, 4, 1, 'rgba(255,255,255,0.28)'); // smooth bald shine
  }

  // Expressive Eyes + blinking + emotional states
  const idSeed = id.split('').reduce((acc, ch) => acc + ch.charCodeAt(0), 0);
  const isBlinking =
    !opts?.attacking &&
    !opts?.hurtFlash &&
    !opts?.sleeping &&
    !opts?.crying &&
    Math.sin(t * 0.72 + x * 0.37 + idSeed * 1.13) > 0.996;
  if (dir !== 'up') {
    const eyeCol = isSsj4
      ? '#dc2626'
      : pal.ikariAura || isSuperHair
        ? '#10b981'
        : isBulma
          ? '#0284c7'
          : isYoru
            ? '#4a3228'
            : isHana
              ? '#7f1d1d'
              : isFriezaClan
                ? '#dc2626'
                : '#0f172a';
    const browCol = isSsj4 ? '#9f1239' : isSuperHair ? '#4d7c0f' : isYoru ? '#292524' : pal.hair;
    const lashCol = '#1e1b18';
    const ey = headY + 5;
    if (isBlinking || opts?.sleeping || opts?.laughing) {
      if (dir === 'down') {
        px(ctx, -4, ey + 1, 3, 1, lashCol);
        px(ctx, 1, ey + 1, 3, 1, lashCol);
        px(ctx, -5, ey - 1, 4, 1, browCol);
        px(ctx, 1, ey - 1, 4, 1, browCol);
      } else {
        const ex = dir === 'left' ? -5 : 2;
        px(ctx, ex, ey + 1, 3, 1, lashCol);
        px(ctx, ex, ey - 1, 3, 1, browCol);
      }
      if (opts?.laughing) px(ctx, -2, ey + 3, 4, 2, '#be123c');
    } else if (dir === 'down') {
      px(ctx, -4, ey, 3, 3, '#ffffff');
      px(ctx, 1, ey, 3, 3, '#ffffff');
      // Daima SSJ4 crimson eye-rim contour
      if (isSsj4) {
        px(ctx, -5, ey - 1, 5, 1, '#9f1239');
        px(ctx, 0, ey - 1, 5, 1, '#9f1239');
        px(ctx, -5, ey, 1, 3, '#9f1239');
        px(ctx, 4, ey, 1, 3, '#9f1239');
      }
      px(ctx, -3, ey, 2, 3, eyeCol);
      px(ctx, 2, ey, 2, 3, eyeCol);
      px(ctx, -3, ey, 1, 1, '#ffffff');
      px(ctx, 2, ey, 1, 1, '#ffffff');
      // Intense angled brows for fighters / super forms
      if (isSuperHair || opts?.ready || opts?.attacking || isVegeta || isAbelGroup || isCell || isFriezaClan) {
        px(ctx, -5, ey - 2, 3, 1, browCol);
        px(ctx, -2, ey - 1, 2, 1, browCol);
        px(ctx, 2, ey - 2, 3, 1, browCol);
        px(ctx, 0, ey - 1, 2, 1, browCol);
      } else {
        px(ctx, -5, ey - 1, 4, 1, browCol);
        px(ctx, 1, ey - 1, 4, 1, browCol);
      }
      if (opts?.tired) {
        px(ctx, -4, ey + 3, 3, 1, '#9f7261');
        px(ctx, 1, ey + 3, 3, 1, '#9f7261');
      }
      if (opts?.smiling) {
        px(ctx, -2, ey + 4, 4, 1, '#b45348');
      }
    } else {
      const ex = dir === 'left' ? -5 : 2;
      px(ctx, ex, ey, 3, 3, '#ffffff');
      px(ctx, ex + (dir === 'left' ? 0 : 1), ey, 2, 3, eyeCol);
      px(ctx, ex, ey - 1, 3, 1, browCol);
    }
    if (pal.hasScouter) {
      px(ctx, 1, ey - 1, 5, 4, 'rgba(34, 197, 94, 0.78)');
      px(ctx, 2, ey, 2, 1, '#dcfce7');
    }
    if (pal.mustache) px(ctx, -4, ey + 4, 8, 2, id === 'android_20' ? '#e2e8f0' : '#111827');
  }

  // Block energy guard shield
  if (opts?.blocking) {
    ctx.strokeStyle = 'rgba(56, 189, 248, 0.85)';
    ctx.lineWidth = 2;
    ctx.beginPath();
    ctx.arc(0, -13, 17, 0, Math.PI * 2);
    ctx.stroke();
  }

  // White hit flash overlay
  if (opts?.hurtFlash) {
    ctx.fillStyle = 'rgba(255, 255, 255, 0.72)';
    ctx.fillRect(-halfSw - 2, headY - 4, shoulderW + 4, 42);
  }

  ctx.restore();
}

export interface CutscenePropRuntime {
  id: string;
  kind: import('./types').CutscenePropKind;
  x: number;
  y: number;
  open?: boolean;
  glow?: boolean;
}

export function drawCutsceneProp(
  ctx: CanvasRenderingContext2D,
  prop: CutscenePropRuntime,
  time: number
) {
  const x = Math.round(prop.x);
  const y = Math.round(prop.y);
  ctx.save();
  ctx.translate(x, y);

  switch (prop.kind) {
    case 'saiyan_pod':
    case 'saiyan_pod_wreck': {
      const wreck = prop.kind === 'saiyan_pod_wreck';
      // Scorch crater base
      ctx.fillStyle = 'rgba(15, 10, 6, 0.72)';
      ctx.beginPath();
      ctx.ellipse(0, 6, 26, 12, 0, 0, Math.PI * 2);
      ctx.fill();
      ctx.fillStyle = '#3b2416';
      ctx.beginPath();
      ctx.ellipse(0, 4, 21, 9, 0, 0, Math.PI * 2);
      ctx.fill();

      // Warm crater rim glow
      if (prop.glow || wreck) {
        const gPulse = 0.28 + Math.sin(time * 5) * 0.12;
        ctx.fillStyle = `rgba(249, 115, 22, ${gPulse})`;
        ctx.beginPath();
        ctx.ellipse(0, 4, 24, 10, 0, 0, Math.PI * 2);
        ctx.fill();
      }

      // Metallic white/silver spherical pod shell
      ctx.fillStyle = '#1e293b';
      ctx.beginPath();
      ctx.arc(0, -10, 17, 0, Math.PI * 2);
      ctx.fill();
      ctx.fillStyle = wreck ? '#cbd5e1' : '#f1f5f9';
      ctx.beginPath();
      ctx.arc(0, -11, 15, 0, Math.PI * 2);
      ctx.fill();
      ctx.fillStyle = wreck ? '#64748b' : '#94a3b8';
      ctx.beginPath();
      ctx.arc(-4, -14, 7, 0, Math.PI * 2);
      ctx.fill();
      // Scorch marks on wreck
      if (wreck) {
        px(ctx, -11, -18, 6, 3, '#334155');
        px(ctx, 5, -6, 7, 4, '#475569');
        px(ctx, -9, -3, 5, 2, '#1e293b');
      }
      // Circular viewport hatch
      ctx.fillStyle = '#0f172a';
      ctx.beginPath();
      ctx.arc(0, -10, 9.5, 0, Math.PI * 2);
      ctx.fill();
      if (prop.open) {
        // Dark interior + soft warm glow + tiny sleeping baby silhouette!
        ctx.fillStyle = '#1c1917';
        ctx.beginPath();
        ctx.arc(0, -10, 8, 0, Math.PI * 2);
        ctx.fill();
        if (prop.glow) {
          ctx.fillStyle = 'rgba(254, 240, 138, 0.32)';
          ctx.beginPath();
          ctx.arc(0, -10, 7.5, 0, Math.PI * 2);
          ctx.fill();
          // Swaddled baby tucked gently inside pod!
          drawSwaddledBabyBundle(ctx, 0, -8, time, { sleeping: true });
        }
        // Hinged red-rimmed hatch swung open to the side
        ctx.fillStyle = '#991b1b';
        ctx.beginPath();
        ctx.ellipse(14, -14, 6, 8, 0.35, 0, Math.PI * 2);
        ctx.fill();
        ctx.fillStyle = '#ef4444';
        ctx.beginPath();
        ctx.ellipse(14, -14, 4, 6, 0.35, 0, Math.PI * 2);
        ctx.fill();
      } else {
        ctx.fillStyle = '#b91c1c';
        ctx.beginPath();
        ctx.arc(0, -10, 8, 0, Math.PI * 2);
        ctx.fill();
        ctx.fillStyle = 'rgba(254, 226, 226, 0.55)';
        ctx.fillRect(-4, -15, 5, 2);
      }
      // Rising wisps of smoke on wreck
      if (wreck) {
        for (let i = 0; i < 3; i++) {
          const p = (time * 0.55 + i * 0.33) % 1;
          ctx.fillStyle = `rgba(148, 163, 184, ${(1 - p) * 0.42})`;
          ctx.beginPath();
          ctx.arc(Math.sin(time * 2 + i * 2) * 5 - 3, -24 - p * 26, 4 + p * 7, 0, Math.PI * 2);
          ctx.fill();
        }
      }
      break;
    }
    case 'crater_glow': {
      const pulse = 0.25 + Math.sin(time * 4) * 0.1;
      const grad = ctx.createRadialGradient(0, 0, 2, 0, 0, 56);
      grad.addColorStop(0, `rgba(251, 146, 60, ${pulse + 0.18})`);
      grad.addColorStop(0.5, `rgba(245, 158, 11, ${pulse * 0.55})`);
      grad.addColorStop(1, 'rgba(245, 158, 11, 0)');
      ctx.fillStyle = grad;
      ctx.beginPath();
      ctx.arc(0, 0, 56, 0, Math.PI * 2);
      ctx.fill();
      break;
    }
    case 'crib': {
      // Cozy wooden baby crib
      ctx.fillStyle = 'rgba(0,0,0,0.3)';
      ctx.beginPath();
      ctx.ellipse(0, 7, 17, 6, 0, 0, Math.PI * 2);
      ctx.fill();
      px(ctx, -15, -13, 30, 19, '#451a03');
      px(ctx, -14, -12, 28, 17, '#92400e');
      // Soft cream mattress + blanket
      px(ctx, -12, -10, 24, 12, '#fef3c7');
      px(ctx, -12, -4, 24, 6, '#93c5fd');
      // Wooden crib slats
      for (let i = -10; i <= 10; i += 5) {
        px(ctx, i, -12, 2, 16, '#78350f');
      }
      px(ctx, -14, -13, 28, 3, '#b45309');
      px(ctx, -14, 3, 28, 3, '#b45309');
      if (prop.glow) {
        drawSwaddledBabyBundle(ctx, -1, -6, time, { sleeping: true });
      }
      break;
    }
    case 'blanket': {
      px(ctx, -12, -6, 24, 12, '#0a0f1a');
      px(ctx, -11, -5, 22, 10, '#f5d0a9');
      px(ctx, -11, -1, 22, 3, '#e11d48');
      px(ctx, -11, 2, 22, 2, '#fef3c7');
      break;
    }
    case 'bowl': {
      px(ctx, -6, -4, 12, 7, '#1e293b');
      px(ctx, -5, -3, 10, 5, '#dc2626');
      px(ctx, -4, -5, 8, 3, '#f8fafc'); // warm rice mound
      break;
    }
    case 'toy_ball': {
      const hop = prop.glow ? Math.abs(Math.sin(time * 5)) * 3 : 0;
      ctx.fillStyle = 'rgba(0,0,0,0.28)';
      ctx.beginPath();
      ctx.ellipse(0, 3, 5, 2, 0, 0, Math.PI * 2);
      ctx.fill();
      ctx.fillStyle = '#0f172a';
      ctx.beginPath();
      ctx.arc(0, -2 - hop, 5, 0, Math.PI * 2);
      ctx.fill();
      ctx.fillStyle = '#f97316';
      ctx.beginPath();
      ctx.arc(0, -2 - hop, 4, 0, Math.PI * 2);
      ctx.fill();
      px(ctx, -2, -4 - hop, 2, 2, '#fde047');
      break;
    }
    case 'smoke_plume': {
      for (let i = 0; i < 4; i++) {
        const p = (time * 0.45 + i * 0.25) % 1;
        ctx.fillStyle = `rgba(148, 163, 184, ${(1 - p) * 0.4})`;
        ctx.beginPath();
        ctx.arc(Math.sin(time * 1.8 + i * 1.7) * 8, -p * 42, 6 + p * 12, 0, Math.PI * 2);
        ctx.fill();
      }
      break;
    }
    case 'lantern': {
      const glow = 0.26 + Math.sin(time * 6) * 0.06;
      const g = ctx.createRadialGradient(0, -6, 2, 0, -6, 48);
      g.addColorStop(0, `rgba(254, 240, 138, ${glow + 0.16})`);
      g.addColorStop(1, 'rgba(254, 240, 138, 0)');
      ctx.fillStyle = g;
      ctx.beginPath();
      ctx.arc(0, -6, 48, 0, Math.PI * 2);
      ctx.fill();
      px(ctx, -4, -10, 8, 10, '#451a03');
      px(ctx, -3, -9, 6, 8, '#fde047');
      px(ctx, -2, -8, 4, 5, '#fffbeb');
      break;
    }
    case 'wood_bundle': {
      px(ctx, -8, -4, 16, 7, '#3b2416');
      px(ctx, -7, -3, 14, 3, '#78350f');
      px(ctx, -6, -6, 12, 3, '#92400e');
      px(ctx, -1, -6, 2, 9, '#fef3c7');
      break;
    }
    case 'tea_set': {
      px(ctx, -9, -3, 18, 6, '#3b2416');
      px(ctx, -8, -2, 16, 4, '#a16207');
      px(ctx, -4, -7, 6, 5, '#334155'); // teapot
      px(ctx, 3, -5, 4, 3, '#f8fafc'); // teacup
      const steam = (time * 8) % 8;
      ctx.fillStyle = 'rgba(255,255,255,0.45)';
      ctx.fillRect(4, -7 - steam, 1, 2);
      break;
    }
    case 'training_stick': {
      px(ctx, -10, -2, 20, 4, '#451a03');
      px(ctx, -9, -1, 18, 2, '#d97706');
      px(ctx, -5, -2, 3, 4, '#fef3c7');
      break;
    }
    case 'capsule_ship': {
      ctx.fillStyle = 'rgba(0,0,0,0.38)';
      ctx.beginPath();
      ctx.ellipse(0, 12, 38, 12, 0, 0, Math.PI * 2);
      ctx.fill();
      ctx.fillStyle = '#0f172a';
      ctx.beginPath();
      ctx.arc(0, -16, 32, 0, Math.PI * 2);
      ctx.fill();
      ctx.fillStyle = '#f8fafc';
      ctx.beginPath();
      ctx.arc(0, -17, 29, 0, Math.PI * 2);
      ctx.fill();
      ctx.fillStyle = '#cbd5e1';
      ctx.beginPath();
      ctx.arc(0, -10, 27, 0, Math.PI);
      ctx.fill();
      px(ctx, -18, -32, 36, 4, '#2563eb');
      // Dome window
      ctx.fillStyle = '#0ea5e9';
      ctx.beginPath();
      ctx.ellipse(0, -26, 12, 6, 0, 0, Math.PI * 2);
      ctx.fill();
      ctx.fillStyle = '#bae6fd';
      ctx.fillRect(-6, -29, 6, 2);
      // Capsule Corp legs
      px(ctx, -28, 2, 10, 10, '#475569');
      px(ctx, 18, 2, 10, 10, '#475569');
      px(ctx, -5, 4, 10, 10, '#475569');
      if (prop.open) {
        px(ctx, -8, -10, 16, 14, '#1e293b');
        px(ctx, -6, -8, 12, 12, '#fef08a');
      }
      break;
    }
    case 'frieza_ship': {
      ctx.fillStyle = 'rgba(0,0,0,0.42)';
      ctx.beginPath();
      ctx.ellipse(0, 16, 52, 14, 0, 0, Math.PI * 2);
      ctx.fill();
      ctx.fillStyle = '#0f172a';
      ctx.beginPath();
      ctx.ellipse(0, -8, 48, 24, 0, 0, Math.PI * 2);
      ctx.fill();
      ctx.fillStyle = '#e2e8f0';
      ctx.beginPath();
      ctx.ellipse(0, -10, 44, 21, 0, 0, Math.PI * 2);
      ctx.fill();
      ctx.fillStyle = '#7e22ce';
      ctx.beginPath();
      ctx.arc(0, -14, 14, 0, Math.PI * 2);
      ctx.fill();
      px(ctx, -40, 2, 10, 12, '#64748b');
      px(ctx, 30, 2, 10, 12, '#64748b');
      px(ctx, -8, -6, 16, 8, '#a855f7');
      break;
    }
    case 'dragon_ball':
    case 'namek_dragon_ball': {
      const r = prop.kind === 'namek_dragon_ball' ? 9 : 6;
      const pulse = 0.25 + Math.sin(time * 6) * 0.15;
      const g = ctx.createRadialGradient(0, -r, 1, 0, -r, r * 2.4);
      g.addColorStop(0, `rgba(253, 224, 71, ${pulse + 0.35})`);
      g.addColorStop(1, 'rgba(249, 115, 22, 0)');
      ctx.fillStyle = g;
      ctx.beginPath();
      ctx.arc(0, -r, r * 2.4, 0, Math.PI * 2);
      ctx.fill();
      ctx.fillStyle = '#b45309';
      ctx.beginPath();
      ctx.arc(0, -r, r + 1, 0, Math.PI * 2);
      ctx.fill();
      ctx.fillStyle = '#f59e0b';
      ctx.beginPath();
      ctx.arc(0, -r, r, 0, Math.PI * 2);
      ctx.fill();
      ctx.fillStyle = '#fef08a';
      ctx.fillRect(-r * 0.45, -r * 1.45, 3, 2);
      ctx.fillStyle = '#dc2626';
      ctx.fillRect(-2, -r - 1, 2, 2);
      ctx.fillRect(1, -r - 3, 2, 2);
      break;
    }
    case 'porunga':
    case 'shenron': {
      const isP = prop.kind === 'porunga';
      const bob = Math.sin(time * 3) * 4;
      ctx.fillStyle = isP ? 'rgba(34,197,94,0.28)' : 'rgba(250,204,21,0.24)';
      ctx.beginPath();
      ctx.arc(0, -28 + bob, 44, 0, Math.PI * 2);
      ctx.fill();
      // Coiling green dragon torso
      ctx.fillStyle = '#14532d';
      ctx.beginPath();
      ctx.ellipse(0, -18 + bob, 22, 30, 0, 0, Math.PI * 2);
      ctx.fill();
      ctx.fillStyle = isP ? '#22c55e' : '#16a34a';
      ctx.beginPath();
      ctx.ellipse(0, -22 + bob, 18, 25, 0, 0, Math.PI * 2);
      ctx.fill();
      // Horns & glowing red eyes
      px(ctx, -18, -56 + bob, 6, 14, '#fef08a');
      px(ctx, 12, -56 + bob, 6, 14, '#fef08a');
      px(ctx, -9, -40 + bob, 5, 3, '#ef4444');
      px(ctx, 4, -40 + bob, 5, 3, '#ef4444');
      break;
    }
    case 'genkidama': {
      const pulse = 1 + Math.sin(time * 8) * 0.08;
      const g = ctx.createRadialGradient(0, -56, 4, 0, -56, 44 * pulse);
      g.addColorStop(0, '#f0f9ff');
      g.addColorStop(0.5, '#38bdf8');
      g.addColorStop(1, 'rgba(14, 165, 233, 0)');
      ctx.fillStyle = g;
      ctx.beginPath();
      ctx.arc(0, -56, 44 * pulse, 0, Math.PI * 2);
      ctx.fill();
      ctx.fillStyle = '#e0f2fe';
      ctx.beginPath();
      ctx.arc(0, -56, 20 * pulse, 0, Math.PI * 2);
      ctx.fill();
      break;
    }
    case 'death_beam': {
      ctx.strokeStyle = '#d946ef';
      ctx.lineWidth = 4;
      ctx.beginPath();
      ctx.moveTo(-48, -10);
      ctx.lineTo(48, -10);
      ctx.stroke();
      ctx.strokeStyle = '#fdf4ff';
      ctx.lineWidth = 1.6;
      ctx.beginPath();
      ctx.moveTo(-48, -10);
      ctx.lineTo(48, -10);
      ctx.stroke();
      break;
    }
    case 'scouter_crack': {
      px(ctx, -6, -6, 12, 8, '#1e293b');
      px(ctx, -4, -4, 8, 5, '#4ade80');
      px(ctx, -2, -5, 1, 7, '#0f172a');
      px(ctx, 0, -3, 3, 1, '#0f172a');
      break;
    }
    case 'gravity_ring': {
      ctx.strokeStyle = 'rgba(248, 113, 113, 0.72)';
      ctx.lineWidth = 3;
      ctx.beginPath();
      ctx.ellipse(0, 0, 26 + Math.sin(time * 8) * 3, 11, 0, 0, Math.PI * 2);
      ctx.stroke();
      break;
    }
    case 'memorial_stone': {
      ctx.fillStyle = 'rgba(0,0,0,0.34)';
      ctx.beginPath();
      ctx.ellipse(0, 5, 14, 5, 0, 0, Math.PI * 2);
      ctx.fill();
      px(ctx, -9, -18, 18, 22, '#334155');
      px(ctx, -7, -16, 14, 18, '#64748b');
      px(ctx, -5, -12, 10, 10, '#94a3b8');
      px(ctx, -2, -10, 4, 2, '#f59e0b');
      px(ctx, -1, -7, 2, 4, '#f59e0b');
      // Small flower tribute
      px(ctx, 9, -2, 4, 4, '#fef08a');
      px(ctx, -11, -1, 4, 4, '#f472b6');
      break;
    }
    case 'bubbles_rock': {
      px(ctx, -10, -8, 20, 12, '#334155');
      px(ctx, -8, -10, 16, 10, '#64748b');
      break;
    }
    case 'healing_pod': {
      px(ctx, -10, -24, 20, 28, '#1e293b');
      px(ctx, -8, -22, 16, 22, '#38bdf8');
      ctx.fillStyle = 'rgba(224,242,254,0.6)';
      ctx.fillRect(-5, -18 + Math.sin(time * 4) * 3, 3, 3);
      ctx.fillRect(2, -12 - Math.cos(time * 5) * 3, 2, 2);
      px(ctx, -11, -26, 22, 4, '#e2e8f0');
      px(ctx, -11, 2, 22, 5, '#e2e8f0');
      break;
    }
    case 'namek_hut': {
      ctx.fillStyle = 'rgba(0,0,0,0.34)';
      ctx.beginPath();
      ctx.ellipse(0, 6, 26, 8, 0, 0, Math.PI * 2);
      ctx.fill();
      ctx.fillStyle = '#0f172a';
      ctx.beginPath();
      ctx.arc(0, -8, 22, Math.PI, 0);
      ctx.fill();
      ctx.fillStyle = '#fef3c7';
      ctx.beginPath();
      ctx.arc(0, -7, 20, Math.PI, 0);
      ctx.fill();
      px(ctx, -20, -8, 40, 12, '#fde68a');
      px(ctx, -6, -4, 12, 8, '#334155');
      px(ctx, -2, -29, 4, 8, '#f59e0b');
      break;
    }
    case 'liam_jacket': {
      px(ctx, -8, -6, 16, 11, '#0f172a');
      px(ctx, -7, -5, 14, 9, '#1b3a6a');
      px(ctx, -2, -5, 4, 9, '#dc2626');
      px(ctx, -5, -3, 2, 3, '#f59e0b');
      break;
    }
    case 'capsule_car': {
      // Ground shadow
      ctx.fillStyle = 'rgba(0,0,0,0.38)';
      ctx.beginPath();
      ctx.ellipse(0, 10, 28, 8, 0, 0, Math.PI * 2);
      ctx.fill();
      // Sleek teal-white Capsule Corp hover-car tilted slightly from rock damage
      ctx.save();
      ctx.rotate(-0.08);
      px(ctx, -25, -4, 50, 12, '#0f172a');
      px(ctx, -24, -3, 48, 10, '#0ea5e9');
      px(ctx, -22, 1, 44, 5, '#e0f2fe');
      // Canopy windshield
      ctx.fillStyle = '#0f172a';
      ctx.beginPath();
      ctx.ellipse(-2, -6, 15, 9, 0, Math.PI, 0);
      ctx.fill();
      ctx.fillStyle = '#7dd3fc';
      ctx.beginPath();
      ctx.ellipse(-2, -6, 13, 7, 0, Math.PI, 0);
      ctx.fill();
      // Wheels / hover pods
      px(ctx, -20, 6, 10, 5, '#1e293b');
      px(ctx, 10, 6, 10, 5, '#1e293b');
      // Capsule logo dot + headlight
      px(ctx, -3, 1, 6, 4, '#ffffff');
      px(ctx, 21, -2, 4, 4, '#fef08a');
      // Dent & crack lines if broken
      if (prop.glow) {
        px(ctx, 6, -5, 8, 3, '#334155');
        for (let i = 0; i < 2; i++) {
          const p = (time * 0.65 + i * 0.5) % 1;
          ctx.fillStyle = `rgba(203, 213, 225, ${(1 - p) * 0.5})`;
          ctx.beginPath();
          ctx.arc(10 + Math.sin(time * 3 + i) * 4, -10 - p * 18, 4 + p * 5, 0, Math.PI * 2);
          ctx.fill();
        }
      }
      ctx.restore();
      break;
    }
    case 'road_boulder': {
      ctx.fillStyle = 'rgba(0,0,0,0.4)';
      ctx.beginPath();
      ctx.ellipse(0, 8, 17, 7, 0, 0, Math.PI * 2);
      ctx.fill();
      ctx.fillStyle = '#1e293b';
      ctx.beginPath();
      ctx.moveTo(-16, 6);
      ctx.lineTo(-14, -10);
      ctx.lineTo(-2, -16);
      ctx.lineTo(13, -11);
      ctx.lineTo(17, 5);
      ctx.lineTo(4, 10);
      ctx.closePath();
      ctx.fill();
      ctx.fillStyle = '#64748b';
      ctx.beginPath();
      ctx.moveTo(-14, 4);
      ctx.lineTo(-12, -9);
      ctx.lineTo(-2, -14);
      ctx.lineTo(11, -9);
      ctx.lineTo(14, 3);
      ctx.lineTo(3, 8);
      ctx.closePath();
      ctx.fill();
      // Highlights & fracture lines
      px(ctx, -8, -9, 9, 4, '#94a3b8');
      px(ctx, -3, -2, 7, 2, '#475569');
      px(ctx, 2, 1, 2, 5, '#334155');
      break;
    }
    case 'future_pod': {
      ctx.fillStyle = 'rgba(0,0,0,0.4)';
      ctx.beginPath();
      ctx.ellipse(0, 12, 22, 8, 0, 0, Math.PI * 2);
      ctx.fill();
      px(ctx, -16, 4, 32, 8, '#334155');
      px(ctx, -14, -10, 28, 16, '#94a3b8');
      ctx.fillStyle = '#38bdf8';
      ctx.beginPath();
      ctx.ellipse(0, -10, 13, 12, 0, Math.PI, 0);
      ctx.fill();
      px(ctx, -6, -18, 12, 4, '#f8fafc');
      if (prop.glow) {
        ctx.fillStyle = 'rgba(56,189,248,0.35)';
        ctx.beginPath();
        ctx.arc(0, -4, 24 + Math.sin(time * 8) * 3, 0, Math.PI * 2);
        ctx.fill();
      }
      break;
    }
    case 'tempest_orb': {
      const r = 12 + Math.sin(time * 18) * 3;
      const g = ctx.createRadialGradient(0, -10, 2, 0, -10, r * 2);
      g.addColorStop(0, '#ffffff');
      g.addColorStop(0.45, '#6ee7b7');
      g.addColorStop(1, 'rgba(16,185,129,0)');
      ctx.fillStyle = g;
      ctx.beginPath();
      ctx.arc(0, -10, r * 2, 0, Math.PI * 2);
      ctx.fill();
      break;
    }
    case 'family_table': {
      px(ctx, -26, -6, 52, 16, '#0f172a');
      px(ctx, -24, -5, 48, 12, '#fef3c7');
      px(ctx, -20, -1, 40, 2, '#f59e0b');
      px(ctx, -14, -10, 8, 6, '#ef4444');
      px(ctx, 4, -9, 10, 5, '#38bdf8');
      px(ctx, -2, -8, 5, 4, '#facc15');
      break;
    }
    case 'flower_bouquet': {
      px(ctx, -3, -2, 6, 8, '#15803d');
      px(ctx, -6, -8, 4, 4, '#f43f5e');
      px(ctx, 2, -8, 4, 4, '#fbbf24');
      px(ctx, -2, -11, 4, 4, '#f8fafc');
      break;
    }
    case 'torn_gi': {
      px(ctx, -10, -3, 20, 8, '#1e3a8a');
      px(ctx, -8, -1, 14, 4, '#1d4ed8');
      px(ctx, 2, -2, 7, 3, '#dc2626');
      break;
    }
    case 'cell_ring_pillar': {
      px(ctx, -10, -34, 20, 42, '#0f172a');
      px(ctx, -8, -32, 16, 38, '#cbd5e1');
      px(ctx, -8, -32, 16, 5, '#94a3b8');
      px(ctx, -4, -20, 8, 2, '#64748b');
      break;
    }
  }

  ctx.restore();
}


export function drawEmoteBubble(
  ctx: CanvasRenderingContext2D,
  x: number,
  y: number,
  emote: string,
  time: number
) {
  const bob = Math.sin(time * 8) * 1.5;
  const cx = Math.round(x);
  const cy = Math.round(y - 44 + bob);

  ctx.save();
  ctx.fillStyle = 'rgba(255, 255, 255, 0.96)';
  ctx.strokeStyle = '#0f172a';
  ctx.lineWidth = 1.6;
  ctx.beginPath();
  ctx.roundRect(cx - 10, cy - 10, 20, 16, 5);
  ctx.fill();
  ctx.stroke();

  let sym = emote;
  let col = '#0f172a';
  if (emote === '!') col = '#dc2626';
  else if (emote === '?') col = '#2563eb';
  else if (emote === 'heart') { sym = '♥'; col = '#e11d48'; }
  else if (emote === 'music') { sym = '♪'; col = '#0284c7'; }
  else if (emote === 'anger') { sym = '✦'; col = '#ea580c'; }
  else if (emote === 'dots') { sym = '…'; col = '#475569'; }
  else if (emote === 'spark') { sym = '⚡'; col = '#d97706'; }
  else if (emote === 'sweat') { sym = '💧'; col = '#0ea5e9'; }

  ctx.font = 'bold 10px sans-serif';
  ctx.textAlign = 'center';
  ctx.textBaseline = 'middle';
  ctx.fillStyle = col;
  ctx.fillText(sym, cx, cy - 1.5);
  ctx.restore();
}

function drawGreatApe(
  ctx: CanvasRenderingContext2D,
  x: number,
  y: number,
  dir: Direction,
  walkPhase: number,
  hurtFlash: boolean,
  time: number
) {
  const bob = Math.abs(Math.sin(walkPhase * Math.PI * 2)) * 3;
  ctx.save();
  ctx.translate(Math.round(x), Math.round(y));

  // Shadow
  ctx.fillStyle = 'rgba(0,0,0,0.45)';
  ctx.beginPath();
  ctx.ellipse(0, 14, 34, 12, 0, 0, Math.PI * 2);
  ctx.fill();

  // Primal crimson moon aura
  const pulse = 1 + Math.sin(time * 8) * 0.08;
  ctx.fillStyle = 'rgba(220, 38, 38, 0.18)';
  ctx.beginPath();
  ctx.ellipse(0, -24, 42 * pulse, 46 * pulse, 0, 0, Math.PI * 2);
  ctx.fill();

  ctx.translate(0, -bob);

  // Legs
  px(ctx, -22, -10, 16, 24, '#1c1917');
  px(ctx, -20, -8, 12, 20, '#451a03');
  px(ctx, 6, -10, 16, 24, '#1c1917');
  px(ctx, 8, -8, 12, 20, '#451a03');

  // Huge torso + armor
  px(ctx, -28, -44, 56, 38, '#1c1917');
  px(ctx, -26, -42, 52, 34, '#5c240a');
  px(ctx, -22, -40, 44, 24, '#e2e8f0'); // chest armor
  px(ctx, -20, -38, 40, 6, '#f59e0b');
  px(ctx, -18, -32, 36, 12, '#1e3a8a');

  // Shoulder pauldrons
  px(ctx, -36, -46, 14, 14, '#1c1917');
  px(ctx, -34, -44, 10, 10, '#f8fafc');
  px(ctx, 22, -46, 14, 14, '#1c1917');
  px(ctx, 24, -44, 10, 10, '#f8fafc');

  // Massive arms
  px(ctx, -38, -32, 13, 30, '#1c1917');
  px(ctx, -36, -30, 9, 26, '#451a03');
  px(ctx, 25, -32, 13, 30, '#1c1917');
  px(ctx, 27, -30, 9, 26, '#451a03');

  // Giant ape head
  px(ctx, -18, -68, 36, 28, '#1c1917');
  px(ctx, -16, -66, 32, 24, '#5c240a');
  px(ctx, -12, -55, 24, 12, '#7c2d12'); // snout
  if (dir !== 'up') {
    px(ctx, -10, -61, 6, 4, '#ef4444'); // glowing red eyes
    px(ctx, 4, -61, 6, 4, '#ef4444');
    px(ctx, -8, -48, 16, 4, '#fef2f2'); // fangs
    px(ctx, -4, -48, 8, 2, '#991b1b');
  }

  // Tail behind
  px(ctx, 18, -14, 18, 6, '#451a03');

  if (hurtFlash) {
    ctx.fillStyle = 'rgba(255,255,255,0.65)';
    ctx.fillRect(-38, -68, 76, 82);
  }
  ctx.restore();
}

export function drawEnemySprite(
  ctx: CanvasRenderingContext2D,
  sprite: string,
  x: number,
  y: number,
  dir: Direction,
  walkPhase: number,
  hurtFlash: boolean,
  time: number
) {
  if (sprite in CHAR_PALETTES) {
    drawCharacterSprite(ctx, sprite as CharacterId, x, y, dir, walkPhase, { hurtFlash, time });
    return;
  }

  ctx.save();
  ctx.translate(Math.round(x), Math.round(y));
  const bob = Math.abs(Math.sin(walkPhase * Math.PI * 2)) * 2;

  ctx.fillStyle = 'rgba(0,0,0,0.32)';
  ctx.beginPath();
  ctx.ellipse(0, 6, 11, 4, 0, 0, Math.PI * 2);
  ctx.fill();

  ctx.translate(0, -bob);

  if (sprite === 'dummy') {
    px(ctx, -2, -2, 4, 10, '#57331a');
    px(ctx, -6, -18, 12, 18, '#7c4a21');
    px(ctx, -5, -17, 10, 16, '#b47439');
    px(ctx, -12, -13, 24, 4, '#7c4a21');
    px(ctx, -5, -26, 10, 9, '#d6a066');
    px(ctx, -4, -13, 8, 2, '#dc2626'); // target band
  } else if (sprite === 'wolf') {
    px(ctx, -11, -12, 22, 12, '#1e293b');
    px(ctx, -9, -10, 18, 8, '#64748b');
    px(ctx, -9, -10, 14, 4, '#94a3b8');
    const hx = dir === 'left' ? -13 : 5;
    px(ctx, hx, -16, 10, 9, '#475569');
    px(ctx, hx + 2, -19, 3, 4, '#64748b');
    px(ctx, hx + 6, -19, 3, 4, '#64748b');
    px(ctx, hx + (dir === 'left' ? 2 : 6), -13, 2, 2, '#ef4444');
    px(ctx, -8, -1, 4, 6, '#334155');
    px(ctx, 4, -1, 4, 6, '#334155');
  } else if (sprite === 'crater_charger') {
    px(ctx, -15, -18, 30, 18, '#1c1917');
    px(ctx, -13, -16, 26, 14, '#57534e');
    px(ctx, -11, -14, 22, 6, '#78716c');
    px(ctx, -17, -14, 6, 4, '#fef3c7'); // left horn
    px(ctx, 11, -14, 6, 4, '#fef3c7'); // right horn
    px(ctx, -6, -10, 3, 3, '#f97316');
    px(ctx, 3, -10, 3, 3, '#f97316');
    px(ctx, -10, 0, 6, 6, '#292524');
    px(ctx, 4, 0, 6, 6, '#292524');
  } else if (sprite === 'saibaman') {
    px(ctx, -7, -14, 14, 14, '#052e16');
    px(ctx, -6, -13, 12, 12, '#4d7c0f');
    px(ctx, -4, -11, 8, 8, '#84cc16');
    px(ctx, -6, -24, 12, 12, '#052e16');
    px(ctx, -5, -23, 10, 10, '#65a30d');
    px(ctx, -4, -19, 3, 3, '#dc2626');
    px(ctx, 1, -19, 3, 3, '#dc2626');
    px(ctx, -3, -15, 6, 1, '#052e16');
    px(ctx, -5, 0, 4, 5, '#365314');
    px(ctx, 1, 0, 4, 5, '#365314');
  } else {
    // bandit_brawler / bandit_blaster
    const col = sprite === 'bandit_blaster' ? '#0369a1' : '#991b1b';
    px(ctx, -7, -15, 14, 13, '#0f172a');
    px(ctx, -6, -14, 12, 11, col);
    px(ctx, -6, -25, 12, 11, '#0f172a');
    px(ctx, -5, -24, 10, 9, '#e8b994');
    px(ctx, -6, -26, 12, 4, '#1c1917');
    px(ctx, -6, -22, 12, 2, col); // bandana
    px(ctx, -3, -19, 2, 2, '#0f172a');
    px(ctx, 2, -19, 2, 2, '#0f172a');
    px(ctx, -5, -2, 4, 7, '#1e293b');
    px(ctx, 1, -2, 4, 7, '#1e293b');
  }

  if (hurtFlash) {
    ctx.fillStyle = 'rgba(255,255,255,0.72)';
    ctx.fillRect(-15, -28, 30, 36);
  }
  ctx.restore();
}

export interface TileNeighbors {
  n?: TileType;
  s?: TileType;
  w?: TileType;
  e?: TileType;
}

function isGrassLike(t?: TileType): boolean {
  return t === 'grass' || t === 'grass_flower' || t === 'tall_grass' || t === 'tree' || t === 'fence' || t === 'rock';
}

function isWaterLike(t?: TileType): boolean {
  return t === 'water' || t === 'deep_water' || t === 'bridge';
}

export function drawTile(
  ctx: CanvasRenderingContext2D,
  tile: TileType,
  x: number,
  y: number,
  tx: number,
  ty: number,
  time: number,
  neighbors?: TileNeighbors
) {
  const hash = ((tx * 73856093) ^ (ty * 19349663) ^ ((tx + ty) * 83492791)) >>> 0;
  const s = 32;

  switch (tile) {
    case 'grass':
      tileBg(ctx, x, y, '#4e8c47');
      // subtle layered turf blades
      if (hash % 2 === 0) {
        const gx = 3 + (hash % 21);
        const gy = 4 + ((hash >> 4) % 21);
        px(ctx, x + gx, y + gy, 2, 4, '#63a858');
        px(ctx, x + gx + 3, y + gy + 1, 2, 3, '#3b7335');
      }
      if (hash % 5 === 0) {
        const gx2 = 5 + ((hash >> 7) % 19);
        const gy2 = 6 + ((hash >> 9) % 19);
        px(ctx, x + gx2, y + gy2, 3, 2, '#73b863');
      }
      if (hash % 11 === 0) {
        px(ctx, x + 12 + (hash % 8), y + 10 + (hash % 9), 2, 2, '#86c873');
      }
      break;
    case 'grass_flower': {
      tileBg(ctx, x, y, '#4e8c47');
      const ox = (hash % 9) - 3;
      const oy = ((hash >> 3) % 9) - 3;
      const c1 = hash % 3 === 0 ? '#fef08a' : hash % 3 === 1 ? '#fda4af' : '#e0f2fe';
      const c2 = hash % 2 === 0 ? '#bae6fd' : '#fde68a';
      px(ctx, x + 8 + ox, y + 9 + oy, 3, 3, c1);
      px(ctx, x + 9 + ox, y + 10 + oy, 1, 1, '#f59e0b');
      px(ctx, x + 19 - ox, y + 18 + oy, 2, 2, c2);
      px(ctx, x + 6, y + 22, 2, 3, '#3a6f33');
      px(ctx, x + 23, y + 9, 2, 3, '#63a858');
      break;
    }
    case 'tall_grass':
      tileBg(ctx, x, y, '#3f7a38');
      for (let i = 0; i < 4; i++) {
        const sway = Math.sin(time * 2.4 + tx * 0.7 + i) * 1.4;
        px(ctx, x + 3 + i * 7 + sway, y + 6, 3, 19, i % 2 === 0 ? '#65a852' : '#2e5e29');
        px(ctx, x + 4 + i * 7 + sway, y + 5, 2, 4, '#84cc6a');
      }
      break;
    case 'dirt': {
      tileBg(ctx, x, y, '#c59e68');
      // Soft speckled sandy grain
      px(ctx, x + ((hash >> 2) % 24) + 3, y + ((hash >> 5) % 24) + 3, 4, 2, '#b08854');
      if (hash % 3 === 0) px(ctx, x + ((hash >> 3) % 20) + 6, y + ((hash >> 6) % 20) + 6, 3, 2, '#d8b682');
      if (hash % 7 === 0) px(ctx, x + 14, y + 18, 2, 2, '#9a7345');
      // Organic auto-tiled grass overhangs along dirt edges
      if (neighbors) {
        if (isGrassLike(neighbors.n)) {
          px(ctx, x, y, s, 4, '#4e8c47');
          px(ctx, x + 3, y + 4, 8, 2, '#4e8c47');
          px(ctx, x + 17, y + 4, 10, 2, '#4e8c47');
          px(ctx, x, y + 4, s, 1, 'rgba(60,40,18,0.28)');
        }
        if (isGrassLike(neighbors.s)) {
          px(ctx, x, y + s - 4, s, 4, '#4e8c47');
          px(ctx, x + 6, y + s - 6, 7, 2, '#4e8c47');
          px(ctx, x + 20, y + s - 6, 6, 2, '#4e8c47');
        }
        if (isGrassLike(neighbors.w)) {
          px(ctx, x, y, 4, s, '#4e8c47');
          px(ctx, x + 4, y + 8, 2, 7, '#4e8c47');
          px(ctx, x + 4, y + 21, 2, 5, '#4e8c47');
        }
        if (isGrassLike(neighbors.e)) {
          px(ctx, x + s - 4, y, 4, s, '#4e8c47');
          px(ctx, x + s - 6, y + 5, 2, 8, '#4e8c47');
          px(ctx, x + s - 6, y + 19, 2, 7, '#4e8c47');
        }
      }
      break;
    }
    case 'sand':
      tileBg(ctx, x, y, '#d8be85');
      if (hash % 3 === 0) px(ctx, x + 6, y + 14, 12, 2, '#c7aa6c');
      break;
    case 'stone_floor':
      tileBg(ctx, x, y, '#64748b');
      px(ctx, x + 1, y + 1, s - 2, s - 2, '#94a3b8');
      px(ctx, x + 2, y + 2, s - 4, 4, '#cbd5e1');
      px(ctx, x + 2, y + s - 4, s - 4, 2, '#7b8794');
      break;
    case 'wood_floor':
      tileBg(ctx, x, y, '#8c5a32');
      px(ctx, x, y + 10, s, 1, '#593518');
      px(ctx, x, y + 21, s, 1, '#593518');
      px(ctx, x + 2, y + 2, 12, 2, '#a36b3e');
      break;
    case 'tatami':
      tileBg(ctx, x, y, '#c2b274');
      px(ctx, x, y, s, 2, '#4f6d43');
      px(ctx, x, y + s - 2, s, 2, '#4f6d43');
      break;
    case 'water':
    case 'deep_water': {
      const deep = tile === 'deep_water';
      tileBg(ctx, x, y, deep ? '#1e40af' : '#2563eb');
      const waveOff = (Math.sin(time * 2.2 + tx * 0.9 + ty * 0.6) * 3.5) | 0;
      px(ctx, x + 4 + waveOff, y + 10, 12, 2, deep ? '#3b82f6' : '#60a5fa');
      px(ctx, x + 14 - waveOff, y + 22, 10, 2, deep ? '#60a5fa' : '#93c5fd');
      // Subtle lily pad on random water tile
      if (!deep && hash % 7 === 0) {
        ctx.fillStyle = '#2f855a';
        ctx.beginPath();
        ctx.arc(x + 15, y + 16, 6, 0.25, Math.PI * 1.9);
        ctx.lineTo(x + 15, y + 16);
        ctx.fill();
      }
      // Organic shoreline bank + white foam edge
      if (neighbors) {
        if (!isWaterLike(neighbors.n)) {
          px(ctx, x, y, s, 5, '#4c3a26');
          px(ctx, x, y + 5, s, 2, '#bfdbfe');
        }
        if (!isWaterLike(neighbors.s)) {
          px(ctx, x, y + s - 4, s, 4, '#5e472f');
          px(ctx, x, y + s - 6, s, 2, '#93c5fd');
        }
        if (!isWaterLike(neighbors.w)) {
          px(ctx, x, y, 4, s, '#543f2a');
          px(ctx, x + 4, y, 2, s, '#bfdbfe');
        }
        if (!isWaterLike(neighbors.e)) {
          px(ctx, x + s - 4, y, 4, s, '#543f2a');
          px(ctx, x + s - 6, y, 2, s, '#93c5fd');
        }
      }
      break;
    }
    case 'bridge':
      px(ctx, x, y, s, s, '#2563eb');
      px(ctx, x, y + 2, s, s - 4, '#8b572d');
      for (let i = 0; i < 4; i++) px(ctx, x + i * 8, y + 2, 1, s - 4, '#4e2d13');
      px(ctx, x, y + 1, s, 4, '#c08750');
      px(ctx, x, y + s - 5, s, 4, '#c08750');
      px(ctx, x, y + 5, s, 1, '#523015');
      px(ctx, x, y + s - 6, s, 1, '#523015');
      break;
    case 'cliff':
      px(ctx, x, y, s, s, '#5c4632');
      px(ctx, x, y, s, 9, '#856649');
      px(ctx, x + 2, y + 11, 12, 18, '#473626');
      px(ctx, x + 16, y + 12, 14, 17, '#3d2e20');
      px(ctx, x + 4, y + 13, 8, 3, '#6e523a');
      break;
    case 'canyon_ground':
      px(ctx, x, y, s, s, hash % 5 === 0 ? '#a16d46' : '#ad774f');
      if (hash % 3 === 0) px(ctx, x + 6, y + 10, 8, 3, '#8f5e39');
      if (hash % 5 === 0) px(ctx, x + 18, y + 20, 5, 2, '#c89167');
      break;
    case 'canyon_wall':
      px(ctx, x, y, s, s, '#54331d');
      px(ctx, x, y, s, 9, '#825230');
      px(ctx, x + 2, y + 11, 12, 18, '#3e2413');
      px(ctx, x + 16, y + 13, 14, 16, '#4a2c18');
      break;
    case 'crater':
      px(ctx, x, y, s, s, '#7c4e32');
      ctx.fillStyle = '#472a18';
      ctx.beginPath();
      ctx.ellipse(x + 16, y + 16, 15, 13, 0, 0, Math.PI * 2);
      ctx.fill();
      ctx.fillStyle = '#2f1a0d';
      ctx.beginPath();
      ctx.ellipse(x + 16, y + 17, 9, 7, 0, 0, Math.PI * 2);
      ctx.fill();
      break;
    case 'tree':
      px(ctx, x, y, s, s, '#488442');
      px(ctx, x + 11, y + 19, 10, 12, '#4c2f1a');
      px(ctx, x + 12, y + 19, 6, 10, '#6e4526');
      ctx.fillStyle = 'rgba(0,0,0,0.22)';
      ctx.beginPath();
      ctx.ellipse(x + 16, y + 29, 13, 4, 0, 0, Math.PI * 2);
      ctx.fill();
      ctx.fillStyle = '#143828';
      ctx.beginPath();
      ctx.arc(x + 16, y + 14, 15, 0, Math.PI * 2);
      ctx.fill();
      ctx.fillStyle = '#225941';
      ctx.beginPath();
      ctx.arc(x + 14, y + 11, 12, 0, Math.PI * 2);
      ctx.fill();
      ctx.fillStyle = '#38855c';
      ctx.beginPath();
      ctx.arc(x + 12, y + 8, 8, 0, Math.PI * 2);
      ctx.fill();
      px(ctx, x + 9, y + 5, 5, 3, '#63b57d');
      break;
    case 'bamboo':
      px(ctx, x, y, s, s, '#3b7335');
      px(ctx, x + 5, y, 6, s, '#1b4723');
      px(ctx, x + 6, y, 4, s, '#4ca153');
      px(ctx, x + 6, y + 10, 4, 2, '#1b4723');
      px(ctx, x + 20, y, 6, s, '#1b4723');
      px(ctx, x + 21, y, 4, s, '#52ad59');
      px(ctx, x + 21, y + 20, 4, 2, '#1b4723');
      px(ctx, x + 12, y + 8, 7, 3, '#72c968');
      break;
    case 'rock':
      px(ctx, x, y, s, s, '#4e8c47');
      ctx.fillStyle = 'rgba(0,0,0,0.22)';
      ctx.beginPath();
      ctx.ellipse(x + 16, y + 26, 12, 4, 0, 0, Math.PI * 2);
      ctx.fill();
      px(ctx, x + 4, y + 10, 24, 17, '#334155');
      px(ctx, x + 6, y + 8, 20, 14, '#64748b');
      px(ctx, x + 8, y + 9, 12, 5, '#94a3b8');
      px(ctx, x + 9, y + 10, 5, 2, '#cbd5e1');
      break;
    case 'wall_wood':
      px(ctx, x, y, s, s, '#543219');
      px(ctx, x + 2, y + 2, s - 4, s - 6, '#f2e5cb');
      px(ctx, x + 15, y, 2, s, '#5c3a21');
      px(ctx, x, y + 15, s, 2, '#5c3a21');
      px(ctx, x, y + s - 4, s, 4, '#6e4526');
      break;
    case 'wall_stone':
      px(ctx, x, y, s, s, '#475569');
      px(ctx, x + 1, y + 1, 14, 14, '#64748b');
      px(ctx, x + 17, y + 1, 14, 14, '#64748b');
      px(ctx, x + 1, y + 17, 30, 14, '#5a6678');
      break;
    case 'roof_red':
      px(ctx, x, y, s, s, '#7f1d1d');
      px(ctx, x, y + 3, s, 6, '#b91c1c');
      px(ctx, x, y + 14, s, 6, '#c82323');
      px(ctx, x, y + 26, s, 6, '#450a0a');
      px(ctx, x, y + 5, s, 2, '#ef4444');
      break;
    case 'roof_blue':
      px(ctx, x, y, s, s, '#1e3a8a');
      px(ctx, x, y + 4, s, 6, '#2563eb');
      px(ctx, x, y + 16, s, 6, '#3b82f6');
      px(ctx, x, y + 28, s, 4, '#0f172a');
      break;
    case 'arena_floor':
      px(ctx, x, y, s, s, '#cbbda8');
      px(ctx, x + 1, y + 1, s - 2, s - 2, '#e8dfd1');
      px(ctx, x + 2, y + 2, s - 4, 2, '#f5efe6');
      break;
    case 'arena_edge':
      px(ctx, x, y, s, s, '#92400e');
      px(ctx, x + 2, y + 2, s - 4, s - 4, '#d97706');
      px(ctx, x + 2, y + 2, s - 4, 3, '#fbbf24');
      break;
    case 'arena_crowd': {
      px(ctx, x, y, s, s, '#334155');
      const bob = Math.sin(time * 5 + tx * 2 + ty) * 1.5;
      const c1 = hash % 2 === 0 ? '#ef4444' : '#3b82f6';
      const c2 = hash % 3 === 0 ? '#f59e0b' : '#10b981';
      px(ctx, x + 4, y + 12 + bob, 10, 14, c1);
      px(ctx, x + 6, y + 6 + bob, 6, 6, '#f4c7a1');
      px(ctx, x + 18, y + 14 - bob, 10, 14, c2);
      px(ctx, x + 20, y + 8 - bob, 6, 6, '#f4c7a1');
      break;
    }
    case 'shrine': {
      px(ctx, x, y, s, s, '#4e8c47');
      px(ctx, x + 3, y + 3, 26, 26, '#334155');
      px(ctx, x + 5, y + 5, 22, 22, '#475569');
      const glow = 0.55 + Math.sin(time * 4) * 0.25;
      ctx.fillStyle = `rgba(56, 189, 248, ${glow})`;
      ctx.beginPath();
      ctx.arc(x + 16, y + 16, 9, 0, Math.PI * 2);
      ctx.fill();
      px(ctx, x + 14, y + 14, 4, 4, '#e0f2fe');
      break;
    }
    case 'fence':
      px(ctx, x, y, s, s, '#4e8c47');
      px(ctx, x, y + 10, s, 4, '#8b572d');
      px(ctx, x, y + 20, s, 4, '#734520');
      px(ctx, x + 4, y + 6, 4, 22, '#5c3415');
      px(ctx, x + 24, y + 6, 4, 22, '#5c3415');
      px(ctx, x + 5, y + 6, 2, 22, '#a36b3e');
      break;
    case 'lamp':
      px(ctx, x, y, s, s, '#9aa5b1');
      px(ctx, x + 13, y + 10, 6, 20, '#334155');
      px(ctx, x + 10, y + 4, 12, 8, '#fef08a');
      ctx.fillStyle = 'rgba(254, 240, 138, 0.22)';
      ctx.beginPath();
      ctx.arc(x + 16, y + 8, 16, 0, Math.PI * 2);
      ctx.fill();
      break;
    case 'lab_floor':
      px(ctx, x, y, s, s, '#cbd5e1');
      px(ctx, x + 1, y + 1, s - 2, s - 2, '#e2e8f0');
      break;
    case 'lab_wall':
      px(ctx, x, y, s, s, '#1e3a8a');
      px(ctx, x + 2, y + 4, s - 4, 14, '#38bdf8');
      px(ctx, x + 2, y + 20, s - 4, 10, '#f8fafc');
      break;
    case 'namek_grass':
      px(ctx, x, y, s, s, hash % 4 === 0 ? '#12948a' : '#18a89d');
      if (hash % 3 === 0) px(ctx, x + 5, y + 12, 3, 5, '#0d756d');
      if (hash % 5 === 0) px(ctx, x + 20, y + 8, 4, 4, '#5eead4');
      break;
    case 'namek_water': {
      px(ctx, x, y, s, s, '#0e7490');
      const wOff = Math.sin(time * 2.4 + tx * 0.7 + ty * 0.5) * 3;
      px(ctx, x + 3 + wOff, y + 9, 12, 2, '#67e8f9');
      px(ctx, x + 13 - wOff, y + 22, 11, 2, '#a5f3fc');
      break;
    }
    case 'namek_tree':
      px(ctx, x, y, s, s, '#15988f');
      px(ctx, x + 13, y + 14, 6, 16, '#854d0e');
      ctx.fillStyle = '#0f3f4a';
      ctx.beginPath();
      ctx.arc(x + 16, y + 10, 12, 0, Math.PI * 2);
      ctx.fill();
      ctx.fillStyle = '#06b6d4';
      ctx.beginPath();
      ctx.arc(x + 15, y + 9, 10, 0, Math.PI * 2);
      ctx.fill();
      px(ctx, x + 11, y + 4, 5, 3, '#67e8f9');
      break;
    case 'namek_rock':
      px(ctx, x, y, s, s, '#12948a');
      px(ctx, x + 4, y + 9, 24, 18, '#0f766e');
      px(ctx, x + 6, y + 7, 20, 14, '#14b8a6');
      px(ctx, x + 8, y + 8, 12, 5, '#5eead4');
      break;
    case 'namek_village_floor':
      px(ctx, x, y, s, s, '#d9f99d');
      px(ctx, x + 2, y + 2, s - 4, s - 4, '#a7f3d0');
      break;
    case 'namek_house':
      px(ctx, x, y, s, s, '#15988f');
      px(ctx, x + 2, y + 6, 28, 22, '#fef3c7');
      px(ctx, x + 4, y + 2, 24, 12, '#fde68a');
      px(ctx, x + 11, y + 16, 10, 12, '#334155');
      break;
    case 'frieza_floor':
      px(ctx, x, y, s, s, '#475569');
      px(ctx, x + 1, y + 1, s - 2, s - 2, '#64748b');
      if (hash % 4 === 0) px(ctx, x + 8, y + 8, 6, 6, '#334155');
      break;
    case 'frieza_wall':
      px(ctx, x, y, s, s, '#1e293b');
      px(ctx, x + 2, y + 2, s - 4, 10, '#7e22ce');
      px(ctx, x + 2, y + 16, s - 4, 12, '#334155');
      break;
    case 'kai_grass':
      px(ctx, x, y, s, s, hash % 3 === 0 ? '#16a34a' : '#22c55e');
      if (hash % 5 === 0) px(ctx, x + 12, y + 16, 4, 4, '#86efac');
      break;
    case 'kai_road':
      px(ctx, x, y, s, s, '#fde68a');
      px(ctx, x + 2, y + 2, s - 4, s - 4, '#fef3c7');
      break;
    case 'snake_way':
      px(ctx, x, y, s, s, '#e2e8f0');
      px(ctx, x + 2, y + 4, s - 4, 6, '#94a3b8');
      px(ctx, x + 2, y + 20, s - 4, 4, '#cbd5e1');
      break;
    case 'space_floor':
      px(ctx, x, y, s, s, '#1e293b');
      px(ctx, x + 1, y + 1, s - 2, s - 2, '#334155');
      px(ctx, x + 12, y + 12, 8, 8, '#0ea5e9');
      break;
    case 'space_wall':
      px(ctx, x, y, s, s, '#0f172a');
      px(ctx, x + 2, y + 4, s - 4, 12, '#475569');
      px(ctx, x + 2, y + 19, s - 4, 10, '#2563eb');
      break;
  }
}
