import type { CharacterId, Expression } from './types';

interface PortraitPalette {
  bg: string;
  bg2: string;
  hair: string;
  hairHi: string;
  skin: string;
  skinShade: string;
  skinHi: string;
  clothes: string;
  clothesShade: string;
  inner?: string;
  accent: string;
  eyeColor?: string;
  bald?: boolean;
  green?: boolean;
  armor?: boolean;
  scouter?: boolean;
  mustache?: boolean;
  ikari?: boolean;
  feminine?: boolean;
  baby?: boolean;
  toddler?: boolean;
  child?: boolean;
  teen?: boolean;
  scar?: boolean;
  earrings?: boolean;
  antennae?: boolean;
  cape?: string;
  ribbon?: string;
}

const PORTRAITS: Record<string, PortraitPalette> = {
  liam_baby: {
    bg: '#1e293b', bg2: '#334155',
    hair: '#0f172a', hairHi: '#334155',
    skin: '#f8d4b8', skinShade: '#dfa780', skinHi: '#fde8d8',
    clothes: '#fef3c7', clothesShade: '#d6c596', inner: '#354f52', accent: '#f59e0b',
    baby: true,
  },
  liam_toddler: {
    bg: '#14532d', bg2: '#22c55e',
    hair: '#111827', hairHi: '#374151',
    skin: '#f6cca8', skinShade: '#d99e75', skinHi: '#fce2cb',
    clothes: '#3b82f6', clothesShade: '#1d4ed8', inner: '#fef3c7', accent: '#ef4444',
    toddler: true,
  },
  liam_child: {
    bg: '#15803d', bg2: '#4ade80',
    hair: '#111827', hairHi: '#334155',
    skin: '#f6cca8', skinShade: '#d69c72', skinHi: '#fde3cc',
    clothes: '#3f5f82', clothesShade: '#283f59', inner: '#f59e0b', accent: '#dc2626',
    child: true,
  },
  liam_teen: {
    bg: '#1e3a8a', bg2: '#60a5fa',
    hair: '#101622', hairHi: '#3b4a66',
    skin: '#f3c59e', skinShade: '#ce9266', skinHi: '#fae0c8',
    clothes: '#1d3a68', clothesShade: '#122645', inner: '#f59e0b', accent: '#dc2626',
    teen: true,
  },
  liam: {
    bg: '#1e3a8a', bg2: '#3b82f6',
    hair: '#0f172a', hairHi: '#3b4a66',
    skin: '#f1c29a', skinShade: '#c88c60', skinHi: '#f8dbc1',
    clothes: '#1d3a68', clothesShade: '#0f2342', inner: '#d97706', accent: '#dc2626',
    scar: true,
  },
  liam_ikari: {
    bg: '#052e16', bg2: '#22c55e',
    hair: '#090d16', hairHi: '#4ade80',
    skin: '#f1c29a', skinShade: '#b87f54', skinHi: '#f7d8be',
    clothes: '#0f2342', clothesShade: '#071225', inner: '#f59e0b', accent: '#4ade80',
    eyeColor: '#22c55e', ikari: true, scar: true,
  },
  yoru: {
    bg: '#1e3a2f', bg2: '#52796f',
    hair: '#1e293b', hairHi: '#475569',
    skin: '#f5cfb0', skinShade: '#d5a17b', skinHi: '#fce6d4',
    clothes: '#52796f', clothesShade: '#354f52', inner: '#1e293b', accent: '#fef3c7',
    eyeColor: '#451a03', feminine: true, ribbon: '#fef3c7',
  },
  yoru_holding_baby: {
    bg: '#1e293b', bg2: '#52796f',
    hair: '#1e293b', hairHi: '#475569',
    skin: '#f5cfb0', skinShade: '#d5a17b', skinHi: '#fce6d4',
    clothes: '#52796f', clothesShade: '#354f52', inner: '#1e293b', accent: '#fef3c7',
    eyeColor: '#451a03', feminine: true, ribbon: '#fef3c7',
  },
  bulma: {
    bg: '#0c4a6e', bg2: '#38bdf8',
    hair: '#14b8a6', hairHi: '#5eead4',
    skin: '#f9d6bc', skinShade: '#dca47f', skinHi: '#feeadf',
    clothes: '#f8fafc', clothesShade: '#cbd5e1', inner: '#1e293b', accent: '#2563eb',
    eyeColor: '#0d9488', feminine: true, earrings: true, ribbon: '#ef4444',
  },
  bulma_teen: {
    bg: '#0284c7', bg2: '#7dd3fc',
    hair: '#2dd4bf', hairHi: '#99f6e4',
    skin: '#fae0c8', skinShade: '#dda985', skinHi: '#fff0e4',
    clothes: '#fb7185', clothesShade: '#e11d48', inner: '#facc15', accent: '#fef08a',
    eyeColor: '#0d9488', feminine: true, earrings: true, teen: true, ribbon: '#ef4444',
  },
  abel: {
    bg: '#1e1b4b', bg2: '#475569',
    hair: '#0f172a', hairHi: '#334155',
    skin: '#ebc09c', skinShade: '#c28d64', skinHi: '#f5d8c0',
    clothes: '#334155', clothesShade: '#1e293b', inner: '#991b1b', accent: '#cbd5e1',
    armor: true, cape: '#7f1d1d',
  },
  goku: {
    bg: '#9a3412', bg2: '#f97316',
    hair: '#0f172a', hairHi: '#334155',
    skin: '#f4c7a1', skinShade: '#cf9468', skinHi: '#fae0c8',
    clothes: '#ea580c', clothesShade: '#c2410c', inner: '#1d4ed8', accent: '#1d4ed8',
  },
  goku_child: {
    bg: '#7c2d12', bg2: '#fb923c',
    hair: '#0f172a', hairHi: '#334155',
    skin: '#f7cfb0', skinShade: '#d59d76', skinHi: '#fde7d4',
    clothes: '#1d4ed8', clothesShade: '#1e3a8a', inner: '#f8fafc', accent: '#f97316',
    child: true,
  },
  piccolo: {
    bg: '#3b0764', bg2: '#9333ea',
    hair: '#f8fafc', hairHi: '#e2e8f0',
    skin: '#4ade80', skinShade: '#15803d', skinHi: '#86efac',
    clothes: '#6b21a8', clothesShade: '#4c1d95', accent: '#f8fafc',
    bald: true, green: true, antennae: true, cape: '#f8fafc',
  },
  gohan: {
    bg: '#92400e', bg2: '#fbbf24',
    hair: '#1e1b4b', hairHi: '#4338ca',
    skin: '#f7cfb0', skinShade: '#d6a078', skinHi: '#fde6d4',
    clothes: '#f59e0b', clothesShade: '#b45309', inner: '#6b21a8', accent: '#ef4444',
    child: true,
  },
  kuririn: {
    bg: '#9a3412', bg2: '#fb923c',
    hair: '#f4c7a1', hairHi: '#fae0c8',
    skin: '#f4c7a1', skinShade: '#cf9468', skinHi: '#fbe1cc',
    clothes: '#ea580c', clothesShade: '#c2410c', inner: '#1d4ed8', accent: '#1d4ed8',
    bald: true,
  },
  raditz: {
    bg: '#450a0a', bg2: '#991b1b',
    hair: '#0f172a', hairHi: '#334155',
    skin: '#e8b994', skinShade: '#bc8760', skinHi: '#f5d4ba',
    clothes: '#1f2937', clothesShade: '#111827', accent: '#d4a373',
    armor: true, scouter: true,
  },
  nappa: {
    bg: '#451a03', bg2: '#b45309',
    hair: '#111827', hairHi: '#374151',
    skin: '#e8b994', skinShade: '#b68058', skinHi: '#f4d3b8',
    clothes: '#78350f', clothesShade: '#451a03', accent: '#fbbf24',
    bald: true, armor: true, mustache: true,
  },
  vegeta: {
    bg: '#172554', bg2: '#2563eb',
    hair: '#0f172a', hairHi: '#334155',
    skin: '#f1c29a', skinShade: '#c58f65', skinHi: '#f8dbc2',
    clothes: '#f8fafc', clothesShade: '#cbd5e1', inner: '#1d4ed8', accent: '#f59e0b',
    armor: true, scouter: true,
  },
  great_ape_vegeta: {
    bg: '#450a0a', bg2: '#dc2626',
    hair: '#451a03', hairHi: '#78350f',
    skin: '#7c2d12', skinShade: '#451a03', skinHi: '#9a3412',
    clothes: '#f8fafc', clothesShade: '#cbd5e1', accent: '#ef4444',
    armor: true,
  },
  announcer: {
    bg: '#1e293b', bg2: '#64748b',
    hair: '#fbbf24', hairHi: '#fef08a',
    skin: '#f4c7a1', skinShade: '#d0956a', skinHi: '#fae0c8',
    clothes: '#0f172a', clothesShade: '#020617', inner: '#f8fafc', accent: '#dc2626',
  },
  merchant: {
    bg: '#713f12', bg2: '#ca8a04',
    hair: '#57534e', hairHi: '#a8a29e',
    skin: '#e8c19e', skinShade: '#c08e66', skinHi: '#f6dcc4',
    clothes: '#b45309', clothesShade: '#78350f', accent: '#fef3c7',
  },
  elder: {
    bg: '#14532d', bg2: '#22c55e',
    hair: '#e2e8f0', hairHi: '#f8fafc',
    skin: '#e8c19e', skinShade: '#c08e66', skinHi: '#f6dcc4',
    clothes: '#3f6212', clothesShade: '#1a2e05', accent: '#fde047',
  },
  fighter_a: {
    bg: '#7f1d1d', bg2: '#dc2626',
    hair: '#292524', hairHi: '#57534e',
    skin: '#e8b994', skinShade: '#bc8a63', skinHi: '#f5d4b8',
    clothes: '#b91c1c', clothesShade: '#7f1d1d', accent: '#fef08a',
  },
  fighter_b: {
    bg: '#115e59', bg2: '#2dd4bf',
    hair: '#0f766e', hairHi: '#2dd4bf',
    skin: '#f1c6a4', skinShade: '#ca9872', skinHi: '#fae0ca',
    clothes: '#f8fafc', clothesShade: '#cbd5e1', accent: '#0f766e',
  },
  fighter_c: {
    bg: '#1e3a8a', bg2: '#38bdf8',
    hair: '#0c4a6e', hairHi: '#38bdf8',
    skin: '#f4c7a1', skinShade: '#ca8f62', skinHi: '#fae0c8',
    clothes: '#0284c7', clothesShade: '#0369a1', accent: '#f8fafc',
  },
  fighter_d: {
    bg: '#78350f', bg2: '#d97706',
    hair: '#f1c29a', hairHi: '#f8d7be',
    skin: '#e8b994', skinShade: '#bd8861', skinHi: '#f5d4b8',
    clothes: '#b45309', clothesShade: '#78350f', accent: '#fde047',
    bald: true,
  },
  villager_kid: {
    bg: '#166534', bg2: '#86efac',
    hair: '#451a03', hairHi: '#92400e',
    skin: '#f7cfb0', skinShade: '#d49d76', skinHi: '#fde6d4',
    clothes: '#15803d', clothesShade: '#14532d', accent: '#fef08a',
    child: true,
  },
  liam_kaioken: {
    bg: '#7f1d1d', bg2: '#ef4444',
    hair: '#1f0b10', hairHi: '#f87171',
    skin: '#f4b596', skinShade: '#c26b58', skinHi: '#fed7c3',
    clothes: '#7f1d1d', clothesShade: '#450a0a', inner: '#f97316', accent: '#fecaca',
    eyeColor: '#dc2626', scar: true,
  },
  liam_lssj: {
    bg: '#065f46', bg2: '#facc15',
    hair: '#6ee7b7', hairHi: '#fef08a',
    skin: '#f2c8a2', skinShade: '#c48d63', skinHi: '#fce5cd',
    clothes: '#1b3a6a', clothesShade: '#0d1f3a', inner: '#d97706', accent: '#fef08a',
    eyeColor: '#eab308', ikari: true, scar: true,
  },
  kaiosama: {
    bg: '#0369a1', bg2: '#7dd3fc',
    hair: '#1e1b4b', hairHi: '#4338ca',
    skin: '#38bdf8', skinShade: '#0284c7', skinHi: '#bae6fd',
    clothes: '#312e81', clothesShade: '#1e1b4b', accent: '#facc15',
    antennae: true, mustache: true,
  },
  kami: {
    bg: '#0f766e', bg2: '#5eead4',
    hair: '#f8fafc', hairHi: '#e2e8f0',
    skin: '#4ade80', skinShade: '#15803d', skinHi: '#bbf7d0',
    clothes: '#f8fafc', clothesShade: '#cbd5e1', accent: '#dc2626',
    bald: true, green: true, antennae: true, cape: '#f8fafc',
  },
  dende: {
    bg: '#0f766e', bg2: '#2dd4bf',
    hair: '#4ade80', hairHi: '#86efac',
    skin: '#4ade80', skinShade: '#16a34a', skinHi: '#bbf7d0',
    clothes: '#7c2d12', clothesShade: '#431407', accent: '#f59e0b',
    bald: true, green: true, antennae: true, child: true,
  },
  moori: {
    bg: '#065f46', bg2: '#34d399',
    hair: '#22c55e', hairHi: '#4ade80',
    skin: '#22c55e', skinShade: '#15803d', skinHi: '#86efac',
    clothes: '#1e3a8a', clothesShade: '#172554', accent: '#fbbf24',
    bald: true, green: true, antennae: true, mustache: true,
  },
  frieza_1: {
    bg: '#581c87', bg2: '#a855f7',
    hair: '#a855f7', hairHi: '#d8b4fe',
    skin: '#f8fafc', skinShade: '#cbd5e1', skinHi: '#ffffff',
    clothes: '#7e22ce', clothesShade: '#581c87', accent: '#facc15',
    eyeColor: '#dc2626', armor: true,
  },
  frieza_2: {
    bg: '#4c1d95', bg2: '#c084fc',
    hair: '#a855f7', hairHi: '#d8b4fe',
    skin: '#f8fafc', skinShade: '#cbd5e1', skinHi: '#ffffff',
    clothes: '#e2e8f0', clothesShade: '#94a3b8', accent: '#7e22ce',
    eyeColor: '#dc2626',
  },
  frieza_3: {
    bg: '#3b0764', bg2: '#9333ea',
    hair: '#e2e8f0', hairHi: '#f8fafc',
    skin: '#f1f5f9', skinShade: '#94a3b8', skinHi: '#ffffff',
    clothes: '#cbd5e1', clothesShade: '#64748b', accent: '#a855f7',
    eyeColor: '#ef4444',
  },
  frieza_final: {
    bg: '#1e1b4b', bg2: '#9333ea',
    hair: '#9333ea', hairHi: '#d8b4fe',
    skin: '#f8fafc', skinShade: '#cbd5e1', skinHi: '#ffffff',
    clothes: '#f8fafc', clothesShade: '#cbd5e1', accent: '#a855f7',
    eyeColor: '#dc2626',
  },
  dodoria: {
    bg: '#831843', bg2: '#ec4899',
    hair: '#ec4899', hairHi: '#f9a8d4',
    skin: '#ec4899', skinShade: '#be185d', skinHi: '#fbcfe8',
    clothes: '#1e293b', clothesShade: '#0f172a', accent: '#facc15',
    bald: true, armor: true, scouter: true,
  },
  zarbon: {
    bg: '#065f46', bg2: '#14b8a6',
    hair: '#15803d', hairHi: '#4ade80',
    skin: '#5eead4', skinShade: '#14b8a6', skinHi: '#ccfbf1',
    clothes: '#1e3a8a', clothesShade: '#0f172a', accent: '#dc2626',
    armor: true, scouter: true, cape: '#dc2626',
  },
  ginyu: {
    bg: '#4c1d95', bg2: '#9333ea',
    hair: '#a855f7', hairHi: '#d8b4fe',
    skin: '#a855f7', skinShade: '#7e22ce', skinHi: '#e9d5ff',
    clothes: '#0f172a', clothesShade: '#020617', accent: '#facc15',
    bald: true, armor: true, scouter: true,
  },
  recoome: {
    bg: '#9a3412', bg2: '#f97316',
    hair: '#f97316', hairHi: '#fdba74',
    skin: '#f4c7a1', skinShade: '#c68b59', skinHi: '#fce3cc',
    clothes: '#0f172a', clothesShade: '#020617', accent: '#ef4444',
    armor: true,
  },
  burter: {
    bg: '#1e3a8a', bg2: '#3b82f6',
    hair: '#2563eb', hairHi: '#60a5fa',
    skin: '#2563eb', skinShade: '#1d4ed8', skinHi: '#93c5fd',
    clothes: '#0f172a', clothesShade: '#020617', accent: '#ef4444',
    bald: true, armor: true,
  },
  jeice: {
    bg: '#7f1d1d', bg2: '#ef4444',
    hair: '#f8fafc', hairHi: '#e2e8f0',
    skin: '#ef4444', skinShade: '#b91c1c', skinHi: '#fca5a5',
    clothes: '#0f172a', clothesShade: '#020617', accent: '#fbbf24',
    armor: true, scouter: true,
  },
  guldo: {
    bg: '#3f6212', bg2: '#84cc16',
    hair: '#84cc16', hairHi: '#bef264',
    skin: '#84cc16', skinShade: '#4d7c0f', skinHi: '#d9f99d',
    clothes: '#0f172a', clothesShade: '#020617', accent: '#facc15',
    bald: true, armor: true,
  },
  frieza_soldier: {
    bg: '#1e293b', bg2: '#475569',
    hair: '#64748b', hairHi: '#94a3b8',
    skin: '#7dd3fc', skinShade: '#0284c7', skinHi: '#bae6fd',
    clothes: '#334155', clothesShade: '#1e293b', accent: '#ef4444',
    bald: true, armor: true, scouter: true,
  },
  liam_lssj3: {
    bg: '#14532d', bg2: '#bef264',
    hair: '#fde047', hairHi: '#bef264',
    skin: '#f3c59e', skinShade: '#ce9266', skinHi: '#fae0c8',
    clothes: '#1d3a68', clothesShade: '#0f2342', inner: '#d97706', accent: '#dc2626',
    eyeColor: '#10b981', ikari: true, scar: true,
  },
  liam_ssj4: {
    // Dragon Ball Daima-inspired: red/magenta hair & fur, red eyes + crimson contour
    bg: '#4c0519', bg2: '#be123c',
    hair: '#be123c', hairHi: '#fb7185',
    skin: '#f4c7a1', skinShade: '#d5a078', skinHi: '#fde2cb',
    clothes: '#be123c', clothesShade: '#881337', inner: '#f4c7a1', accent: '#facc15',
    eyeColor: '#dc2626', ikari: true, scar: true,
  },
  liam_reborn: {
    // Black, crimson red, and gold evolution honoring Yoru's childhood outfit + 「再生」
    bg: '#0f172a', bg2: '#991b1b',
    hair: '#0f172a', hairHi: '#475569',
    skin: '#f1c29a', skinShade: '#c88c60', skinHi: '#f8dbc1',
    clothes: '#111827', clothesShade: '#020617', inner: '#eab308', accent: '#dc2626',
    scar: true,
  },
  abel_ssj_ikari: {
    bg: '#14532d', bg2: '#facc15',
    hair: '#facc15', hairHi: '#4ade80',
    skin: '#ebc09c', skinShade: '#c28d64', skinHi: '#f5d8c0',
    clothes: '#1f2937', clothesShade: '#0f172a', inner: '#991b1b', accent: '#facc15',
    eyeColor: '#16a34a', armor: true, ikari: true, cape: '#7f1d1d',
  },
  liabel: {
    bg: '#1e1b4b', bg2: '#f59e0b',
    hair: '#0f172a', hairHi: '#475569',
    skin: '#f2c49c', skinShade: '#cb9368', skinHi: '#fae0c8',
    clothes: '#1e293b', clothesShade: '#0f172a', inner: '#facc15', accent: '#dc2626',
    scar: true,
  },
  liabel_lssj_ikari2: {
    bg: '#450a0a', bg2: '#16a34a',
    hair: '#bef264', hairHi: '#f43f5e',
    skin: '#f2c49c', skinShade: '#cb9368', skinHi: '#fae0c8',
    clothes: '#1e293b', clothesShade: '#0f172a', inner: '#facc15', accent: '#ef4444',
    eyeColor: '#10b981', ikari: true, scar: true,
  },
  goten: {
    bg: '#9a3412', bg2: '#fb923c',
    hair: '#0f172a', hairHi: '#334155',
    skin: '#f7cfb0', skinShade: '#d8a580', skinHi: '#fde8d8',
    clothes: '#ea580c', clothesShade: '#c2410c', inner: '#1d4ed8', accent: '#1d4ed8',
    child: true,
  },
  bra: {
    bg: '#0c4a6e', bg2: '#fb7185',
    hair: '#14b8a6', hairHi: '#5eead4',
    skin: '#fae0c8', skinShade: '#dda985', skinHi: '#fff0e4',
    clothes: '#f43f5e', clothesShade: '#be123c', inner: '#facc15', accent: '#fde047',
    eyeColor: '#0d9488', feminine: true, child: true, ribbon: '#facc15',
  },
  hana: {
    bg: '#312e81', bg2: '#f59e0b',
    hair: '#111827', hairHi: '#475569',
    skin: '#f1c29a', skinShade: '#c88c60', skinHi: '#fae0c8',
    clothes: '#1e293b', clothesShade: '#0f172a', inner: '#991b1b', accent: '#facc15',
    eyeColor: '#92400e', feminine: true, ribbon: '#dc2626',
  },
  trunks_kid: {
    bg: '#0369a1', bg2: '#38bdf8',
    hair: '#c4b5fd', hairHi: '#ede9fe',
    skin: '#f7cfb0', skinShade: '#d59d76', skinHi: '#fde7d4',
    clothes: '#1e3a5f', clothesShade: '#0f172a', inner: '#f8fafc', accent: '#f97316',
    eyeColor: '#0d9488', child: true,
  },
  trunks_future: {
    bg: '#1e3a8a', bg2: '#60a5fa',
    hair: '#a78bfa', hairHi: '#ddd6fe',
    skin: '#f4c7a1', skinShade: '#cf9468', skinHi: '#fae0c8',
    clothes: '#2563eb', clothesShade: '#1d4ed8', inner: '#111827', accent: '#facc15',
    eyeColor: '#0d9488',
  },
  goku_ssj: {
    bg: '#92400e', bg2: '#facc15',
    hair: '#facc15', hairHi: '#fef9c3',
    skin: '#f4c7a1', skinShade: '#cf9468', skinHi: '#fae0c8',
    clothes: '#ea580c', clothesShade: '#c2410c', inner: '#1d4ed8', accent: '#1d4ed8',
    eyeColor: '#0d9488', ikari: true,
  },
  abel_lssj: {
    bg: '#065f46', bg2: '#4ade80',
    hair: '#6ee7b7', hairHi: '#fef08a',
    skin: '#ebc09c', skinShade: '#c28d64', skinHi: '#f5d8c0',
    clothes: '#334155', clothesShade: '#1e293b', inner: '#991b1b', accent: '#facc15',
    eyeColor: '#16a34a', armor: true, ikari: true, cape: '#7f1d1d',
  },
  abel_lssj2: {
    bg: '#064e3b', bg2: '#fde047',
    hair: '#a7f3d0', hairHi: '#fef08a',
    skin: '#ebc09c', skinShade: '#c28d64', skinHi: '#f5d8c0',
    clothes: '#1f2937', clothesShade: '#0f172a', inner: '#991b1b', accent: '#fde047',
    eyeColor: '#10b981', armor: true, ikari: true, cape: '#7f1d1d',
  },
  liam_lssj_fp: {
    bg: '#065f46', bg2: '#86efac',
    hair: '#4ade80', hairHi: '#fef08a',
    skin: '#f2c8a2', skinShade: '#c48d63', skinHi: '#fce5cd',
    clothes: '#1b3a6a', clothesShade: '#0d1f3a', inner: '#d97706', accent: '#fef08a',
    eyeColor: '#16a34a', ikari: true, scar: true,
  },
  liam_lssj2: {
    bg: '#064e3b', bg2: '#bef264',
    hair: '#86efac', hairHi: '#fef08a',
    skin: '#f3c59e', skinShade: '#ce9266', skinHi: '#fae0c8',
    clothes: '#1d3a68', clothesShade: '#0f2342', inner: '#d97706', accent: '#facc15',
    eyeColor: '#10b981', ikari: true, scar: true,
  },
  ayame: {
    bg: '#451a03', bg2: '#f59e0b',
    hair: '#1f2937', hairHi: '#991b1b',
    skin: '#fae0c8', skinShade: '#dba582', skinHi: '#fff0e4',
    clothes: '#fef3c7', clothesShade: '#d6c596', inner: '#dc2626', accent: '#f59e0b',
    eyeColor: '#7f1d1d', feminine: true, child: true, ribbon: '#dc2626',
  },
  renji_kid: {
    bg: '#450a0a', bg2: '#b91c1c',
    hair: '#0f172a', hairHi: '#7f1d1d',
    skin: '#f1c29a', skinShade: '#cc956c', skinHi: '#fae0c8',
    clothes: '#7f1d1d', clothesShade: '#450a0a', inner: '#facc15', accent: '#dc2626',
    child: true,
  },
  majin_buu: {
    bg: '#831843', bg2: '#f472b6',
    hair: '#f472b6', hairHi: '#fbcfe8',
    skin: '#f472b6', skinShade: '#db2777', skinHi: '#fce7f3',
    clothes: '#1e293b', clothesShade: '#0f172a', accent: '#facc15',
    bald: true, cape: '#581c87',
  },
  good_buu: {
    bg: '#9d174d', bg2: '#f9a8d4',
    hair: '#f9a8d4', hairHi: '#fce7f3',
    skin: '#f9a8d4', skinShade: '#ec4899', skinHi: '#fce7f3',
    clothes: '#1e293b', clothesShade: '#0f172a', accent: '#facc15',
    bald: true, cape: '#581c87',
  },
  buutenks: {
    bg: '#701a75', bg2: '#e879f9',
    hair: '#f472b6', hairHi: '#fbcfe8',
    skin: '#f472b6', skinShade: '#db2777', skinHi: '#fce7f3',
    clothes: '#1e293b', clothesShade: '#0f172a', inner: '#facc15', accent: '#facc15',
    bald: true,
  },
  buuhan: {
    bg: '#4c0519', bg2: '#ec4899',
    hair: '#f472b6', hairHi: '#fbcfe8',
    skin: '#ec4899', skinShade: '#be185d', skinHi: '#fbcfe8',
    clothes: '#ea580c', clothesShade: '#9a3412', inner: '#1d4ed8', accent: '#1d4ed8',
    bald: true,
  },
  kid_buu: {
    bg: '#4c0519', bg2: '#9d174d',
    hair: '#f472b6', hairHi: '#fbcfe8',
    skin: '#f472b6', skinShade: '#be185d', skinHi: '#fce7f3',
    clothes: '#f472b6', clothesShade: '#db2777', accent: '#facc15',
    eyeColor: '#dc2626', bald: true,
  },
  vegetto: {
    bg: '#1e3a8a', bg2: '#38bdf8',
    hair: '#0f172a', hairHi: '#334155',
    skin: '#f4c7a1', skinShade: '#d5a078', skinHi: '#fae0c8',
    clothes: '#1d4ed8', clothesShade: '#1e3a8a', inner: '#ea580c', accent: '#facc15',
    earrings: true,
  },
  mr_satan: {
    bg: '#451a03', bg2: '#d97706',
    hair: '#1f2937', hairHi: '#4b5563',
    skin: '#f3c59e', skinShade: '#cc956c', skinHi: '#fae0c8',
    clothes: '#78350f', clothesShade: '#451a03', accent: '#facc15',
    mustache: true, cape: '#dc2626',
  },
  junior_fighter_a: {
    bg: '#0c4a6e', bg2: '#38bdf8',
    hair: '#334155', hairHi: '#64748b',
    skin: '#f4c7a1', skinShade: '#d5a078', skinHi: '#fae0c8',
    clothes: '#0284c7', clothesShade: '#0c4a6e', accent: '#facc15', child: true,
  },
  junior_fighter_b: {
    bg: '#14532d', bg2: '#4ade80',
    hair: '#7c2d12', hairHi: '#ea580c',
    skin: '#f4c7a1', skinShade: '#d5a078', skinHi: '#fae0c8',
    clothes: '#16a34a', clothesShade: '#14532d', accent: '#f8fafc', child: true,
  },
  yoru_tourney_rival: {
    bg: '#1e293b', bg2: '#64748b',
    hair: '#475569', hairHi: '#94a3b8',
    skin: '#e8bc96', skinShade: '#c48f68', skinHi: '#fae0c8',
    clothes: '#334155', clothesShade: '#0f172a', accent: '#f59e0b', mustache: true,
  },
};

