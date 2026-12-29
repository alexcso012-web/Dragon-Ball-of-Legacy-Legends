import { computeSaveChecksum, SAVE_VERSION, validateSaveData } from './rules';
import type { SaveData } from './types';

export interface SaveExportEnvelope {
  format: 'dbl_saiyan_legacy_save';
  exportedAt: string;
  gameVersion: number;
  data: SaveData;
}

export type SaveImportResult =
  | { ok: true; save: SaveData; migratedFromVersion: number }
  | { ok: false; error: string };

export function serializeSaveForExport(save: SaveData): string {
  const { checksum: _old, ...rest } = save;
  const fresh: SaveData = {
    ...rest,
    version: SAVE_VERSION,
    checksum: computeSaveChecksum({ ...rest, version: SAVE_VERSION }),
  };
  const envelope: SaveExportEnvelope = {
    format: 'dbl_saiyan_legacy_save',
    exportedAt: new Date().toISOString(),
    gameVersion: SAVE_VERSION,
    data: fresh,
  };
  return JSON.stringify(envelope, null, 2);
}

/**
 * Validates raw JSON text from an imported save file without modifying any existing localStorage data.
 * Accepts both the wrapped envelope format and legacy raw SaveData JSON files.
 */
export function parseAndValidateImportedSave(jsonText: string): SaveImportResult {
  if (!jsonText || typeof jsonText !== 'string') {
    return { ok: false, error: 'O arquivo selecionado está vazio.' };
  }
  if (jsonText.length > 512_000) {
    return { ok: false, error: 'Arquivo grande demais para ser um save válido.' };
  }

  let parsed: unknown;
  try {
    parsed = JSON.parse(jsonText);
  } catch {
    return { ok: false, error: 'JSON inválido ou arquivo corrompido.' };
  }

  if (!parsed || typeof parsed !== 'object') {
    return { ok: false, error: 'Formato de save não reconhecido.' };
  }

  const candidateObj = parsed as Partial<SaveExportEnvelope> & Record<string, unknown>;
  const rawSave =
    candidateObj.format === 'dbl_saiyan_legacy_save' && candidateObj.data
      ? candidateObj.data
      : candidateObj;

  if (!rawSave || typeof rawSave !== 'object') {
    return { ok: false, error: 'Estrutura de dados ausente no arquivo.' };
  }

  const rawVersion = Number((rawSave as { version?: unknown }).version ?? 0);
  if (rawVersion !== 1 && rawVersion !== 2) {
    return { ok: false, error: 'Versão de save incompatível com esta edição.' };
  }

  const validated = validateSaveData(rawSave);
  if (!validated) {
    return {
      ok: false,
      error: 'Integridade do save inválida (checksum incorreto ou campos obrigatórios ausentes).',
    };
  }

  // Ensure newer optional bond field defaults safely without breaking v1/v2 checksums
  const normalized: SaveData = {
    ...validated,
    stats: {
      ...validated.stats,
      yoruBond: typeof validated.stats.yoruBond === 'number' ? validated.stats.yoruBond : 0,
    },
    flags: validated.flags && typeof validated.flags === 'object' ? { ...validated.flags } : {},
    counters: validated.counters && typeof validated.counters === 'object' ? { ...validated.counters } : {},
    inventory: validated.inventory && typeof validated.inventory === 'object' ? { ...validated.inventory } : {},
    unlockedSkills: Array.isArray(validated.unlockedSkills) && validated.unlockedSkills.length > 0
      ? validated.unlockedSkills
      : ['ki_blast'],
  };

  return {
    ok: true,
    save: normalized,
    migratedFromVersion: rawVersion,
  };
}

export function triggerSaveDownload(save: SaveData): void {
  const json = serializeSaveForExport(save);
  const blob = new Blob([json], { type: 'application/json;charset=utf-8' });
  const url = URL.createObjectURL(blob);
  const stamp = new Date().toISOString().slice(0, 10);
  const link = document.createElement('a');
  link.href = url;
  link.download = `dragon-ball-legends-nv${save.stats.level}-${stamp}.json`;
  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);
  setTimeout(() => URL.revokeObjectURL(url), 1000);
}
