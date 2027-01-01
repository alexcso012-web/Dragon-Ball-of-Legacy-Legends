import type { CharacterId, Direction, TileType } from './types';
import {
  renderBuusFuryCharacter,
  renderDetailedEnemy,
  renderGreatApe,
  renderLiamBaby,
  renderLiamToddler,
  renderSwaddledBaby,
  type CharPalette,
} from './charRenderer';

type Palette = CharPalette;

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
    renderGreatApe(ctx, x, y, dir, walkPhase, opts?.hurtFlash ?? false, t);
    return;
  }
  if (id === 'liam_baby') {
    renderLiamBaby(ctx, x, y, dir, opts);
    return;
  }
  if (id === 'liam_toddler') {
    renderLiamToddler(ctx, x, y, dir, walkPhase, opts);
    return;
  }

  renderBuusFuryCharacter(ctx, id, pal, x, y, dir, walkPhase, opts);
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
          renderSwaddledBaby(ctx, 0, -8, time, { sleeping: true });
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
        renderSwaddledBaby(ctx, -1, -6, time, { sleeping: true });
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

export function drawEnemySprite(
  ctx: CanvasRenderingContext2D,
  sprite: string,
  x: number,
  y: number,
  dir: Direction,
  walkPhase: number,
  hurtFlash: boolean,
  time: number,
  extraOpts?: SpriteDrawOpts
) {
  if (sprite in CHAR_PALETTES) {
    drawCharacterSprite(ctx, sprite as CharacterId, x, y, dir, walkPhase, {
      ...extraOpts,
      hurtFlash,
      time,
    });
    return;
  }

  renderDetailedEnemy(ctx, sprite, x, y, dir, walkPhase, hurtFlash, time);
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
      // Soft beveled courtyard flagstones (no harsh blocky grid)
      tileBg(ctx, x, y, '#8f9cab');
      px(ctx, x + 1, y + 1, s - 2, s - 2, hash % 3 === 0 ? '#9aa7b6' : '#a3b0be');
      px(ctx, x + 2, y + 2, s - 4, 2, 'rgba(255,255,255,0.28)');
      px(ctx, x, y + s - 2, s, 2, 'rgba(51,65,85,0.24)');
      px(ctx, x + 15, y, 1, 16, 'rgba(51,65,85,0.16)');
      px(ctx, x, y + 16, s, 1, 'rgba(51,65,85,0.16)');
      if (hash % 7 === 0) px(ctx, x + 6, y + 9, 4, 2, 'rgba(71,85,105,0.18)');
      break;
    case 'wood_floor':
      // Warm staggered interior timber planks with soft grain
      tileBg(ctx, x, y, '#9b6738');
      px(ctx, x, y, s, 8, hash % 2 === 0 ? '#a87241' : '#9d6839');
      px(ctx, x, y + 8, s, 8, hash % 3 === 0 ? '#936034' : '#a16b3b');
      px(ctx, x, y + 16, s, 8, '#a6703f');
      px(ctx, x, y + 24, s, 8, '#956134');
      px(ctx, x, y + 7, s, 1, '#5e3819');
      px(ctx, x, y + 15, s, 1, '#5e3819');
      px(ctx, x, y + 23, s, 1, '#5e3819');
      px(ctx, x + ((hash % 3) * 10 + 6), y, 1, 8, '#6e4320');
      px(ctx, x + (((hash >> 2) % 3) * 10 + 3), y + 16, 1, 8, '#6e4320');
      px(ctx, x + 2, y + 1, 14, 1, 'rgba(255,235,205,0.18)');
      break;
    case 'tatami':
      tileBg(ctx, x, y, '#c9bb7c');
      for (let i = 3; i < s; i += 4) px(ctx, x, y + i, s, 1, 'rgba(130,115,65,0.18)');
      px(ctx, x, y, s, 2, '#3d5e35');
      px(ctx, x, y + s - 2, s, 2, '#3d5e35');
      px(ctx, x, y + 2, s, 1, '#6f8f5e');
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
    case 'tree': {
      // Multi-variant organic foliage with gentle sway and bark grooves
      const sway = Math.sin(time * 1.4 + tx * 0.9 + ty * 0.6) * 0.8;
      const shade1 = hash % 3 === 0 ? '#16422c' : hash % 3 === 1 ? '#1c4d2e' : '#143828';
      const shade2 = hash % 3 === 0 ? '#266b47' : hash % 3 === 1 ? '#2f7a44' : '#225941';
      const shade3 = hash % 3 === 0 ? '#409964' : hash % 3 === 1 ? '#4ea85c' : '#38855c';
      px(ctx, x, y, s, s, '#4e8c47');
      ctx.fillStyle = 'rgba(0,0,0,0.24)';
      ctx.beginPath();
      ctx.ellipse(x + 16, y + 29, 13, 4.5, 0, 0, Math.PI * 2);
      ctx.fill();
      px(ctx, x + 11, y + 18, 10, 13, '#4c2f1a');
      px(ctx, x + 13, y + 18, 4, 12, '#734a29');
      ctx.fillStyle = shade1;
      ctx.beginPath();
      ctx.arc(x + 16 + sway, y + 13, 14.5, 0, Math.PI * 2);
      ctx.fill();
      ctx.fillStyle = shade2;
      ctx.beginPath();
      ctx.arc(x + 11 + sway, y + 11, 9.5, 0, Math.PI * 2);
      ctx.arc(x + 20 + sway, y + 12, 8.5, 0, Math.PI * 2);
      ctx.fill();
      ctx.fillStyle = shade3;
      ctx.beginPath();
      ctx.arc(x + 13 + sway, y + 7, 7.5, 0, Math.PI * 2);
      ctx.fill();
      px(ctx, x + 10 + sway, y + 4, 5, 3, '#72c987');
      if (hash % 5 === 0) px(ctx, x + 20 + sway, y + 13, 2, 2, '#f97316'); // subtle fruit/blossom
      break;
    }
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
      // Traditional Monte Paozu timber-framed cream plaster wall with dado rail & plinth
      px(ctx, x, y, s, s, '#f3e7cf');
      px(ctx, x, y, s, 3, '#4a2b14');
      px(ctx, x, y + 18, s, 2, '#6b3e1b');
      px(ctx, x, y + 20, s, 8, '#8a552a');
      px(ctx, x, y + 28, s, 4, '#475569'); // stone foundation plinth
      px(ctx, x, y, 3, s - 4, '#543219');
      px(ctx, x + s - 3, y, 3, s - 4, '#543219');
      px(ctx, x + 3, y + 3, s - 6, 3, 'rgba(0,0,0,0.12)');
      if (neighbors && neighbors.s !== 'wall_wood') {
        px(ctx, x, y + s - 1, s, 1, '#1e293b');
      }
      break;
    case 'wall_stone':
      // Beveled ashlar stone masonry with subtle mortar & moss
      px(ctx, x, y, s, s, '#3f4b5c');
      px(ctx, x + 1, y + 1, 14, 9, '#6e7c8f');
      px(ctx, x + 16, y + 1, 15, 9, '#647285');
      px(ctx, x + 1, y + 11, 20, 9, '#637184');
      px(ctx, x + 22, y + 11, 9, 9, '#6e7c8f');
      px(ctx, x + 1, y + 21, 11, 9, '#5b687a');
      px(ctx, x + 13, y + 21, 18, 9, '#647285');
      px(ctx, x + 2, y + 2, 12, 2, 'rgba(255,255,255,0.22)');
      px(ctx, x + 2, y + 12, 18, 2, 'rgba(255,255,255,0.16)');
      if (hash % 5 === 0) px(ctx, x + 4, y + 27, 6, 3, '#3f7a38');
      break;
    case 'roof_red':
      // Layered curved ceramic roof tiles (traditional DBZ house eaves)
      px(ctx, x, y, s, s, '#7f1d1d');
      px(ctx, x, y, s, 4, '#ef4444'); // ridge highlight
      for (let ry = 4; ry < 26; ry += 7) {
        px(ctx, x, y + ry, s, 5, '#b91c1c');
        px(ctx, x, y + ry + 5, s, 2, '#5c0f0f');
        for (let rx = 2; rx < s; rx += 8) {
          px(ctx, x + rx, y + ry, 5, 3, '#dc2626');
          px(ctx, x + rx + 1, y + ry, 3, 1, '#fca5a5');
        }
      }
      px(ctx, x, y + 26, s, 6, '#3b0a0a'); // deep eave overhang shadow
      px(ctx, x, y + 25, s, 2, '#7f1d1d');
      break;
    case 'roof_blue':
      // Sleek curved Capsule Corp cerulean roof panels with rivets & specular highlight
      px(ctx, x, y, s, s, '#172554');
      px(ctx, x, y, s, 6, '#60a5fa');
      px(ctx, x, y + 6, s, 10, '#2563eb');
      px(ctx, x, y + 16, s, 10, '#1d4ed8');
      px(ctx, x, y + 26, s, 6, '#0f172a');
      px(ctx, x + 2, y + 2, s - 4, 2, '#bae6fd');
      px(ctx, x + 15, y, 2, 26, '#1e3a8a');
      px(ctx, x + 4, y + 22, 2, 2, '#93c5fd');
      px(ctx, x + 26, y + 22, 2, 2, '#93c5fd');
      break;
    case 'arena_floor':
      // Clean ivory marble Tenkaichi ring slab
      px(ctx, x, y, s, s, '#d8cbb7');
      px(ctx, x + 1, y + 1, s - 2, s - 2, hash % 4 === 0 ? '#ebe2d5' : '#efe7da');
      px(ctx, x + 1, y + 1, s - 2, 2, 'rgba(255,255,255,0.5)');
      px(ctx, x + 1, y + s - 2, s - 2, 1, 'rgba(120,100,75,0.18)');
      break;
    case 'arena_edge':
      px(ctx, x, y, s, s, '#78350f');
      px(ctx, x + 2, y + 2, s - 4, s - 4, '#d97706');
      px(ctx, x + 2, y + 2, s - 4, 3, '#fde047');
      px(ctx, x + 2, y + s - 4, s - 4, 2, '#92400e');
      break;
    case 'arena_crowd': {
      // Tiered stadium bleachers with cheering spectators & colorful jerseys
      px(ctx, x, y, s, s, '#1e293b');
      px(ctx, x, y + 10, s, 2, '#475569');
      px(ctx, x, y + 22, s, 2, '#475569');
      const bob = Math.sin(time * 5 + tx * 2 + ty) * 1.4;
      const palette = ['#ef4444', '#3b82f6', '#f59e0b', '#10b981', '#ec4899', '#a855f7'];
      const c1 = palette[hash % palette.length];
      const c2 = palette[(hash >> 3) % palette.length];
      const c3 = palette[(hash >> 6) % palette.length];
      // Back row
      px(ctx, x + 2, y + 6 - bob * 0.6, 8, 9, c3);
      px(ctx, x + 3, y + 2 - bob * 0.6, 5, 5, '#f4c7a1');
      // Front row
      px(ctx, x + 4, y + 16 + bob, 9, 13, c1);
      px(ctx, x + 5, y + 10 + bob, 6, 6, '#f4c7a1');
      px(ctx, x + 18, y + 17 - bob, 10, 12, c2);
      px(ctx, x + 20, y + 11 - bob, 6, 6, '#e8b994');
      if (hash % 5 === 0) px(ctx, x + 28, y + 7 - bob, 2, 10, '#facc15'); // tiny flag
      break;
    }
    case 'shrine': {
      px(ctx, x, y, s, s, '#4e8c47');
      px(ctx, x + 3, y + 3, 26, 26, '#1e293b');
      px(ctx, x + 5, y + 5, 22, 22, '#475569');
      px(ctx, x + 7, y + 7, 18, 18, '#334155');
      const glow = 0.55 + Math.sin(time * 4) * 0.25;
      ctx.fillStyle = `rgba(56, 189, 248, ${glow})`;
      ctx.beginPath();
      ctx.arc(x + 16, y + 16, 8.5, 0, Math.PI * 2);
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
    case 'lamp': {
      // Seamless ground backing (matches neighboring grass/kai_grass/stone so zero stray square!)
      const nb = neighbors ? [neighbors.n, neighbors.s, neighbors.w, neighbors.e] : [];
      const stoneCount = nb.filter((t) => t === 'stone_floor' || t === 'arena_floor').length;
      const kaiCount = nb.filter((t) => t === 'kai_grass').length;
      const nGround =
        stoneCount >= 3 ? '#9aa7b6' : kaiCount >= 2 ? '#299848' : '#4e8c47';
      px(ctx, x, y, s, s, nGround);
      ctx.fillStyle = 'rgba(0,0,0,0.22)';
      ctx.beginPath();
      ctx.ellipse(x + 16, y + 28, 7, 3, 0, 0, Math.PI * 2);
      ctx.fill();
      px(ctx, x + 13, y + 24, 6, 4, '#1e293b');
      px(ctx, x + 14, y + 10, 4, 15, '#334155');
      px(ctx, x + 10, y + 5, 12, 7, '#fef08a');
      px(ctx, x + 9, y + 3, 14, 3, '#1e293b');
      const lp = 0.2 + Math.sin(time * 3.5 + tx) * 0.05;
      const g = ctx.createRadialGradient(x + 16, y + 8, 2, x + 16, y + 8, 22);
      g.addColorStop(0, `rgba(254, 240, 138, ${lp})`);
      g.addColorStop(1, 'rgba(254, 240, 138, 0)');
      ctx.fillStyle = g;
      ctx.fillRect(x - 6, y - 14, 44, 44);
      break;
    }
    case 'lab_floor':
      // Sleek seamless Capsule Corp laboratory floor
      px(ctx, x, y, s, s, '#dce5ef');
      px(ctx, x + 1, y + 1, s - 2, s - 2, hash % 5 === 0 ? '#e6edf5' : '#eaf0f7');
      px(ctx, x, y + s - 1, s, 1, 'rgba(100,116,139,0.2)');
      px(ctx, x + s - 1, y, 1, s, 'rgba(100,116,139,0.2)');
      break;
    case 'lab_wall':
      // Futuristic Capsule Corp architectural facade with glowing cyan windows & silver trim
      px(ctx, x, y, s, s, '#e2e8f0');
      px(ctx, x, y, s, 4, '#1e3a8a');
      px(ctx, x + 2, y + 5, s - 4, 12, '#0c4a6e');
      px(ctx, x + 3, y + 6, s - 6, 9, '#38bdf8');
      px(ctx, x + 5, y + 7, s - 10, 3, '#bae6fd');
      px(ctx, x, y + 18, s, 2, '#64748b');
      px(ctx, x + 2, y + 21, s - 4, 7, '#f8fafc');
      px(ctx, x, y + 28, s, 4, '#475569');
      px(ctx, x + 14, y + 23, 4, 2, '#22d3ee');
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
    case 'namek_tree': {
      const sway = Math.sin(time * 1.3 + tx) * 0.7;
      const nb = neighbors ? [neighbors.n, neighbors.s, neighbors.w, neighbors.e] : [];
      const grassCount = nb.filter((t) => t === 'grass' || t === 'dirt').length;
      const kaiCount = nb.filter((t) => t === 'kai_grass').length;
      const treeGround =
        kaiCount >= 2 ? '#299848' : grassCount >= 2 ? '#4e8c47' : '#15988f';
      px(ctx, x, y, s, s, treeGround);
      ctx.fillStyle = 'rgba(0,0,0,0.22)';
      ctx.beginPath();
      ctx.ellipse(x + 16, y + 29, 10, 3.5, 0, 0, Math.PI * 2);
      ctx.fill();
      px(ctx, x + 13, y + 14, 6, 15, '#78350f');
      px(ctx, x + 14, y + 14, 2, 14, '#a16207');
      ctx.fillStyle = '#0f3f4a';
      ctx.beginPath();
      ctx.arc(x + 16 + sway, y + 10, 12, 0, Math.PI * 2);
      ctx.fill();
      ctx.fillStyle = '#06b6d4';
      ctx.beginPath();
      ctx.arc(x + 15 + sway, y + 9, 10, 0, Math.PI * 2);
      ctx.fill();
      px(ctx, x + 11 + sway, y + 4, 5, 3, '#a5f3fc');
      break;
    }
    case 'namek_rock':
      px(ctx, x, y, s, s, '#12948a');
      px(ctx, x + 4, y + 9, 24, 18, '#0f766e');
      px(ctx, x + 6, y + 7, 20, 14, '#14b8a6');
      px(ctx, x + 8, y + 8, 12, 5, '#5eead4');
      break;
    case 'namek_village_floor':
      px(ctx, x, y, s, s, '#d9f99d');
      px(ctx, x + 1, y + 1, s - 2, s - 2, '#bbf7d0');
      px(ctx, x + 3, y + 3, s - 6, 2, 'rgba(255,255,255,0.45)');
      break;
    case 'namek_house':
      // Iconic smooth rounded Namekian dome hut with spire & curved doorway arch
      px(ctx, x, y, s, s, '#15988f');
      ctx.fillStyle = 'rgba(0,0,0,0.22)';
      ctx.beginPath();
      ctx.ellipse(x + 16, y + 29, 14, 4, 0, 0, Math.PI * 2);
      ctx.fill();
      ctx.fillStyle = '#cbd5e1';
      ctx.beginPath();
      ctx.arc(x + 16, y + 22, 13, Math.PI, 0);
      ctx.lineTo(x + 29, y + 28);
      ctx.lineTo(x + 3, y + 28);
      ctx.fill();
      ctx.fillStyle = '#fef3c7';
      ctx.beginPath();
      ctx.arc(x + 16, y + 21, 12, Math.PI, 0);
      ctx.lineTo(x + 28, y + 27);
      ctx.lineTo(x + 4, y + 27);
      ctx.fill();
      px(ctx, x + 15, y + 3, 2, 7, '#64748b'); // dome spire
      px(ctx, x + 5, y + 16, 22, 2, '#06b6d4'); // trim band
      px(ctx, x + 11, y + 19, 10, 9, '#1e293b'); // dark doorway
      px(ctx, x + 12, y + 18, 8, 2, '#334155');
      break;
    case 'frieza_floor':
      // Menacing scuffed imperial metallic deck plating
      px(ctx, x, y, s, s, '#3f495e');
      px(ctx, x + 1, y + 1, s - 2, s - 2, hash % 4 === 0 ? '#55627a' : '#4b576e');
      px(ctx, x + 2, y + 2, s - 4, 2, 'rgba(226,232,240,0.16)');
      if (hash % 5 === 0) px(ctx, x + 12, y + 12, 8, 8, '#374151');
      break;
    case 'frieza_wall':
      // Ribbed imperial violet armor wall with glowing energy seam
      px(ctx, x, y, s, s, '#0f172a');
      px(ctx, x + 1, y + 2, s - 2, 10, '#6b21a8');
      px(ctx, x + 3, y + 4, s - 6, 4, '#a855f7');
      px(ctx, x, y + 13, s, 2, '#d8b4fe');
      px(ctx, x + 1, y + 16, s - 2, 13, '#334155');
      px(ctx, x + 4, y + 18, 4, 9, '#1e293b');
      px(ctx, x + 24, y + 18, 4, 9, '#1e293b');
      break;
    case 'kai_grass':
      px(ctx, x, y, s, s, hash % 3 === 0 ? '#189c4d' : '#21b85b');
      if (hash % 5 === 0) px(ctx, x + 10, y + 12, 4, 4, '#86efac');
      if (hash % 7 === 0) px(ctx, x + 20, y + 20, 3, 3, '#fde047');
      break;
    case 'kai_road':
      px(ctx, x, y, s, s, '#ebd28a');
      px(ctx, x + 1, y + 1, s - 2, s - 2, '#fef3c7');
      px(ctx, x + 2, y + 2, s - 4, 2, 'rgba(255,255,255,0.6)');
      break;
    case 'snake_way':
      px(ctx, x, y, s, s, '#cbd5e1');
      px(ctx, x + 1, y + 2, s - 2, 7, '#94a3b8');
      px(ctx, x + 2, y + 11, s - 4, 9, '#f1f5f9');
      px(ctx, x + 1, y + 22, s - 2, 6, '#94a3b8');
      break;
    case 'space_floor':
      // Brushed Capsule Ship steel deck grating with recessed trim
      px(ctx, x, y, s, s, '#273449');
      px(ctx, x + 1, y + 1, s - 2, s - 2, '#3b4b63');
      px(ctx, x + 3, y + 3, s - 6, 2, 'rgba(255,255,255,0.14)');
      if (hash % 6 === 0) {
        px(ctx, x + 8, y + 14, 16, 4, '#243044');
        px(ctx, x + 10, y + 15, 12, 2, '#38bdf8');
      }
      break;
    case 'space_wall':
      // Ribbed Capsule Ship bulkhead with round porthole accents
      px(ctx, x, y, s, s, '#0f172a');
      px(ctx, x + 1, y + 2, s - 2, 12, '#334155');
      px(ctx, x + 2, y + 3, s - 4, 3, '#64748b');
      px(ctx, x + 1, y + 16, s - 2, 13, '#1e3a8a');
      px(ctx, x + 3, y + 18, s - 6, 9, '#2563eb');
      if (hash % 3 === 0) {
        ctx.fillStyle = '#0c4a6e';
        ctx.beginPath();
        ctx.arc(x + 16, y + 8, 4.5, 0, Math.PI * 2);
        ctx.fill();
        ctx.fillStyle = '#7dd3fc';
        ctx.beginPath();
        ctx.arc(x + 15, y + 7, 2.5, 0, Math.PI * 2);
        ctx.fill();
      }
      break;
  }
}
