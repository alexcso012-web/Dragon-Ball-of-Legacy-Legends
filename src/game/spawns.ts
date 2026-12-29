import type { MapEnemySpawn, SpawnRecord, WorldMapDef } from './types';

export const DEFAULT_RESPAWN_COOLDOWN_SEC = 45;
export const DUMMY_RESPAWN_COOLDOWN_SEC = 12;
export const MAX_ACTIVE_ENEMIES_PER_MAP = 12;

export function makeSpawnKey(mapId: string, spawnId: string): string {
  return `${mapId}:${spawnId}`;
}

export function getRespawnCooldownSec(spawn: MapEnemySpawn): number {
  if (typeof spawn.respawnCooldownSec === 'number' && spawn.respawnCooldownSec >= 0) {
    return spawn.respawnCooldownSec;
  }
  if (spawn.kind === 'training_dummy') {
    return DUMMY_RESPAWN_COOLDOWN_SEC;
  }
  return DEFAULT_RESPAWN_COOLDOWN_SEC;
}

export function canSpawnRespawn(spawn: MapEnemySpawn): boolean {
  if (spawn.isBoss) return false;
  return spawn.respawns === true;
}

export function isSpawnFlagBlocked(
  spawn: MapEnemySpawn,
  flags: Record<string, boolean>
): boolean {
  if (spawn.visibleWhenFlag && !flags[spawn.visibleWhenFlag]) return true;
  if (spawn.hiddenWhenFlag && flags[spawn.hiddenWhenFlag]) return true;
  if (spawn.bossTriggerFlag && !flags[spawn.bossTriggerFlag]) return true;
  // Story-critical non-respawning enemies stay gone once their defeat flag is set
  if (spawn.onDefeatFlag && flags[spawn.onDefeatFlag] && !canSpawnRespawn(spawn)) {
    return true;
  }
  return false;
}

export function markSpawnAlive(
  registry: Record<string, SpawnRecord>,
  mapId: string,
  spawnId: string,
  nowSec: number
): Record<string, SpawnRecord> {
  const key = makeSpawnKey(mapId, spawnId);
  return {
    ...registry,
    [key]: {
      status: 'alive',
      defeatedAtSec: registry[key]?.defeatedAtSec ?? 0,
      respawnAtSec: 0,
      lastSeenAtSec: nowSec,
    },
  };
}

export function markSpawnDefeated(
  registry: Record<string, SpawnRecord>,
  mapId: string,
  spawn: MapEnemySpawn,
  nowSec: number
): Record<string, SpawnRecord> {
  const key = makeSpawnKey(mapId, spawn.id);
  const respawns = canSpawnRespawn(spawn);
  const cooldown = respawns ? getRespawnCooldownSec(spawn) : 0;
  return {
    ...registry,
    [key]: {
      status: respawns ? 'waiting_respawn' : 'defeated',
      defeatedAtSec: nowSec,
      respawnAtSec: respawns ? nowSec + cooldown : 0,
      lastSeenAtSec: nowSec,
    },
  };
}

export function getSpawnLifecycleStatus(
  registry: Record<string, SpawnRecord>,
  mapId: string,
  spawn: MapEnemySpawn,
  flags: Record<string, boolean>,
  nowSec: number
): SpawnRecord['status'] {
  if (isSpawnFlagBlocked(spawn, flags)) return 'defeated';
  const key = makeSpawnKey(mapId, spawn.id);
  const rec = registry[key];
  if (!rec) return 'eligible';
  if (rec.status === 'defeated') return 'defeated';
  if (rec.status === 'alive') return 'alive';
  if (rec.status === 'waiting_respawn') {
    if (!canSpawnRespawn(spawn)) return 'defeated';
    return nowSec >= rec.respawnAtSec ? 'eligible' : 'waiting_respawn';
  }
  return 'eligible';
}

