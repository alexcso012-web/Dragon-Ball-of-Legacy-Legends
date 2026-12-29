export interface BeamClashState {
  active: boolean;
  bossId: string;
  bossName: string;
  playerSkillName: string;
  bossSkillName: string;
  playerX: number;
  playerY: number;
  bossX: number;
  bossY: number;
  playerColor: string;
  bossColor: string;
  /** 0 = boss wins, 0.5 = dead even, 1 = player wins */
  progress: number;
  timeRemaining: number;
  maxTime: number;
  playerPower: number;
  bossPower: number;
  pressCount: number;
  lastPulseTimer: number;
  outcome: 'ongoing' | 'win' | 'lose' | 'draw';
}

export interface CreateBeamClashInput {
  bossId: string;
  bossName: string;
  playerSkillName: string;
  bossSkillName: string;
  playerX: number;
  playerY: number;
  bossX: number;
  bossY: number;
  playerColor?: string;
  bossColor?: string;
  playerPower: number;
  bossPower: number;
  durationSec?: number;
}

/**
 * Checks whether two energy beams are aimed broadly against each other and close enough to lock into a clash.
 */
export function beamsShouldClash(
  a: { x: number; y: number; angle: number; length: number; friendly: boolean },
  b: { x: number; y: number; angle: number; length: number; friendly: boolean }
): boolean {
  if (a.friendly === b.friendly) return false;
  const dist = Math.hypot(b.x - a.x, b.y - a.y);
  const maxSpan = Math.max(220, a.length + b.length);
  if (dist > maxSpan || dist < 18) return false;

  // Compute normalized angle difference (aimed toward each other ~ PI radians apart)
  let diff = Math.abs(a.angle - b.angle) % (Math.PI * 2);
  if (diff > Math.PI) diff = Math.PI * 2 - diff;
  if (diff < Math.PI * 0.62) return false;

  // Ensure each emitter faces roughly toward the other emitter
  const dirToB = Math.atan2(b.y - a.y, b.x - a.x);
  let aimErr = Math.abs(a.angle - dirToB) % (Math.PI * 2);
  if (aimErr > Math.PI) aimErr = Math.PI * 2 - aimErr;
  return aimErr <= Math.PI * 0.34;
}

export function createBeamClash(input: CreateBeamClashInput): BeamClashState {
  const duration = Math.max(3.5, Math.min(8, input.durationSec ?? 5.5));
  const totalPow = Math.max(1, input.playerPower + input.bossPower);
  // Subtle opening advantage/disadvantage capped between 0.38 and 0.62 so player always has a fair fighting chance
  const startBias = Math.max(0.38, Math.min(0.62, input.playerPower / totalPow));
  return {
    active: true,
    bossId: input.bossId,
    bossName: input.bossName,
    playerSkillName: input.playerSkillName,
    bossSkillName: input.bossSkillName,
    playerX: input.playerX,
    playerY: input.playerY,
    bossX: input.bossX,
    bossY: input.bossY,
    playerColor: input.playerColor ?? '#38bdf8',
    bossColor: input.bossColor ?? '#f97316',
    progress: startBias,
    timeRemaining: duration,
    maxTime: duration,
    playerPower: Math.max(10, input.playerPower),
    bossPower: Math.max(10, input.bossPower),
    pressCount: 0,
    lastPulseTimer: 0,
    outcome: 'ongoing',
  };
}

/**
 * Applies one active player input press (Space/J/K or touch button) during a Beam Clash.
 */
export function pressBeamClash(state: BeamClashState): BeamClashState {
  if (!state.active || state.outcome !== 'ongoing') return state;
  const ratio = state.playerPower / Math.max(1, state.bossPower);
  const push = Math.max(0.048, Math.min(0.115, 0.068 * Math.sqrt(ratio)));
  const nextProgress = Math.min(1, state.progress + push);
  return {
    ...state,
    progress: nextProgress,
    pressCount: state.pressCount + 1,
    lastPulseTimer: 0.22,
    outcome: nextProgress >= 1 ? 'win' : 'ongoing',
  };
}

/**
 * Advances boss push-back pressure and timer each simulation step.
 */
export function tickBeamClash(state: BeamClashState, dt: number): BeamClashState {
  if (!state.active || state.outcome !== 'ongoing') return state;
  const safeDt = Math.max(0, Math.min(0.1, Number.isFinite(dt) ? dt : 0));
  const bossRatio = state.bossPower / Math.max(1, state.playerPower);
  // Boss pressure scales gently so active tapping wins reliably while ignoring it loses
  const bossPushPerSec = Math.max(0.16, Math.min(0.36, 0.24 * Math.sqrt(bossRatio)));
  const nextProgress = Math.max(0, state.progress - bossPushPerSec * safeDt);
  const nextTime = Math.max(0, state.timeRemaining - safeDt);
  const nextPulse = Math.max(0, state.lastPulseTimer - safeDt);

  let outcome: BeamClashState['outcome'] = 'ongoing';
  if (nextProgress <= 0) outcome = 'lose';
  else if (nextTime <= 0) {
    if (nextProgress >= 0.56) outcome = 'win';
    else if (nextProgress <= 0.44) outcome = 'lose';
    else outcome = 'draw';
  }

  return {
    ...state,
    progress: nextProgress,
    timeRemaining: nextTime,
    lastPulseTimer: nextPulse,
    outcome,
  };
}

export function getBeamClashPoint(state: BeamClashState): { x: number; y: number } {
  const t = Math.max(0.08, Math.min(0.92, state.progress));
  return {
    x: state.playerX + (state.bossX - state.playerX) * t,
    y: state.playerY + (state.bossY - state.playerY) * t,
  };
}
