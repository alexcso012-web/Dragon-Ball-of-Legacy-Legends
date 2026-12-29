import type { CharacterId, Expression } from './types';

interface PortraitPalette {
  bg: string;
  bg2: string;
  hair: string;
  skin: string;
  skinShade: string;
  clothes: string;
  accent: string;
  bald?: boolean;
  green?: boolean;
  armor?: boolean;
  scouter?: boolean;
  mustache?: boolean;
  ikari?: boolean;
}

const PORTRAITS: Record<string, PortraitPalette> = {
  liam: { bg: '#1e3a8a', bg2: '#3b82f6', hair: '#111827', skin: '#f1c29a', skinShade: '#cb9062', clothes: '#1d3a68', accent: '#f59e0b' },
  liam_child: { bg: '#166534', bg2: '#4ade80', hair: '#111827', skin: '#f6cca8', skinShade: '#d49a6f', clothes: '#1d3a68', accent: '#f59e0b' },
  liam_teen: { bg: '#1e3a8a', bg2: '#60a5fa', hair: '#111827', skin: '#f4c7a1', skinShade: '#cf9568', clothes: '#1d3a68', accent: '#f59e0b' },
  liam_ikari: { bg: '#052e16', bg2: '#22c55e', hair: '#090d16', skin: '#f1c29a', skinShade: '#be8358', clothes: '#0f2342', accent: '#4ade80', ikari: true },
  yoru: { bg: '#365314', bg2: '#84cc16', hair: '#334155', skin: '#f2caa8', skinShade: '#ce9c74', clothes: '#52796f', accent: '#fef3c7' },
  abel: { bg: '#1e1b4b', bg2: '#475569', hair: '#0f172a', skin: '#ebc09c', skinShade: '#c48f66', clothes: '#334155', accent: '#b91c1c', armor: true },
  goku: { bg: '#7c2d12', bg2: '#f97316', hair: '#0f172a', skin: '#f4c7a1', skinShade: '#d2976c', clothes: '#ea580c', accent: '#1d4ed8' },
  goku_child: { bg: '#9a3412', bg2: '#fb923c', hair: '#0f172a', skin: '#f7cfb0', skinShade: '#d6a17a', clothes: '#1d4ed8', accent: '#f97316' },
  piccolo: { bg: '#3b0764', bg2: '#9333ea', hair: '#f8fafc', skin: '#4ade80', skinShade: '#16a34a', clothes: '#6b21a8', accent: '#f8fafc', bald: true, green: true },
  gohan: { bg: '#92400e', bg2: '#fbbf24', hair: '#1e1b4b', skin: '#f7cfb0', skinShade: '#d6a17a', clothes: '#f59e0b', accent: '#1d4ed8' },
  bulma: { bg: '#0c4a6e', bg2: '#38bdf8', hair: '#14b8a6', skin: '#f8d2b6', skinShade: '#daa37f', clothes: '#f8fafc', accent: '#ef4444' },
  bulma_teen: { bg: '#831843', bg2: '#f472b6', hair: '#14b8a6', skin: '#fae0c8', skinShade: '#dda985', clothes: '#fb7185', accent: '#fef08a' },
  kuririn: { bg: '#9a3412', bg2: '#fb923c', hair: '#f4c7a1', skin: '#f4c7a1', skinShade: '#d0956a', clothes: '#ea580c', accent: '#1d4ed8', bald: true },
  raditz: { bg: '#450a0a', bg2: '#991b1b', hair: '#0f172a', skin: '#e8b994', skinShade: '#be8962', clothes: '#1f2937', accent: '#d4a373', armor: true, scouter: true },
  nappa: { bg: '#451a03', bg2: '#b45309', hair: '#111827', skin: '#e8b994', skinShade: '#b8835c', clothes: '#78350f', accent: '#fbbf24', bald: true, armor: true, mustache: true },
  vegeta: { bg: '#172554', bg2: '#2563eb', hair: '#0f172a', skin: '#f1c29a', skinShade: '#c79268', clothes: '#f8fafc', accent: '#f59e0b', armor: true, scouter: true },
  great_ape_vegeta: { bg: '#450a0a', bg2: '#dc2626', hair: '#451a03', skin: '#7c2d12', skinShade: '#451a03', clothes: '#f8fafc', accent: '#ef4444', armor: true },
  announcer: { bg: '#1e293b', bg2: '#64748b', hair: '#fbbf24', skin: '#f4c7a1', skinShade: '#d2976c', clothes: '#0f172a', accent: '#dc2626' },
  merchant: { bg: '#713f12', bg2: '#ca8a04', hair: '#57534e', skin: '#e8c19e', skinShade: '#c29268', clothes: '#b45309', accent: '#fef3c7' },
  elder: { bg: '#14532d', bg2: '#22c55e', hair: '#e2e8f0', skin: '#e8c19e', skinShade: '#c29268', clothes: '#3f6212', accent: '#fde047' },
  fighter_a: { bg: '#7f1d1d', bg2: '#dc2626', hair: '#292524', skin: '#e8b994', skinShade: '#bf8f69', clothes: '#b91c1c', accent: '#fef08a' },
  fighter_b: { bg: '#115e59', bg2: '#2dd4bf', hair: '#0f766e', skin: '#f1c6a4', skinShade: '#cc9b76', clothes: '#f8fafc', accent: '#0f766e' },
  fighter_c: { bg: '#1e3a8a', bg2: '#38bdf8', hair: '#0c4a6e', skin: '#f4c7a1', skinShade: '#cb9062', clothes: '#0284c7', accent: '#f8fafc' },
  fighter_d: { bg: '#78350f', bg2: '#d97706', hair: '#f1c29a', skin: '#e8b994', skinShade: '#be8962', clothes: '#b45309', accent: '#fde047', bald: true },
  villager_kid: { bg: '#166534', bg2: '#86efac', hair: '#451a03', skin: '#f7cfb0', skinShade: '#d6a17a', clothes: '#15803d', accent: '#fef08a' },
};

