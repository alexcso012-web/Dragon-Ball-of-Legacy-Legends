import type { CharacterId, Direction } from './types';

export interface CharPalette {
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

export interface RenderSpriteOpts {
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

// ---------------------------------------------------------------------------
// Organic GBA *Buu's Fury* Pixel/Vector Primitives
// ---------------------------------------------------------------------------

function shadeHex(hex: string, factor: number): string {
  const m = hex.match(/^#?([0-9a-f]{6})$/i);
  if (!m) return hex;
  const n = parseInt(m[1], 16);
  const r = Math.max(0, Math.min(255, Math.round(((n >> 16) & 255) * factor)));
  const g = Math.max(0, Math.min(255, Math.round(((n >> 8) & 255) * factor)));
  const b = Math.max(0, Math.min(255, Math.round((n & 255) * factor)));
  return `rgb(${r},${g},${b})`;
}

function getOutline(id: CharacterId, pal: CharPalette): string {
  if (pal.greenSkin || id === 'cell_perfect' || id === 'cell_jr') return '#0f2419';
  if (
    id.startsWith('frieza_') ||
    id === 'king_cold' ||
    id === 'mecha_frieza' ||
    id === 'majin_buu' ||
    id === 'good_buu' ||
    id === 'buutenks' ||
    id === 'buuhan' ||
    id === 'kid_buu' ||
    id === 'dodoria' ||
    id === 'ginyu'
  ) {
    return '#2c102e';
  }
  return '#1f140d'; // classic warm charcoal/sepia outline from Buu's Fury sheets
}

function rRect(
  ctx: CanvasRenderingContext2D,
  x: number,
  y: number,
  w: number,
  h: number,
  rad: number,
  fill: string,
  outline?: string,
  lw = 1.25
) {
  ctx.beginPath();
  ctx.roundRect(x, y, w, h, Math.min(rad, w / 2, h / 2));
  ctx.fillStyle = fill;
  ctx.fill();
  if (outline) {
    ctx.strokeStyle = outline;
    ctx.lineWidth = lw;
    ctx.stroke();
  }
}

function oval(
  ctx: CanvasRenderingContext2D,
  cx: number,
  cy: number,
  rx: number,
  ry: number,
  fill: string,
  outline?: string,
  lw = 1.25
) {
  ctx.beginPath();
  ctx.ellipse(cx, cy, Math.max(0.5, rx), Math.max(0.5, ry), 0, 0, Math.PI * 2);
  ctx.fillStyle = fill;
  ctx.fill();
  if (outline) {
    ctx.strokeStyle = outline;
    ctx.lineWidth = lw;
    ctx.stroke();
  }
}

function capsule(
  ctx: CanvasRenderingContext2D,
  x1: number,
  y1: number,
  x2: number,
  y2: number,
  width: number,
  fill: string,
  outline: string,
  lw = 2.2
) {
  ctx.lineCap = 'round';
  ctx.lineJoin = 'round';
  ctx.strokeStyle = outline;
  ctx.lineWidth = width + lw;
  ctx.beginPath();
  ctx.moveTo(x1, y1);
  ctx.lineTo(x2, y2);
  ctx.stroke();

  ctx.strokeStyle = fill;
  ctx.lineWidth = width;
  ctx.beginPath();
  ctx.moveTo(x1, y1);
  ctx.lineTo(x2, y2);
  ctx.stroke();
}

function spikePoly(
  ctx: CanvasRenderingContext2D,
  pts: [number, number][],
  fill: string,
  outline?: string,
  lw = 1.2
) {
  if (pts.length < 3) return;
  ctx.beginPath();
  ctx.moveTo(pts[0][0], pts[0][1]);
  for (let i = 1; i < pts.length; i++) ctx.lineTo(pts[i][0], pts[i][1]);
  ctx.closePath();
  ctx.fillStyle = fill;
  ctx.fill();
  if (outline) {
    ctx.lineJoin = 'round';
    ctx.strokeStyle = outline;
    ctx.lineWidth = lw;
    ctx.stroke();
  }
}

/** Crisp curved white motion swoosh arc like the attached Buu's Fury Goku combat sheet */
function drawCombatArc(
  ctx: CanvasRenderingContext2D,
  cx: number,
  cy: number,
  radius: number,
  startAng: number,
  endAng: number,
  color = 'rgba(255,255,255,0.92)'
) {
  ctx.save();
  ctx.lineCap = 'round';
  ctx.strokeStyle = 'rgba(56, 189, 248, 0.35)';
  ctx.lineWidth = 4.6;
  ctx.beginPath();
  ctx.arc(cx, cy, radius, startAng, endAng);
  ctx.stroke();

  ctx.strokeStyle = color;
  ctx.lineWidth = 2.4;
  ctx.beginPath();
  ctx.arc(cx, cy, radius, startAng + 0.08, endAng - 0.08);
  ctx.stroke();
  ctx.restore();
}

// ---------------------------------------------------------------------------
// Swaddled Baby Bundle (for Yoru cradling newborn Liam)
// ---------------------------------------------------------------------------
export function renderSwaddledBaby(
  ctx: CanvasRenderingContext2D,
  bx: number,
  by: number,
  t: number,
  opts?: { sleeping?: boolean; crying?: boolean; laughing?: boolean }
) {
  const wiggle = opts?.crying
    ? Math.sin(t * 24) * 1.1
    : opts?.laughing
      ? Math.sin(t * 14) * 0.9
      : Math.sin(t * 3.2) * 0.4;
  const ol = '#241710';
  ctx.save();
  ctx.translate(bx, by + wiggle);
  // Warm cream blanket roll
  oval(ctx, 0, 0, 7.2, 4.4, '#fef3c7', ol, 1.2);
  oval(ctx, 1, 1.2, 6, 2.5, '#f2d39b');
  rRect(ctx, -2.5, -4, 3.2, 8, 1.2, '#3b82f6', ol, 0.9);
  // Tiny wagging tail
  const wag = Math.sin(t * 6.5) * 1.4;
  capsule(ctx, 6.2, 0.5, 9.5, -1.5 + wag, 1.9, '#854d0e', ol, 1.4);
  // Rounded baby head
  oval(ctx, -4.8, -3.5, 4.8, 4.2, '#f9d4b4', ol, 1.2);
  oval(ctx, -7, -2.2, 1.3, 0.9, 'rgba(251,113,133,0.65)');
  oval(ctx, -2.6, -2.2, 1.3, 0.9, 'rgba(251,113,133,0.65)');
  // Spiky newborn tuft
  spikePoly(
    ctx,
    [
      [-8.5, -5.2],
      [-7.2, -8.5],
      [-5.2, -6.8],
      [-3.5, -9.2],
      [-2.1, -6.5],
      [-0.4, -5.5],
    ],
    '#141824',
    ol,
    1.0
  );
  if (opts?.sleeping) {
    ctx.strokeStyle = ol;
    ctx.lineWidth = 1;
    ctx.beginPath();
    ctx.moveTo(-6.8, -3.6); ctx.lineTo(-5.2, -3.6);
    ctx.moveTo(-4.1, -3.6); ctx.lineTo(-2.6, -3.6);
    ctx.stroke();
  } else if (opts?.crying) {
    oval(ctx, -5, -1.8, 1.6, 1.1, '#991b1b');
    ctx.fillStyle = '#38bdf8';
    ctx.fillRect(-7.6, -2.8, 1.1, 2.2);
    ctx.fillRect(-2.4, -2.8, 1.1, 2.2);
  } else {
    oval(ctx, -6.1, -3.9, 1.2, 1.4, '#0f172a');
    oval(ctx, -3.4, -3.9, 1.2, 1.4, '#0f172a');
    ctx.fillStyle = '#fff';
    ctx.fillRect(-6.5, -4.7, 1, 1);
    ctx.fillRect(-3.8, -4.7, 1, 1);
  }
  ctx.restore();
}

// ---------------------------------------------------------------------------
// Dedicated Infant & Toddler Liam (rounded Buu's Fury baby/chibi art)
// ---------------------------------------------------------------------------
export function renderLiamBaby(
  ctx: CanvasRenderingContext2D,
  x: number,
  y: number,
  dir: Direction,
  opts?: RenderSpriteOpts
) {
  const t = opts?.time ?? 0;
  const ol = '#241710';
  ctx.save();
  ctx.translate(Math.round(x), Math.round(y));

  oval(ctx, 0, 4.5, 9.2, 3.6, 'rgba(0,0,0,0.28)');

  const bounce = opts?.crying
    ? Math.sin(t * 22) * 1.2
    : opts?.laughing
      ? Math.abs(Math.sin(t * 10)) * 2.5
      : Math.sin(t * 3.5) * 0.5;
  ctx.translate(0, -bounce);

  if (opts?.sleeping) {
    renderSwaddledBaby(ctx, 0, -2, t, { sleeping: true });
    const zy = (t * 10) % 10;
    ctx.fillStyle = '#fef08a';
    ctx.font = 'bold 6px monospace';
    ctx.fillText('z', 7, -8 - zy * 0.6);
    ctx.restore();
    return;
  }

  // Animated curved Saiyan tail
  const wag = Math.sin(t * 6.5) * 2.4;
  const side = dir === 'left' ? 1 : -1;
  capsule(ctx, side * 4.5, -3.5, side * 10.5, -6.5 + wag, 2.2, '#78350f', ol, 1.8);

  if (opts?.crawling) {
    oval(ctx, 0, -4, 8.2, 4.5, '#fef3c7', ol, 1.3);
    rRect(ctx, -2, -7.8, 3.5, 7.6, 1.2, '#3b82f6', ol, 0.9);
    const step = Math.sin(t * 8) * 2;
    oval(ctx, dir === 'left' ? -8 : 8, -2 + step * 0.4, 2.6, 2, '#f8d2b0', ol, 1.1);
  } else {
    // Feet
    oval(ctx, -3.2, 1.4, 2.6, 1.9, '#f8d2b0', ol, 1.1);
    oval(ctx, 3.2, 1.4, 2.6, 1.9, '#f8d2b0', ol, 1.1);
    // Romper torso
    rRect(ctx, -6.2, -9.2, 12.4, 9.6, 4.2, '#fef3c7', ol, 1.3);
    rRect(ctx, -6, -4.4, 12, 3.2, 1.5, '#60a5fa');
    const reachY = opts?.reaching ? -4.5 : 0;
    oval(ctx, -7.2, -6.2 + reachY, 2.2, 2.4, '#f8d2b0', ol, 1.1);
    oval(ctx, 7.2, -6.2 + reachY, 2.2, 2.4, '#f8d2b0', ol, 1.1);
  }

  // Oversized rounded baby head
  const hx = opts?.crawling ? (dir === 'left' ? -4.5 : 4.5) : 0;
  const hy = opts?.crawling ? -12.5 : -15.5;
  oval(ctx, hx, hy, 7.6, 6.8, '#f9d4b4', ol, 1.4);
  oval(ctx, hx, hy + 3.4, 6.2, 2.4, '#ebb893');
  oval(ctx, hx - 4.4, hy + 1.4, 1.6, 1.1, 'rgba(251,113,133,0.62)');
  oval(ctx, hx + 4.4, hy + 1.4, 1.6, 1.1, 'rgba(251,113,133,0.62)');
  // Outlined newborn spiky hair tuft
  spikePoly(
    ctx,
    [
      [hx - 7.5, hy - 2.2],
      [hx - 10, hy - 6],
      [hx - 5.5, hy - 6.8],
      [hx - 3.6, hy - 11.2],
      [hx - 0.5, hy - 7.6],
      [hx + 2.2, hy - 12],
      [hx + 4.8, hy - 6.8],
      [hx + 9.5, hy - 5.8],
      [hx + 7.2, hy - 2.2],
      [hx + 2, hy - 4.8],
      [hx - 2.5, hy - 4.8],
    ],
    '#141824',
    ol,
    1.1
  );
  oval(ctx, hx - 1.5, hy - 7.2, 2.6, 1.2, '#475569');

  if (dir !== 'up') {
    if (opts?.crying) {
      oval(ctx, hx, hy + 2.1, 2.4, 1.7, '#991b1b', ol, 0.9);
      ctx.fillStyle = '#38bdf8';
      ctx.fillRect(hx - 4.8, hy - 0.5, 1.8, 4.2);
      ctx.fillRect(hx + 3.0, hy - 0.5, 1.8, 4.2);
    } else if (opts?.laughing || opts?.smiling) {
      ctx.strokeStyle = ol;
      ctx.lineWidth = 1.3;
      ctx.beginPath();
      ctx.arc(hx - 2.8, hy - 0.3, 1.8, Math.PI, 0);
      ctx.stroke();
      ctx.beginPath();
      ctx.arc(hx + 2.8, hy - 0.3, 1.8, Math.PI, 0);
      ctx.stroke();
      oval(ctx, hx, hy + 2.6, 2, 1.3, '#be123c');
    } else {
      oval(ctx, hx - 2.8, hy - 0.5, 2.1, 2.4, '#ffffff', ol, 0.7);
      oval(ctx, hx + 2.8, hy - 0.5, 2.1, 2.4, '#ffffff', ol, 0.7);
      oval(ctx, hx - 2.6, hy - 0.3, 1.4, 1.9, '#111827');
      oval(ctx, hx + 2.6, hy - 0.3, 1.4, 1.9, '#111827');
      ctx.fillStyle = '#fff';
      ctx.fillRect(hx - 3.3, hy - 1.5, 1.2, 1.2);
      ctx.fillRect(hx + 1.9, hy - 1.5, 1.2, 1.2);
    }
  }
  ctx.restore();
}

export function renderLiamToddler(
  ctx: CanvasRenderingContext2D,
  x: number,
  y: number,
  dir: Direction,
  walkPhase: number,
  opts?: RenderSpriteOpts
) {
  const t = opts?.time ?? 0;
  const ol = '#241710';
  ctx.save();
  ctx.translate(Math.round(x), Math.round(y));

  oval(ctx, 0, 5, 9.5, 3.8, 'rgba(0,0,0,0.3)');

  const wobble = opts?.wobbling ? Math.sin(t * 10) * 0.14 : 0;
  const scareShake = opts?.scared ? Math.sin(t * 32) * 1.3 : 0;
  const bob = opts?.sitting || opts?.crawling ? 3 : Math.abs(Math.sin(walkPhase * Math.PI * 2)) * 2.2;
  ctx.translate(scareShake, -bob);
  if (wobble) ctx.rotate(wobble);

  const wag = Math.sin(t * 7) * 3;
  const side = dir === 'left' ? 1 : -1;
  capsule(ctx, side * 4.8, -4.5, side * 12, -8.5 + wag, 2.3, '#78350f', ol, 1.8);

  if (opts?.crawling) {
    rRect(ctx, -8, -8, 16, 8, 4, '#3b82f6', ol, 1.3);
    rRect(ctx, -2, -7.5, 4, 7, 1.5, '#fef3c7');
  } else {
    const stride = opts?.sitting ? 0 : Math.sin(walkPhase * Math.PI * 2) * 3;
    // Rounded toddler boots & legs
    capsule(ctx, -3.5, -2.5, -3.5, 2.2 + stride * 0.55, 4.2, '#1e3a5f', ol, 1.8);
    oval(ctx, -3.8, 3.2 + stride * 0.55, 3, 1.9, '#92400e', ol, 1.1);
    capsule(ctx, 3.5, -2.5, 3.5, 2.2 - stride * 0.55, 4.2, '#1e3a5f', ol, 1.8);
    oval(ctx, 3.8, 3.2 - stride * 0.55, 3, 1.9, '#92400e', ol, 1.1);

    // Blue tunic + sash
    rRect(ctx, -6.8, -13, 13.6, 11.2, 4, '#3b82f6', ol, 1.35);
    rRect(ctx, -3.4, -12.6, 6.8, 4, 2, '#fef3c7');
    rRect(ctx, -6.4, -5.2, 12.8, 2.8, 1.2, '#fde047', ol, 0.9);
    const armLift = opts?.wobbling ? -5 : opts?.reaching ? -6 : opts?.scared ? -4 : 0;
    capsule(ctx, -7.2, -10.5, -9.2, -5.5 + armLift, 3.2, '#f8d2b0', ol, 1.8);
    capsule(ctx, 7.2, -10.5, 9.2, -5.5 + armLift, 3.2, '#f8d2b0', ol, 1.8);
  }

  const hx = opts?.crawling ? (dir === 'left' ? -5 : 5) : 0;
  const hy = opts?.crawling ? -14.5 : -19.5;
  oval(ctx, hx, hy, 7.4, 6.6, '#f8d2b0', ol, 1.4);
  oval(ctx, hx - 4.3, hy + 1.5, 1.6, 1.1, 'rgba(251,113,133,0.58)');
  oval(ctx, hx + 4.3, hy + 1.5, 1.6, 1.1, 'rgba(251,113,133,0.58)');
  spikePoly(
    ctx,
    [
      [hx - 7.5, hy - 1.5],
      [hx - 12.2, hy - 4.2],
      [hx - 8.5, hy - 5.8],
      [hx - 10.5, hy - 10.2],
      [hx - 4.5, hy - 7.5],
      [hx - 1.2, hy - 12.6],
      [hx + 2.2, hy - 7.8],
      [hx + 6.4, hy - 11.4],
      [hx + 6.8, hy - 6.5],
      [hx + 12, hy - 4.8],
      [hx + 7.5, hy - 1.2],
      [hx + 2.5, hy - 4.5],
      [hx - 2.5, hy - 4.5],
    ],
    '#141824',
    ol,
    1.15
  );
  oval(ctx, hx - 1.2, hy - 7.5, 2.8, 1.2, '#3b4a66');

  if (dir !== 'up') {
    oval(ctx, hx - 2.8, hy - 0.5, 2.1, 2.4, '#ffffff', ol, 0.7);
    oval(ctx, hx + 2.8, hy - 0.5, 2.1, 2.4, '#ffffff', ol, 0.7);
    oval(ctx, hx - 2.6, hy - 0.3, 1.4, 1.9, '#111827');
    oval(ctx, hx + 2.6, hy - 0.3, 1.4, 1.9, '#111827');
    ctx.fillStyle = '#fff';
    ctx.fillRect(hx - 3.3, hy - 1.4, 1.2, 1.2);
    ctx.fillRect(hx + 1.9, hy - 1.4, 1.2, 1.2);
    if (opts?.smiling || opts?.laughing) oval(ctx, hx, hy + 2.6, 2.2, 1.4, '#b91c1c');
    else {
      ctx.strokeStyle = ol;
      ctx.lineWidth = 1;
      ctx.beginPath();
      ctx.moveTo(hx - 1.5, hy + 3.2);
      ctx.lineTo(hx + 1.5, hy + 3.2);
      ctx.stroke();
    }
  }
  ctx.restore();
}

// ---------------------------------------------------------------------------
// Dedicated Great Ape Vegeta (muscular rounded Oozaru beast)
// ---------------------------------------------------------------------------
export function renderGreatApe(
  ctx: CanvasRenderingContext2D,
  x: number,
  y: number,
  dir: Direction,
  walkPhase: number,
  hurtFlash: boolean,
  time: number
) {
  const ol = '#241108';
  const fur = '#6d2e14';
  const furDark = '#431a09';
  const furHi = '#9a4722';
  const bob = Math.abs(Math.sin(walkPhase * Math.PI * 2)) * 3.5;
  const breath = Math.sin(time * 2.5) * 1.2;
  ctx.save();
  ctx.translate(Math.round(x), Math.round(y));

  oval(ctx, 0, 8, 34, 12, 'rgba(0,0,0,0.42)');
  ctx.translate(0, -bob);

  // Massive curling tail
  const wag = Math.sin(time * 3.6) * 6;
  capsule(ctx, dir === 'left' ? 16 : -16, -6, dir === 'left' ? 40 : -40, -18 + wag, 7, furDark, ol, 3);

  // Heavy legs & feet
  const stride = Math.sin(walkPhase * Math.PI * 2) * 5;
  capsule(ctx, -14, -6, -15, 6 + stride, 13, fur, ol, 3);
  capsule(ctx, 14, -6, 15, 6 - stride, 13, fur, ol, 3);
  oval(ctx, -16, 8 + stride, 9, 4.5, '#5b2610', ol, 2);
  oval(ctx, 16, 8 - stride, 9, 4.5, '#5b2610', ol, 2);

  // Huge torso & white/gold Saiyan armor
  oval(ctx, 0, -24 - breath * 0.4, 26, 22, fur, ol, 3);
  rRect(ctx, -18, -42 - breath * 0.4, 36, 24, 6, '#e2e8f0', ol, 2.5);
  rRect(ctx, -17, -40 - breath * 0.4, 34, 7, 3, '#f59e0b', ol, 1.5);
  rRect(ctx, -14, -30 - breath * 0.4, 12, 8, 2, '#94a3b8');
  rRect(ctx, 2, -30 - breath * 0.4, 12, 8, 2, '#94a3b8');

  // Giant Saiyan shoulder pads
  oval(ctx, -23, -38 - breath * 0.4, 10, 9, '#f8fafc', ol, 2.5);
  oval(ctx, 23, -38 - breath * 0.4, 10, 9, '#f8fafc', ol, 2.5);

  // Massive gorilla arms
  capsule(ctx, -24, -32, -32, -8 - stride * 0.6, 11, fur, ol, 3);
  capsule(ctx, 24, -32, 32, -8 + stride * 0.6, 11, fur, ol, 3);
  oval(ctx, -32, -4 - stride * 0.6, 6.5, 5.5, '#5b2610', ol, 2);
  oval(ctx, 32, -4 + stride * 0.6, 6.5, 5.5, '#5b2610', ol, 2);

  // Ape head & snarling muzzle
  const hy = -54 - breath * 0.6;
  oval(ctx, -14, hy - 2, 5.5, 6, furDark, ol, 2);
  oval(ctx, 14, hy - 2, 5.5, 6, furDark, ol, 2);
  oval(ctx, 0, hy, 15.5, 13.5, fur, ol, 3);
  spikePoly(
    ctx,
    [
      [-10, hy - 9],
      [-5, hy - 18],
      [0, hy - 13],
      [5, hy - 19],
      [11, hy - 9],
    ],
    furHi,
    ol,
    2
  );
  if (dir !== 'up') {
    oval(ctx, 0, hy + 5, 11, 7, '#a16207', ol, 2);
    // Glowing fierce red eyes
    oval(ctx, -6, hy - 2, 3.8, 2.6, '#ef4444', '#7f1d1d', 1.2);
    oval(ctx, 6, hy - 2, 3.8, 2.6, '#ef4444', '#7f1d1d', 1.2);
    oval(ctx, -5.5, hy - 2.3, 1.4, 1.4, '#fef08a');
    oval(ctx, 6.5, hy - 2.3, 1.4, 1.4, '#fef08a');
    // Snarling fangs
    rRect(ctx, -6, hy + 5.5, 12, 4.5, 1.5, '#450a0a', ol, 1.2);
    ctx.fillStyle = '#fef3c7';
    ctx.fillRect(-5, hy + 5.8, 2.2, 2.8);
    ctx.fillRect(2.8, hy + 5.8, 2.2, 2.8);
  }

  if (hurtFlash) {
    ctx.save();
    ctx.globalCompositeOperation = 'source-atop';
    ctx.fillStyle = 'rgba(255,255,255,0.65)';
    ctx.fillRect(-42, -76, 84, 92);
    ctx.restore();
  }
  ctx.restore();
}

// ---------------------------------------------------------------------------
// Dedicated Buu's Fury Styled Character Renderer (ALL 82 remaining CharacterIds)
// ---------------------------------------------------------------------------
export function renderBuusFuryCharacter(
  ctx: CanvasRenderingContext2D,
  id: CharacterId,
  pal: CharPalette,
  x: number,
  y: number,
  dir: Direction,
  walkPhase: number,
  opts?: RenderSpriteOpts
) {
  const t = opts?.time ?? 0;
  const ol = getOutline(id, pal);

  // Archetype classification
  type Build = 'child' | 'teen' | 'female' | 'slender' | 'compact' | 'adult' | 'muscular' | 'fat_buu';
  const BUILD_MAP: Partial<Record<CharacterId, Build>> = {
    liam_child: 'child',
    gohan: 'child',
    goten: 'child',
    trunks_kid: 'child',
    bra: 'child',
    ayame: 'child',
    renji_kid: 'child',
    villager_kid: 'child',
    dende: 'child',
    goku_child: 'child',
    guldo: 'child',
    cell_jr: 'child',
    junior_fighter_a: 'child',
    junior_fighter_b: 'child',
    kid_buu: 'compact',
    liam_teen: 'teen',
    bulma_teen: 'teen',
    yoru: 'female',
    yoru_holding_baby: 'female',
    bulma: 'female',
    hana: 'female',
    majin_buu: 'fat_buu',
    good_buu: 'fat_buu',
    nappa: 'muscular',
    recoome: 'muscular',
    dodoria: 'muscular',
    burter: 'muscular',
    king_cold: 'muscular',
    frieza_2: 'muscular',
    frieza_3: 'muscular',
    cell_perfect: 'muscular',
    buuhan: 'muscular',
    buutenks: 'adult',
    liam_lssj: 'muscular',
    liam_lssj_fp: 'muscular',
    liam_lssj2: 'muscular',
    liam_lssj3: 'muscular',
    abel_lssj: 'muscular',
    abel_lssj2: 'muscular',
    abel_ssj_ikari: 'muscular',
    liabel_lssj_ikari2: 'muscular',
    fighter_a: 'muscular',
    fighter_d: 'muscular',
    android_19: 'muscular',
    mr_satan: 'muscular',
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
  const build: Build = BUILD_MAP[id] ?? 'adult';

  // Heroic GBA *Buu's Fury* rounded proportions (~2.2–2.6 heads tall)
  const SPECS: Record<
    Build,
    { torsoW: number; waistW: number; torsoH: number; headRx: number; headRy: number; legW: number; legH: number; armW: number; armLen: number }
  > = {
    child: { torsoW: 11.5, waistW: 10, torsoH: 9.5, headRx: 7.4, headRy: 6.4, legW: 4.1, legH: 6.4, armW: 3.1, armLen: 7.2 },
    teen: { torsoW: 13.5, waistW: 10.5, torsoH: 11.5, headRx: 7.1, headRy: 6.2, legW: 4.4, legH: 7.5, armW: 3.4, armLen: 8.6 },
    female: { torsoW: 12.2, waistW: 9.0, torsoH: 11.5, headRx: 6.9, headRy: 6.1, legW: 3.9, legH: 7.6, armW: 2.9, armLen: 8.2 },
    slender: { torsoW: 13.6, waistW: 9.6, torsoH: 12.4, headRx: 6.9, headRy: 6.1, legW: 4.2, legH: 8.4, armW: 3.1, armLen: 9.0 },
    compact: { torsoW: 13.4, waistW: 11.8, torsoH: 10.5, headRx: 7.2, headRy: 6.3, legW: 4.4, legH: 6.6, armW: 3.5, armLen: 7.6 },
    adult: { torsoW: 15.6, waistW: 11.2, torsoH: 12.6, headRx: 7.2, headRy: 6.3, legW: 4.9, legH: 8.2, armW: 3.9, armLen: 9.2 },
    muscular: { torsoW: 18.6, waistW: 12.6, torsoH: 13.6, headRx: 7.3, headRy: 6.3, legW: 5.6, legH: 8.4, armW: 4.7, armLen: 9.6 },
    fat_buu: { torsoW: 20.5, waistW: 21.0, torsoH: 14.5, headRx: 7.8, headRy: 6.8, legW: 5.5, legH: 7.0, armW: 4.6, armLen: 8.8 },
  };
  const S = SPECS[build];
  const sc = pal.scale ?? 1;

  // Flags
  const isBuu =
    id === 'majin_buu' || id === 'good_buu' || id === 'buutenks' || id === 'buuhan' || id === 'kid_buu';
  const isFatBuu = id === 'majin_buu' || id === 'good_buu';
  const isMrSatan = id === 'mr_satan';
  const isVegetto = id === 'vegetto';
  const isYoru = id === 'yoru' || id === 'yoru_holding_baby';
  const isHoldingBaby = id === 'yoru_holding_baby' || Boolean(opts?.holdingBaby);
  const isBulma = id === 'bulma' || id === 'bulma_teen';
  const isBra = id === 'bra';
  const isAyame = id === 'ayame';
  const isRenji = id === 'renji_kid';
  const isHana = id === 'hana';
  const isGoku = id === 'goku' || id === 'goku_child' || id === 'goku_ssj' || id === 'goten';
  const isLiamFamily = id.startsWith('liam');
  const isAbelFamily = id.startsWith('abel');
  const isLiabelFamily = id.startsWith('liabel');
  const isSsj3 = id === 'liam_lssj3';
  const isSsj4 = id === 'liam_ssj4';
  const isVegeta = id === 'vegeta';
  const isPiccolo = id === 'piccolo';
  const isCell = id === 'cell_perfect' || id === 'cell_jr';
  const isFriezaClan =
    id.startsWith('frieza_') || id === 'mecha_frieza' || id === 'king_cold';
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

  // Fluid motion curves
  const breathe = Math.sin(t * 2.9 + x * 0.04) * 0.55;
  const runBoost = opts?.running ? 1.5 : 1;
  const walkCycle = Math.sin(walkPhase * Math.PI * 2);
  const stride = opts?.sitting || opts?.falling || opts?.bowing ? 0 : walkCycle * 3.8 * runBoost;
  const leapLift = opts?.leaping ? Math.abs(Math.sin(t * 14)) * 16 + 5 : 0;
  const smileHop = opts?.smiling || opts?.laughing ? Math.abs(Math.sin(t * 7)) * 1.8 : 0;
  const readyDip = opts?.ready ? -1.8 + Math.sin(t * 8) * 0.6 : 0;
  const hurtRecoil = opts?.hurtFlash ? (dir === 'left' ? 3.5 : dir === 'right' ? -3.5 : -1) : 0;
  const bob =
    (opts?.kneeling || opts?.sitting || opts?.falling ? 4.5 : Math.abs(walkCycle) * (opts?.running ? 3.1 : 1.7)) -
    breathe * 0.35 +
    leapLift +
    smileHop +
    readyDip -
    (opts?.tired ? 2.2 : 0);

  const hipY = -S.legH + 2.5;
  const torsoTop = hipY - S.torsoH + 2;
  const headCy = torsoTop - S.headRy + 0.5;
  const halfTw = S.torsoW / 2;

  ctx.save();
  ctx.translate(Math.round(x + (opts?.scared ? Math.sin(t * 32) * 1.2 : 0) + hurtRecoil), Math.round(y));

  // Soft ground contact shadow
  oval(ctx, 0, 5.5, (S.torsoW * 0.56 + 1.5) * sc, 4.1 * sc, 'rgba(0,0,0,0.34)');

  // Layered Aura FX (Kaioken / LSSJ / LSSJ2 / SSJ3 / SSJ4 / Ikari / Charge)
  const kLvl = opts?.kaiokenLevel ?? 0;
  const showLssj2 = Boolean(pal.lssj2Aura || opts?.lssj2 || id === 'liam_lssj3' || id === 'liabel_lssj_ikari2');
  const showLssj = Boolean(pal.lssjAura || opts?.lssj || showLssj2);
  const showKaioken = Boolean(pal.kaiokenAura || kLvl > 0);
  if (showLssj || isSsj4 || showKaioken || pal.ikariAura || opts?.charging) {
    const pulse = 1 + Math.sin(t * (showLssj2 ? 26 : 19)) * 0.16;
    let inner = 'rgba(186, 230, 253, 0.55)';
    let outer = 'rgba(56, 189, 248, 0.0)';
    let mid = 'rgba(56, 189, 248, 0.34)';
    if (isSsj4) {
      inner = 'rgba(253, 224, 71, 0.65)';
      mid = 'rgba(225, 29, 72, 0.42)';
      outer = 'rgba(190, 18, 60, 0)';
    } else if (id === 'abel_ssj_ikari') {
      inner = 'rgba(254, 240, 138, 0.72)';
      mid = 'rgba(52, 211, 153, 0.42)';
      outer = 'rgba(16, 185, 129, 0)';
    } else if (id === 'liabel_lssj_ikari2') {
      inner = 'rgba(254, 249, 195, 0.76)';
      mid = 'rgba(244, 63, 94, 0.44)';
      outer = 'rgba(52, 211, 153, 0)';
    } else if (showLssj) {
      inner = showLssj2 ? 'rgba(254, 249, 195, 0.78)' : 'rgba(254, 240, 138, 0.68)';
      mid = showLssj2 ? 'rgba(132, 204, 22, 0.44)' : 'rgba(52, 211, 153, 0.38)';
      outer = 'rgba(16, 185, 129, 0)';
    } else if (showKaioken) {
      inner = 'rgba(254, 202, 202, 0.56)';
      mid = 'rgba(239, 68, 68, 0.44)';
      outer = 'rgba(220, 38, 38, 0)';
    } else if (pal.ikariAura) {
      inner = 'rgba(187, 247, 208, 0.55)';
      mid = 'rgba(34, 197, 94, 0.36)';
      outer = 'rgba(22, 163, 74, 0)';
    }
    const rAura = (showLssj2 ? 39 : 33) * sc * pulse;
    const grd = ctx.createRadialGradient(0, -14 * sc, 3, 0, -14 * sc, rAura);
    grd.addColorStop(0, inner);
    grd.addColorStop(0.55, mid);
    grd.addColorStop(1, outer);
    ctx.fillStyle = grd;
    ctx.beginPath();
    ctx.arc(0, -14 * sc, rAura, 0, Math.PI * 2);
    ctx.fill();

    // Bio-electric lightning arcs for SSJ2/SSJ3/Ikari2/SSJ4
    if (showLssj2 || id === 'abel_ssj_ikari') {
      ctx.strokeStyle = id === 'liabel_lssj_ikari2' ? '#fda4af' : '#fef9c3';
      ctx.lineWidth = 1.5;
      const lx0 = Math.sin(t * 29) * 14 * sc;
      const ly0 = -29 * sc + Math.cos(t * 23) * 5;
      ctx.beginPath();
      ctx.moveTo(lx0, ly0);
      ctx.lineTo(lx0 + 5, ly0 + 9);
      ctx.lineTo(lx0 - 4, ly0 + 16);
      ctx.lineTo(lx0 + 4, ly0 + 25);
      ctx.stroke();
    }
    // Rising Ki flame wisps
    const wisps = showLssj ? 8 : 5;
    for (let i = 0; i < wisps; i++) {
      const ang = t * 9 + i * ((Math.PI * 2) / wisps);
      const sx = Math.cos(ang) * 16 * sc;
      const sy = -8 * sc - ((t * 68 + i * 11) % 30);
      ctx.fillStyle = i % 2 === 0 ? inner : mid;
      ctx.beginPath();
      ctx.ellipse(sx, sy, 1.5, 4.8, 0, 0, Math.PI * 2);
      ctx.fill();
    }
  }

  ctx.scale(sc, sc);
  if (opts?.kneeling || opts?.sitting) ctx.translate(0, 4.5);
  if (opts?.falling) {
    ctx.translate(0, 7);
    ctx.rotate(dir === 'left' ? -1.18 : 1.18);
  } else if (opts?.bowing) {
    ctx.translate(dir === 'left' ? -1 : dir === 'right' ? 1 : 0, 2);
    ctx.rotate(dir === 'left' ? -0.18 : 0.18);
  } else if (opts?.running) {
    ctx.rotate(dir === 'left' ? -0.18 : dir === 'right' ? 0.18 : 0);
  } else if (opts?.hurtFlash) {
    ctx.rotate(dir === 'left' ? 0.1 : dir === 'right' ? -0.1 : 0);
  }
  const leanX = opts?.attacking ? (dir === 'left' ? -3.2 : dir === 'right' ? 3.2 : 0) : 0;
  ctx.translate(leanX, -bob);

  // Facing flip factor for asymmetrical side profiles
  const faceX = dir === 'left' ? -1 : dir === 'right' ? 1 : 0;

  // --- BACK LAYERS (wings, tails, weapons, long hair, capes) ---
  // Cell insectoid wings
  if (isCell) {
    const wingW = id === 'cell_jr' ? 7 : 10.5;
    const wingH = id === 'cell_jr' ? 12 : 17.5;
    const wFill = id === 'cell_jr' ? '#075985' : '#0f172a';
    spikePoly(ctx, [[-3, torsoTop + 2], [-3 - wingW, torsoTop - 3], [-4 - wingW * 0.8, torsoTop + wingH], [-2, torsoTop + 10]], wFill, ol, 1.2);
    spikePoly(ctx, [[3, torsoTop + 2], [3 + wingW, torsoTop - 3], [4 + wingW * 0.8, torsoTop + wingH], [2, torsoTop + 10]], wFill, ol, 1.2);
  }

  // Future Trunks red scabbard sword across back
  if (id === 'trunks_future') {
    ctx.save();
    ctx.rotate(-0.6);
    rRect(ctx, -2, -29, 4, 27, 1.2, '#dc2626', ol, 1.2);
    rRect(ctx, -3.5, -31.5, 7, 3, 1, '#facc15', ol, 1);
    rRect(ctx, -1.4, -36, 2.8, 5, 1, '#334155', ol, 1);
    ctx.restore();
  }

  // Kid Goku Power Pole
  if (pal.hasPowerPole) {
    ctx.save();
    ctx.rotate(-0.56);
    rRect(ctx, -1.6, -29, 3.2, 29, 1.4, '#dc2626', ol, 1.2);
    ctx.restore();
  }

  // Flowing tail (Saiyan / Frieza / Cell / Hana / SSJ4)
  if (pal.hasTail || isSsj4) {
    const wag = Math.sin(t * 5.4 + x * 0.04) * 3.2;
    const side = dir === 'left' ? 1 : -1;
    const tCol = isSsj4 ? '#be123c' : isFriezaClan ? pal.skin : '#7c3f18';
    capsule(ctx, side * 4.5, hipY + 1, side * 12.5, hipY - 3.5 + wag, 2.6, tCol, ol, 1.9);
    if (isFriezaClan) {
      oval(ctx, side * 13.5, hipY - 4 + wag, 2.3, 2.0, pal.accent || '#9333ea', ol, 1.0);
    }
  }

  // Back Cape (facing down/side)
  if (pal.hasCape && dir !== 'up' && !isCell) {
    const cCol = isPiccolo || id === 'kami' ? '#f8fafc' : id === 'zarbon' ? '#1d4ed8' : isFatBuu ? '#6d28d9' : '#991b1b';
    const cShade = isPiccolo || id === 'kami' ? '#cbd5e1' : id === 'zarbon' ? '#1e3a8a' : isFatBuu ? '#4c1d95' : '#450a0a';
    const sway = Math.sin(t * 4.2 + x * 0.04) * 1.6;
    spikePoly(
      ctx,
      [
        [-halfTw - 1, torsoTop + 1],
        [halfTw + 1, torsoTop + 1],
        [halfTw + 4.5 + sway, hipY + 5],
        [-halfTw - 4.5 + sway, hipY + 5],
      ],
      cCol,
      ol,
      1.3
    );
    spikePoly(
      ctx,
      [
        [-halfTw - 1, torsoTop + 1],
        [-halfTw + 3, torsoTop + 1],
        [-halfTw + 1 + sway, hipY + 5],
        [-halfTw - 4.2 + sway, hipY + 5],
      ],
      cShade
    );
  }

  // Cascading SSJ3 waist-length golden mane behind torso!
  if (isSsj3) {
    const sway = Math.sin(t * 4.5) * 1.8;
    spikePoly(
      ctx,
      [
        [-9.5, headCy - 2],
        [-13.5 + sway, torsoTop + 6],
        [-10 + sway, hipY + 6],
        [-5 + sway, hipY + 2],
        [-2 + sway, hipY + 7],
        [2 + sway, hipY + 3],
        [6 + sway, hipY + 7],
        [10 + sway, hipY + 2],
        [13.5 + sway, torsoTop + 6],
        [9.5, headCy - 2],
      ],
      pal.hair,
      ol,
      1.25
    );
    // Highlight streaks in SSJ3 mane
    ctx.strokeStyle = '#fef9c3';
    ctx.lineWidth = 1.4;
    ctx.beginPath();
    ctx.moveTo(-4, headCy + 4); ctx.lineTo(-5 + sway, hipY + 1);
    ctx.moveTo(4, headCy + 4); ctx.lineTo(5 + sway, hipY + 1);
    ctx.stroke();
  }

  // Back long hair (Raditz / Hana / Bra / Ayame / Zarbon / Jeice / #17 / #20 / SSJ4)
  if ((pal.longHair || isBra || isAyame || isSsj4) && !isSsj3) {
    const len = id === 'raditz' ? 26 : isBra || isHana || isSsj4 ? 19 : id === 'android_17' ? 12 : 16;
    const hw = id === 'raditz' ? 11.5 : 8.8;
    const sway = Math.sin(t * 3.8 + x * 0.05) * 1.2;
    spikePoly(
      ctx,
      [
        [-hw, headCy],
        [-hw - 1.8 + sway, headCy + len],
        [-hw * 0.4 + sway, headCy + len - 2],
        [0 + sway, headCy + len + (id === 'raditz' ? 3 : 0.5)],
        [hw * 0.4 + sway, headCy + len - 2],
        [hw + 1.8 + sway, headCy + len],
        [hw, headCy],
      ],
      pal.hair,
      ol,
      1.25
    );
  }

  // --- LEGS & BOOTS (smooth capsule thighs + cuffed boots) ---
  const lOff = dir === 'left' || dir === 'right' ? stride * 0.8 : stride * 0.52;
  const rOff = -lOff;
  const legSpread = build === 'fat_buu' ? 5.6 : build === 'muscular' ? 5.2 : build === 'child' ? 3.5 : 4.2;
  const drawBootedLeg = (lx: number, ly: number, facingSide: number) => {
    capsule(ctx, lx, hipY - 0.5, lx + (opts?.running ? facingSide * 1.4 : 0), 0.2 + ly, S.legW, pal.pants, ol, 2.2);
    // Knee shading crease
    ctx.strokeStyle = shadeHex(pal.pants, 0.72);
    ctx.lineWidth = 1.1;
    ctx.beginPath();
    ctx.moveTo(lx - S.legW * 0.3, -2.5 + ly * 0.5);
    ctx.lineTo(lx + S.legW * 0.3, -2.5 + ly * 0.5);
    ctx.stroke();
    // Rounded Buu's Fury combat boot + toe + trim cuff
    const toeX = lx + (facingSide !== 0 ? facingSide * 1.6 : 0);
    oval(ctx, toeX, 2.2 + ly, S.legW * 0.68, 2.5, pal.boots, ol, 1.2);
    rRect(ctx, lx - S.legW * 0.55, -0.5 + ly, S.legW * 1.1, 2.0, 0.8, pal.accent || pal.boots, ol, 0.8);
  };
  drawBootedLeg(-legSpread, lOff, faceX);
  drawBootedLeg(legSpread, rOff, faceX);

  // --- SKIRTS & TUNIC HEMS ---
  if (isYoru) {
    spikePoly(
      ctx,
      [
        [-S.waistW * 0.55, hipY - 2],
        [S.waistW * 0.55, hipY - 2],
        [S.waistW * 0.85, 0.5],
        [-S.waistW * 0.85, 0.5],
      ],
      '#3a6354',
      ol,
      1.25
    );
    ctx.fillStyle = '#fef3c7';
    ctx.fillRect(-1.1, hipY - 2, 2.2, 6.2);
  } else if (id === 'bulma_teen' || isBra) {
    spikePoly(
      ctx,
      [
        [-S.waistW * 0.56, hipY - 3],
        [S.waistW * 0.56, hipY - 3],
        [S.waistW * 0.78, hipY + 3.2],
        [-S.waistW * 0.78, hipY + 3.2],
      ],
      id === 'bulma_teen' ? '#f43f5e' : '#f8fafc',
      ol,
      1.2
    );
  } else if (isAyame) {
    spikePoly(
      ctx,
      [
        [-S.waistW * 0.56, hipY - 2.5],
        [S.waistW * 0.56, hipY - 2.5],
        [S.waistW * 0.82, 0.2],
        [-S.waistW * 0.82, 0.2],
      ],
      '#fef3c7',
      ol,
      1.15
    );
  } else if (isHana) {
    rRect(ctx, -S.waistW * 0.62, hipY - 2.5, S.waistW * 1.24, 4.4, 1.8, '#7f1d1d', ol, 1.15);
  } else if (isBuu) {
    // Classic puffy genie white Majin pants tucked above boots
    oval(ctx, -4.4, hipY + 1.5, 4.8, 3.8, '#f8fafc', ol, 1.15);
    oval(ctx, 4.4, hipY + 1.5, 4.8, 3.8, '#f8fafc', ol, 1.15);
  }

  // --- TORSO (Organic rounded V-taper or Fat Buu belly!) ---
  if (isFatBuu) {
    // Round cheerful Majin Buu body!
    oval(ctx, 0, (torsoTop + hipY) / 2 + 1, 10.6, 8.6, pal.skin, ol, 1.45);
    // Cute black vest wrapping shoulders & chest
    rRect(ctx, -9.8, torsoTop + 0.5, 5.2, 8.2, 2.2, '#1e293b', ol, 1.15);
    rRect(ctx, 4.6, torsoTop + 0.5, 5.2, 8.2, 2.2, '#1e293b', ol, 1.15);
    // Gold-trimmed belt with iconic "M" Majin buckle!
    rRect(ctx, -10.2, hipY - 3.6, 20.4, 3.6, 1.5, '#1e293b', ol, 1.1);
    oval(ctx, 0, hipY - 1.8, 3.9, 2.8, '#facc15', ol, 1.0);
    // Crisp Majin "M" crest
    ctx.strokeStyle = '#0f172a';
    ctx.lineWidth = 1.05;
    ctx.lineJoin = 'round';
    ctx.beginPath();
    ctx.moveTo(-2.0, hipY - 0.8);
    ctx.lineTo(-1.4, hipY - 2.9);
    ctx.lineTo(0, hipY - 1.4);
    ctx.lineTo(1.4, hipY - 2.9);
    ctx.lineTo(2.0, hipY - 0.8);
    ctx.stroke();
  } else {
    spikePoly(
      ctx,
      [
        [-halfTw, torsoTop + 1],
        [halfTw, torsoTop + 1],
        [S.waistW * 0.54, hipY - 0.5],
        [-S.waistW * 0.54, hipY - 0.5],
      ],
      pal.top,
      ol,
      1.35
    );
    // Left form-shadow strip (3-tone GBA shading)
    spikePoly(
      ctx,
      [
        [-halfTw + 0.8, torsoTop + 1.4],
        [-halfTw + 4.2, torsoTop + 1.4],
        [-S.waistW * 0.5 + 2.8, hipY - 0.8],
        [-S.waistW * 0.5 + 0.6, hipY - 0.8],
      ],
      pal.topShade
    );
    // Right chest specular highlight
    if (build === 'adult' || build === 'muscular') {
      oval(ctx, 2.4, torsoTop + 3.6, 2.2, 1.2, 'rgba(255,255,255,0.18)');
    }

    // Specific iconic costume overlays
    if (isYoru) {
      spikePoly(ctx, [[-3.5, torsoTop + 1], [3.5, torsoTop + 1], [0, torsoTop + 6.5]], '#fef3c7', ol, 0.9);
      rRect(ctx, -S.waistW * 0.58, hipY - 3.6, S.waistW * 1.16, 3.2, 1.2, '#fde68a', ol, 1.0);
      if (dir === 'up') rRect(ctx, -4, hipY - 4.4, 8, 4.4, 1.6, '#fef3c7', ol, 1.0); // obi bow
    } else if (id === 'bulma') {
      rRect(ctx, -3, torsoTop + 1, 6, 4.2, 1.5, '#ef4444', ol, 0.8); // red neck scarf
      rRect(ctx, -S.waistW * 0.56, hipY - 2.8, S.waistW * 1.12, 2.6, 1, '#ef4444', ol, 0.9);
      oval(ctx, 3.2, torsoTop + 4.2, 1.8, 1.8, '#38bdf8', '#facc15', 0.8); // CC patch
    } else if (id === 'bulma_teen') {
      // Classic Bulma's Family reference yellow collar + red dress!
      spikePoly(ctx, [[-4.8, torsoTop + 1], [4.8, torsoTop + 1], [2.2, torsoTop + 4.8], [-2.2, torsoTop + 4.8]], '#fde047', ol, 0.9);
      rRect(ctx, -S.waistW * 0.56, hipY - 2.8, S.waistW * 1.12, 2.6, 1, '#facc15', ol, 0.9);
    } else if (id === 'buutenks') {
      // Metamoru black/gold Gotenks vest + iconic pink Majin belly underneath!
      rRect(ctx, -2.5, torsoTop + 1, 5, S.torsoH - 3, 1.5, pal.skin);
      rRect(ctx, -halfTw, torsoTop + 0.5, 4.2, 7, 1.5, '#facc15', ol, 0.9);
      rRect(ctx, halfTw - 4.2, torsoTop + 0.5, 4.2, 7, 1.5, '#facc15', ol, 0.9);
      rRect(ctx, -S.waistW * 0.58, hipY - 2.8, S.waistW * 1.16, 2.8, 1.1, '#1e293b', ol, 1.0);
      oval(ctx, 0, hipY - 1.4, 2.8, 2.0, '#facc15', ol, 0.9);
    } else if (id === 'buuhan') {
      // Orange Gohan gi + blue undershirt & sash
      spikePoly(ctx, [[-3.5, torsoTop + 1], [3.5, torsoTop + 1], [0, torsoTop + 6]], '#1d4ed8', ol, 0.9);
      rRect(ctx, -S.waistW * 0.58, hipY - 3, S.waistW * 1.16, 3.0, 1.1, '#1d4ed8', ol, 1.0);
    } else if (id === 'kid_buu') {
      // Bare pink feral torso + black/gold "M" belt
      oval(ctx, 0, torsoTop + 4, 2.4, 1.4, '#fbcfe8');
      rRect(ctx, -S.waistW * 0.62, hipY - 3.2, S.waistW * 1.24, 3.0, 1.1, '#1e293b', ol, 1.0);
      oval(ctx, 0, hipY - 1.7, 2.8, 2.0, '#facc15', ol, 0.9);
    } else if (isMrSatan) {
      // Bare chest under open gi/vest + glittering golden CHAMP belt!
      spikePoly(ctx, [[-3.8, torsoTop + 1], [3.8, torsoTop + 1], [2.4, hipY - 2], [-2.4, hipY - 2]], pal.skin);
      rRect(ctx, -S.waistW * 0.62, hipY - 3.4, S.waistW * 1.24, 3.2, 1.2, '#facc15', ol, 1.0);
      oval(ctx, 0, hipY - 1.8, 3.2, 2.1, '#fef08a', ol, 0.9);
    } else if (isLiabelFamily) {
      // Metamoru fusion padded vest + crimson sash
      rRect(ctx, -2.5, torsoTop + 1.2, 5, S.torsoH - 3, 1.2, pal.skin);
      rRect(ctx, -halfTw - 0.8, torsoTop + 0.5, 4.4, 6.2, 1.8, '#facc15', ol, 1.0);
      rRect(ctx, halfTw - 3.6, torsoTop + 0.5, 4.4, 6.2, 1.8, '#facc15', ol, 1.0);
      rRect(ctx, -S.waistW * 0.6, hipY - 3.1, S.waistW * 1.2, 3.0, 1.2, '#dc2626', ol, 1.0);
    } else if (isVegetto) {
      // Deep blue gi over orange undershirt + cyan sash
      spikePoly(ctx, [[-3.8, torsoTop + 1], [3.8, torsoTop + 1], [0, torsoTop + 6.4]], '#ea580c', ol, 0.9);
      rRect(ctx, -S.waistW * 0.58, hipY - 3.0, S.waistW * 1.16, 2.9, 1.1, '#0ea5e9', ol, 1.0);
    } else if (isSsj4) {
      // Crimson fur chest framing bare defined abs + yellow sash
      spikePoly(ctx, [[-2.8, torsoTop + 1.2], [2.8, torsoTop + 1.2], [2.0, hipY - 1.8], [-2.0, hipY - 1.8]], pal.skin);
      oval(ctx, -halfTw + 2.5, torsoTop + 2.8, 3.2, 2.2, pal.hairHi);
      oval(ctx, halfTw - 2.5, torsoTop + 2.8, 3.2, 2.2, pal.hairHi);
      rRect(ctx, -S.waistW * 0.6, hipY - 3.0, S.waistW * 1.2, 2.8, 1.1, '#facc15', ol, 1.0);
    } else if (id === 'trunks_future') {
      // Cropped blue CC jacket over black tank top
      rRect(ctx, -3.2, torsoTop + 1, 6.4, S.torsoH - 2, 1.2, '#0f172a');
      rRect(ctx, -halfTw, torsoTop + 0.8, 4.4, 7.6, 1.5, '#1d4ed8', ol, 0.9);
      rRect(ctx, halfTw - 4.4, torsoTop + 0.8, 4.4, 7.6, 1.5, '#1d4ed8', ol, 0.9);
      rRect(ctx, -S.waistW * 0.58, hipY - 2.5, S.waistW * 1.16, 2.3, 1, '#f8fafc', ol, 0.9);
    } else if (id === 'android_17') {
      rRect(ctx, -halfTw, torsoTop + 0.5, S.torsoW, 3.2, 1.4, '#f97316', ol, 0.9);
      rRect(ctx, -S.waistW * 0.55, hipY - 2.5, S.waistW * 1.1, 2.2, 1, '#78350f', ol, 0.9);
    } else if (id === 'android_19' || id === 'android_20') {
      oval(ctx, 0, torsoTop + 4, 2.4, 2.2, '#dc2626', ol, 0.8); // RR badge
      rRect(ctx, -S.waistW * 0.58, hipY - 2.5, S.waistW * 1.16, 2.2, 1, '#facc15', ol, 0.9);
    } else if (isCell) {
      rRect(ctx, -halfTw + 2, torsoTop + 1.5, S.torsoW - 4, 6.8, 2, '#052e16', ol, 0.9);
      oval(ctx, 0, torsoTop + 4.4, 3.1, 2.2, id === 'cell_jr' ? '#0284c7' : '#a855f7', ol, 0.8);
      ctx.fillStyle = '#0a0f1a';
      ctx.fillRect(-halfTw + 2.5, torsoTop + 6, 1.8, 1.8);
      ctx.fillRect(halfTw - 4.3, torsoTop + 3.2, 1.8, 1.8);
    } else if (id === 'liam_torn') {
      // Torn shoulder gi revealing chest & battle scars
      spikePoly(ctx, [[-halfTw + 0.5, torsoTop + 1], [1.5, torsoTop + 1], [-1.5, torsoTop + 7.2], [-halfTw + 0.5, torsoTop + 6.5]], pal.skin);
      ctx.strokeStyle = '#991b1b';
      ctx.lineWidth = 1;
      ctx.beginPath(); ctx.moveTo(-4, torsoTop + 3.5); ctx.lineTo(-1, torsoTop + 5); ctx.stroke();
      rRect(ctx, -S.waistW * 0.58, hipY - 3.0, S.waistW * 1.16, 2.8, 1.1, '#dc2626', ol, 0.9);
    } else if (pal.hasArmor) {
      // Curved Saiyan/Imperial battle armor pauldrons & chestplate
      const pCol = isAbelFamily ? '#e2e8f0' : id === 'frieza_1' ? '#7e22ce' : pal.accent || '#e2e8f0';
      const pTrim = isAbelFamily ? '#991b1b' : id === 'ginyu' || id === 'recoome' ? '#f8fafc' : pal.accent || '#f59e0b';
      oval(ctx, -halfTw - 1.2, torsoTop + 2.2, 3.6, 3.0, pCol, ol, 1.15);
      oval(ctx, halfTw + 1.2, torsoTop + 2.2, 3.6, 3.0, pCol, ol, 1.15);
      rRect(ctx, -halfTw + 1.8, torsoTop + 1.5, S.torsoW - 3.6, 6.2, 2.0, pal.top, ol, 0.9);
      rRect(ctx, -halfTw + 2.5, torsoTop + 2.0, S.torsoW - 5.0, 2.0, 0.8, pTrim);
      if (isAbelFamily) rRect(ctx, -3.5, torsoTop, 7, 2.2, 1, '#991b1b', ol, 0.8);
      if (id === 'ginyu') oval(ctx, 2.5, torsoTop + 5.2, 1.6, 1.4, '#facc15', ol, 0.7);
      rRect(ctx, -S.waistW * 0.55, hipY - 2.4, S.waistW * 1.1, 2.2, 0.9, pal.belt, ol, 0.9);
    } else {
      // Classic martial arts V-collar + sash belt + hanging knot ends
      if (pal.accent) {
        spikePoly(ctx, [[-3.6, torsoTop + 1], [3.6, torsoTop + 1], [0, torsoTop + 5.8]], pal.accent, ol, 0.85);
      }
      if (isGoku && dir === 'down') {
        // Goku gi small chest kanji badge
        oval(ctx, 2.6, torsoTop + 4.4, 1.7, 1.7, '#f8fafc', ol, 0.6);
      }
      rRect(ctx, -S.waistW * 0.58, hipY - 3.0, S.waistW * 1.16, 2.9, 1.1, pal.belt, ol, 0.95);
      if (dir === 'down') {
        spikePoly(ctx, [[-1.5, hipY - 0.5], [1.5, hipY - 0.5], [2.4, hipY + 4.2], [-2.4, hipY + 4.2]], pal.belt, ol, 0.85);
      }
      // Rebirth 「再生」 kanji on teen/adult/reborn Liam's back
      if (pal.hasKanji && dir === 'up') {
        oval(ctx, 0, torsoTop + 5.8, 4.1, 4.1, id === 'liam_reborn' ? '#eab308' : '#fef3c7', ol, 0.9);
        oval(ctx, 0, torsoTop + 5.8, 2.9, 2.9, '#b91c1c');
        ctx.fillStyle = '#fef3c7';
        ctx.fillRect(-1.5, torsoTop + 4.5, 3.0, 0.8);
        ctx.fillRect(-0.4, torsoTop + 4.5, 0.8, 2.6);
        ctx.fillRect(-1.5, torsoTop + 6.4, 3.0, 0.8);
      }
      // Announcer red tie & suit collar
      if (id === 'announcer' && dir !== 'up') {
        spikePoly(ctx, [[-2.4, torsoTop + 1], [2.4, torsoTop + 1], [0, torsoTop + 5.2]], '#f8fafc');
        spikePoly(ctx, [[-0.9, torsoTop + 2], [0.9, torsoTop + 2], [1.2, hipY - 3], [0, hipY - 1.5], [-1.2, hipY - 3]], '#dc2626');
      }
    }
  }

  // Monk beads
  if (pal.hasBeads && dir !== 'up') {
    for (let i = -3.8; i <= 3.8; i += 1.9) {
      oval(ctx, i, torsoTop + 1.8 + Math.abs(i) * 0.35, 1.15, 1.15, '#fde047', ol, 0.6);
    }
  }

  // Cape on back when facing up
  if (pal.hasCape && dir === 'up' && !isCell) {
    const cCol = isPiccolo || id === 'kami' ? '#f8fafc' : id === 'zarbon' ? '#1d4ed8' : isFatBuu ? '#6d28d9' : '#991b1b';
    spikePoly(
      ctx,
      [
        [-halfTw - 2, torsoTop + 1],
        [halfTw + 2, torsoTop + 1],
        [halfTw + 4.5, hipY + 5],
        [-halfTw - 4.5, hipY + 5],
      ],
      cCol,
      ol,
      1.3
    );
  }

  // Piccolo white shoulder mantle collar
  if (isPiccolo && dir !== 'up') {
    rRect(ctx, -halfTw - 3.5, torsoTop - 0.5, S.torsoW + 7, 4.2, 2.2, '#f8fafc', ol, 1.25);
    rRect(ctx, -4, torsoTop + 0.2, 8, 2.6, 1.2, '#dc2626');
  }

  // --- ARMS & HANDS (rounded capsule arms + wristbands + gloves + Buu's Fury combat arcs!) ---
  const stepNum = opts?.attackStep ?? 1;
  const isLongSleeve = isBulma || isYoru || id === 'goten' || id === 'trunks_future' || id === 'android_17' || id === 'announcer' || id === 'elder' || id === 'merchant';
  const sleeveCol = id === 'goten' || id === 'android_17' ? '#1d4ed8' : pal.top;
  const wristCol = isVegetto ? '#f8fafc' : isLiamFamily ? '#dc2626' : isGoku ? '#1d4ed8' : isHana ? '#fca5a5' : isBuu ? '#facc15' : null;
  const armSwing = walkCycle * 3.0 * runBoost;

  if (isHoldingBaby) {
    capsule(ctx, -halfTw - 0.5, torsoTop + 2.5, -2.5, torsoTop + 8.5, S.armW, sleeveCol, ol, 1.9);
    capsule(ctx, halfTw + 0.5, torsoTop + 2.5, 2.5, torsoTop + 8.5, S.armW, sleeveCol, ol, 1.9);
    renderSwaddledBaby(ctx, faceX * 2, torsoTop + 7.5, t, {
      sleeping: opts?.sleeping,
      crying: opts?.crying,
      laughing: opts?.laughing,
    });
  } else if (dir === 'left' || dir === 'right') {
    const sgn = dir === 'right' ? 1 : -1;
    if (opts?.attacking) {
      const ext = stepNum === 3 ? 6.8 : stepNum === 2 ? 5.8 : 4.8;
      const ay = stepNum === 3 ? torsoTop + 1.6 : torsoTop + 3.0;
      const fx = sgn * (halfTw + ext);
      // Offhand pulled back in tight martial arts guard
      capsule(ctx, -sgn * 1.2, torsoTop + 2.8, -sgn * 3.8, torsoTop + 6.2, S.armW * 0.88, isLongSleeve ? sleeveCol : pal.skinShade, ol, 1.7);
      // Snappy forward punch arm
      capsule(ctx, sgn * 1.2, torsoTop + 2.6, fx - sgn * 0.8, ay, S.armW, isLongSleeve ? sleeveCol : pal.skin, ol, 1.9);
      if (wristCol) oval(ctx, fx - sgn * 2.1, ay, 2.0, 2.0, wristCol, ol, 0.85);
      oval(ctx, fx, ay, 2.5, 2.3, isVegetto ? '#f8fafc' : pal.skin, ol, 1.1);
      // Crisp white impact glint at fist
      oval(ctx, fx + sgn * 1.2, ay - 0.5, 1.4, 1.0, 'rgba(255,255,255,0.85)');
      // Iconic Buu's Fury curved white attack swoosh arc tightly wrapping the fist!
      if (dir === 'right') drawCombatArc(ctx, halfTw + 0.5, ay + 0.4, stepNum === 3 ? 9.5 : 8.2, -0.95, 0.95);
      else drawCombatArc(ctx, -halfTw - 0.5, ay + 0.4, stepNum === 3 ? 9.5 : 8.2, Math.PI - 0.95, Math.PI + 0.95);
    } else if (opts?.blocking) {
      capsule(ctx, sgn * 2, torsoTop + 3, sgn * (halfTw + 2), torsoTop - 1, S.armW, isLongSleeve ? sleeveCol : pal.skin, ol, 2.0);
      oval(ctx, sgn * (halfTw + 2.5), torsoTop - 2, 2.4, 2.4, isVegetto ? '#f8fafc' : pal.skin, ol, 1.1);
    } else {
      capsule(ctx, 0, torsoTop + 2.2, sgn * armSwing, torsoTop + S.armLen, S.armW, isLongSleeve ? sleeveCol : pal.skin, ol, 2.0);
      oval(ctx, sgn * armSwing, torsoTop + S.armLen + 0.5, 2.2, 2.1, isVegetto ? '#f8fafc' : pal.skin, ol, 1.0);
      if (id === 'announcer') {
        // Handheld microphone!
        capsule(ctx, sgn * 2.5, torsoTop + 4, sgn * 7, torsoTop + 1, 1.4, '#334155', ol, 1.1);
        oval(ctx, sgn * 7.8, torsoTop + 0.5, 1.8, 1.8, '#94a3b8', ol, 0.9);
      }
      if (id === 'elder') {
        capsule(ctx, sgn * 5, torsoTop + 2, sgn * 6, 4.5, 1.8, '#78350f', ol, 1.2);
      }
    }
  } else {
    // Front / Back two sculpted arms
    const lx1 = -halfTw - 0.6;
    const rx1 = halfTw + 0.6;
    // Left arm
    const ly2 = opts?.charging ? torsoTop + 6.5 : opts?.blocking ? torsoTop - 0.5 : torsoTop + S.armLen - armSwing * 0.45;
    const lx2 = opts?.charging ? -halfTw - 4.2 : opts?.blocking ? -2 : -halfTw - 2.0;
    capsule(ctx, lx1, torsoTop + 2.2, lx2, ly2, S.armW, isLongSleeve ? sleeveCol : pal.skin, ol, 2.0);
    if (wristCol) oval(ctx, lx2, ly2 - 1, 2.0, 1.8, wristCol, ol, 0.8);
    oval(ctx, lx2, ly2 + 0.6, 2.1, 2.0, isVegetto ? '#f8fafc' : pal.skin, ol, 1.0);

    // Right arm (waves overhead, guards, charges, attacks, or holds mic/staff!)
    if (opts?.waving) {
      const waveX = Math.sin(t * 14) * 2.2;
      capsule(ctx, rx1, torsoTop + 2.2, halfTw + 3.2 + waveX, torsoTop - 8.5, S.armW, isLongSleeve ? sleeveCol : pal.skin, ol, 2.0);
      oval(ctx, halfTw + 3.2 + waveX, torsoTop - 9.2, 2.2, 2.2, isVegetto ? '#f8fafc' : pal.skin, ol, 1.0);
    } else if (opts?.attacking) {
      capsule(ctx, rx1, torsoTop + 2.4, halfTw + 3.6, torsoTop + 1.2, S.armW, isLongSleeve ? sleeveCol : pal.skin, ol, 1.9);
      oval(ctx, halfTw + 4.1, torsoTop + 1.2, 2.4, 2.3, isVegetto ? '#f8fafc' : pal.skin, ol, 1.1);
      drawCombatArc(ctx, 2, torsoTop + 2.5, 11.5, -0.55, 1.1);
    } else {
      const ry2 = opts?.charging ? torsoTop + 6.5 : opts?.blocking ? torsoTop - 0.5 : torsoTop + S.armLen + armSwing * 0.45;
      const rx2 = opts?.charging ? halfTw + 4.2 : opts?.blocking ? 2 : halfTw + 2.0;
      capsule(ctx, rx1, torsoTop + 2.2, rx2, ry2, S.armW, isLongSleeve ? sleeveCol : pal.skin, ol, 2.0);
      if (wristCol) oval(ctx, rx2, ry2 - 1, 2.0, 1.8, wristCol, ol, 0.8);
      oval(ctx, rx2, ry2 + 0.6, 2.1, 2.0, isVegetto ? '#f8fafc' : pal.skin, ol, 1.0);
    }
    if (id === 'elder') {
      capsule(ctx, halfTw + 3.5, torsoTop - 4, halfTw + 4.2, 4.5, 1.9, '#78350f', ol, 1.3);
    }
  }

  // --- NECK & ROUNDED HEAD ---
  rRect(ctx, -2.2, torsoTop - 2.2, 4.4, 3.6, 1.2, pal.skinShade, ol, 1.0);

  // Ears (rounded for humans, pointed for Namekians/Buu)
  if (isPiccolo || pal.namekian) {
    spikePoly(ctx, [[-S.headRx + 0.5, headCy - 1], [-S.headRx - 3.6, headCy - 3.2], [-S.headRx + 0.5, headCy + 2.2]], pal.skinShade, ol, 1.0);
    spikePoly(ctx, [[S.headRx - 0.5, headCy - 1], [S.headRx + 3.6, headCy - 3.2], [S.headRx - 0.5, headCy + 2.2]], pal.skinShade, ol, 1.0);
  } else if (dir === 'down' || dir === 'up') {
    oval(ctx, -S.headRx + 0.2, headCy + 0.4, 1.7, 2.1, pal.skinShade, ol, 1.0);
    oval(ctx, S.headRx - 0.2, headCy + 0.4, 1.7, 2.1, pal.skinShade, ol, 1.0);
  }

  // Golden Potara earrings on Vegetto!
  if (isVegetto) {
    oval(ctx, -S.headRx - 0.8, headCy + 2.0, 1.25, 1.25, '#facc15', '#92400e', 0.7);
    oval(ctx, S.headRx + 0.8, headCy + 2.0, 1.25, 1.25, '#facc15', '#92400e', 0.7);
  } else if (isBulma || isBra) {
    oval(ctx, -S.headRx - 0.6, headCy + 2.0, 1.1, 1.1, '#facc15', '#92400e', 0.6);
    oval(ctx, S.headRx + 0.6, headCy + 2.0, 1.1, 1.1, '#facc15', '#92400e', 0.6);
  }

  // Main rounded head dome + soft chin shadow + forehead shine
  oval(ctx, 0, headCy, S.headRx, S.headRy, pal.skin, ol, 1.4);
  oval(ctx, 0, headCy + S.headRy * 0.55, S.headRx * 0.76, S.headRy * 0.32, pal.skinShade);
  oval(ctx, -1.6, headCy - S.headRy * 0.42, 2.6, 1.3, 'rgba(255,255,255,0.22)');

  // --- SIGNATURE HEADGEAR, ANTENNAE, TENTACLES & HAIR ---
  // Majin Buu iconic smooth tapered organic curved head-tentacle + steam vents!
  if (isBuu) {
    const tSway = Math.sin(t * 4.8 + x * 0.05) * 1.8;
    const tLen = id === 'buutenks' || id === 'buuhan' ? 12.5 : id === 'kid_buu' ? 10.5 : 8.0;
    const baseY = headCy - S.headRy + 1.2;
    const tipX = -8.5 + tSway * 1.3;
    const tipY = baseY - tLen * 0.25 + 2.2;
    ctx.beginPath();
    ctx.moveTo(-2.6, baseY);
    ctx.quadraticCurveTo(-2.2 + tSway, baseY - tLen - 2.0, tipX, tipY);
    ctx.quadraticCurveTo(-3.2 + tSway * 0.7, baseY - tLen + 2.6, 2.4, baseY);
    ctx.closePath();
    ctx.fillStyle = pal.skin;
    ctx.fill();
    ctx.strokeStyle = ol;
    ctx.lineWidth = 1.25;
    ctx.lineJoin = 'round';
    ctx.stroke();
    oval(ctx, tipX + 0.6, tipY + 0.2, 1.4, 1.2, pal.skinShade);
    // Tiny steam vent dots on head
    ctx.fillStyle = '#9d174d';
    ctx.fillRect(-3.8, headCy - 3.6, 1.2, 1.2);
    ctx.fillRect(2.6, headCy - 3.6, 1.2, 1.2);
  } else if (isPiccolo) {
    // Rounded white Namekian turban + purple/red gem band
    oval(ctx, 0, headCy - 4.2, S.headRx + 1.0, 4.4, '#f8fafc', ol, 1.3);
    rRect(ctx, -1.6, headCy - 7.8, 3.2, 6.2, 1.2, '#e2e8f0', ol, 0.8);
    oval(ctx, 0, headCy - 4.8, 1.5, 1.5, '#cbd5e1');
  } else if (pal.namekian) {
    // Namekian curved antennae (Kami / Dende / Moori)
    capsule(ctx, -2.8, headCy - S.headRy + 1.5, -5.2, headCy - S.headRy - 3.5, 1.4, '#4ade80', ol, 1.2);
    capsule(ctx, 2.8, headCy - S.headRy + 1.5, 5.2, headCy - S.headRy - 3.5, 1.4, '#4ade80', ol, 1.2);
  } else if (pal.antennae) {
    // King Kai antennae
    capsule(ctx, -3.2, headCy - S.headRy + 1, -6.2, headCy - S.headRy - 5.2, 1.5, '#0284c7', ol, 1.2);
    capsule(ctx, 3.2, headCy - S.headRy + 1, 6.2, headCy - S.headRy - 5.2, 1.5, '#0284c7', ol, 1.2);
    oval(ctx, -6.6, headCy - S.headRy - 5.4, 1.7, 1.4, '#7dd3fc', ol, 0.8);
    oval(ctx, 6.6, headCy - S.headRy - 5.4, 1.7, 1.4, '#7dd3fc', ol, 0.8);
  } else if (pal.friezaCrown) {
    // Glossy bio-crown for Frieza / King Cold / Cell
    const cBase = isCell ? (id === 'cell_jr' ? '#0284c7' : '#14532d') : '#7e22ce';
    const cHi = isCell ? (id === 'cell_jr' ? '#38bdf8' : '#4ade80') : '#d8b4fe';
    oval(ctx, 0, headCy - 3.8, 5.4, 2.8, cBase, ol, 1.0);
    oval(ctx, -1.2, headCy - 4.4, 2.8, 1.1, cHi);
    if (isCell) {
      spikePoly(ctx, [[-S.headRx, headCy - 1], [-S.headRx - 3.2, headCy - 12.5], [-1, headCy - 5], [1, headCy - 5], [S.headRx + 3.2, headCy - 12.5], [S.headRx, headCy - 1]], id === 'cell_jr' ? '#0369a1' : '#15803d', ol, 1.3);
    } else if (pal.friezaCrown === 'horn1') {
      spikePoly(ctx, [[-S.headRx, headCy - 2], [-S.headRx - 4.2, headCy - 4.5], [-S.headRx + 1, headCy - 4.8]], '#1e293b', ol, 1.0);
      spikePoly(ctx, [[S.headRx, headCy - 2], [S.headRx + 4.2, headCy - 4.5], [S.headRx - 1, headCy - 4.8]], '#1e293b', ol, 1.0);
    } else if (pal.friezaCrown === 'horn2') {
      spikePoly(ctx, [[-S.headRx, headCy - 2], [-S.headRx - 5.2, headCy - 9.5], [-S.headRx + 1, headCy - 5]], '#0f172a', ol, 1.1);
      spikePoly(ctx, [[S.headRx, headCy - 2], [S.headRx + 5.2, headCy - 9.5], [S.headRx - 1, headCy - 5]], '#0f172a', ol, 1.1);
    } else if (pal.friezaCrown === 'alien3') {
      oval(ctx, 0, headCy - 7.8, 4.8, 5.2, '#cbd5e1', ol, 1.2);
    }
  } else if (isMrSatan) {
    // Huge voluminous curly black afro!
    oval(ctx, 0, headCy - 5.4, 9.2, 6.2, '#1f2937', ol, 1.35);
    oval(ctx, -6.4, headCy - 2.2, 3.8, 3.6, '#1f2937', ol, 1.15);
    oval(ctx, 6.4, headCy - 2.2, 3.8, 3.6, '#1f2937', ol, 1.15);
    oval(ctx, -2.5, headCy - 7.6, 3.4, 1.8, '#4b5563');
  } else if (id === 'android_19' || id === 'android_20') {
    oval(ctx, 0, headCy - 5.2, S.headRx - 0.3, 4.4, '#f8fafc', ol, 1.25);
    rRect(ctx, -S.headRx, headCy - 3.0, S.headRx * 2, 1.8, 0.8, id === 'android_19' ? '#facc15' : '#dc2626');
    oval(ctx, 0, headCy - 5.8, 1.8, 1.8, '#dc2626', ol, 0.7);
  } else if (!pal.bald) {
    // Full back-of-head hair coverage when facing up (with volume + seam shading!)
    if (dir === 'up') {
      oval(ctx, 0, headCy - 0.6, S.headRx + 0.8, S.headRy + 0.5, pal.hair, ol, 1.35);
      oval(ctx, 0, headCy + S.headRy * 0.52, S.headRx * 0.72, 2.2, shadeHex(pal.hair, 0.78));
      oval(ctx, -1.6, headCy - 3.2, 3.6, 1.5, pal.hairHi);
      // Lower neck hair tufts for crisp back-view readability
      ctx.strokeStyle = shadeHex(pal.hair, 0.65);
      ctx.lineWidth = 1.0;
      ctx.beginPath();
      ctx.moveTo(-2.5, headCy + 1.2); ctx.lineTo(-3.2, headCy + 4.4);
      ctx.moveTo(0.2, headCy + 1.0); ctx.lineTo(0.0, headCy + 4.6);
      ctx.moveTo(2.8, headCy + 1.2); ctx.lineTo(3.4, headCy + 4.4);
      ctx.stroke();
    } else {
      // Base hairline cap
      spikePoly(
        ctx,
        [
          [-S.headRx - 0.2, headCy - 0.8],
          [-S.headRx + 1, headCy - S.headRy + 0.2],
          [0, headCy - S.headRy - 0.8],
          [S.headRx - 1, headCy - S.headRy + 0.2],
          [S.headRx + 0.2, headCy - 0.8],
          [3, headCy - 3.4],
          [-3, headCy - 3.4],
        ],
        pal.hair,
        ol,
        1.1
      );
    }

    // Character-specific iconic hair silhouettes (all outlined!)
    if (isGoku && id !== 'goku_ssj') {
      // Classic Goku / Kid Goku / Goten asymmetric spikes (from attached Goku sheets!)
      spikePoly(
        ctx,
        [
          [-6.8, headCy - 1.2],
          [-14.5, headCy - 1.2],
          [-8.2, headCy + 2.2],
          [-12.2, headCy + 3.2],
          [-6.5, headCy + 3.2],
          [-5.5, headCy - 3.5],
          [-13.0, headCy - 7.8],
          [-4.8, headCy - 5.8],
          [-2.2, headCy - 12.2],
          [1.6, headCy - 6.8],
          [5.8, headCy - 11.4],
          [6.5, headCy - 5.4],
          [13.4, headCy - 7.2],
          [8.0, headCy - 1.6],
          [13.2, headCy + 1.8],
          [6.8, headCy + 1.8],
        ],
        pal.hair,
        ol,
        1.15
      );
      oval(ctx, -1.5, headCy - 6.5, 3.2, 1.3, pal.hairHi);
    } else if (isSuperHair || isSsj4) {
      // Towering curved flame spikes (SSJ / LSSJ / LSSJ2 / SSJ3 / SSJ Ikari / SSJ4!)
      const hExtra = isSsj3 ? 11.5 : id === 'liam_lssj2' || id === 'abel_lssj2' || id === 'liabel_lssj_ikari2' ? 10.5 : 8.5;
      spikePoly(
        ctx,
        [
          [-7.5, headCy - 0.5],
          [-13.5, headCy - 6.8],
          [-7.5, headCy - 6.2],
          [-5.5, headCy - 7.5 - hExtra],
          [-1.2, headCy - 6.5],
          [1.8, headCy - 9.5 - hExtra],
          [6.2, headCy - 5.8],
          [13.5, headCy - 7.8],
          [7.5, headCy + 0.5],
        ],
        pal.hair,
        ol,
        1.2
      );
      oval(ctx, -1.6, headCy - 7.8, 3.4, 1.4, pal.hairHi);
      if (dir !== 'up') {
        spikePoly(ctx, [[-1.5, headCy - 4.2], [0.5, headCy - 4.2], [-0.4, headCy - 0.2]], pal.hair, ol, 0.8);
      }
    } else if (isVegeta) {
      // Tall sharp flame hair + iconic widow's peak V!
      spikePoly(
        ctx,
        [
          [-6.8, headCy - 0.6],
          [-7.4, headCy - 14.5],
          [-1.8, headCy - 10.2],
          [0, headCy - 15.8],
          [2.4, headCy - 10.2],
          [7.4, headCy - 14.0],
          [6.8, headCy - 0.6],
        ],
        pal.hair,
        ol,
        1.25
      );
      if (dir !== 'up') spikePoly(ctx, [[-1.8, headCy - 4.5], [1.8, headCy - 4.5], [0, headCy - 0.5]], pal.hair);
      oval(ctx, -2.0, headCy - 9.5, 2.5, 1.6, pal.hairHi);
    } else if (isAbelFamily) {
      // Distinct swept-back sharp crown with bold front bang (NOT a Liam clone!)
      spikePoly(
        ctx,
        [
          [-7.2, headCy - 0.5],
          [-11.8, headCy - 6.8],
          [-6.0, headCy - 6.5],
          [-3.2, headCy - 13.5],
          [1.4, headCy - 8.2],
          [6.0, headCy - 12.6],
          [11.4, headCy - 6.0],
          [7.2, headCy - 0.5],
        ],
        pal.hair,
        ol,
        1.2
      );
      if (dir !== 'up') spikePoly(ctx, [[-3.8, headCy - 4.2], [-0.6, headCy - 4.2], [-2.5, headCy + 0.5]], pal.hair, ol, 0.7);
      oval(ctx, 1.5, headCy - 7.8, 2.6, 1.3, pal.hairHi);
    } else if (isVegetto || isLiabelFamily) {
      // Distinct hybrid fusion crest with TWO drooping forehead bangs!
      spikePoly(
        ctx,
        [
          [-7.2, headCy - 0.5],
          [-12.5, headCy - 7.2],
          [-5.5, headCy - 6.4],
          [-2.0, headCy - 14.2],
          [2.0, headCy - 8.0],
          [6.5, headCy - 13.4],
          [12.4, headCy - 6.4],
          [7.2, headCy - 0.5],
        ],
        pal.hair,
        ol,
        1.2
      );
      if (dir !== 'up') {
        spikePoly(ctx, [[-3.4, headCy - 4.2], [-1.0, headCy - 4.2], [-2.6, headCy + 0.6]], pal.hair, ol, 0.7);
        spikePoly(ctx, [[1.0, headCy - 4.2], [3.4, headCy - 4.2], [2.6, headCy + 0.6]], pal.hair, ol, 0.7);
      }
      oval(ctx, -1, headCy - 8.8, 2.8, 1.4, pal.hairHi);
    } else if (isLiamFamily) {
      // Signature asymmetrical swept spiky Liam hair (distinct from Goku!)
      const spH = id === 'liam_ikari' ? 4 : 1.5;
      spikePoly(
        ctx,
        [
          [-7.0, headCy - 0.5],
          [-13.0, headCy - 3.0],
          [-7.5, headCy - 4.0],
          [-10.2, headCy - 8.8 - spH],
          [-3.2, headCy - 6.2],
          [0.5, headCy - 12.6 - spH],
          [4.2, headCy - 6.8],
          [9.8, headCy - 10.6 - spH],
          [7.5, headCy - 4.2],
          [12.5, headCy - 2.2],
          [7.0, headCy + 0.8],
        ],
        pal.hair,
        ol,
        1.2
      );
      oval(ctx, -0.8, headCy - 7.4, 3.0, 1.3, pal.hairHi);
      if (dir !== 'up') spikePoly(ctx, [[0.5, headCy - 4.2], [3.2, headCy - 4.2], [2.4, headCy + 0.4]], pal.hair, ol, 0.7);
    } else if (isBulma) {
      // Rounded turquoise bob + iconic red hairbow directly from attached Bulma sheet!
      oval(ctx, 0, headCy - 3.8, S.headRx + 1.0, 4.3, pal.hair, ol, 1.2);
      if (dir !== 'right') oval(ctx, -S.headRx - 0.8, headCy + 0.6, 2.4, 4.4, pal.hair, ol, 1.1);
      if (dir !== 'left') oval(ctx, S.headRx + 0.8, headCy + 0.6, 2.4, 4.4, pal.hair, ol, 1.1);
      oval(ctx, -1.6, headCy - 5.0, 3.4, 1.3, pal.hairHi);
      // Classic side ribbon bow perched cleanly above forehead
      rRect(ctx, -S.headRx + 0.5, headCy - 4.0, S.headRx * 2 - 1.0, 1.5, 0.7, id === 'bulma_teen' ? '#fb7185' : '#ef4444', ol, 0.65);
      oval(ctx, 3.2, headCy - 6.8, 2.4, 1.7, id === 'bulma_teen' ? '#ef4444' : '#fde047', ol, 0.75);
      oval(ctx, 1.2, headCy - 6.8, 2.0, 1.5, id === 'bulma_teen' ? '#ef4444' : '#fde047', ol, 0.75);
    } else if (isYoru) {
      // Soft brown traditional bun updo + ivory hairpin ribbon (unobstructed side profile!)
      oval(ctx, 0, headCy - 4.0, S.headRx + 0.5, 3.8, pal.hair, ol, 1.2);
      oval(ctx, 0, headCy - 8.6, 4.4, 3.2, pal.hair, ol, 1.2);
      oval(ctx, -1.2, headCy - 9.2, 2.2, 1.1, pal.hairHi);
      rRect(ctx, -3.5, headCy - 6.2, 7, 1.7, 0.8, '#fef3c7', ol, 0.7);
      if (dir !== 'left') oval(ctx, -S.headRx - 0.5, headCy + 0.2, 1.8, 3.8, pal.hair, ol, 0.9);
      if (dir !== 'right') oval(ctx, S.headRx + 0.5, headCy + 0.2, 1.8, 3.8, pal.hair, ol, 0.9);
    } else if (isBra) {
      // Voluminous teal hair + red headband
      oval(ctx, 0, headCy - 3.8, S.headRx + 1.2, 4.6, pal.hair, ol, 1.25);
      rRect(ctx, -S.headRx, headCy - 3.5, S.headRx * 2, 1.8, 0.8, '#ef4444', ol, 0.7);
      oval(ctx, -1.5, headCy - 5.2, 3.5, 1.3, pal.hairHi);
    } else if (isHana) {
      // Wild dark Saiyan hair + fierce crimson headband
      oval(ctx, 0, headCy - 3.6, S.headRx + 0.9, 4.2, pal.hair, ol, 1.25);
      rRect(ctx, -S.headRx - 0.2, headCy - 3.6, S.headRx * 2 + 0.4, 2.0, 0.8, '#dc2626', ol, 0.8);
      spikePoly(ctx, [[-2.5, headCy - 5.2], [0.5, headCy - 11.4], [3.6, headCy - 5.2]], pal.hair, ol, 1.0);
    } else if (isAyame) {
      // Cute dark twin-tail ribbons
      oval(ctx, 0, headCy - 3.6, S.headRx + 0.5, 3.8, pal.hair, ol, 1.15);
      oval(ctx, -S.headRx - 1.4, headCy - 2.2, 2.6, 2.2, '#dc2626', ol, 0.8);
      oval(ctx, S.headRx + 1.4, headCy - 2.2, 2.6, 2.2, '#dc2626', ol, 0.8);
    } else if (isRenji) {
      spikePoly(ctx, [[-6.8, headCy - 1], [-10.8, headCy - 8], [-3.2, headCy - 6], [0, headCy - 12], [3.8, headCy - 6], [10.6, headCy - 7.8], [6.8, headCy - 1]], pal.hair, ol, 1.15);
    } else if (id === 'trunks_future' || id === 'trunks_kid' || id === 'android_17') {
      // Iconic parted hair curtains
      spikePoly(ctx, [[-S.headRx - 1.4, headCy + 2.2], [-S.headRx - 0.5, headCy - 5.5], [0, headCy - 6.8], [-1.2, headCy - 1.5]], pal.hair, ol, 1.1);
      spikePoly(ctx, [[S.headRx + 1.4, headCy + 2.2], [S.headRx + 0.5, headCy - 5.5], [0, headCy - 6.8], [1.2, headCy - 1.5]], pal.hair, ol, 1.1);
      oval(ctx, -2.5, headCy - 4.6, 2.6, 1.1, pal.hairHi);
      oval(ctx, 2.5, headCy - 4.6, 2.6, 1.1, pal.hairHi);
    } else if (id === 'gohan') {
      // Rounded youth Gohan spikes
      spikePoly(ctx, [[-7, headCy - 1], [-11, headCy - 5.5], [-4.5, headCy - 5.2], [0, headCy - 10.2], [4.5, headCy - 5.2], [11, headCy - 5.5], [7, headCy - 1]], pal.hair, ol, 1.15);
    } else if (id === 'raditz') {
      spikePoly(ctx, [[-7, headCy - 0.5], [-12.5, headCy - 9.5], [-4, headCy - 5.2], [0, headCy - 12.2], [4, headCy - 5.2], [12.5, headCy - 9.5], [7, headCy - 0.5]], pal.hair, ol, 1.2);
    } else if (id === 'recoome') {
      rRect(ctx, -2.8, headCy - 13.5, 5.6, 10.5, 2.4, pal.hair, ol, 1.2);
      oval(ctx, -0.8, headCy - 10.5, 1.4, 3.0, pal.hairHi);
    } else {
      // Clean rounded hairstyle for NPCs & fighters
      oval(ctx, 0, headCy - 3.6, S.headRx + 0.6, 3.8, pal.hair, ol, 1.15);
      oval(ctx, -1.8, headCy - 4.9, 3.0, 1.2, pal.hairHi);
      if (pal.hasHeadband) {
        rRect(ctx, -S.headRx - 0.2, headCy - 2.6, S.headRx * 2 + 0.4, 1.8, 0.8, '#f8fafc', ol, 0.7);
      }
    }
  } else if (id === 'kuririn') {
    // Glossy bald dome + crisp 2×3 incense dots!
    oval(ctx, -1.8, headCy - 3.6, 2.6, 1.2, 'rgba(255,255,255,0.45)');
    if (dir !== 'up') {
      ctx.fillStyle = '#7c2d12';
      for (const dx of [-2.4, 0, 2.4]) {
        ctx.fillRect(dx - 0.5, headCy - 3.2, 1.1, 1.1);
        ctx.fillRect(dx - 0.5, headCy - 1.3, 1.1, 1.1);
      }
    }
  } else if (!isCell && !isBuu && !isFriezaClan) {
    oval(ctx, -1.8, headCy - 3.4, 2.8, 1.2, 'rgba(255,255,255,0.34)');
  }

  // --- EXPRESSIVE FACE (Buu's Fury eyes, angled brows, nose hint, mouth, scars, mustaches!) ---
  if (dir !== 'up') {
    const idSeed = id.split('').reduce((a, c) => a + c.charCodeAt(0), 0);
    const blinking =
      !opts?.attacking && !opts?.hurtFlash && !opts?.sleeping && !opts?.crying &&
      Math.sin(t * 0.72 + x * 0.37 + idSeed * 1.13) > 0.996;
    const ey = headCy + 0.8;
    const eyeCol = isSsj4
      ? '#dc2626'
      : pal.ikariAura || isSuperHair
        ? '#10b981'
        : isBulma || isBra
          ? '#0284c7'
          : isYoru
            ? '#4a3228'
            : isHana || isFriezaClan || id === 'kid_buu'
              ? '#dc2626'
              : '#111827';
    const browCol = isSsj4 ? '#9f1239' : isSuperHair ? '#4d7c0f' : ol;

    if (pal.sunglasses || id === 'announcer') {
      rRect(ctx, -5.2, ey - 1.8, 4.4, 3.0, 1.0, '#020617', ol, 0.8);
      rRect(ctx, 0.8, ey - 1.8, 4.4, 3.0, 1.0, '#020617', ol, 0.8);
      ctx.fillStyle = '#020617';
      ctx.fillRect(-1.2, ey - 0.8, 2.4, 1.0);
      ctx.fillStyle = 'rgba(255,255,255,0.35)';
      ctx.fillRect(-4.2, ey - 1.2, 1.6, 0.9);
      ctx.fillRect(1.8, ey - 1.2, 1.6, 0.9);
    } else if (isFatBuu && !opts?.attacking) {
      // Cheerful closed squinting Majin Buu smile eyes!
      ctx.strokeStyle = ol;
      ctx.lineWidth = 1.4;
      ctx.beginPath();
      ctx.arc(-2.6, ey + 0.3, 1.8, Math.PI * 1.1, -0.1);
      ctx.stroke();
      ctx.beginPath();
      ctx.arc(2.6, ey + 0.3, 1.8, Math.PI * 1.1, -0.1);
      ctx.stroke();
    } else if (blinking || opts?.sleeping || opts?.laughing || opts?.hurtFlash) {
      ctx.strokeStyle = ol;
      ctx.lineWidth = 1.3;
      if (dir === 'down') {
        ctx.beginPath();
        ctx.moveTo(-4.4, ey); ctx.lineTo(-1.4, ey + (opts?.hurtFlash ? 0.8 : 0));
        ctx.moveTo(1.4, ey + (opts?.hurtFlash ? 0.8 : 0)); ctx.lineTo(4.4, ey);
        ctx.stroke();
      } else {
        const ex = dir === 'left' ? -4.2 : 1.4;
        ctx.beginPath();
        ctx.moveTo(ex, ey); ctx.lineTo(ex + 2.8, ey);
        ctx.stroke();
      }
    } else if (dir === 'down') {
      const fierceWarrior =
        isSuperHair || isSsj4 || isVegeta || isAbelFamily || isVegetto || isLiabelFamily ||
        isCell || isFriezaClan || id === 'kid_buu' || id === 'buutenks' || id === 'buuhan' ||
        isPiccolo || id === 'raditz' || id === 'nappa' || id === 'ginyu' || id === 'recoome' ||
        id === 'burter' || id === 'jeice' || id === 'dodoria' || id === 'zarbon' ||
        id === 'liam' || id === 'liam_reborn' || id === 'liam_torn' || id === 'liam_ikari' || id === 'liam_kaioken' ||
        id === 'goku' || opts?.attacking || opts?.ready;
      if (isSsj4) {
        rRect(ctx, -5.0, ey - 1.8, 3.6, 3.1, 0.9, '#9f1239');
        rRect(ctx, 1.4, ey - 1.8, 3.6, 3.1, 0.9, '#9f1239');
      }
      if (fierceWarrior && !isBulma && !isYoru && !isBra && !isAyame) {
        // Sharp spaced Buu's Fury warrior eyes (no owl-eye touching!)
        rRect(ctx, -4.6, ey - 1.1, 3.2, 2.3, 0.6, '#ffffff', ol, 0.65);
        rRect(ctx, 1.4, ey - 1.1, 3.2, 2.3, 0.6, '#ffffff', ol, 0.65);
        oval(ctx, -2.7, ey + 0.05, 0.95, 1.1, eyeCol);
        oval(ctx, 2.7, ey + 0.05, 0.95, 1.1, eyeCol);
        ctx.fillStyle = '#fff';
        ctx.fillRect(-3.1, ey - 0.7, 0.75, 0.75);
        ctx.fillRect(2.3, ey - 0.7, 0.75, 0.75);
      } else {
        // Softer warm rounded eyes spaced cleanly for girls, kids & friendly NPCs
        oval(ctx, -3.0, ey, 1.55, 1.8, '#ffffff', ol, 0.6);
        oval(ctx, 3.0, ey, 1.55, 1.8, '#ffffff', ol, 0.6);
        oval(ctx, -2.85, ey + 0.1, 0.95, 1.35, eyeCol);
        oval(ctx, 2.85, ey + 0.1, 0.95, 1.35, eyeCol);
        ctx.fillStyle = '#fff';
        ctx.fillRect(-3.3, ey - 0.9, 0.85, 0.85);
        ctx.fillRect(2.4, ey - 0.9, 0.85, 0.85);
      }

      // Angled eyebrows (skip on SSJ3!)
      if (!isSsj3) {
        ctx.strokeStyle = browCol;
        ctx.lineWidth = fierceWarrior ? 1.35 : 1.05;
        ctx.beginPath();
        ctx.moveTo(-4.8, ey - (fierceWarrior ? 2.1 : 2.2)); ctx.lineTo(-1.2, ey - (fierceWarrior ? 1.0 : 2.1));
        ctx.moveTo(4.8, ey - (fierceWarrior ? 2.1 : 2.2)); ctx.lineTo(1.2, ey - (fierceWarrior ? 1.0 : 2.1));
        ctx.stroke();
      }
    } else {
      // Clean inset side-profile eye + brow (never looks like a monocle!)
      const sgn = dir === 'left' ? -1 : 1;
      const ex = sgn * 3.0;
      oval(ctx, ex, ey + 0.1, 1.35, 1.55, '#ffffff', ol, 0.6);
      oval(ctx, ex + sgn * 0.35, ey + 0.15, 0.8, 1.15, eyeCol);
      ctx.fillStyle = '#fff';
      ctx.fillRect(ex - 0.25, ey - 0.7, 0.7, 0.7);
      if (!isSsj3) {
        ctx.strokeStyle = browCol;
        ctx.lineWidth = 1.1;
        ctx.beginPath();
        ctx.moveTo(ex - sgn * 1.4, ey - 1.9);
        ctx.lineTo(ex + sgn * 1.3, ey - 1.3);
        ctx.stroke();
      }
    }

    // Rosy cheeks on women & children
    if (isBulma || isYoru || isBra || isAyame) {
      oval(ctx, -4.4, ey + 2.3, 1.3, 0.8, 'rgba(251,113,133,0.45)');
      oval(ctx, 4.4, ey + 2.3, 1.3, 0.8, 'rgba(251,113,133,0.45)');
    }

    // Adult Liam battle scar
    if (isLiamFamily && !['liam_baby', 'liam_toddler', 'liam_child', 'liam_teen'].includes(id)) {
      ctx.strokeStyle = '#9a3412';
      ctx.lineWidth = 0.9;
      ctx.beginPath(); ctx.moveTo(2.2, ey + 1.8); ctx.lineTo(4.2, ey + 2.7); ctx.stroke();
    }

    // Scouter
    if (pal.hasScouter) {
      rRect(ctx, 0.6, ey - 2.0, 4.8, 3.6, 1.0, 'rgba(34,197,94,0.78)', '#052e16', 0.8);
      ctx.fillStyle = '#dcfce7';
      ctx.fillRect(1.6, ey - 1.1, 1.8, 0.9);
    }

    // Mustaches (Nappa / King Kai / Moori / Mr. Satan / Android 20 / Rival)
    if (pal.mustache) {
      const mCol = id === 'android_20' ? '#e2e8f0' : '#18181b';
      if (isMrSatan) {
        // Classic Mr. Satan curved mustache + wide grinning teeth!
        rRect(ctx, -4.2, ey + 2.1, 8.4, 1.7, 0.8, mCol, ol, 0.65);
        rRect(ctx, -2.6, ey + 3.6, 5.2, 1.5, 0.6, '#ffffff', ol, 0.55);
      } else {
        rRect(ctx, -4.2, ey + 2.3, 8.4, 1.9, 0.9, mCol, ol, 0.7);
      }
    }

    // Expressive Mouth
    if (opts?.attacking || opts?.laughing) {
      oval(ctx, 0, ey + 3.6, 2.0, 1.3, '#991b1b', ol, 0.7);
    } else if (opts?.smiling || isFatBuu) {
      ctx.strokeStyle = '#7c2d12';
      ctx.lineWidth = 1.1;
      ctx.beginPath();
      ctx.arc(0, ey + 2.8, 2.1, 0.15, Math.PI - 0.15);
      ctx.stroke();
    }
  }

  // Full-body translucent oval energy guard barrier (cleanly clears head & hair!)
  if (opts?.blocking) {
    ctx.save();
    ctx.strokeStyle = 'rgba(56, 189, 248, 0.88)';
    ctx.fillStyle = 'rgba(56, 189, 248, 0.12)';
    ctx.lineWidth = 1.9;
    ctx.beginPath();
    ctx.ellipse(0, -17.5, 16.5, 22.5, 0, 0, Math.PI * 2);
    ctx.fill();
    ctx.stroke();
    ctx.strokeStyle = 'rgba(224, 242, 254, 0.62)';
    ctx.lineWidth = 1.2;
    ctx.beginPath();
    ctx.ellipse(0, -17.5, 13.5, 19.5, 0, -Math.PI * 0.78, -Math.PI * 0.25);
    ctx.stroke();
    ctx.restore();
  }

  // Clean silhouette-preserving hurt flash (NO ugly opaque white rectangle!)
  if (opts?.hurtFlash) {
    oval(ctx, 0, -13, 12, 17, 'rgba(255,255,255,0.48)');
  }

  ctx.restore();
}

// ---------------------------------------------------------------------------
// Dedicated Buu's Fury Styled Enemy Sprites (6 dedicated archetypes)
// ---------------------------------------------------------------------------
export function renderDetailedEnemy(
  ctx: CanvasRenderingContext2D,
  sprite: string,
  x: number,
  y: number,
  dir: Direction,
  walkPhase: number,
  hurtFlash: boolean,
  time: number
) {
  const ol = '#1f140d';
  const bob = Math.abs(Math.sin(walkPhase * Math.PI * 2)) * 2.0;
  const stride = Math.sin(walkPhase * Math.PI * 2) * 3.0;
  const faceX = dir === 'left' ? -1 : dir === 'right' ? 1 : 0;

  ctx.save();
  ctx.translate(Math.round(x), Math.round(y));
  oval(ctx, 0, 5.5, 11.5, 4.0, 'rgba(0,0,0,0.32)');
  ctx.translate(0, -bob);

  if (sprite === 'dummy') {
    capsule(ctx, 0, -2, 0, 6, 4.2, '#78350f', ol, 2.0);
    rRect(ctx, -6, -18, 12, 16, 4.0, '#b47439', ol, 1.4);
    rRect(ctx, -12, -13.5, 24, 4.2, 2.0, '#8a5226', ol, 1.3);
    oval(ctx, 0, -22.5, 5.8, 5.5, '#d6a066', ol, 1.4);
    oval(ctx, 0, -11.5, 3.2, 3.2, '#dc2626', ol, 0.9);
    oval(ctx, 0, -11.5, 1.4, 1.4, '#fef3c7');
  } else if (sprite === 'wolf') {
    const s = faceX !== 0 ? faceX : 1;
    // Bushy tail
    capsule(ctx, -s * 8, -9, -s * 15, -13 + Math.sin(time * 7) * 2, 4.2, '#475569', ol, 1.8);
    // Legs
    capsule(ctx, -6, -5, -7, 3 + stride * 0.6, 3.6, '#334155', ol, 1.6);
    capsule(ctx, 6, -5, 7, 3 - stride * 0.6, 3.6, '#334155', ol, 1.6);
    // Rounded wolf body + fur highlight
    oval(ctx, 0, -8, 10.5, 5.8, '#64748b', ol, 1.4);
    oval(ctx, 0, -10.2, 7.5, 2.6, '#94a3b8');
    // Snarling head + ears
    oval(ctx, s * 8.5, -13, 5.6, 4.8, '#475569', ol, 1.3);
    spikePoly(ctx, [[s * 6, -16], [s * 5, -21.5], [s * 8.5, -16.8]], '#64748b', ol, 1.0);
    spikePoly(ctx, [[s * 9, -16], [s * 11, -21], [s * 12, -15.5]], '#64748b', ol, 1.0);
    oval(ctx, s * 13.5, -11.8, 2.8, 2.0, '#1e293b', ol, 0.9);
    oval(ctx, s * 9.5, -13.8, 1.4, 1.3, '#ef4444');
  } else if (sprite === 'crater_charger') {
    // Rock-plated horned beast
    capsule(ctx, -8, -4, -9, 3.5 + stride * 0.6, 4.8, '#292524', ol, 1.8);
    capsule(ctx, 8, -4, 9, 3.5 - stride * 0.6, 4.8, '#292524', ol, 1.8);
    oval(ctx, 0, -11, 13.5, 9.2, '#57534e', ol, 1.6);
    oval(ctx, -2, -14, 9.5, 4.2, '#78716c');
    // Curved ivory horns
    spikePoly(ctx, [[-11, -12], [-18, -19], [-9, -16]], '#fef3c7', ol, 1.2);
    spikePoly(ctx, [[11, -12], [18, -19], [9, -16]], '#fef3c7', ol, 1.2);
    oval(ctx, -4.5, -11.5, 2.0, 1.8, '#f97316', '#431407', 0.8);
    oval(ctx, 4.5, -11.5, 2.0, 1.8, '#f97316', '#431407', 0.8);
  } else if (sprite === 'saibaman') {
    const sol = '#143008';
    capsule(ctx, -4.2, -3.5, -4.5, 2.5 + stride * 0.6, 3.6, '#4d7c0f', sol, 1.8);
    capsule(ctx, 4.2, -3.5, 4.5, 2.5 - stride * 0.6, 3.6, '#4d7c0f', sol, 1.8);
    oval(ctx, 0, -9, 6.8, 6.2, '#65a30d', sol, 1.4);
    oval(ctx, 0, -9.8, 4.2, 3.0, '#a3e635');
    capsule(ctx, -6.5, -11, -9.5, -6, 2.8, '#4d7c0f', sol, 1.6);
    capsule(ctx, 6.5, -11, 9.5, -6, 2.8, '#4d7c0f', sol, 1.6);
    // Ridged alien skull, fierce slanted red eyes, brows & clenched grin!
    oval(ctx, 0, -19.5, 6.6, 5.8, '#65a30d', sol, 1.4);
    ctx.strokeStyle = '#365314';
    ctx.lineWidth = 1.0;
    ctx.beginPath();
    ctx.moveTo(-2.2, -24.5); ctx.lineTo(-1.2, -21.2);
    ctx.moveTo(2.2, -24.5); ctx.lineTo(1.2, -21.2);
    ctx.stroke();
    rRect(ctx, -4.4, -20.6, 3.2, 2.3, 0.6, '#dc2626', sol, 0.7);
    rRect(ctx, 1.2, -20.6, 3.2, 2.3, 0.6, '#dc2626', sol, 0.7);
    ctx.fillStyle = '#fef08a';
    ctx.fillRect(-3.0, -19.9, 0.8, 0.8);
    ctx.fillRect(2.2, -19.9, 0.8, 0.8);
    rRect(ctx, -3.0, -16.8, 6.0, 2.0, 0.6, '#f8fafc', sol, 0.7);
    ctx.fillStyle = '#143008';
    ctx.fillRect(-1.0, -16.7, 0.7, 1.8);
    ctx.fillRect(0.6, -16.7, 0.7, 1.8);
  } else {
    // Bandit brawler / blaster with bandana & blaster cannon!
    const col = sprite === 'bandit_blaster' ? '#0369a1' : '#991b1b';
    capsule(ctx, -3.8, -3, -4.0, 2.8 + stride * 0.6, 4.2, '#1e293b', ol, 1.8);
    capsule(ctx, 3.8, -3, 4.0, 2.8 - stride * 0.6, 4.2, '#1e293b', ol, 1.8);
    rRect(ctx, -6.8, -14.5, 13.6, 12.2, 3.6, col, ol, 1.3);
    rRect(ctx, -6.4, -5.8, 12.8, 2.4, 1.0, '#1e293b', ol, 0.8);
    capsule(ctx, -7.2, -12, -9.5, -6, 3.0, '#e8b994', ol, 1.8);
    capsule(ctx, 7.2, -12, sprite === 'bandit_blaster' ? 12 : 9.5, sprite === 'bandit_blaster' ? -10 : -6, 3.0, '#e8b994', ol, 1.8);
    if (sprite === 'bandit_blaster') {
      rRect(ctx, 9.5, -12.5, 6.5, 3.8, 1.2, '#334155', ol, 1.0);
      ctx.fillStyle = '#38bdf8';
      ctx.fillRect(14.5, -11.8, 2.0, 2.2);
    }
    oval(ctx, 0, -20.5, 6.6, 5.8, '#e8b994', ol, 1.35);
    oval(ctx, 0, -24, 6.8, 3.2, '#1c1917', ol, 1.1);
    rRect(ctx, -6.6, -23.0, 13.2, 2.4, 1.0, col, ol, 0.8); // bandana
    if (dir !== 'up') {
      oval(ctx, -2.4, -19.5, 1.2, 1.4, '#0f172a');
      oval(ctx, 2.4, -19.5, 1.2, 1.4, '#0f172a');
    }
  }

  if (hurtFlash) {
    oval(ctx, 0, -13, 12, 16, 'rgba(255,255,255,0.5)');
  }
  ctx.restore();
}