export function shouldSpawnEnemy(
  spawn: MapEnemySpawn,
  mapId: string,
  registry: Record<string, SpawnRecord>,
  flags: Record<string, boolean>,
  activeSpawnKeys: Set<string>,
  nowSec: number
): boolean {
  const key = makeSpawnKey(mapId, spawn.id);
  if (activeSpawnKeys.has(key)) return false;
  if (isSpawnFlagBlocked(spawn, flags)) return false;
  const status = getSpawnLifecycleStatus(registry, mapId, spawn, flags, nowSec);
  if (status === 'defeated' || status === 'waiting_respawn') return false;
  // If marked alive in registry from before a map reload (not currently active),
  // it is safe to re-instantiate on the active map.
  return true;
}

export function releaseStaleAliveSpawns(
  registry: Record<string, SpawnRecord>,
  mapId: string,
  activeSpawnKeys: Set<string>
): Record<string, SpawnRecord> {
  let changed = false;
  const next: Record<string, SpawnRecord> = { ...registry };
  const prefix = `${mapId}:`;
  for (const [key, rec] of Object.entries(next)) {
    if (key.startsWith(prefix) && rec.status === 'alive' && !activeSpawnKeys.has(key)) {
      next[key] = { ...rec, status: 'eligible' };
      changed = true;
    }
  }
  return changed ? next : registry;
}

export function tickRespawnTimers(
  registry: Record<string, SpawnRecord>,
  nowSec: number
): Record<string, SpawnRecord> {
  let changed = false;
  const next: Record<string, SpawnRecord> = { ...registry };
  for (const [key, rec] of Object.entries(next)) {
    if (rec.status === 'waiting_respawn' && nowSec >= rec.respawnAtSec) {
      next[key] = { ...rec, status: 'eligible' };
      changed = true;
    }
  }
  return changed ? next : registry;
}

export function sanitizeSpawnRegistry(
  raw: unknown
): Record<string, SpawnRecord> {
  if (!raw || typeof raw !== 'object') return {};
  const out: Record<string, SpawnRecord> = {};
  for (const [key, val] of Object.entries(raw as Record<string, unknown>)) {
    if (!val || typeof val !== 'object') continue;
    const r = val as Partial<SpawnRecord>;
    const validStatus =
      r.status === 'alive' ||
      r.status === 'defeated' ||
      r.status === 'waiting_respawn' ||
      r.status === 'eligible';
    if (!validStatus) continue;
    out[key] = {
      status: r.status === 'alive' ? 'eligible' : r.status!,
      defeatedAtSec: Number.isFinite(r.defeatedAtSec) ? Math.max(0, r.defeatedAtSec!) : 0,
      respawnAtSec: Number.isFinite(r.respawnAtSec) ? Math.max(0, r.respawnAtSec!) : 0,
      lastSeenAtSec: Number.isFinite(r.lastSeenAtSec) ? Math.max(0, r.lastSeenAtSec!) : 0,
    };
  }
  return out;
}

/**
 * Finds the first portal on `fromMapId` along the shortest path toward `targetMapId`.
 */
export function findNextPortalToMap(
  maps: Record<string, WorldMapDef>,
  fromMapId: string,
  targetMapId: string
): { x: number; y: number; label?: string; targetMap: string } | null {
  if (fromMapId === targetMapId) return null;
  if (!maps[fromMapId] || !maps[targetMapId]) return null;

  const queue: { mapId: string; firstPortal: { x: number; y: number; label?: string; targetMap: string } | null }[] = [
    { mapId: fromMapId, firstPortal: null },
  ];
  const visited = new Set<string>([fromMapId]);

  while (queue.length > 0) {
    const cur = queue.shift()!;
    const def = maps[cur.mapId];
    if (!def) continue;
    for (const p of def.portals) {
      const fp = cur.firstPortal ?? {
        x: p.x + p.w * 0.5,
        y: p.y + p.h * 0.5,
        label: p.label,
        targetMap: p.targetMap,
      };
      if (p.targetMap === targetMapId) return fp;
      if (!visited.has(p.targetMap)) {
        visited.add(p.targetMap);
        queue.push({ mapId: p.targetMap, firstPortal: fp });
      }
    }
  }
  return null;
}
