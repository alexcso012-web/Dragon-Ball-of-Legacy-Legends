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
}

const CHAR_PALETTES: Record<CharacterId, Palette> = {
  liam_child: {
    hair: '#141824',
    hairHi: '#334155',
    skin: '#f4c7a1',
    skinShade: '#d99e75',
    top: '#1e3a5f',
    topShade: '#152842',
    belt: '#dc2626',
    pants: '#1e3a5f',
    boots: '#7c2d12',
    accent: '#f59e0b',
    hasKanji: true,
    scale: 0.86,
  },
  liam_teen: {
    hair: '#141824',
    hairHi: '#334155',
    skin: '#f4c7a1',
    skinShade: '#d99e75',
    top: '#1e3a5f',
    topShade: '#152842',
    belt: '#dc2626',
    pants: '#1e3a5f',
    boots: '#431407',
    accent: '#f59e0b',
    hasKanji: true,
    scale: 0.96,
  },
  liam: {
    hair: '#111622',
    hairHi: '#3b4a66',
    skin: '#f1c29a',
    skinShade: '#cf9568',
    top: '#1d3a68',
    topShade: '#122645',
    belt: '#dc2626',
    pants: '#1d3a68',
    boots: '#1e293b',
    accent: '#f59e0b',
    hasKanji: true,
    scale: 1.04,
  },
  liam_ikari: {
    hair: '#0c1218',
    hairHi: '#4ade80',
    skin: '#f1c29a',
    skinShade: '#c88d60',
    top: '#122a4e',
    topShade: '#0b1c36',
    belt: '#ef4444',
    pants: '#122a4e',
    boots: '#0f172a',
    accent: '#22c55e',
    hasKanji: true,
    ikariAura: true,
    tallHair: true,
    scale: 1.12,
  },
  yoru: {
    hair: '#2b303a',
    hairHi: '#64748b',
    skin: '#f2caa8',
    skinShade: '#d4a37d',
    top: '#52796f',
    topShade: '#354f52',
    belt: '#fef3c7',
    pants: '#354f52',
    boots: '#451a03',
    accent: '#fef3c7',
  },
  abel: {
    hair: '#0f172a',
    hairHi: '#475569',
    skin: '#ebc09c',
    skinShade: '#c7936a',
    top: '#334155',
    topShade: '#1e293b',
    belt: '#991b1b',
    pants: '#1e293b',
    boots: '#cbd5e1',
    accent: '#cbd5e1',
    hasArmor: true,
    hasCape: true,
    scale: 1.04,
  },
  goku: {
    hair: '#0f172a',
    hairHi: '#334155',
    skin: '#f4c7a1',
    skinShade: '#d99e75',
    top: '#ea580c',
    topShade: '#c2410c',
    belt: '#1d4ed8',
    pants: '#ea580c',
    boots: '#1e3a8a',
    accent: '#1d4ed8',
    scale: 1.03,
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
    scale: 0.84,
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
    scale: 1.1,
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
    hair: '#14b8a6',
    hairHi: '#5eead4',
    skin: '#f8d2b6',
    skinShade: '#dda985',
    top: '#f8fafc',
    topShade: '#cbd5e1',
    belt: '#ef4444',
    pants: '#2563eb',
    boots: '#1e293b',
    accent: '#ef4444',
  },
  bulma_teen: {
    hair: '#14b8a6',
    hairHi: '#5eead4',
    skin: '#fae0c8',
    skinShade: '#dda985',
    top: '#fb7185',
    topShade: '#e11d48',
    belt: '#fef08a',
    pants: '#1e293b',
    boots: '#7c2d12',
    accent: '#fef08a',
    scale: 0.94,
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
};

function px(ctx: CanvasRenderingContext2D, x: number, y: number, w: number, h: number, color: string) {
  ctx.fillStyle = color;
  ctx.fillRect(Math.round(x), Math.round(y), Math.round(w), Math.round(h));
}

function tileBg(ctx: CanvasRenderingContext2D, x: number, y: number, color: string) {
  ctx.fillStyle = color;
  ctx.fillRect(Math.floor(x), Math.floor(y), 33, 33);
}

export function drawCharacterSprite(
  ctx: CanvasRenderingContext2D,
  id: CharacterId,
  x: number,
  y: number,
  dir: Direction,
  walkPhase: number,
  opts?: {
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
    time?: number;
  }
) {
  const pal = CHAR_PALETTES[id] || CHAR_PALETTES.liam;
  const t = opts?.time ?? 0;

  if (id === 'great_ape_vegeta') {
    drawGreatApe(ctx, x, y, dir, walkPhase, opts?.hurtFlash ?? false, t);
    return;
  }

  const sc = pal.scale ?? 1;
  const breathe = Math.sin(t * 2.8 + x * 0.05) * 0.7;
  const leapLift = opts?.leaping ? Math.abs(Math.sin(t * 14)) * 18 + 6 : 0;
  const smileHop = opts?.smiling ? Math.abs(Math.sin(t * 7)) * 2.5 : 0;
  const readyDip = opts?.ready ? -2.2 + Math.sin(t * 8) * 0.8 : 0;
  const bob =
    (opts?.kneeling || opts?.sitting || opts?.falling ? 5 : Math.abs(Math.sin(walkPhase * Math.PI * 2)) * 2.2) -
    breathe * 0.4 +
    leapLift +
    smileHop +
    readyDip;
  const stride = opts?.sitting || opts?.falling || opts?.bowing ? 0 : Math.sin(walkPhase * Math.PI * 2) * 3.5;

  ctx.save();
  ctx.translate(Math.round(x), Math.round(y));

  // Shadow
  ctx.fillStyle = 'rgba(0,0,0,0.34)';
  ctx.beginPath();
  ctx.ellipse(0, 6, 11 * sc, 4.5 * sc, 0, 0, Math.PI * 2);
  ctx.fill();

  // Ikari aura glow
  if (pal.ikariAura || opts?.charging) {
    const auraColor = pal.ikariAura ? 'rgba(34, 197, 94, 0.34)' : 'rgba(56, 189, 248, 0.30)';
    const rimColor = pal.ikariAura ? '#86efac' : '#bae6fd';
    const pulse = 1 + Math.sin(t * 16) * 0.12;
    ctx.fillStyle = auraColor;
    ctx.beginPath();
    ctx.ellipse(0, -10 * sc, 17 * sc * pulse, 23 * sc * pulse, 0, 0, Math.PI * 2);
    ctx.fill();
    for (let i = 0; i < 4; i++) {
      const ang = t * 6 + i * (Math.PI / 2);
      const sx = Math.cos(ang) * 14 * sc;
      const sy = -10 * sc - ((t * 50 + i * 11) % 24);
      px(ctx, sx, sy, 2, 7, rimColor);
    }
  }

  ctx.scale(sc, sc);
  if (opts?.kneeling || opts?.sitting) {
    ctx.translate(0, 5);
  }
  if (opts?.falling) {
    ctx.translate(0, 8);
    ctx.rotate(dir === 'left' ? -1.15 : 1.15);
  } else if (opts?.bowing) {
    ctx.translate(dir === 'left' ? -1 : dir === 'right' ? 1 : 0, 2.5);
    ctx.rotate(dir === 'left' ? -0.18 : 0.18);
  } else if (opts?.ready) {
    ctx.scale(1.06, 0.94);
  }
  const lean = opts?.attacking ? (dir === 'left' ? -3 : dir === 'right' ? 3 : 0) : 0;
  ctx.translate(lean, -bob);

  // Back long hair (Raditz)
  if (pal.longHair) {
    px(ctx, -9, -24, 18, 22, '#0a0f1a');
    px(ctx, -8, -22, 16, 18, pal.hair);
  }

  // Cape (Piccolo / Abel)
  if (pal.hasCape && dir !== 'up') {
    const capeCol = id === 'piccolo' ? '#f8fafc' : '#7f1d1d';
    px(ctx, -10, -14, 20, 16, '#0a0f1a');
    px(ctx, -9, -13, 18, 14, capeCol);
  }

  // Saiyan Tail (Kid Goku)
  if (pal.hasTail) {
    const wag = Math.sin(t * 5.2 + x * 0.04) * 2.5;
    const tx = dir === 'left' ? 7 : -12;
    px(ctx, tx, -6 + wag * 0.3, 6, 3, '#78350f');
    px(ctx, tx + (dir === 'left' ? 4 : -3), -9 + wag, 4, 4, '#92400e');
  }

  // Power Pole (Kid Goku)
  if (pal.hasPowerPole) {
    ctx.save();
    ctx.rotate(-0.55);
    px(ctx, -2, -28, 4, 30, '#0a0f1a');
    px(ctx, -1, -27, 2, 28, '#dc2626');
    ctx.restore();
  }

  // Legs / boots
  const leftLegY = dir === 'up' || dir === 'down' ? stride * 0.5 : stride * 0.7;
  const rightLegY = -leftLegY;
  px(ctx, -6, -3 + leftLegY, 5, 7, '#0a0f1a');
  px(ctx, -5, -3 + leftLegY, 3, 5, pal.pants);
  px(ctx, -5, 1 + leftLegY, 4, 3, pal.boots);

  px(ctx, 1, -3 + rightLegY, 5, 7, '#0a0f1a');
  px(ctx, 2, -3 + rightLegY, 3, 5, pal.pants);
  px(ctx, 1, 1 + rightLegY, 4, 3, pal.boots);

  // Torso outline + fill
  px(ctx, -8, -16, 16, 14, '#0a0f1a');
  px(ctx, -7, -15, 14, 12, pal.top);
  px(ctx, -7, -15, 4, 12, pal.topShade);

  // Accent collar / inner shirt
  if (pal.accent && !pal.hasArmor) {
    px(ctx, -3, -15, 6, 4, pal.accent);
  }

  // Saiyan Armor pauldrons & chestplate
  if (pal.hasArmor) {
    px(ctx, -10, -17, 6, 6, '#0a0f1a');
    px(ctx, -9, -16, 4, 4, pal.accent || '#cbd5e1');
    px(ctx, 4, -17, 6, 6, '#0a0f1a');
    px(ctx, 5, -16, 4, 4, pal.accent || '#cbd5e1');
    px(ctx, -6, -14, 12, 8, pal.top);
    px(ctx, -5, -13, 10, 2, pal.accent || '#e2e8f0');
  }

  // Rebirth kanji 「再生」 emblem on Liam's back!
  if (pal.hasKanji && dir === 'up') {
    px(ctx, -4, -13, 8, 8, '#fef3c7');
    px(ctx, -3, -12, 6, 6, '#dc2626');
    px(ctx, -2, -11, 4, 1, '#fef3c7');
    px(ctx, 0, -11, 1, 4, '#fef3c7');
    px(ctx, -2, -9, 4, 1, '#fef3c7');
  }

  // Belt / sash
  px(ctx, -8, -6, 16, 3, pal.belt);
  if (dir === 'down' && !pal.hasArmor) {
    px(ctx, -2, -4, 4, 4, pal.belt);
  }
  // Monk prayer beads (Baku)
  if (pal.hasBeads && dir !== 'up') {
    for (let i = -4; i <= 4; i += 2) {
      px(ctx, i, -15 + Math.abs(i) * 0.4, 2, 2, '#fde047');
    }
  }

  // Cape on back when facing up
  if (pal.hasCape && dir === 'up') {
    const capeCol = id === 'piccolo' ? '#f8fafc' : '#7f1d1d';
    px(ctx, -10, -15, 20, 17, '#0a0f1a');
    px(ctx, -9, -14, 18, 15, capeCol);
  }

  // Arms + melee strike extension
  const punchOffset = opts?.attacking ? 6 : 0;
  if (dir === 'right') {
    px(ctx, 5, -14, 5 + punchOffset, 5, '#0a0f1a');
    px(ctx, 5, -13, 4 + punchOffset, 3, pal.skin);
  } else if (dir === 'left') {
    px(ctx, -10 - punchOffset, -14, 5 + punchOffset, 5, '#0a0f1a');
    px(ctx, -9 - punchOffset, -13, 4 + punchOffset, 3, pal.skin);
  } else {
    px(ctx, -10, -14, 4, 8, '#0a0f1a');
    px(ctx, -9, -13, 2, 6, pal.skin);
    if (opts?.waving) {
      const waveY = Math.sin(t * 14) * 2.5;
      px(ctx, 6, -24 + waveY, 4, 11, '#0a0f1a');
      px(ctx, 7, -23 + waveY, 2, 9, pal.skin);
    } else if (opts?.ready) {
      px(ctx, 6, -18, 4, 8, '#0a0f1a');
      px(ctx, 7, -17, 2, 6, pal.skin);
    } else {
      px(ctx, 6, -14 - (opts?.attacking ? 2 : 0), 4, 8, '#0a0f1a');
      px(ctx, 7, -13 - (opts?.attacking ? 2 : 0), 2, 6, pal.skin);
    }
  }

  // Head with crisp dark outline and rounded chin highlight
  px(ctx, -7, -27, 14, 11, '#0a0f1a');
  px(ctx, -6, -26, 12, 10, pal.skin);
  px(ctx, -5, -16, 10, 1, '#0a0f1a');
  px(ctx, -5, -20, 10, 4, pal.skinShade);

  // Hair & distinctive silhouettes
  if (!pal.bald) {
    px(ctx, -8, -30, 16, 6, '#0a0f1a');
    px(ctx, -7, -29, 14, 5, pal.hair);
    px(ctx, -4, -29, 6, 2, pal.hairHi);

    if (
      id === 'liam' ||
      id === 'liam_teen' ||
      id === 'liam_child' ||
      id === 'liam_ikari' ||
      id === 'goku' ||
      id === 'goku_child' ||
      id === 'abel'
    ) {
      // Dynamic angled Saiyan spike silhouette
      const spikeH = pal.tallHair ? 7 : 5;
      ctx.fillStyle = pal.hair;
      // Left sweeping spikes
      ctx.beginPath();
      ctx.moveTo(-6, -28); ctx.lineTo(-14, -29); ctx.lineTo(-8, -24); ctx.fill();
      ctx.beginPath();
      ctx.moveTo(-6, -29); ctx.lineTo(-12, -35); ctx.lineTo(-3, -30); ctx.fill();
      // Right sweeping spikes
      ctx.beginPath();
      ctx.moveTo(6, -28); ctx.lineTo(14, -29); ctx.lineTo(8, -24); ctx.fill();
      ctx.beginPath();
      ctx.moveTo(6, -29); ctx.lineTo(12, -35); ctx.lineTo(3, -30); ctx.fill();
      // Crown spikes
      ctx.beginPath();
      ctx.moveTo(-5, -29); ctx.lineTo(-2, -35 - spikeH); ctx.lineTo(2, -29); ctx.fill();
      ctx.beginPath();
      ctx.moveTo(0, -29); ctx.lineTo(4, -36 - spikeH); ctx.lineTo(6, -29); ctx.fill();
      // Signature highlight glint
      ctx.fillStyle = pal.hairHi;
      ctx.beginPath();
      ctx.moveTo(-2, -30); ctx.lineTo(-1, -34 - spikeH * 0.6); ctx.lineTo(1, -30); ctx.fill();
      if (id === 'liam' || id === 'liam_ikari' || id === 'abel') {
        px(ctx, -2, -26, 2, 5, pal.hair); // signature twin front strand
        px(ctx, 2, -26, 1, 3, pal.hair);
      }
    } else if (pal.tallHair) {
      ctx.fillStyle = pal.hair;
      ctx.beginPath();
      ctx.moveTo(-7, -28); ctx.lineTo(-5, -39); ctx.lineTo(0, -34); ctx.lineTo(5, -39); ctx.lineTo(7, -28); ctx.fill();
      px(ctx, -3, -36, 4, 3, pal.hairHi);
    } else if (id === 'bulma' || id === 'bulma_teen') {
      px(ctx, -9, -28, 4, 10, pal.hair);
      px(ctx, 5, -28, 4, 10, pal.hair);
      px(ctx, -7, -29, 14, 2, id === 'bulma_teen' ? '#fb7185' : '#ef4444');
      px(ctx, -5, -27, 10, 2, pal.hairHi);
      if (id === 'bulma_teen') {
        px(ctx, -2, -32, 4, 3, '#fef08a'); // ribbon bow
      }
    } else if (pal.hasHeadband) {
      px(ctx, -7, -26, 14, 2, '#f8fafc');
      const tailWave = Math.sin(t * 9) * 2;
      px(ctx, dir === 'left' ? 7 : -12, -26 + tailWave, 5, 2, '#38bdf8');
    } else if (id === 'yoru') {
      px(ctx, -4, -34, 8, 5, pal.hair);
      px(ctx, -4, -30, 8, 2, '#fef3c7'); // bun cloth ribbon
      px(ctx, 4, -30, 2, 5, '#fef3c7');
    }
  } else if (id === 'piccolo') {
    px(ctx, -8, -31, 16, 6, '#f8fafc'); // turban
    px(ctx, -1, -31, 2, 4, '#cbd5e1');
  } else if (id === 'kuririn') {
    px(ctx, -3, -25, 1, 1, '#7c2d12');
    px(ctx, 0, -25, 1, 1, '#7c2d12');
    px(ctx, 2, -25, 1, 1, '#7c2d12');
  }

  // Expressive Eyes with white sclera + gentle natural blinking
  const isBlinking = !opts?.attacking && !opts?.hurtFlash && Math.sin(t * 0.9 + x * 0.13) > 0.985;
  if (dir !== 'up') {
    const eyeCol = pal.ikariAura ? '#22c55e' : '#0f172a';
    if (isBlinking) {
      if (dir === 'down') {
        px(ctx, -4, -21, 3, 1, pal.hair);
        px(ctx, 1, -21, 3, 1, pal.hair);
      } else {
        const ex = dir === 'left' ? -5 : 2;
        px(ctx, ex, -21, 3, 1, pal.hair);
      }
    } else if (dir === 'down') {
      px(ctx, -4, -22, 3, 3, '#ffffff');
      px(ctx, 1, -22, 3, 3, '#ffffff');
      px(ctx, -3, -22, 2, 3, eyeCol);
      px(ctx, 2, -22, 2, 3, eyeCol);
      // subtle brow line
      px(ctx, -5, -23, 4, 1, pal.hair);
      px(ctx, 1, -23, 4, 1, pal.hair);
    } else {
      const ex = dir === 'left' ? -5 : 2;
      px(ctx, ex, -22, 3, 3, '#ffffff');
      px(ctx, ex + (dir === 'left' ? 0 : 1), -22, 2, 3, eyeCol);
      px(ctx, ex, -23, 3, 1, pal.hair);
    }
    if (pal.hasScouter) {
      px(ctx, 1, -23, 5, 4, 'rgba(34, 197, 94, 0.78)');
      px(ctx, 2, -22, 2, 1, '#dcfce7');
    }
    if (pal.mustache) {
      px(ctx, -4, -18, 8, 2, '#111827');
    }
  }

  // Block energy guard shield
  if (opts?.blocking) {
    ctx.strokeStyle = 'rgba(56, 189, 248, 0.85)';
    ctx.lineWidth = 2;
    ctx.beginPath();
    ctx.arc(0, -13, 16, 0, Math.PI * 2);
    ctx.stroke();
  }

  // White hit flash overlay
  if (opts?.hurtFlash) {
    ctx.fillStyle = 'rgba(255, 255, 255, 0.72)';
    ctx.fillRect(-11, -34, 22, 39);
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
  }
}
