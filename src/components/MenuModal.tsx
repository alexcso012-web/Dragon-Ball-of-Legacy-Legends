import { useState } from 'react';
import { COLLECTIBLES, ITEMS, SKILLS } from '../game/data/characters';
import { FAST_TRAVEL_NODES } from '../game/data/maps';
import { QUESTS } from '../game/data/quests';
import { deleteSlot, listSaveSlots } from '../game/save';
import type { GameSettings, SaveData } from '../game/types';

type Tab = 'status' | 'skills' | 'items' | 'quests' | 'save' | 'settings';

interface MenuModalProps {
  save: SaveData;
  settings: GameSettings;
  mode: 'pause' | 'load_only';
  onResume: () => void;
  onAllocate: (attr: 'hp' | 'ki' | 'str' | 'def' | 'kiPow' | 'spd') => void;
  onUseItem: (id: string) => void;
  onEquipItem: (id: string) => void;
  onEquipSpecial: (skillId: string) => void;
  onSaveSlot: (slotId: string) => void;
  onLoadSlot: (data: SaveData) => void;
  onUpdateSettings: (partial: Partial<GameSettings>) => void;
  onReturnTitle: () => void;
}

export function MenuModal({
  save,
  settings,
  mode,
  onResume,
  onAllocate,
  onUseItem,
  onEquipItem,
  onEquipSpecial,
  onSaveSlot,
  onLoadSlot,
  onUpdateSettings,
  onReturnTitle,
}: MenuModalProps) {
  const [tab, setTab] = useState<Tab>(mode === 'load_only' ? 'save' : 'status');
  const [slotTick, setSlotTick] = useState(0);

  const slots = listSaveSlots();
  void slotTick;

  const tabs: { id: Tab; label: string }[] =
    mode === 'load_only'
      ? [{ id: 'save', label: 'Load Save' }]
      : [
          { id: 'status', label: 'Status' },
          { id: 'skills', label: 'Skills' },
          { id: 'items', label: 'Items' },
          { id: 'quests', label: 'Quests' },
          { id: 'save', label: 'Save / Load' },
          { id: 'settings', label: 'Settings' },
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
        aria-label={mode === 'load_only' ? 'Load Saved Game' : 'Game Menu'}
      >
        {/* Header */}
        <div className="flex items-center justify-between gap-3 border-b border-slate-600/80 px-4 py-3 bg-[#091122]">
          <h2 className="font-display text-2xl font-extrabold tracking-wide text-amber-300">
            {mode === 'load_only' ? 'LOAD SAVE' : 'PAUSE MENU'}
          </h2>
          <div className="flex items-center gap-2">
            {mode === 'pause' && (
              <button
                type="button"
                onClick={onResume}
                className="rpg-btn rounded border-2 border-amber-300 bg-amber-500 px-4 py-1 text-xs font-extrabold text-slate-950 hover:bg-amber-400 cursor-pointer"
              >
                Resume
              </button>
            )}
            <button
              type="button"
              onClick={mode === 'load_only' ? onResume : onReturnTitle}
              className="rpg-btn rounded border border-slate-400 bg-slate-800 px-3 py-1 text-xs font-semibold text-slate-200 hover:border-amber-300 cursor-pointer"
            >
              {mode === 'load_only' ? 'Close' : 'Title Screen'}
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
                    LIAM · LV.{save.stats.level}
                  </div>
                  <div className="text-xs text-slate-300 flex flex-wrap gap-x-2">
                    <span>Power Level <strong className="font-mono-num text-sky-300">{save.stats.powerLevelNarrative.toLocaleString()}</strong></span>
                    <span>·</span>
                    <span className="font-mono-num text-amber-300">{save.stats.zeni} Zeni</span>
                  </div>
                  <div className="mt-1 text-xs text-slate-400">
                    XP: <span className="font-mono-num text-slate-200">{save.stats.xp} / {save.stats.xpToNext}</span> · Playtime: <span className="font-mono-num text-slate-200">{formatTime(save.playTimeSec)}</span>
                  </div>
                </div>

                <div>
                  <div className="text-xs font-bold text-slate-300 mb-2">
                    Skill Points Available:{' '}
                    <span className="font-mono-num text-amber-300">{save.stats.skillPoints}</span>
                  </div>
                  <div className="space-y-1.5">
                    {(
                      [
                        ['hp', 'Max HP', save.stats.maxHp],
                        ['ki', 'Max KI', save.stats.maxKi],
                        ['str', 'Strength', save.stats.str],
                        ['def', 'Defense', save.stats.def],
                        ['kiPow', 'Ki Power', save.stats.kiPow],
                        ['spd', 'Speed', save.stats.spd],
                      ] as const
                    ).map(([key, label, val]) => (
                      <div key={key} className="flex items-center justify-between border border-slate-700/80 bg-slate-900/70 rounded px-3 py-1.5">
                        <span className="text-slate-200 font-medium">{label}</span>
                        <div className="flex items-center gap-3">
                          <span className="font-mono-num font-bold text-white">{val}</span>
                          {save.stats.skillPoints > 0 && (
                            <button
                              type="button"
                              onClick={() => onAllocate(key)}
                              className="rpg-btn rounded bg-amber-500 px-2 py-0.5 text-xs font-extrabold text-slate-950 hover:bg-amber-400 cursor-pointer"
                            >
                              +
                            </button>
                          )}
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              </div>

              <div className="space-y-3">
                <h3 className="font-display text-lg font-bold text-slate-200">Equipped Gear</h3>
                {(['uniform', 'wrist', 'charm'] as const).map((slot) => {
                  const id = save.equipment[slot];
                  const item = id ? ITEMS[id] : null;
                  return (
                    <div key={slot} className="rounded border border-slate-700 bg-slate-900/65 p-2.5">
                      <div className="text-[10px] font-bold uppercase tracking-wider text-slate-400">{slot}</div>
                      <div className="font-semibold text-amber-200">{item ? item.name : 'None'}</div>
                      {item && <div className="text-xs text-slate-300 mt-0.5">{item.desc}</div>}
                    </div>
                  );
                })}

                <h3 className="font-display text-lg font-bold text-slate-200 pt-2">Collectibles ({save.collectibles.length}/{COLLECTIBLES.length})</h3>
                <div className="space-y-1 text-xs">
                  {COLLECTIBLES.map((c) => {
                    const owned = save.collectibles.includes(c.id);
                    return (
                      <div key={c.id} className={`flex justify-between border-b border-slate-800 py-1 ${owned ? 'text-emerald-300' : 'text-slate-500'}`}>
                        <span>{owned ? c.name : 'Undiscovered Relic'}</span>
                        <span>{c.zone}</span>
                      </div>
                    );
                  })}
                </div>
              </div>
            </div>
          )}

          {tab === 'skills' && (
            <div className="space-y-2.5">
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
                        {equipped ? 'Equipped [I]' : 'Equip [I]'}
                      </button>
                    )}
                    {!unlocked && <span className="text-xs text-slate-400">Unlocks via story / Lv.</span>}
                  </div>
                );
              })}
            </div>
          )}

          {tab === 'items' && (
            <div className="space-y-2">
              {Object.entries(save.inventory).length === 0 && (
                <p className="text-slate-400 text-center py-8">Your pack is empty.</p>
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
                        {isEquipped && <span className="text-[11px] font-bold text-emerald-400">Equipped</span>}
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
                          Use
                        </button>
                      )}
                      {item.category === 'equipment' && !isEquipped && (
                        <button
                          type="button"
                          onClick={() => onEquipItem(id)}
                          className="rpg-btn rounded bg-amber-500 px-3 py-1 text-xs font-bold text-slate-950 hover:bg-amber-400 cursor-pointer"
                        >
                          Equip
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
              {QUESTS.filter((q) => !q.visibleWhenFlag || save.flags[q.visibleWhenFlag]).map((q) => {
                const done = Boolean(save.flags[q.completedWhenFlag]);
                const progress = q.progressKey ? save.counters[q.progressKey] ?? 0 : null;
                return (
                  <div key={q.id} className={`rounded border p-3 ${done ? 'border-emerald-700/70 bg-emerald-950/25' : 'border-slate-700 bg-slate-900/75'}`}>
                    <div className="flex items-center justify-between gap-2">
                      <span className="font-display text-lg font-bold text-amber-300">
                        {q.title}
                      </span>
                      <span className={`text-[11px] font-bold ${done ? 'text-emerald-400' : 'text-sky-300'}`}>
                        {done ? 'Completed' : q.kind === 'main' ? 'Main Story' : 'Side Quest'}
                      </span>
                    </div>
                    <p className="text-xs text-slate-300 mt-0.5">{q.objective}</p>
                    {progress !== null && q.targetCount && !done && (
                      <div className="mt-1 font-mono-num text-[11px] text-amber-200">
                        Progress: {Math.min(progress, q.targetCount)} / {q.targetCount}
                      </div>
                    )}
                    <div className="mt-1 text-[11px] text-slate-400 font-mono-num">
                      Reward: {q.rewardXp} XP · {q.rewardZeni} Zeni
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
                        Lv.{s.save.stats.level} · {s.save.mapId.replace(/_/g, ' ')} · {formatTime(s.save.playTimeSec)} · PL {s.save.stats.powerLevelNarrative.toLocaleString()}
                      </div>
                    ) : (
                      <div className="text-xs text-slate-500">Empty slot</div>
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
                        Save
                      </button>
                    )}
                    {s.save && (
                      <button
                        type="button"
                        onClick={() => s.save && onLoadSlot(s.save)}
                        className="rpg-btn rounded bg-sky-600 px-3 py-1.5 text-xs font-bold text-white hover:bg-sky-500 cursor-pointer"
                      >
                        Load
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
                        Delete
                      </button>
                    )}
                  </div>
                </div>
              ))}
            </div>
          )}

          {tab === 'settings' && (
            <div className="space-y-4 max-w-md">
              <SettingRow label={`Music Volume (${Math.round(settings.musicVolume * 100)}%)`}>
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
              <SettingRow label={`SFX Volume (${Math.round(settings.sfxVolume * 100)}%)`}>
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
              <SettingRow label="Difficulty">
                <div className="flex gap-2">
                  {(['story', 'balanced', 'saiyan'] as const).map((d) => (
                    <button
                      key={d}
                      type="button"
                      onClick={() => onUpdateSettings({ difficulty: d })}
                      className={`rounded px-3 py-1 text-xs font-bold capitalize cursor-pointer ${
                        settings.difficulty === d ? 'bg-amber-500 text-slate-950' : 'bg-slate-800 text-slate-300'
                      }`}
                    >
                      {d}
                    </button>
                  ))}
                </div>
              </SettingRow>
              <SettingRow label="Touch Controls">
                <div className="flex gap-2">
                  {(['auto', 'always', 'off'] as const).map((m) => (
                    <button
                      key={m}
                      type="button"
                      onClick={() => onUpdateSettings({ showTouchControls: m })}
                      className={`rounded px-3 py-1 text-xs font-bold capitalize cursor-pointer ${
                        settings.showTouchControls === m ? 'bg-amber-500 text-slate-950' : 'bg-slate-800 text-slate-300'
                      }`}
                    >
                      {m}
                    </button>
                  ))}
                </div>
              </SettingRow>
              <SettingRow label={`Touch Opacity (${Math.round(settings.touchOpacity * 100)}%)`}>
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
              <SettingRow label={`Touch Button Scale (${Math.round(settings.touchScale * 100)}%)`}>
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
                Swap joystick & action buttons (left-handed)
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
      <div className="rpg-panel flex max-h-[540px] w-full max-w-lg flex-col rounded-md overflow-hidden" role="dialog" aria-label="Shop">
        <div className="flex items-center justify-between border-b border-slate-600 px-4 py-3 bg-[#091122]">
          <div>
            <h2 className="font-display text-2xl font-extrabold text-amber-300">SUPPLIES & GEAR</h2>
            <div className="font-mono-num text-xs text-amber-200">{zeni} Zeni available</div>
          </div>
          <button type="button" onClick={onClose} className="rpg-btn rounded border border-slate-400 px-3 py-1 text-xs font-bold text-slate-200 cursor-pointer">
            Close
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
      <div className="rpg-panel flex max-h-[520px] w-full max-w-md flex-col rounded-md overflow-hidden" role="dialog" aria-label="Fast Travel">
        <div className="flex items-center justify-between border-b border-slate-600 px-4 py-3 bg-[#091122]">
          <h2 className="font-display text-2xl font-extrabold text-sky-300">WAYSHRINE TRAVEL</h2>
          <button type="button" onClick={onClose} className="rpg-btn rounded border border-slate-400 px-3 py-1 text-xs font-bold text-slate-200 cursor-pointer">
            Close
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
                  <div className="font-semibold text-sm">{known ? n.name : 'Undiscovered Region'}</div>
                  <div className="text-[11px] text-slate-400">{n.region}</div>
                </div>
                <span className="text-xs font-bold">{here ? 'Here' : known ? 'Travel' : 'Locked'}</span>
              </button>
            );
          })}
        </div>
      </div>
    </div>
  );
}
