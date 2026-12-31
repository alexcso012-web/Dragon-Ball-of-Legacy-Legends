import { useRef, useState } from 'react';
import { COLLECTIBLES, ITEMS, SKILLS } from '../game/data/characters';
import { FAST_TRAVEL_NODES, WORLD_MAPS } from '../game/data/maps';
import {
  canUpgradeSkillNode,
  getBondBonuses,
  getSkillUpgradeCost,
  isTransformUnlocked,
  SKILL_TREE_CATEGORIES,
  SKILL_TREE_NODES,
  TRANSFORM_ORDER,
  TRANSFORMATIONS,
  type SkillTreeCategory,
} from '../game/data/progression';
import { QUESTS } from '../game/data/quests';
import { getStatUpgradePreview, type UpgradableAttr } from '../game/rules';
import { deleteSlot, listSaveSlots } from '../game/save';
import { parseAndValidateImportedSave, triggerSaveDownload } from '../game/saveIO';
import { getActiveArc4StageGate } from '../game/stageGates';
import type { GameSettings, SaveData, StoryArc, TransformId } from '../game/types';

type Tab = 'status' | 'skills' | 'transforms' | 'items' | 'quests' | 'save' | 'settings';

interface MenuModalProps {
  save: SaveData;
  settings: GameSettings;
  mode: 'pause' | 'load_only';
  onResume: () => void;
  onAllocate: (attr: UpgradableAttr) => void;
  onUpgradeSkillNode: (nodeId: string) => void;
  onUseItem: (id: string) => void;
  onEquipItem: (id: string) => void;
  onEquipSpecial: (skillId: string) => void;
  onEquipTransform: (transformId: TransformId) => void;
  onTrackQuest: (questId: string | null) => void;
  onSaveSlot: (slotId: string) => void;
  onLoadSlot: (data: SaveData) => void;
  onUpdateSettings: (partial: Partial<GameSettings>) => void;
  onReturnTitle: () => void;
}

const EQUIP_SLOT_LABELS: Record<'uniform' | 'wrist' | 'charm', string> = {
  uniform: 'Uniforme',
  wrist: 'Pulso',
  charm: 'Amuleto',
};

const DIFFICULTY_LABELS: Record<'story' | 'balanced' | 'saiyan', string> = {
  story: 'História',
  balanced: 'Equilibrado',
  saiyan: 'Saiyajin',
};

const TOUCH_MODE_LABELS: Record<'auto' | 'always' | 'off', string> = {
  auto: 'Auto',
  always: 'Sempre',
  off: 'Desligado',
};