function r(ctx: CanvasRenderingContext2D, x: number, y: number, w: number, h: number, c: string) {
  ctx.fillStyle = c;
  ctx.fillRect(Math.round(x), Math.round(y), Math.round(w), Math.round(h));
}

export function renderPixelPortrait(
  canvas: HTMLCanvasElement,
  character: CharacterId | undefined,
  expression: Expression
) {
  const ctx = canvas.getContext('2d');
  if (!ctx) return;
  const w = 96;
  const h = 96;
  canvas.width = w;
  canvas.height = h;
  ctx.imageSmoothingEnabled = false;

  const ch = character || 'liam';
  const p = PORTRAITS[ch] || PORTRAITS.liam;

  // Background gradient with emotional color shift for key scenes
  let bgTop = p.bg;
  let bgBot = p.bg2;
  if (expression === 'angry' || expression === 'scared') {
    bgTop = '#450a0a';
    bgBot = '#991b1b';
  } else if (expression === 'emotional' || expression === 'affectionate') {
    bgTop = '#7c2d12';
    bgBot = '#f59e0b';
  } else if (expression === 'tired' || expression === 'worried') {
    bgTop = '#0f172a';
    bgBot = '#334155';
  } else if (expression === 'sleeping') {
    bgTop = '#0c1220';
    bgBot = '#1e293b';
  }
  const grad = ctx.createLinearGradient(0, 0, 0, h);
  grad.addColorStop(0, bgTop);
  grad.addColorStop(1, bgBot);
  ctx.fillStyle = grad;
  ctx.fillRect(0, 0, w, h);

  // Subtle radial highlight behind head
  const glow = ctx.createRadialGradient(48, 42, 8, 48, 44, 48);
  glow.addColorStop(0, 'rgba(255,255,255,0.18)');
  glow.addColorStop(1, 'rgba(255,255,255,0)');
  ctx.fillStyle = glow;
  ctx.fillRect(0, 0, w, h);

  // Subtle comic halftone lines for shocked/angry
  if (expression === 'shocked' || expression === 'angry') {
    ctx.strokeStyle = 'rgba(255,255,255,0.22)';
    ctx.lineWidth = 2;
    for (let i = 0; i < 12; i++) {
      const a = (i / 12) * Math.PI * 2;
      ctx.beginPath();
      ctx.moveTo(48 + Math.cos(a) * 28, 46 + Math.sin(a) * 28);
      ctx.lineTo(48 + Math.cos(a) * 62, 46 + Math.sin(a) * 62);
      ctx.stroke();
    }
  }

  // Soft pixel scanlines
  ctx.fillStyle = 'rgba(0,0,0,0.06)';
  for (let y = 0; y < h; y += 3) ctx.fillRect(0, y, w, 1);

  if (ch === 'great_ape_vegeta') {
    r(ctx, 14, 14, 68, 76, '#1c1917');
    r(ctx, 18, 18, 60, 70, '#451a03');
    r(ctx, 22, 42, 52, 34, '#7c2d12');
    r(ctx, 28, 30, 14, 8, '#ef4444');
    r(ctx, 54, 30, 14, 8, '#ef4444');
    r(ctx, 32, 32, 6, 4, '#fecaca');
    r(ctx, 58, 32, 6, 4, '#fecaca');
    r(ctx, 30, 62, 36, 10, '#fef2f2');
    r(ctx, 36, 65, 24, 5, '#991b1b');
    return;
  }

  const isYoung = Boolean(p.baby || p.toddler || p.child);
  const headY = p.baby ? 26 : p.toddler ? 24 : p.child ? 22 : 20;
  const headH = p.baby ? 44 : p.toddler ? 42 : p.child ? 41 : 42;
  const headW = p.baby ? 48 : p.toddler ? 46 : p.child ? 44 : p.feminine ? 40 : 42;
  const headX = Math.round(48 - headW / 2);

  // Back hair layer (long / flowing styles)
  if (ch === 'bulma' || ch === 'bulma_teen') {
    r(ctx, headX - 9, headY + 4, headW + 18, p.teen ? 48 : 38, '#090d16');
    r(ctx, headX - 7, headY + 6, headW + 14, p.teen ? 44 : 34, p.hair);
    r(ctx, headX - 4, headY + 10, 6, p.teen ? 32 : 24, p.hairHi);
    r(ctx, headX + headW - 2, headY + 10, 6, p.teen ? 32 : 24, p.hairHi);
  } else if (ch === 'raditz') {
    r(ctx, 16, 18, 64, 78, '#090d16');
    r(ctx, 19, 20, 58, 76, p.hair);
    r(ctx, 24, 24, 10, 50, p.hairHi);
  } else if (ch === 'yoru' || ch === 'yoru_holding_baby') {
    // Elegant high hair bun behind crown
    r(ctx, 56, 4, 22, 20, '#090d16');
    r(ctx, 58, 6, 18, 16, p.hair);
    r(ctx, 62, 8, 8, 4, p.hairHi);
    // Compact ivory ribbon bow tucked cleanly against the bun
    r(ctx, 53, 16, 13, 6, '#090d16');
    r(ctx, 54, 17, 11, 4, p.ribbon || '#fef3c7');
    r(ctx, 58, 17, 3, 4, '#e5d5a7');
  }

  // Shoulders / Clothes
  const shY = p.baby ? 66 : p.toddler ? 65 : p.child ? 65 : 64;
  const shW = p.baby ? 54 : p.feminine ? 56 : isYoung ? 58 : 72;
  const shX = Math.round(48 - shW / 2);

  if (p.baby) {
    // Snug swaddled baby blanket!
    r(ctx, shX - 2, shY - 2, shW + 4, 34, '#090d16');
    r(ctx, shX, shY, shW, 32, p.clothes);
    r(ctx, shX, shY + 12, shW, 20, p.clothesShade);
    r(ctx, 36, shY, 24, 10, p.inner || '#354f52');
    // Swaddle fold lines
    ctx.strokeStyle = '#090d16';
    ctx.lineWidth = 2;
    ctx.beginPath();
    ctx.moveTo(shX + 4, shY + 4);
    ctx.lineTo(shX + shW - 6, shY + 26);
    ctx.moveTo(shX + shW - 4, shY + 4);
    ctx.lineTo(shX + 10, shY + 26);
    ctx.stroke();
  } else {
    if (p.cape) {
      r(ctx, shX - 6, shY - 4, shW + 12, 38, '#090d16');
      r(ctx, shX - 4, shY - 2, shW + 8, 36, p.cape);
    }
    r(ctx, shX - 2, shY + 2, shW + 4, 34, '#090d16');
    r(ctx, shX, shY + 4, shW, 32, p.clothes);
    r(ctx, shX, shY + 4, 14, 32, p.clothesShade);
    if (p.armor) {
      // Saiyan armor shoulder pauldrons
      r(ctx, shX - 4, shY - 4, 22, 16, '#090d16');
      r(ctx, shX - 2, shY - 2, 18, 12, p.accent);
      r(ctx, shX + shW - 18, shY - 4, 22, 16, '#090d16');
      r(ctx, shX + shW - 16, shY - 2, 18, 12, p.accent);
      if (p.inner) {
        r(ctx, 30, shY - 2, 36, 10, p.inner);
      }
      r(ctx, 36, shY + 10, 24, 26, p.clothesShade);
      r(ctx, 38, shY + 10, 20, 4, p.accent);
    } else if (ch === 'bulma') {
      // Capsule Corp blue/white jacket + standing collar
      r(ctx, 32, shY - 3, 32, 14, '#090d16');
      r(ctx, 34, shY - 1, 28, 10, '#2563eb');
      r(ctx, 40, shY + 2, 16, 30, p.inner || '#1e293b');
      r(ctx, 36, shY + 12, 24, 3, '#facc15');
      // Blue shoulder panels
      r(ctx, shX, shY + 4, 14, 28, '#2563eb');
      r(ctx, shX + shW - 14, shY + 4, 14, 28, '#2563eb');
      // Tiny Capsule Corp badge mark
      r(ctx, 56, shY + 18, 10, 5, '#1e3a8a');
      r(ctx, 57, shY + 19, 8, 2, '#ef4444');
    } else if (ch === 'bulma_teen') {
      // Coral adventure sleeveless top + yellow strap
      r(ctx, 36, shY + 4, 24, 16, p.skin);
      r(ctx, 28, shY + 8, 40, 28, p.clothes);
      r(ctx, 34, shY + 4, 5, 32, p.accent);
      r(ctx, 56, shY + 4, 5, 32, '#2563eb');
    } else {
      // Classic martial arts V-collar / inner shirt
      r(ctx, 34, shY + 2, 28, 18, p.inner || p.accent);
      // Lapel V crossing
      ctx.fillStyle = p.clothes;
      ctx.beginPath();
      ctx.moveTo(28, shY + 4); ctx.lineTo(48, shY + 26); ctx.lineTo(28, shY + 26); ctx.fill();
      ctx.beginPath();
      ctx.moveTo(68, shY + 4); ctx.lineTo(48, shY + 26); ctx.lineTo(68, shY + 26); ctx.fill();
      if (ch === 'yoru' || ch === 'yoru_holding_baby') {
        // Ivory trim collar on Yoru's kimono
        ctx.strokeStyle = p.accent;
        ctx.lineWidth = 4;
        ctx.beginPath();
        ctx.moveTo(31, shY + 4); ctx.lineTo(50, shY + 28);
        ctx.moveTo(65, shY + 4); ctx.lineTo(46, shY + 28);
        ctx.stroke();
      } else if (ch === 'dende') {
        // Earth Guardian high golden collar & white sash
        r(ctx, 30, shY - 2, 36, 10, '#f8fafc');
        r(ctx, 32, shY + 1, 32, 6, '#f59e0b');
        r(ctx, 43, shY + 7, 10, 24, '#f8fafc');
      } else if (ch === 'mr_satan') {
        // Championship lapel gold trim + chest hair + belt emblem hint
        r(ctx, 38, shY + 6, 20, 14, p.skin);
        r(ctx, 42, shY + 9, 12, 8, '#1f2937');
        r(ctx, 28, shY + 2, 10, 28, '#dc2626');
        r(ctx, 58, shY + 2, 10, 28, '#dc2626');
        r(ctx, 32, shY + 22, 32, 10, '#facc15');
        r(ctx, 42, shY + 24, 12, 6, '#b45309');
      } else if (ch === 'buutenks') {
        // Gotenks iconic black/yellow fusion vest
        r(ctx, shX + 2, shY + 2, shW - 4, 32, '#0f172a');
        r(ctx, 36, shY + 4, 24, 28, p.skin);
        r(ctx, 22, shY + 2, 16, 12, '#facc15');
        r(ctx, 58, shY + 2, 16, 12, '#facc15');
        r(ctx, 26, shY + 12, 12, 22, '#0f172a');
        r(ctx, 58, shY + 12, 12, 22, '#0f172a');
      } else if (ch === 'buuhan') {
        // Gohan orange gi over blue undershirt
        r(ctx, 34, shY + 2, 28, 30, '#1d4ed8');
        r(ctx, shX + 2, shY + 4, 20, 30, '#ea580c');
        r(ctx, shX + shW - 22, shY + 4, 20, 30, '#ea580c');
        ctx.strokeStyle = '#9a3412';
        ctx.lineWidth = 3;
        ctx.beginPath();
        ctx.moveTo(28, shY + 4); ctx.lineTo(48, shY + 28);
        ctx.moveTo(68, shY + 4); ctx.lineTo(48, shY + 28);
        ctx.stroke();
      } else if (ch === 'vegetto') {
        // Vegetto iconic blue outer gi + orange undershirt
        r(ctx, 34, shY + 2, 28, 30, '#ea580c');
        r(ctx, shX, shY + 4, 22, 30, '#1d4ed8');
        r(ctx, shX + shW - 22, shY + 4, 22, 30, '#1d4ed8');
        r(ctx, 30, shY + 1, 10, 12, '#1e3a8a');
        r(ctx, 56, shY + 1, 10, 12, '#1e3a8a');
      }
    }
  }

  // Neck
  if (!p.baby) {
    const nkW = p.feminine ? 14 : isYoung ? 14 : 18;
    r(ctx, 48 - nkW / 2, headY + headH - 6, nkW, 14, '#090d16');
    r(ctx, 48 - nkW / 2 + 2, headY + headH - 6, nkW - 4, 14, p.skinShade);
    r(ctx, 48 - nkW / 2 + 4, headY + headH - 4, nkW - 8, 8, p.skin);
  }

  // Ears
  const earY = headY + Math.round(headH * 0.48);
  r(ctx, headX - 5, earY, 7, 11, '#090d16');
  r(ctx, headX - 3, earY + 2, 4, 7, p.green ? p.skin : p.skinShade);
  r(ctx, headX + headW - 2, earY, 7, 11, '#090d16');
  r(ctx, headX + headW - 1, earY + 2, 4, 7, p.skin);
  if (p.earrings) {
    // Potara earrings (glowing golden orbs)
    r(ctx, headX - 4, earY + 9, 6, 6, '#090d16');
    r(ctx, headX - 3, earY + 10, 4, 4, '#facc15');
    r(ctx, headX + headW - 2, earY + 9, 6, 6, '#090d16');
    r(ctx, headX + headW - 1, earY + 10, 4, 4, '#facc15');
  }

  // Head silhouette with rounded chin
  r(ctx, headX - 2, headY - 2, headW + 4, headH + 2, '#090d16');
  r(ctx, headX + 3, headY + headH - 2, headW - 6, 4, '#090d16');
  r(ctx, headX, headY, headW, headH - 2, p.skin);
  r(ctx, headX + 4, headY + headH - 4, headW - 8, 4, p.skin);
  // Subtle forehead highlight & cheek/jaw cel shading
  r(ctx, headX + 6, headY + 6, headW - 16, 12, p.skinHi);
  r(ctx, headX, headY + headH - 9, headW, 5, p.skinShade);
  r(ctx, headX + 4, headY + headH - 4, headW - 8, 2, p.skinShade);

  // Subtle adult cheek scar matching Liam's key portrait
  if (p.scar) {
    ctx.strokeStyle = '#9a6443';
    ctx.lineWidth = 1.6;
    ctx.beginPath();
    ctx.moveTo(headX + headW - 10, headY + 25);
    ctx.lineTo(headX + headW - 5, headY + 32);
    ctx.stroke();
  }

  // Hair / Crown / Turban
  if (!p.bald) {
    const isSaiyan =
      ch === 'liam' || ch === 'liam_baby' || ch === 'liam_toddler' ||
      ch === 'liam_child' || ch === 'liam_teen' || ch === 'liam_ikari' ||
      ch === 'liam_kaioken' || ch === 'liam_lssj' || ch === 'liam_lssj_fp' ||
      ch === 'liam_lssj2' || ch === 'liam_lssj3' || ch === 'liam_ssj4' ||
      ch === 'liam_reborn' || ch === 'liam_torn' ||
      ch === 'abel' || ch === 'abel_lssj' || ch === 'abel_lssj2' || ch === 'abel_ssj_ikari' ||
      ch === 'liabel' || ch === 'liabel_lssj_ikari2' || ch === 'vegetto' ||
      ch === 'goku' || ch === 'goku_child' || ch === 'goku_ssj' ||
      ch === 'gohan' || ch === 'goten' || ch === 'renji_kid';

    if (isSaiyan) {
      ctx.fillStyle = p.hair;
      r(ctx, headX - 2, headY - 5, headW + 4, 14, '#090d16');
      r(ctx, headX, headY - 4, headW, 13, p.hair);
      // Side framing tufts
      ctx.beginPath();
      ctx.moveTo(headX + 2, headY + 2);
      ctx.lineTo(headX - (p.baby ? 8 : 16), headY - 2);
      ctx.lineTo(headX - 4, headY + 14);
      ctx.fill();
      ctx.beginPath();
      ctx.moveTo(headX + headW - 2, headY + 2);
      ctx.lineTo(headX + headW + (p.baby ? 8 : 16), headY - 2);
      ctx.lineTo(headX + headW + 4, headY + 14);
      ctx.fill();
      // Crown spikes (distinct per age!)
      const spk = p.baby ? 10 : p.toddler ? 13 : p.child ? 15 : 19;
      ctx.beginPath();
      ctx.moveTo(headX + 4, headY - 1);
      ctx.lineTo(headX - 6, headY - spk * 0.85);
      ctx.lineTo(headX + 18, headY - 2);
      ctx.fill();
      ctx.beginPath();
      ctx.moveTo(34, headY - 2);
      ctx.lineTo(44, headY - spk - 4);
      ctx.lineTo(54, headY - 2);
      ctx.fill();
      ctx.beginPath();
      ctx.moveTo(headX + headW - 18, headY - 2);
      ctx.lineTo(headX + headW + 6, headY - spk * 0.85);
      ctx.lineTo(headX + headW - 4, headY - 1);
      ctx.fill();
      // Highlights
      r(ctx, 42, headY - 10, 5, 7, p.hairHi);
      r(ctx, headX + 8, headY - 2, 12, 3, p.hairHi);
      // Signature front bangs
      if (ch === 'liam_teen' || ch === 'liam' || ch === 'liam_ikari' || ch === 'abel') {
        ctx.beginPath();
        ctx.moveTo(41, headY + 4); ctx.lineTo(36, headY + 19); ctx.lineTo(45, headY + 11); ctx.fill();
        ctx.beginPath();
        ctx.moveTo(51, headY + 4); ctx.lineTo(56, headY + 18); ctx.lineTo(48, headY + 10); ctx.fill();
      } else {
        r(ctx, 37, headY + 5, 5, 8, p.hair);
        r(ctx, 46, headY + 5, 4, 10, p.hair);
        r(ctx, 54, headY + 5, 4, 7, p.hair);
      }
      if (p.ikari) {
        r(ctx, 41, headY - 12, 4, 8, '#4ade80');
        r(ctx, 52, headY - 6, 3, 6, '#86efac');
      }
    } else if (ch === 'vegeta') {
      ctx.fillStyle = p.hair;
      ctx.beginPath();
      ctx.moveTo(headX - 2, headY + 12);
      ctx.lineTo(headX - 8, headY - 10);
      ctx.lineTo(32, headY - 18);
      ctx.lineTo(48, headY - 22);
      ctx.lineTo(64, headY - 18);
      ctx.lineTo(headX + headW + 8, headY - 10);
      ctx.lineTo(headX + headW + 2, headY + 12);
      ctx.fill();
      // Sharp widow's peak
      ctx.beginPath();
      ctx.moveTo(40, headY - 2); ctx.lineTo(48, headY + 14); ctx.lineTo(56, headY - 2); ctx.fill();
      r(ctx, 42, headY - 14, 10, 4, p.hairHi);
    } else if (ch === 'bulma' || ch === 'bulma_teen' || ch === 'bra' || ch === 'ayame' || ch === 'hana') {
      // Distinctive layered feminine bangs + ribbon accent
      r(ctx, headX - 3, headY - 5, headW + 6, 16, '#090d16');
      r(ctx, headX - 1, headY - 3, headW + 2, 13, p.hair);
      r(ctx, headX + 6, headY - 2, headW - 14, 4, p.hairHi);
      if (ch === 'hana') {
        // Wild ponytail plume behind crown
        ctx.fillStyle = p.hair;
        ctx.beginPath();
        ctx.moveTo(headX + headW - 6, headY - 2);
        ctx.lineTo(headX + headW + 14, headY - 12);
        ctx.lineTo(headX + headW + 10, headY + 18);
        ctx.lineTo(headX + headW - 2, headY + 12);
        ctx.fill();
      }
      // Sweeping bangs
      ctx.fillStyle = p.hair;
      ctx.beginPath();
      ctx.moveTo(headX + 2, headY + 6); ctx.lineTo(headX + 12, headY + 19); ctx.lineTo(headX + 18, headY + 8); ctx.fill();
      ctx.beginPath();
      ctx.moveTo(headX + 16, headY + 6); ctx.lineTo(headX + 24, headY + 17); ctx.lineTo(headX + 30, headY + 7); ctx.fill();
      ctx.beginPath();
      ctx.moveTo(headX + 28, headY + 6); ctx.lineTo(headX + 36, headY + 18); ctx.lineTo(headX + 40, headY + 8); ctx.fill();
      // Ribbon / Headband
      r(ctx, headX - 1, headY + 1, headW + 2, 5, p.ribbon || '#ef4444');
      r(ctx, 40, headY - 7, 16, 8, '#090d16');
      r(ctx, 41, headY - 6, 6, 6, p.ribbon || '#ef4444');
      r(ctx, 49, headY - 6, 6, 6, p.ribbon || '#ef4444');
      r(ctx, 46, headY - 5, 4, 4, '#991b1b');
    } else if (ch === 'trunks_kid' || ch === 'trunks_future') {
      // Iconic center-parted lavender hair
      r(ctx, headX - 3, headY - 6, headW + 6, 14, '#090d16');
      r(ctx, headX - 1, headY - 4, headW + 2, 12, p.hair);
      ctx.fillStyle = p.hair;
      ctx.beginPath();
      ctx.moveTo(headX, headY + 4); ctx.lineTo(headX - 4, headY + 20); ctx.lineTo(44, headY + 16); ctx.lineTo(46, headY + 4); ctx.fill();
      ctx.beginPath();
      ctx.moveTo(headX + headW, headY + 4); ctx.lineTo(headX + headW + 4, headY + 20); ctx.lineTo(52, headY + 16); ctx.lineTo(50, headY + 4); ctx.fill();
      r(ctx, headX + 6, headY - 2, 12, 4, p.hairHi);
      r(ctx, headX + headW - 18, headY - 2, 12, 4, p.hairHi);
    } else if (ch === 'yoru' || ch === 'yoru_holding_baby') {
      // Soft dark slate hair with warm side-framing bangs
      r(ctx, headX - 3, headY - 5, headW + 6, 15, '#090d16');
      r(ctx, headX - 1, headY - 3, headW + 2, 12, p.hair);
      r(ctx, headX + 8, headY - 2, headW - 18, 3, p.hairHi);
      // Soft framing strands on both sides of face
      r(ctx, headX - 3, headY + 6, 5, 28, '#090d16');
      r(ctx, headX - 2, headY + 7, 3, 25, p.hair);
      r(ctx, headX + headW - 2, headY + 6, 5, 28, '#090d16');
      r(ctx, headX + headW - 1, headY + 7, 3, 25, p.hair);
      // Soft parted forehead bangs
      ctx.fillStyle = p.hair;
      ctx.beginPath();
      ctx.moveTo(headX + 4, headY + 6); ctx.lineTo(headX + 16, headY + 18); ctx.lineTo(headX + 20, headY + 6); ctx.fill();
      ctx.beginPath();
      ctx.moveTo(headX + 20, headY + 6); ctx.lineTo(headX + 28, headY + 16); ctx.lineTo(headX + 36, headY + 6); ctx.fill();
    } else if (ch === 'mr_satan') {
      // Iconic towering curly afro + sideburns!
      r(ctx, headX - 10, headY - 12, headW + 20, 26, '#090d16');
      r(ctx, headX - 8, headY - 10, headW + 16, 22, p.hair);
      r(ctx, headX - 12, headY - 2, 14, 16, '#090d16');
      r(ctx, headX - 10, headY, 10, 12, p.hair);
      r(ctx, headX + headW - 2, headY - 2, 14, 16, '#090d16');
      r(ctx, headX + headW, headY, 10, 12, p.hair);
      r(ctx, headX + 4, headY - 8, headW - 12, 6, p.hairHi);
      // Bold sideburns
      r(ctx, headX - 2, headY + 12, 6, 18, p.hair);
      r(ctx, headX + headW - 4, headY + 12, 6, 18, p.hair);
    } else {
      r(ctx, headX - 2, headY - 4, headW + 4, 14, '#090d16');
      r(ctx, headX, headY - 2, headW, 11, p.hair);
      r(ctx, headX + 6, headY, headW - 16, 3, p.hairHi);
    }
  } else if (ch === 'piccolo') {
    // Detailed Namekian turban + antennae peeking under
    r(ctx, headX - 4, headY - 8, headW + 8, 18, '#090d16');
    r(ctx, headX - 2, headY - 6, headW + 4, 14, '#f8fafc');
    r(ctx, headX + 14, headY - 6, 12, 12, '#cbd5e1');
    if (p.antennae) {
      ctx.strokeStyle = p.skin;
      ctx.lineWidth = 2.5;
      ctx.beginPath();
      ctx.moveTo(34, headY + 12); ctx.lineTo(28, headY + 22);
      ctx.moveTo(62, headY + 12); ctx.lineTo(68, headY + 22);
      ctx.stroke();
    }
  } else if (ch === 'majin_buu' || ch === 'good_buu' || ch === 'buutenks' || ch === 'buuhan' || ch === 'kid_buu') {
    // Iconic Majin curved head crest tentacle + steam pores
    ctx.strokeStyle = '#090d16';
    ctx.lineWidth = 10;
    ctx.lineCap = 'round';
    ctx.beginPath();
    ctx.moveTo(48, headY + 2);
    ctx.quadraticCurveTo(56, headY - 18, 72, headY - 10);
    ctx.quadraticCurveTo(80, headY - 2, 74, headY + 10);
    ctx.stroke();
    ctx.strokeStyle = p.skin;
    ctx.lineWidth = 6.5;
    ctx.beginPath();
    ctx.moveTo(48, headY + 2);
    ctx.quadraticCurveTo(56, headY - 18, 72, headY - 10);
    ctx.quadraticCurveTo(80, headY - 2, 74, headY + 10);
    ctx.stroke();
    ctx.fillStyle = '#831843';
    r(ctx, headX + 8, headY + 5, 3, 2, '#831843');
    r(ctx, headX + headW - 11, headY + 5, 3, 2, '#831843');
    r(ctx, headX + 13, headY + 1, 2, 2, '#831843');
    r(ctx, headX + headW - 15, headY + 1, 2, 2, '#831843');
    if (ch === 'buutenks' || ch === 'buuhan') {
      // Gold vest collar trim
      r(ctx, headX - 2, headY + headH + 2, 10, 6, '#facc15');
      r(ctx, headX + headW - 8, headY + headH + 2, 10, 6, '#facc15');
    }
  } else if (ch === 'dende' || ch === 'kami' || ch === 'moori') {
    // Expressive Namekian antennae + pointed crown lines
    ctx.strokeStyle = '#090d16';
    ctx.lineWidth = 4.5;
    ctx.beginPath();
    ctx.moveTo(36, headY + 6); ctx.quadraticCurveTo(30, headY - 6, 26, headY + 4);
    ctx.moveTo(60, headY + 6); ctx.quadraticCurveTo(66, headY - 6, 70, headY + 4);
    ctx.stroke();
    ctx.strokeStyle = p.skin;
    ctx.lineWidth = 2.2;
    ctx.beginPath();
    ctx.moveTo(36, headY + 6); ctx.quadraticCurveTo(30, headY - 6, 26, headY + 4);
    ctx.moveTo(60, headY + 6); ctx.quadraticCurveTo(66, headY - 6, 70, headY + 4);
    ctx.stroke();
    r(ctx, headX + 10, headY + 2, headW - 20, 4, p.skinHi);
  } else if (ch === 'kuririn') {
    r(ctx, 41, headY + 9, 2, 2, '#7c2d12');
    r(ctx, 47, headY + 9, 2, 2, '#7c2d12');
    r(ctx, 53, headY + 9, 2, 2, '#7c2d12');
  }

  // Eyebrows, Eyes & Expressions (ALL 16 EXPRESSIONS!)
  const eyeY = headY + (p.baby ? 20 : isYoung ? 19 : 18);
  const leftEyeX = headX + (p.feminine ? 6 : 7);
  const rightEyeX = headX + headW - (p.feminine ? 17 : 18);
  const eyeW = p.baby ? 12 : p.child ? 11 : 10;
  const eyeH = p.baby ? 10 : p.child ? 9 : 8;
  const iris = p.eyeColor || '#0f172a';

  // Rosy blush for baby, affectionate, happy, emotional
  if (p.baby || expression === 'affectionate' || expression === 'emotional' || expression === 'happy') {
    ctx.fillStyle = 'rgba(244, 63, 94, 0.36)';
    ctx.beginPath();
    ctx.ellipse(leftEyeX + 3, eyeY + eyeH + 4, 5, 2.5, 0, 0, Math.PI * 2);
    ctx.ellipse(rightEyeX + eyeW - 3, eyeY + eyeH + 4, 5, 2.5, 0, 0, Math.PI * 2);
    ctx.fill();
  }

  // Tired dark circles under eyes
  if (expression === 'tired') {
    r(ctx, leftEyeX, eyeY + eyeH + 1, eyeW, 2, 'rgba(71, 85, 105, 0.6)');
    r(ctx, rightEyeX, eyeY + eyeH + 1, eyeW, 2, 'rgba(71, 85, 105, 0.6)');
  }

  // Eyes rendering
  if (expression === 'sleeping') {
    ctx.strokeStyle = '#0f172a';
    ctx.lineWidth = 2;
    ctx.beginPath();
    ctx.arc(leftEyeX + eyeW / 2, eyeY + 4, 5, 0.2, Math.PI - 0.2);
    ctx.stroke();
    ctx.beginPath();
    ctx.arc(rightEyeX + eyeW / 2, eyeY + 4, 5, 0.2, Math.PI - 0.2);
    ctx.stroke();
    // Little floating Z
    ctx.fillStyle = '#fef08a';
    ctx.font = 'bold 10px monospace';
    ctx.fillText('z', 72, 22);
    ctx.font = 'bold 8px monospace';
    ctx.fillText('z', 79, 14);
  } else if (expression === 'crying') {
    ctx.strokeStyle = '#0f172a';
    ctx.lineWidth = 2;
    // Tightly squeezed crying eyes
    ctx.beginPath();
    ctx.moveTo(leftEyeX + 1, eyeY + 2); ctx.lineTo(leftEyeX + eyeW - 1, eyeY + 5); ctx.lineTo(leftEyeX + 1, eyeY + 7);
    ctx.moveTo(rightEyeX + eyeW - 1, eyeY + 2); ctx.lineTo(rightEyeX + 1, eyeY + 5); ctx.lineTo(rightEyeX + eyeW - 1, eyeY + 7);
    ctx.stroke();
    // Tear streams
    r(ctx, leftEyeX + 2, eyeY + 6, 3, 12, '#7dd3fc');
    r(ctx, rightEyeX + eyeW - 5, eyeY + 6, 3, 12, '#7dd3fc');
  } else if (expression === 'affectionate' && p.feminine) {
    // Warm softly smiling eyes
    ctx.strokeStyle = '#0f172a';
    ctx.lineWidth = 2.2;
    ctx.beginPath();
    ctx.arc(leftEyeX + eyeW / 2, eyeY + 6, 5, Math.PI + 0.25, -0.25);
    ctx.stroke();
    ctx.beginPath();
    ctx.arc(rightEyeX + eyeW / 2, eyeY + 6, 5, Math.PI + 0.25, -0.25);
    ctx.stroke();
  } else {
    const lidDrop = expression === 'tired' ? 3 : expression === 'annoyed' ? 2 : 0;
    const isWide = expression === 'shocked' || expression === 'scared';
    const eH = isWide ? eyeH + 2 : eyeH - lidDrop;
    // Sclera
    r(ctx, leftEyeX, eyeY + lidDrop, eyeW, eH, '#ffffff');
    r(ctx, rightEyeX, eyeY + lidDrop, eyeW, eH, '#ffffff');
    // Top lash / lid line
    r(ctx, leftEyeX - 1, eyeY + lidDrop - 1, eyeW + 2, p.feminine ? 2.2 : 1.6, '#090d16');
    r(ctx, rightEyeX - 1, eyeY + lidDrop - 1, eyeW + 2, p.feminine ? 2.2 : 1.6, '#090d16');
    // Pupils
    const pupSize = isWide ? 3 : p.baby ? 6 : 5;
    const pupXOff = expression === 'annoyed' ? 1 : Math.floor((eyeW - pupSize) / 2);
    const pupYOff = Math.max(0, Math.floor((eH - pupSize) / 2));
    r(ctx, leftEyeX + pupXOff, eyeY + lidDrop + pupYOff, pupSize, pupSize, iris);
    r(ctx, rightEyeX + pupXOff, eyeY + lidDrop + pupYOff, pupSize, pupSize, iris);
    // Catchlight gleam
    r(ctx, leftEyeX + pupXOff + 1, eyeY + lidDrop + pupYOff + 1, 2, 2, '#ffffff');
    r(ctx, rightEyeX + pupXOff + 1, eyeY + lidDrop + pupYOff + 1, 2, 2, '#ffffff');
    // Glistening tears for emotional / sad
    if (expression === 'emotional' || expression === 'sad') {
      r(ctx, leftEyeX + 1, eyeY + eH - 1, 3, 4, '#bae6fd');
      r(ctx, rightEyeX + eyeW - 4, eyeY + eH - 1, 3, 4, '#bae6fd');
      if (expression === 'emotional') {
        r(ctx, leftEyeX + 2, eyeY + eH + 3, 2, 5, '#7dd3fc');
      }
    }
  }

  // Eyebrows
  const browCol = p.green ? '#14532d' : '#0f172a';
  ctx.fillStyle = browCol;
  ctx.strokeStyle = browCol;
  ctx.lineWidth = p.feminine ? 1.8 : 2.3;
  ctx.beginPath();
  if (expression === 'angry' || expression === 'determined') {
    ctx.moveTo(leftEyeX - 1, eyeY - 6); ctx.lineTo(leftEyeX + eyeW + 1, eyeY - 2);
    ctx.moveTo(rightEyeX + eyeW + 1, eyeY - 6); ctx.lineTo(rightEyeX - 1, eyeY - 2);
  } else if (expression === 'annoyed') {
    ctx.moveTo(leftEyeX - 1, eyeY - 4); ctx.lineTo(leftEyeX + eyeW, eyeY - 2);
    ctx.moveTo(rightEyeX + eyeW + 1, eyeY - 5); ctx.lineTo(rightEyeX, eyeY - 2);
  } else if (expression === 'worried' || expression === 'sad' || expression === 'emotional' || expression === 'injured') {
    ctx.moveTo(leftEyeX, eyeY - 2); ctx.lineTo(leftEyeX + eyeW, eyeY - 6);
    ctx.moveTo(rightEyeX, eyeY - 6); ctx.lineTo(rightEyeX + eyeW, eyeY - 2);
  } else if (expression === 'scared' || expression === 'shocked') {
    ctx.moveTo(leftEyeX - 1, eyeY - 7); ctx.lineTo(leftEyeX + eyeW, eyeY - 8);
    ctx.moveTo(rightEyeX, eyeY - 8); ctx.lineTo(rightEyeX + eyeW + 1, eyeY - 7);
  } else if (expression === 'tired') {
    ctx.moveTo(leftEyeX, eyeY - 2); ctx.lineTo(leftEyeX + eyeW, eyeY - 3);
    ctx.moveTo(rightEyeX, eyeY - 3); ctx.lineTo(rightEyeX + eyeW, eyeY - 2);
  } else {
    ctx.moveTo(leftEyeX, eyeY - 4); ctx.lineTo(leftEyeX + eyeW, eyeY - 4);
    ctx.moveTo(rightEyeX, eyeY - 4); ctx.lineTo(rightEyeX + eyeW, eyeY - 4);
  }
  ctx.stroke();

  // Sweat drop for scared / worried / tired
  if (expression === 'scared' || expression === 'worried' || expression === 'tired') {
    r(ctx, headX + headW - 8, eyeY - 8, 4, 7, '#7dd3fc');
    r(ctx, headX + headW - 7, eyeY - 6, 2, 2, '#ffffff');
  }
  // Cute anger vein mark for annoyed
  if (expression === 'annoyed') {
    ctx.strokeStyle = '#ef4444';
    ctx.lineWidth = 2;
    ctx.beginPath();
    ctx.moveTo(headX + headW - 6, headY + 6); ctx.lineTo(headX + headW - 2, headY + 10);
    ctx.moveTo(headX + headW - 2, headY + 6); ctx.lineTo(headX + headW - 6, headY + 10);
    ctx.stroke();
  }

  // Scouter (Vegeta / Raditz)
  if (p.scouter) {
    r(ctx, rightEyeX - 2, eyeY - 2, eyeW + 10, eyeH + 5, 'rgba(34, 197, 94, 0.72)');
    r(ctx, rightEyeX + 1, eyeY + 1, 5, 2, '#dcfce7');
  }

  // Nose dot
  r(ctx, 47, eyeY + eyeH + 1, 2, 2, p.skinShade);

  if (p.mustache) {
    r(ctx, 36, eyeY + eyeH + 4, 24, 5, '#111827');
  }

  // Mouth
  const mY = eyeY + eyeH + 7;
  if (expression === 'happy' || expression === 'laugh' as Expression) {
    r(ctx, 40, mY, 16, 6, '#7f1d1d');
    r(ctx, 41, mY, 14, 2, '#ffffff');
    r(ctx, 43, mY + 3, 10, 2, '#fb7185');
  } else if (expression === 'smiling' || expression === 'affectionate' || expression === 'emotional') {
    ctx.strokeStyle = '#5c2b29';
    ctx.lineWidth = 2;
    ctx.beginPath();
    ctx.arc(48, mY - 1, 7, 0.25, Math.PI - 0.25);
    ctx.stroke();
  } else if (expression === 'angry') {
    r(ctx, 39, mY - 1, 18, 7, '#7f1d1d');
    r(ctx, 40, mY, 16, 2, '#ffffff');
    r(ctx, 40, mY + 4, 16, 2, '#ffffff');
  } else if (expression === 'crying') {
    r(ctx, 40, mY - 1, 16, 8, '#7f1d1d');
    r(ctx, 42, mY + 3, 12, 3, '#fb7185');
  } else if (expression === 'shocked' || expression === 'scared') {
    r(ctx, 43, mY - 1, 10, 8, '#5c2b29');
    r(ctx, 45, mY + 1, 6, 4, '#991b1b');
  } else if (expression === 'worried' || expression === 'sad' || expression === 'tired' || expression === 'annoyed') {
    ctx.strokeStyle = '#5c2b29';
    ctx.lineWidth = 2;
    ctx.beginPath();
    ctx.arc(48, mY + 5, 6, Math.PI + 0.35, -0.35);
    ctx.stroke();
  } else if (expression === 'injured') {
    r(ctx, 42, mY + 1, 12, 3, '#5c2b29');
    r(ctx, headX + 5, eyeY + 8, 6, 2, '#991b1b');
    r(ctx, headX + headW - 11, eyeY + 6, 5, 2, '#991b1b');
  } else if (expression === 'sleeping') {
    r(ctx, 46, mY + 1, 4, 2, '#5c2b29');
  } else {
    r(ctx, 42, mY + 1, 12, 2, '#5c2b29');
  }

  // Tiny baby Liam peek inside Yoru's arms portrait!
  if (ch === 'yoru_holding_baby') {
    r(ctx, 18, 64, 34, 30, '#090d16');
    r(ctx, 20, 66, 30, 28, '#fef3c7');
    r(ctx, 26, 56, 20, 18, '#090d16');
    r(ctx, 28, 58, 16, 14, '#f8d4b8');
    r(ctx, 27, 52, 18, 8, '#0f172a');
    r(ctx, 32, 64, 2, 2, '#0f172a');
    r(ctx, 40, 64, 2, 2, '#0f172a');
    r(ctx, 35, 68, 4, 2, '#d97706');
  }

  if (p.ikari) {
    ctx.strokeStyle =
      ch === 'liabel_lssj_ikari2'
        ? 'rgba(244, 63, 94, 0.9)'
        : ch === 'liam_ssj4'
          ? 'rgba(251, 113, 133, 0.9)'
          : ch === 'abel_ssj_ikari'
            ? 'rgba(250, 204, 21, 0.9)'
            : 'rgba(74, 222, 128, 0.85)';
    ctx.lineWidth = 3;
    ctx.strokeRect(2, 2, w - 4, h - 4);
    if (ch === 'liabel_lssj_ikari2' || ch === 'abel_ssj_ikari') {
      ctx.strokeStyle = 'rgba(132, 204, 22, 0.7)';
      ctx.lineWidth = 1.5;
      ctx.strokeRect(5, 5, w - 10, h - 10);
    }
  }
}