export function renderPixelPortrait(
  canvas: HTMLCanvasElement,
  character: CharacterId | undefined,
  expression: Expression
) {
  const ctx = canvas.getContext('2d');
  if (!ctx) return;
  const w = 64;
  const h = 64;
  canvas.width = w;
  canvas.height = h;
  ctx.imageSmoothingEnabled = false;

  const p = PORTRAITS[character || 'liam'] || PORTRAITS.liam;

  // Gradient sky backdrop
  const grad = ctx.createLinearGradient(0, 0, 0, h);
  grad.addColorStop(0, p.bg);
  grad.addColorStop(1, p.bg2);
  ctx.fillStyle = grad;
  ctx.fillRect(0, 0, w, h);

  // subtle pixel scanlines
  ctx.fillStyle = 'rgba(0,0,0,0.09)';
  for (let y = 0; y < h; y += 2) ctx.fillRect(0, y, w, 1);

  if (character === 'great_ape_vegeta') {
    ctx.fillStyle = '#451a03';
    ctx.fillRect(10, 12, 44, 48);
    ctx.fillStyle = '#7c2d12';
    ctx.fillRect(16, 28, 32, 24);
    ctx.fillStyle = '#ef4444';
    ctx.fillRect(20, 22, 8, 5);
    ctx.fillRect(36, 22, 8, 5);
    ctx.fillStyle = '#fef2f2';
    ctx.fillRect(22, 40, 20, 6);
    ctx.fillStyle = '#991b1b';
    ctx.fillRect(26, 41, 12, 4);
    return;
  }

  // Shoulders / Clothes
  ctx.fillStyle = '#090d16';
  ctx.fillRect(8, 46, 48, 20);
  ctx.fillStyle = p.clothes;
  ctx.fillRect(10, 48, 44, 18);
  ctx.fillStyle = p.accent;
  if (p.armor) {
    ctx.fillRect(10, 46, 12, 10);
    ctx.fillRect(42, 46, 12, 10);
    ctx.fillRect(24, 52, 16, 14);
  } else {
    ctx.fillRect(24, 48, 16, 18);
    ctx.fillStyle = p.clothes;
    ctx.fillRect(27, 50, 10, 16);
  }

  // Neck
  ctx.fillStyle = p.skinShade;
  ctx.fillRect(25, 38, 14, 12);

  // Head
  ctx.fillStyle = '#090d16';
  ctx.fillRect(16, 14, 32, 30);
  ctx.fillStyle = p.skin;
  ctx.fillRect(18, 16, 28, 26);
  ctx.fillStyle = p.skinShade;
  ctx.fillRect(18, 35, 28, 7);

  // Hair / Turban
  if (!p.bald) {
    ctx.fillStyle = p.hair;
    ctx.fillRect(16, 10, 32, 11);
    ctx.fillRect(12, 16, 7, 10);
    ctx.fillRect(45, 16, 7, 10);
    if (
      character === 'liam' ||
      character === 'liam_teen' ||
      character === 'liam_child' ||
      character === 'liam_ikari' ||
      character === 'abel' ||
      character === 'goku' ||
      character === 'goku_child'
    ) {
      ctx.fillRect(18, 2, 8, 10);
      ctx.fillRect(36, 2, 8, 10);
      ctx.fillRect(27, 0, 10, 12);
      ctx.fillRect(26, 16, 4, 8);
      if (p.ikari) {
        ctx.fillStyle = '#4ade80';
        ctx.fillRect(22, 4, 4, 6);
        ctx.fillRect(38, 4, 4, 6);
      }
      if (character === 'goku_child') {
        ctx.fillStyle = '#dc2626';
        ctx.fillRect(46, 36, 4, 16); // Power Pole tip peeking over shoulder
      }
    } else if (character === 'bulma' || character === 'bulma_teen') {
      ctx.fillRect(12, 18, 8, 22);
      ctx.fillRect(44, 18, 8, 22);
      ctx.fillStyle = character === 'bulma_teen' ? '#fb7185' : '#ef4444';
      ctx.fillRect(16, 14, 32, 4);
      if (character === 'bulma_teen') {
        ctx.fillStyle = '#fef08a';
        ctx.fillRect(28, 11, 8, 4); // playful ribbon bow
      }
    } else if (character === 'fighter_c') {
      ctx.fillStyle = '#f8fafc';
      ctx.fillRect(16, 16, 32, 3); // wind headband
      ctx.fillStyle = '#38bdf8';
      ctx.fillRect(46, 16, 6, 4);
    } else if (character === 'yoru') {
      ctx.fillRect(22, 3, 20, 9);
      ctx.fillStyle = '#fef3c7';
      ctx.fillRect(22, 10, 20, 3);
    } else if (character === 'vegeta') {
      ctx.fillRect(16, 0, 32, 12);
      ctx.fillRect(27, 12, 10, 6); // widow's peak
    }
  } else if (character === 'piccolo') {
    ctx.fillStyle = '#f8fafc';
    ctx.fillRect(15, 6, 34, 13);
    ctx.fillStyle = '#cbd5e1';
    ctx.fillRect(29, 10, 6, 8);
  } else if (character === 'kuririn') {
    ctx.fillStyle = '#7c2d12';
    ctx.fillRect(26, 19, 2, 2);
    ctx.fillRect(31, 19, 2, 2);
    ctx.fillRect(36, 19, 2, 2);
  }

  // Brows & Eyes by Expression
  const browColor = p.green ? '#166534' : '#0f172a';
  const eyeColor = p.ikari ? '#22c55e' : '#0f172a';
  ctx.fillStyle = '#ffffff';
  ctx.fillRect(21, 26, 8, 5);
  ctx.fillRect(35, 26, 8, 5);
  ctx.fillStyle = eyeColor;
  const eyeY = expression === 'shocked' ? 26 : 27;
  ctx.fillRect(24, eyeY, 4, expression === 'shocked' ? 4 : 3);
  ctx.fillRect(38, eyeY, 4, expression === 'shocked' ? 4 : 3);

  // Eyebrows
  ctx.fillStyle = browColor;
  if (expression === 'angry' || expression === 'determined') {
    ctx.fillRect(20, 22, 9, 2);
    ctx.fillRect(22, 24, 7, 2);
    ctx.fillRect(35, 22, 9, 2);
    ctx.fillRect(35, 24, 7, 2);
  } else if (expression === 'sad' || expression === 'injured') {
    ctx.fillRect(21, 24, 8, 2);
    ctx.fillRect(35, 24, 8, 2);
  } else if (expression === 'shocked') {
    ctx.fillRect(21, 20, 8, 2);
    ctx.fillRect(35, 20, 8, 2);
  } else {
    ctx.fillRect(21, 23, 8, 2);
    ctx.fillRect(35, 23, 8, 2);
  }

  if (p.scouter) {
    ctx.fillStyle = 'rgba(34,197,94,0.68)';
    ctx.fillRect(34, 24, 14, 9);
    ctx.fillStyle = '#dcfce7';
    ctx.fillRect(36, 26, 4, 2);
  }

  if (p.mustache) {
    ctx.fillStyle = '#111827';
    ctx.fillRect(23, 33, 18, 4);
  }

  // Mouth
  ctx.fillStyle = '#7f1d1d';
  if (expression === 'happy' || expression === 'smiling') {
    ctx.fillStyle = '#7f1d1d';
    ctx.fillRect(26, 36, 12, 3);
    ctx.fillStyle = '#ffffff';
    ctx.fillRect(27, 36, 10, 1);
  } else if (expression === 'angry') {
    ctx.fillRect(26, 36, 12, 4);
    ctx.fillStyle = '#ffffff';
    ctx.fillRect(27, 37, 10, 2);
  } else if (expression === 'shocked') {
    ctx.fillRect(28, 35, 8, 5);
  } else if (expression === 'sad') {
    ctx.fillRect(28, 37, 8, 2);
  } else if (expression === 'injured') {
    ctx.fillRect(27, 37, 10, 2);
    ctx.fillStyle = '#991b1b';
    ctx.fillRect(20, 32, 4, 2); // scuff
    ctx.fillRect(40, 30, 3, 2);
  } else {
    ctx.fillStyle = '#5c3322';
    ctx.fillRect(28, 37, 8, 2);
  }

  if (p.ikari) {
    ctx.strokeStyle = 'rgba(74, 222, 128, 0.8)';
    ctx.lineWidth = 2;
    ctx.strokeRect(2, 2, w - 4, h - 4);
  }
}