export function MenuModal({
  save,
  settings,
  mode,
  onResume,
  onAllocate,
  onUpgradeSkillNode,
  onUseItem,
  onEquipItem,
  onEquipSpecial,
  onEquipTransform,
  onTrackQuest,
  onSaveSlot,
  onLoadSlot,
  onUpdateSettings,
  onReturnTitle,
}: MenuModalProps) {
  const [tab, setTab] = useState<Tab>(mode === 'load_only' ? 'save' : 'status');
  const [skillCat, setSkillCat] = useState<SkillTreeCategory>('melee');
  const [slotTick, setSlotTick] = useState(0);
  const [importFeedback, setImportFeedback] = useState<{ kind: 'ok' | 'err'; text: string } | null>(null);
  const [pendingImport, setPendingImport] = useState<SaveData | null>(null);
  const fileInputRef = useRef<HTMLInputElement | null>(null);
  const bonds = getBondBonuses(save.stats);
  const zOrbs = save.zOrbs ?? 0;

  const slots = listSaveSlots();
  void slotTick;

  const tabs: { id: Tab; label: string }[] =
    mode === 'load_only'
      ? [{ id: 'save', label: 'Carregar Jogo' }]
      : [
          { id: 'status', label: 'Status' },
          { id: 'skills', label: 'Técnicas' },
          { id: 'transforms', label: 'Transformações' },
          { id: 'items', label: 'Itens' },
          { id: 'quests', label: 'Missões' },
          { id: 'save', label: 'Salvar / Carregar' },
          { id: 'settings', label: 'Configurações' },
        ];

  const formatTime = (sec: number) => {
    const h = Math.floor(sec / 3600);
    const m = Math.floor((sec % 3600) / 60);
    const s = Math.floor(sec % 60);
    return `${h > 0 ? `${h}:` : ''}${String(m).padStart(2, '0')}:${String(s).padStart(2, '0')}`;
  };

  return (
    <div className="fixed inset-0 z-40 flex items-center justify-center bg-black/72 p-3 sm:p-6">
      <div
        className="rpg-panel flex h-full max-h-[620px] w-full max-w-3xl flex-col rounded-md overflow-hidden"
        role="dialog"
        aria-label={mode === 'load_only' ? 'Carregar Jogo Salvo' : 'Menu do Jogo'}
      >
        {/* Header */}
        <div className="flex items-center justify-between gap-3 border-b border-slate-600/80 px-4 py-3 bg-[#091122]">
          <h2 className="font-display text-2xl font-extrabold tracking-wide text-amber-300">
            {mode === 'load_only' ? 'CARREGAR JOGO' : 'MENU DE PAUSA'}
          </h2>
          <div className="flex items-center gap-2">
            {mode === 'pause' && (
              <button
                type="button"
                onClick={onResume}
                className="rpg-btn rounded border-2 border-amber-300 bg-amber-500 px-4 py-1 text-xs font-extrabold text-slate-950 hover:bg-amber-400 cursor-pointer"
              >
                Continuar
              </button>
            )}
            <button
              type="button"
              onClick={mode === 'load_only' ? onResume : onReturnTitle}
              className="rpg-btn rounded border border-slate-400 bg-slate-800 px-3 py-1 text-xs font-semibold text-slate-200 hover:border-amber-300 cursor-pointer"
            >
              {mode === 'load_only' ? 'Fechar' : 'Tela Inicial'}
            </button>
          </div>
        </div>

        {/* Tab Strip */}
        <div className="flex items-center gap-1 overflow-x-auto border-b border-slate-700 bg-[#0b1428] px-3 py-2">
          {tabs.map((t) => (
            <button
              key={t.id}
              type="button"
              onClick={() => setTab(t.id)}
              className={`shrink-0 rounded px-3 py-1.5 text-xs font-bold whitespace-nowrap cursor-pointer transition-colors ${
                tab === t.id
                  ? 'bg-amber-500 text-slate-950'
                  : 'text-slate-300 hover:bg-slate-800 hover:text-white'
              }`}
            >
              {t.label}
              {t.id === 'status' && save.stats.skillPoints > 0 && ` (+${save.stats.skillPoints})`}
            </button>
          ))}
        </div>

        {/* Body */}
        <div className="rpg-scroll flex-1 overflow-y-auto p-4 text-sm">
          {tab === 'status' && (
            <div className="grid gap-4 sm:grid-cols-2">
              <div className="space-y-3">
                <div className="border-b border-slate-700 pb-2">
                  <div className="font-display text-2xl font-extrabold text-amber-300">
                    {(save.playableCharacter ?? 'liam').toUpperCase()} · NV.{save.stats.level}
                  </div>
                  <div className="text-xs text-slate-300 flex flex-wrap gap-x-2">
                    <span>Nível de Poder <strong className="font-mono-num text-sky-300">{save.stats.powerLevelNarrative.toLocaleString('pt-BR')}</strong></span>
                    <span>·</span>
                    <span className="font-mono-num text-amber-300">{save.stats.zeni} Zeni</span>
                    <span>·</span>
                    <span className="font-mono-num text-cyan-300">{zOrbs} Z-Orbs</span>
                  </div>
                  <div className="mt-1 text-xs text-slate-400">
                    XP: <span className="font-mono-num text-slate-200">{save.stats.xp} / {save.stats.xpToNext}</span> · Tempo: <span className="font-mono-num text-slate-200">{formatTime(save.playTimeSec)}</span>
                  </div>
                  {save.activeMealBuff && save.activeMealBuff.remainingSec > 0 && (
                    <div className="mt-2 rounded border border-emerald-500/60 bg-emerald-950/40 px-2.5 py-1.5 text-[11px] text-emerald-200">
                      <strong>Refeição Ativa:</strong> {save.activeMealBuff.name} ({Math.ceil(save.activeMealBuff.remainingSec)}s)
                      <div className="text-[10px] text-emerald-300/90 font-mono-num">
                        FOR ×{save.activeMealBuff.strMult.toFixed(2)} · DEF ×{save.activeMealBuff.defMult.toFixed(2)} · DEF Ki ×{save.activeMealBuff.kiDefMult.toFixed(2)} · Ki ×{save.activeMealBuff.kiPowMult.toFixed(2)}
                      </div>
                    </div>
                  )}
                </div>

                <div>
                  <div className="text-xs font-bold text-slate-300 mb-2">
                    Pontos de Habilidade:{' '}
                    <span className="font-mono-num text-amber-300">{save.stats.skillPoints}</span>
                  </div>
                  <div className="space-y-1.5">
                    {(['hp', 'ki', 'str', 'def', 'kiDef', 'kiPow', 'spd'] as const).map((key) => {
                      const prev = getStatUpgradePreview(save.stats, key);
                      return (
                        <div key={key} className="border border-slate-700/80 bg-slate-900/70 rounded px-3 py-1.5">
                          <div className="flex items-center justify-between gap-2">
                            <span className="text-slate-200 font-semibold text-xs">{prev.label}</span>
                            <div className="flex items-center gap-2">
                              <span className="font-mono-num text-xs font-bold text-white">
                                {prev.current}
                                {!prev.atCap && save.stats.skillPoints > 0 && (
                                  <span className="text-emerald-300"> → {prev.nextValue}</span>
                                )}
                              </span>
                              {prev.atCap ? (
                                <span className="text-[10px] font-bold text-amber-400">MÁX</span>
                              ) : save.stats.skillPoints > 0 ? (
                                <button
                                  type="button"
                                  onClick={() => onAllocate(key)}
                                  className="rpg-btn rounded bg-amber-500 px-2 py-0.5 text-[11px] font-extrabold text-slate-950 hover:bg-amber-400 cursor-pointer"
                                >
                                  +{prev.delta}
                                </button>
                              ) : null}
                            </div>
                          </div>
                          <div className="flex justify-between text-[10px] text-slate-400 mt-0.5">
                            <span>{prev.effectDesc}</span>
                            <span className="font-mono-num">Limite {prev.cap}</span>
                          </div>
                        </div>
                      );
                    })}
                  </div>
                </div>
              </div>

              <div className="space-y-3">
                <h3 className="font-display text-lg font-bold text-slate-200">Equipamento</h3>
                {(['uniform', 'wrist', 'charm'] as const).map((slot) => {
                  const id = save.equipment[slot];
                  const item = id ? ITEMS[id] : null;
                  return (
                    <div key={slot} className="rounded border border-slate-700 bg-slate-900/65 p-2.5">
                      <div className="text-[10px] font-bold uppercase tracking-wider text-slate-400">{EQUIP_SLOT_LABELS[slot]}</div>
                      <div className="font-semibold text-amber-200">{item ? item.name : 'Nenhum'}</div>
                      {item && <div className="text-xs text-slate-300 mt-0.5">{item.desc}</div>}
                    </div>
                  );
                })}

                <h3 className="font-display text-lg font-bold text-slate-200 pt-2">Vínculos & Bônus Passivos</h3>
                <div className="grid grid-cols-2 gap-2 text-xs">
                  {(
                    [
                      ['Yoru (Mãe)', save.stats.yoruBond ?? 0, 'text-emerald-300', `+${bonds.hpBonus} HP · Cura +${Math.round((bonds.healMult - 1) * 100)}%`],
                      ['Bulma', save.stats.bulmaBond ?? 0, 'text-sky-300', `Regen Ki +${Math.round((bonds.kiRegenMult - 1) * 100)}% · Orbs +${Math.round((bonds.zOrbBonusMult - 1) * 100)}%`],
                      ['Gohan', save.stats.gohanBond ?? 0, 'text-amber-300', `XP +${Math.round((bonds.xpMult - 1) * 100)}% · +${bonds.defBonus} DEF/KiDEF`],
                      ['Abel', save.stats.abelBond ?? 0, 'text-rose-300', `+${bonds.strBonus} FOR · Crít +${Math.round(bonds.critBonus * 100)}%`],
                    ] as const
                  ).map(([label, val, color, passive]) => (
                    <div key={label} className="rounded border border-slate-700 bg-slate-900/65 px-2.5 py-1.5 space-y-0.5">
                      <div className="flex items-center justify-between gap-2">
                        <span className={`font-semibold ${color}`}>{label}</span>
                        <span className="font-mono-num text-slate-100">{Math.min(10, Math.max(0, val))}/10</span>
                      </div>
                      <div className="text-[10px] text-slate-400">{passive}</div>
                    </div>
                  ))}
                </div>

                <h3 className="font-display text-lg font-bold text-slate-200 pt-2">Relíquias ({save.collectibles.length}/{COLLECTIBLES.length})</h3>
                <div className="space-y-1 text-xs">
                  {COLLECTIBLES.map((c) => {
                    const owned = save.collectibles.includes(c.id);
                    return (
                      <div key={c.id} className={`flex justify-between border-b border-slate-800 py-1 ${owned ? 'text-emerald-300' : 'text-slate-500'}`}>
                        <span>{owned ? c.name : 'Relíquia Desconhecida'}</span>
                        <span>{c.zone}</span>
                      </div>
                    );
                  })}
                </div>
              </div>
            </div>
          )}

          {tab === 'skills' && (
            <div className="space-y-4">
              {/* Árvore de Habilidades categorizada com Z-Orbs */}
              <div className="rounded border border-cyan-500/40 bg-slate-950/65 p-3 space-y-3">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <div>
                    <h3 className="font-display text-xl font-extrabold text-cyan-300 leading-none">
                      ÁRVORE DE HABILIDADES
                    </h3>
                    <p className="text-[11px] text-slate-400 mt-0.5">
                      Use Z-Orbs obtidos em batalhas, baús, caixas e treinos para evoluir suas maestrias.
                    </p>
                  </div>
                  <div className="rounded border border-cyan-400/60 bg-cyan-950/50 px-3 py-1 font-mono-num text-xs font-extrabold text-cyan-200">
                    {zOrbs} Z-Orbs
                  </div>
                </div>

                <div className="flex gap-1.5 overflow-x-auto pb-1">
                  {SKILL_TREE_CATEGORIES.map((cat) => (
                    <button
                      key={cat.id}
                      type="button"
                      onClick={() => setSkillCat(cat.id)}
                      className={`shrink-0 rounded px-2.5 py-1 text-[11px] font-bold cursor-pointer transition-colors ${
                        skillCat === cat.id
                          ? 'bg-cyan-400 text-slate-950'
                          : 'bg-slate-800 text-slate-300 hover:bg-slate-700'
                      }`}
                    >
                      {cat.label}
                    </button>
                  ))}
                </div>

                <div className="grid gap-2 sm:grid-cols-2">
                  {SKILL_TREE_NODES.filter((n) => n.category === skillCat).map((node) => {
                    const lvl = save.skillLevels?.[node.id] ?? 0;
                    const maxed = lvl >= node.maxLevel;
                    const cost = maxed ? 0 : getSkillUpgradeCost(node, lvl);
                    const check = canUpgradeSkillNode(
                      node,
                      save.skillLevels ?? {},
                      zOrbs,
                      save.stats.level,
                      save.flags
                    );
                    return (
                      <div
                        key={node.id}
                        className={`rounded border p-2.5 flex flex-col justify-between gap-2 ${
                          lvl > 0
                            ? 'border-cyan-500/70 bg-slate-900/90'
                            : check.ok
                              ? 'border-amber-400/70 bg-slate-900/75'
                              : 'border-slate-700/80 bg-slate-950/60 opacity-75'
                        }`}
                      >
                        <div>
                          <div className="flex items-baseline justify-between gap-2">
                            <span className="font-display text-base font-extrabold text-amber-200 leading-tight">
                              {node.name}
                            </span>
                            <span className="font-mono-num text-[11px] font-bold text-cyan-300 shrink-0">
                              Nv. {lvl}/{node.maxLevel}
                            </span>
                          </div>
                          <p className="text-[11px] text-slate-300 mt-0.5">{node.desc}</p>
                        </div>
                        <div className="flex items-center justify-between gap-2 pt-1 border-t border-slate-800">
                          <span className="text-[10px] font-mono-num text-slate-400">
                            {maxed ? 'Nível máximo atingido' : check.ok ? `Custo: ${cost} Z-Orbs` : check.reason}
                          </span>
                          {!maxed && (
                            <button
                              type="button"
                              disabled={!check.ok}
                              onClick={() => onUpgradeSkillNode(node.id)}
                              className={`rpg-btn shrink-0 rounded px-2.5 py-1 text-[11px] font-bold cursor-pointer ${
                                check.ok
                                  ? 'bg-cyan-400 text-slate-950 hover:bg-cyan-300'
                                  : 'bg-slate-800 text-slate-500 cursor-not-allowed'
                              }`}
                            >
                              {lvl === 0 ? 'Aprender' : 'Aprimorar'}
                            </button>
                          )}
                        </div>
                      </div>
                    );
                  })}
                </div>
              </div>

              {/* Técnicas Equipáveis [I] */}
              <div className="space-y-2">
                <h3 className="font-display text-lg font-bold text-amber-300">Técnicas Ativas</h3>
                {Object.values(SKILLS).map((sk) => {
                  const unlocked =
                    sk.id === 'ki_blast' ||
                    (sk.unlockLevel && save.stats.level >= sk.unlockLevel) ||
                    save.unlockedSkills.includes(sk.id);
                  const equipped = save.equippedSpecial === sk.id;
                  return (
                    <div
                      key={sk.id}
                      className={`rounded border p-3 flex flex-wrap items-center justify-between gap-3 ${
                        unlocked ? 'border-slate-600 bg-slate-900/75' : 'border-slate-800 bg-slate-950/55 opacity-60'
                      }`}
                    >
                      <div>
                        <div className="flex items-baseline gap-2">
                          <span className="font-display text-xl font-extrabold text-amber-300">{sk.name}</span>
                          {sk.jpSub && <span className="text-xs text-sky-300">{sk.jpSub}</span>}
                          <span className="font-mono-num text-[11px] text-slate-400">
                            [{sk.keyLabel}] · {sk.kiCost} KI · {sk.cooldown.toFixed(1)}s CD
                          </span>
                        </div>
                        <p className="text-xs text-slate-300 mt-0.5">{sk.desc}</p>
                      </div>
                      {unlocked && sk.type !== 'transform' && sk.id !== 'solar_dash' && sk.id !== 'ki_blast' && (
                        <button
                          type="button"
                          onClick={() => onEquipSpecial(sk.id)}
                          className={`rpg-btn rounded px-3 py-1 text-xs font-bold cursor-pointer ${
                            equipped ? 'bg-emerald-600 text-white' : 'bg-amber-500 text-slate-950 hover:bg-amber-400'
                          }`}
                        >
                          {equipped ? 'Equipada [I]' : 'Equipar [I]'}
                        </button>
                      )}
                      {!unlocked && <span className="text-xs text-slate-400">Desbloqueia na história / Nv.</span>}
                    </div>
                  );
                })}
              </div>
            </div>
          )}

          {tab === 'transforms' && (
            <div className="space-y-3">
              <div className="rounded border border-emerald-500/40 bg-slate-950/70 p-3 flex flex-wrap items-center justify-between gap-2">
                <div>
                  <h3 className="font-display text-xl font-extrabold text-emerald-300 leading-none">
                    FORMAS & TRANSFORMAÇÕES [T]
                  </h3>
                  <p className="text-[11px] text-slate-300 mt-1">
                    Escolha qual forma ativar com <strong className="text-amber-300">[T]</strong> (ou botão de transformação no toque).
                    A transformação equipada é totalmente independente da técnica especial em <strong className="text-sky-300">[I]</strong>.
                  </p>
                </div>
                <div className="rounded border border-amber-400/60 bg-slate-900 px-3 py-1 text-xs font-bold text-amber-200">
                  Equipada: {TRANSFORMATIONS[save.equippedTransform ?? 'base']?.shortLabel ?? 'BASE'}
                </div>
              </div>

              <div className="grid gap-2.5 sm:grid-cols-2">
                {TRANSFORM_ORDER.map((id) => {
                  const def = TRANSFORMATIONS[id];
                  const unlocked = isTransformUnlocked(id, save);
                  const equipped = (save.equippedTransform ?? 'base') === id;
                  const hideSpoiler =
                    !unlocked &&
                    (id === 'lssj_fp' ||
                      id === 'lssj2' ||
                      id === 'lssj3' ||
                      id === 'ssj_ikari' ||
                      id === 'lssj_ikari2' ||
                      id === 'ssj4');
                  return (
                    <div
                      key={id}
                      className={`rounded border p-3 flex flex-col justify-between gap-2 transition-colors ${
                        equipped
                          ? 'border-amber-400 bg-amber-950/20'
                          : unlocked
                            ? 'border-slate-600 bg-slate-900/80'
                            : 'border-slate-800 bg-slate-950/60 opacity-75'
                      }`}
                    >
                      <div className="space-y-1.5">
                        <div className="flex items-center justify-between gap-2">
                          <div className="flex items-center gap-2 min-w-0">
                            <span
                              className="inline-block h-3 w-3 shrink-0 rounded-full border border-white/50"
                              style={{ backgroundColor: hideSpoiler ? '#334155' : def.auraColor }}
                            />
                            <span className="font-display text-lg font-extrabold text-amber-200 truncate">
                              {hideSpoiler ? 'Forma Oculta' : def.name}
                            </span>
                          </div>
                          <span
                            className={`shrink-0 text-[10px] font-bold uppercase ${
                              equipped
                                ? 'text-amber-300'
                                : unlocked
                                  ? 'text-emerald-400'
                                  : 'text-slate-500'
                            }`}
                          >
                            {equipped ? 'Equipada' : unlocked ? 'Liberada' : 'Bloqueada'}
                          </span>
                        </div>
                        <p className="text-xs text-slate-300">
                          {hideSpoiler
                            ? 'Um poder adormecido que será revelado conforme sua jornada avança.'
                            : def.desc}
                        </p>
                        {hideSpoiler ? (
                          <div className="space-y-0.5 text-[11px] bg-slate-950/60 border border-slate-800 rounded px-2.5 py-1.5 text-slate-400">
                            Requisito: <span className="text-sky-300">Avance na história principal para revelar</span>
                          </div>
                        ) : (
                          <div className="space-y-0.5 text-[11px] bg-slate-950/60 border border-slate-800 rounded px-2.5 py-1.5">
                            <div>
                              <span className="text-slate-400">Requisito:</span>{' '}
                              <span className="text-sky-300">{def.requirements}</span>
                            </div>
                            <div>
                              <span className="text-slate-400">Benefícios:</span>{' '}
                              <span className="text-emerald-300">{def.benefits.join(' · ')}</span>
                            </div>
                            <div>
                              <span className="text-slate-400">Custo:</span>{' '}
                              <span className="text-amber-200">{def.costs}</span>
                            </div>
                            <div>
                              <span className="text-slate-400">Desvantagem:</span>{' '}
                              <span className="text-rose-300">{def.drawbacks}</span>
                            </div>
                          </div>
                        )}
                      </div>
                      <div className="flex justify-end pt-1">
                        {unlocked ? (
                          <button
                            type="button"
                            onClick={() => onEquipTransform(id)}
                            disabled={equipped}
                            className={`rpg-btn rounded px-3 py-1 text-xs font-bold cursor-pointer ${
                              equipped
                                ? 'bg-emerald-700 text-white cursor-default'
                                : 'bg-amber-500 text-slate-950 hover:bg-amber-400'
                            }`}
                          >
                            {equipped ? 'Equipada [T]' : 'Equipar [T]'}
                          </button>
                        ) : (
                          <span className="text-[11px] font-semibold text-slate-500">Desbloqueie na campanha</span>
                        )}
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>
          )}

          {tab === 'items' && (
            <div className="space-y-2">
              {Object.entries(save.inventory).length === 0 && (
                <p className="text-slate-400 text-center py-8">Sua mochila está vazia.</p>
              )}
              {Object.entries(save.inventory).map(([id, qty]) => {
                const item = ITEMS[id];
                if (!item) return null;
                const isEquipped =
                  save.equipment.uniform === id ||
                  save.equipment.wrist === id ||
                  save.equipment.charm === id;
                return (
                  <div key={id} className="flex items-center justify-between gap-3 rounded border border-slate-700 bg-slate-900/75 px-3 py-2">
                    <div className="min-w-0">
                      <div className="flex items-center gap-2">
                        <span className="font-semibold text-white">{item.name}</span>
                        <span className="font-mono-num text-xs text-amber-300">×{qty}</span>
                        {isEquipped && <span className="text-[11px] font-bold text-emerald-400">Equipado</span>}
                      </div>
                      <p className="text-xs text-slate-300 truncate">{item.desc}</p>
                    </div>
                    <div className="shrink-0 flex gap-2">
                      {item.category === 'consumable' && (
                        <button
                          type="button"
                          onClick={() => onUseItem(id)}
                          className="rpg-btn rounded bg-emerald-600 px-3 py-1 text-xs font-bold text-white hover:bg-emerald-500 cursor-pointer"
                        >
                          Usar
                        </button>
                      )}
                      {item.category === 'equipment' && !isEquipped && (
                        <button
                          type="button"
                          onClick={() => onEquipItem(id)}
                          className="rpg-btn rounded bg-amber-500 px-3 py-1 text-xs font-bold text-slate-950 hover:bg-amber-400 cursor-pointer"
                        >
                          Equipar
                        </button>
                      )}
                    </div>
                  </div>
                );
              })}
            </div>
          )}

          {tab === 'quests' && (
            <div className="space-y-2.5">
              {(() => {
                const activeGate = getActiveArc4StageGate(save.flags, QUESTS, WORLD_MAPS);
                if (!activeGate) return null;
                return (
                  <div className="rounded border-2 border-amber-400/85 bg-amber-950/30 p-3 space-y-2">
                    <div className="flex flex-wrap items-center justify-between gap-2">
                      <div>
                        <div className="font-display text-lg font-extrabold tracking-wide text-amber-300 leading-tight">
                          {activeGate.title}
                        </div>
                        <div className="text-[11px] text-amber-100/90">
                          {activeGate.unlockCondition}
                        </div>
                      </div>
                      <span
                        className={`rounded border px-2 py-0.5 font-mono-num text-xs font-bold ${
                          activeGate.allMandatoryDone
                            ? 'border-emerald-400 bg-emerald-950/70 text-emerald-300'
                            : 'border-amber-400 bg-slate-950/70 text-amber-200'
                        }`}
                      >
                        Obrigatórias: {activeGate.completedCount}/{activeGate.totalCount}
                      </span>
                    </div>
                    <div className="grid gap-1.5 sm:grid-cols-2 text-[11px]">
                      {[...activeGate.completedQuests, ...activeGate.pendingQuests].map((mq) => (
                        <div
                          key={mq.id}
                          className={`rounded border px-2 py-1 ${
                            mq.completed
                              ? 'border-emerald-700/70 bg-emerald-950/30 text-emerald-200'
                              : 'border-slate-700 bg-slate-950/60 text-slate-200'
                          }`}
                        >
                          <div className="font-bold truncate">
                            {mq.completed ? '✓ ' : '• '}
                            {mq.title}
                          </div>
                          {!mq.completed && (
                            <div className="text-[10px] text-slate-400 truncate">
                              {mq.locationName}
                              {mq.involvedCharacters.length > 0 ? ` · ${mq.involvedCharacters.join(', ')}` : ''}
                            </div>
                          )}
                        </div>
                      ))}
                    </div>
                    {activeGate.missingSafetyWarnings.length > 0 && (
                      <div className="rounded border border-rose-500/70 bg-rose-950/40 px-2.5 py-1 text-[10px] text-rose-200">
                        Aviso de integridade: {activeGate.missingSafetyWarnings.join(' · ')}
                      </div>
                    )}
                  </div>
                );
              })()}
              {QUESTS.filter((q) => !q.visibleWhenFlag || save.flags[q.visibleWhenFlag]).map((q) => {
                const done = Boolean(save.flags[q.completedWhenFlag]);
                const tracked = save.trackedQuestId === q.id;
                const progressText = q.progressFlags?.length
                  ? `${q.progressFlags.filter((f) => save.flags[f]).length} / ${q.progressFlags.length}`
                  : q.progressKey && q.targetCount
                    ? `${Math.min(save.counters[q.progressKey] ?? 0, q.targetCount)} / ${q.targetCount}`
                    : null;
                const rewardItemName = q.rewardItem ? ITEMS[q.rewardItem]?.name : null;
                const arcRank: Record<StoryArc, number> = {
                  prologue: 0,
                  arc1_tournament: 1,
                  timeskip: 2,
                  arc2_raditz: 3,
                  arc3_invasion: 4,
                  arc4_brothers: 5,
                  arc5_great_ape: 6,
                  final_rebirth: 7,
                  arc1_5_aftermath: 8,
                  arc2_king_kai: 9,
                  arc2_namek: 10,
                  arc2_epilogue: 11,
                  arc3_nova_geracao: 12,
                  arc3_androids: 13,
                  arc3_cell_games: 14,
                  arc3_epilogue: 15,
                  arc4_seven_years: 16,
                  arc4_reunion: 17,
                  arc4_tournament_25: 18,
                  arc4_brothers_duel: 19,
                  arc4_kids_training: 20,
                  arc4_majin_buu: 21,
                  arc4_abel_ikari: 22,
                  arc4_buutenks: 23,
                  arc4_buuhan_fusion: 24,
                  arc4_kid_buu: 25,
                  arc4_epilogue_reborn: 26,
                };
                const earlierArcOpen =
                  !done && q.kind === 'side' && (arcRank[save.arc] ?? 0) > (arcRank[q.arc] ?? 0) + 1;

                return (
                  <div
                    key={q.id}
                    className={`rounded border p-3 ${
                      done
                        ? 'border-emerald-700/70 bg-emerald-950/25'
                        : tracked
                          ? 'border-amber-400 bg-amber-950/20'
                          : 'border-slate-700 bg-slate-900/75'
                    }`}
                  >
                    <div className="flex flex-wrap items-center justify-between gap-2">
                      <span className="font-display text-lg font-bold text-amber-300">
                        {q.title}
                      </span>
                      <div className="flex items-center gap-2">
                        {earlierArcOpen && (
                          <span className="rounded border border-amber-500/70 bg-amber-950/60 px-1.5 py-0.5 text-[10px] font-bold text-amber-200">
                            Disponível (Arco Anterior)
                          </span>
                        )}
                        <span className={`text-[11px] font-bold ${done ? 'text-emerald-400' : q.kind === 'main' ? 'text-amber-200' : 'text-sky-300'}`}>
                          {done ? 'Concluída' : q.kind === 'main' ? 'História Principal' : 'Missão Secundária'}
                        </span>
                        {!done && (
                          <button
                            type="button"
                            onClick={() => onTrackQuest(tracked ? null : q.id)}
                            className={`rpg-btn rounded px-2.5 py-0.5 text-[11px] font-bold cursor-pointer ${
                              tracked
                                ? 'bg-amber-500 text-slate-950 hover:bg-amber-400'
                                : 'border border-slate-500 bg-slate-800 text-slate-200 hover:border-amber-300'
                            }`}
                          >
                            {tracked ? 'Rastreando' : 'Rastrear'}
                          </button>
                        )}
                      </div>
                    </div>
                    <p className="text-xs text-slate-300 mt-0.5">{q.objective}</p>
                    {!done && (q.locationName || q.nextStep) && (
                      <div className="mt-1.5 rounded bg-slate-950/60 border border-slate-800 px-2.5 py-1 text-[11px] text-slate-200 space-y-0.5">
                        {q.locationName && (
                          <div>
                            <span className="text-slate-400">Local:</span>{' '}
                            <span className="text-sky-300 font-semibold">{q.locationName}</span>
                          </div>
                        )}
                        {q.nextStep && (
                          <div>
                            <span className="text-slate-400">Próximo passo:</span>{' '}
                            <span className="text-amber-100">{q.nextStep}</span>
                          </div>
                        )}
                      </div>
                    )}
                    {progressText && !done && (
                      <div className="mt-1 font-mono-num text-[11px] text-amber-200">
                        Progresso: {progressText}
                      </div>
                    )}
                    <div className="mt-1 text-[11px] text-slate-400 font-mono-num">
                      Recompensa: {q.rewardXp} XP · {q.rewardZeni} Zeni{rewardItemName ? ` · ${rewardItemName}` : ''}
                    </div>
                  </div>
                );
              })}
            </div>
          )}

          {tab === 'save' && (
            <div className="space-y-3">
              {slots.map((s) => (
                <div key={s.slotId} className="flex flex-wrap items-center justify-between gap-3 rounded border border-slate-600 bg-slate-900/80 p-3">
                  <div>
                    <div className="font-display text-lg font-bold text-amber-300">{s.label}</div>
                    {s.save ? (
                      <div className="text-xs text-slate-300 font-mono-num">
                        Nv.{s.save.stats.level} · {WORLD_MAPS[s.save.mapId]?.name ?? s.save.mapId.replace(/_/g, ' ')} · {formatTime(s.save.playTimeSec)} · PL {s.save.stats.powerLevelNarrative.toLocaleString('pt-BR')}
                      </div>
                    ) : (
                      <div className="text-xs text-slate-500">Espaço vazio</div>
                    )}
                  </div>
                  <div className="flex items-center gap-2">
                    {mode === 'pause' && s.slotId !== 'autosave' && (
                      <button
                        type="button"
                        onClick={() => {
                          onSaveSlot(s.slotId);
                          setSlotTick((n) => n + 1);
                        }}
                        className="rpg-btn rounded bg-amber-500 px-3 py-1.5 text-xs font-bold text-slate-950 hover:bg-amber-400 cursor-pointer"
                      >
                        Salvar
                      </button>
                    )}
                    {s.save && (
                      <button
                        type="button"
                        onClick={() => s.save && onLoadSlot(s.save)}
                        className="rpg-btn rounded bg-sky-600 px-3 py-1.5 text-xs font-bold text-white hover:bg-sky-500 cursor-pointer"
                      >
                        Carregar
                      </button>
                    )}
                    {s.save && s.slotId !== 'autosave' && (
                      <button
                        type="button"
                        onClick={() => {
                          deleteSlot(s.slotId);
                          setSlotTick((n) => n + 1);
                        }}
                        className="rpg-btn rounded border border-red-400/60 px-2.5 py-1.5 text-xs font-semibold text-red-300 hover:bg-red-950 cursor-pointer"
                      >
                        Apagar
                      </button>
                    )}
                  </div>
                </div>
              ))}

              {/* JSON Save Backup: Export & Validated Import */}
              <div className="mt-4 rounded border border-slate-600/90 bg-slate-950/75 p-3 space-y-2.5">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <div>
                    <div className="font-display text-base font-bold text-sky-300">Backup em Arquivo (JSON)</div>
                    <div className="text-[11px] text-slate-400">
                      Exporte seu progresso para guardar ou transferir entre navegadores e o HTML independente.
                    </div>
                  </div>
                  <div className="flex items-center gap-2">
                    {mode === 'pause' && (
                      <button
                        type="button"
                        onClick={() => {
                          try {
                            triggerSaveDownload(save);
                            setImportFeedback({ kind: 'ok', text: 'Arquivo de save exportado com sucesso!' });
                          } catch {
                            setImportFeedback({ kind: 'err', text: 'Não foi possível exportar o arquivo neste navegador.' });
                          }
                        }}
                        className="rpg-btn rounded border border-sky-400 bg-sky-700/80 px-3 py-1.5 text-xs font-bold text-white hover:bg-sky-600 cursor-pointer"
                      >
                        Exportar JSON
                      </button>
                    )}
                    <button
                      type="button"
                      onClick={() => {
                        setImportFeedback(null);
                        fileInputRef.current?.click();
                      }}
                      className="rpg-btn rounded border border-amber-400/80 bg-slate-800 px-3 py-1.5 text-xs font-bold text-amber-200 hover:bg-slate-700 cursor-pointer"
                    >
                      Importar JSON
                    </button>
                    <input
                      ref={fileInputRef}
                      type="file"
                      accept=".json,application/json"
                      className="hidden"
                      onChange={async (e) => {
                        const file = e.target.files?.[0];
                        e.target.value = '';
                        if (!file) return;
                        try {
                          const text = await file.text();
                          const res = parseAndValidateImportedSave(text);
                          if (!res.ok) {
                            setPendingImport(null);
                            setImportFeedback({ kind: 'err', text: res.error });
                            return;
                          }
                          setPendingImport(res.save);
                          setImportFeedback(null);
                        } catch {
                          setPendingImport(null);
                          setImportFeedback({ kind: 'err', text: 'Erro ao ler o arquivo selecionado.' });
                        }
                      }}
                    />
                  </div>
                </div>

                {pendingImport && (
                  <div className="rounded border border-amber-400 bg-amber-950/35 p-2.5 text-xs text-amber-100 space-y-2">
                    <div>
                      <strong>Atenção:</strong> importar este arquivo substituirá seu estado atual em memória.
                      Save detectado:{' '}
                      <span className="font-mono-num text-amber-300">
                        Nv.{pendingImport.stats.level} · {WORLD_MAPS[pendingImport.mapId]?.name ?? pendingImport.mapId} · PL {pendingImport.stats.powerLevelNarrative.toLocaleString('pt-BR')}
                      </span>
                    </div>
                    <div className="flex items-center gap-2">
                      <button
                        type="button"
                        onClick={() => {
                          const chosen = pendingImport;
                          setPendingImport(null);
                          setImportFeedback({ kind: 'ok', text: 'Save importado e carregado!' });
                          onLoadSlot(chosen);
                        }}
                        className="rpg-btn rounded bg-amber-500 px-3 py-1 text-xs font-bold text-slate-950 hover:bg-amber-400 cursor-pointer"
                      >
                        Confirmar Importação
                      </button>
                      <button
                        type="button"
                        onClick={() => setPendingImport(null)}
                        className="rpg-btn rounded border border-slate-500 bg-slate-800 px-3 py-1 text-xs font-semibold text-slate-200 hover:bg-slate-700 cursor-pointer"
                      >
                        Cancelar
                      </button>
                    </div>
                  </div>
                )}

                {importFeedback && (
                  <div
                    className={`rounded px-2.5 py-1.5 text-xs font-semibold ${
                      importFeedback.kind === 'ok'
                        ? 'border border-emerald-500/70 bg-emerald-950/40 text-emerald-300'
                        : 'border border-red-500/70 bg-red-950/40 text-red-300'
                    }`}
                  >
                    {importFeedback.text}
                  </div>
                )}
              </div>
            </div>
          )}

          {tab === 'settings' && (
            <div className="space-y-4 max-w-md">
              <SettingRow label={`Volume da Música (${Math.round(settings.musicVolume * 100)}%)`}>
                <input
                  type="range"
                  min={0}
                  max={1}
                  step={0.05}
                  value={settings.musicVolume}
                  onChange={(e) => onUpdateSettings({ musicVolume: Number(e.target.value) })}
                  className="w-full accent-amber-400"
                />
              </SettingRow>
              <SettingRow label={`Volume dos Efeitos (${Math.round(settings.sfxVolume * 100)}%)`}>
                <input
                  type="range"
                  min={0}
                  max={1}
                  step={0.05}
                  value={settings.sfxVolume}
                  onChange={(e) => onUpdateSettings({ sfxVolume: Number(e.target.value) })}
                  className="w-full accent-amber-400"
                />
              </SettingRow>
              <SettingRow label="Dificuldade">
                <div className="flex gap-2">
                  {(['story', 'balanced', 'saiyan'] as const).map((d) => (
                    <button
                      key={d}
                      type="button"
                      onClick={() => onUpdateSettings({ difficulty: d })}
                      className={`rounded px-3 py-1 text-xs font-bold cursor-pointer ${
                        settings.difficulty === d ? 'bg-amber-500 text-slate-950' : 'bg-slate-800 text-slate-300'
                      }`}
                    >
                      {DIFFICULTY_LABELS[d]}
                    </button>
                  ))}
                </div>
              </SettingRow>
              <SettingRow label="Controles por Toque">
                <div className="flex gap-2">
                  {(['auto', 'always', 'off'] as const).map((m) => (
                    <button
                      key={m}
                      type="button"
                      onClick={() => onUpdateSettings({ showTouchControls: m })}
                      className={`rounded px-3 py-1 text-xs font-bold cursor-pointer ${
                        settings.showTouchControls === m ? 'bg-amber-500 text-slate-950' : 'bg-slate-800 text-slate-300'
                      }`}
                    >
                      {TOUCH_MODE_LABELS[m]}
                    </button>
                  ))}
                </div>
              </SettingRow>
              <SettingRow label={`Opacidade do Toque (${Math.round(settings.touchOpacity * 100)}%)`}>
                <input
                  type="range"
                  min={0.35}
                  max={1}
                  step={0.05}
                  value={settings.touchOpacity}
                  onChange={(e) => onUpdateSettings({ touchOpacity: Number(e.target.value) })}
                  className="w-full accent-amber-400"
                />
              </SettingRow>
              <SettingRow label={`Tamanho dos Botões (${Math.round(settings.touchScale * 100)}%)`}>
                <input
                  type="range"
                  min={0.8}
                  max={1.25}
                  step={0.05}
                  value={settings.touchScale}
                  onChange={(e) => onUpdateSettings({ touchScale: Number(e.target.value) })}
                  className="w-full accent-amber-400"
                />
              </SettingRow>
              <label className="flex items-center gap-2 text-xs text-slate-200 cursor-pointer">
                <input
                  type="checkbox"
                  checked={settings.touchSwap}
                  onChange={(e) => onUpdateSettings({ touchSwap: e.target.checked })}
                  className="accent-amber-400"
                />
                Inverter joystick e botões de ação (canhoto)
              </label>
              <label className="flex items-center gap-2 text-xs text-slate-300 cursor-pointer">
                <input
                  type="checkbox"
                  checked={Boolean(settings.debugOverlay)}
                  onChange={(e) => onUpdateSettings({ debugOverlay: e.target.checked })}
                  className="accent-cyan-400"
                />
                Exibir painel técnico de desempenho (FPS / entidades / chefe)
              </label>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

function SettingRow({ label, children }: { label: string; children: React.ReactNode }) {
  return (
    <div className="space-y-1">
      <div className="text-xs font-semibold text-slate-200">{label}</div>
      {children}
    </div>
  );
}

export function ShopModal({
  stock,
  zeni,
  onBuy,
  onClose,
}: {
  stock: string[];
  zeni: number;
  onBuy: (id: string) => void;
  onClose: () => void;
}) {
  return (
    <div className="fixed inset-0 z-40 flex items-center justify-center bg-black/72 p-4">
      <div className="rpg-panel flex max-h-[540px] w-full max-w-lg flex-col rounded-md overflow-hidden" role="dialog" aria-label="Loja">
        <div className="flex items-center justify-between border-b border-slate-600 px-4 py-3 bg-[#091122]">
          <div>
            <h2 className="font-display text-2xl font-extrabold text-amber-300">SUPRIMENTOS E EQUIPAMENTOS</h2>
            <div className="font-mono-num text-xs text-amber-200">{zeni} Zeni disponíveis</div>
          </div>
          <button type="button" onClick={onClose} className="rpg-btn rounded border border-slate-400 px-3 py-1 text-xs font-bold text-slate-200 cursor-pointer">
            Fechar
          </button>
        </div>
        <div className="rpg-scroll overflow-y-auto p-3 space-y-2">
          {stock.map((id) => {
            const item = ITEMS[id];
            if (!item) return null;
            const canBuy = zeni >= item.price;
            return (
              <div key={id} className="flex items-center justify-between gap-3 rounded border border-slate-700 bg-slate-900/75 px-3 py-2">
                <div>
                  <div className="font-semibold text-white">{item.name}</div>
                  <div className="text-xs text-slate-300">{item.desc}</div>
                </div>
                <button
                  type="button"
                  disabled={!canBuy}
                  onClick={() => onBuy(id)}
                  className={`rpg-btn shrink-0 rounded px-3 py-1.5 font-mono-num text-xs font-bold cursor-pointer ${
                    canBuy ? 'bg-amber-500 text-slate-950 hover:bg-amber-400' : 'bg-slate-800 text-slate-500 cursor-not-allowed'
                  }`}
                >
                  {item.price} Z
                </button>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
}

export function FastTravelModal({
  discoveredMaps,
  currentMapId,
  onTravel,
  onClose,
}: {
  discoveredMaps: string[];
  currentMapId: string;
  onTravel: (mapId: string) => void;
  onClose: () => void;
}) {
  return (
    <div className="fixed inset-0 z-40 flex items-center justify-center bg-black/72 p-4">
      <div className="rpg-panel flex max-h-[520px] w-full max-w-md flex-col rounded-md overflow-hidden" role="dialog" aria-label="Viagem Rápida">
        <div className="flex items-center justify-between border-b border-slate-600 px-4 py-3 bg-[#091122]">
          <h2 className="font-display text-2xl font-extrabold text-sky-300">VIAGEM POR MARCO</h2>
          <button type="button" onClick={onClose} className="rpg-btn rounded border border-slate-400 px-3 py-1 text-xs font-bold text-slate-200 cursor-pointer">
            Fechar
          </button>
        </div>
        <div className="rpg-scroll overflow-y-auto p-3 space-y-2">
          {FAST_TRAVEL_NODES.map((n) => {
            const known = discoveredMaps.includes(n.mapId);
            const here = currentMapId === n.mapId;
            return (
              <button
                key={n.mapId}
                type="button"
                disabled={!known || here}
                onClick={() => onTravel(n.mapId)}
                className={`w-full text-left rounded border px-3 py-2 flex items-center justify-between transition-colors ${
                  here
                    ? 'border-amber-400 bg-amber-950/35 text-amber-200 cursor-default'
                    : known
                      ? 'border-slate-600 bg-slate-900/75 text-white hover:border-sky-400 cursor-pointer'
                      : 'border-slate-800 bg-slate-950/50 text-slate-500 cursor-not-allowed'
                }`}
              >
                <div>
                  <div className="font-semibold text-sm">{known ? n.name : 'Região Desconhecida'}</div>
                  <div className="text-[11px] text-slate-400">{n.region}</div>
                </div>
                <span className="text-xs font-bold">{here ? 'Aqui' : known ? 'Viajar' : 'Bloqueado'}</span>
              </button>
            );
          })}
        </div>
      </div>
    </div>
  );
}
