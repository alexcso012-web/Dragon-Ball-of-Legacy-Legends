import { Menu, Save, Volume2, VolumeX } from 'lucide-react';
import { SKILLS } from '../game/data/characters';
import { TRANSFORMATIONS } from '../game/data/progression';
import type { HudSnapshot } from '../game/types';

interface HUDProps {
  hud: HudSnapshot;
  onPause: () => void;
  onToggleMute: () => void;
  onQuickSave: () => void;
  onInteract: () => void;
  onBeamClashPress: () => void;
}

export function HUD({ hud, onPause, onToggleMute, onQuickSave, onInteract, onBeamClashPress }: HUDProps) {
  const hpPct = Math.max(0, Math.min(100, (hud.hp / Math.max(1, hud.maxHp)) * 100));
  const ghostPct = Math.max(0, Math.min(100, (hud.ghostHp / Math.max(1, hud.maxHp)) * 100));
  const kiPct = Math.max(0, Math.min(100, (hud.ki / Math.max(1, hud.maxKi)) * 100));
  const special = SKILLS[hud.equippedSpecial] ?? SKILLS.ki_blast;
  const isTouchMode =
    typeof window !== 'undefined' &&
    (navigator.maxTouchPoints > 0 || window.matchMedia?.('(pointer: coarse)').matches || window.innerWidth < 768);
  const adaptPrompt = (raw?: string | null) => {
    if (!raw) return '';
    if (!isTouchMode) return raw;
    return raw
      .replace(/pressione \[E\]/gi, 'toque em USAR')
      .replace(/\(\[E\]\)/gi, '(toque em USAR)')
      .replace(/\[J\]/gi, 'ATK')
      .replace(/\[E\]\s*/gi, '')
      .replace(/\[K\]/gi, 'KI')
      .replace(/\[I\]/gi, 'ESP')
      .replace(/\[T\]/gi, 'forma');
  };
  const hideCombatHud = Boolean(hud.letterbox || hud.dialogue?.isCutscene);

  return (
    <div className="pointer-events-none fixed inset-0 z-10 safe-pad flex flex-col justify-between overflow-hidden">
      {/* Low HP subtle screen-edge vignette */}
      {hud.isLowHp && (
        <div
          className="pointer-events-none fixed inset-0"
          style={{
            boxShadow: 'inset 0 0 90px rgba(220, 38, 38, 0.55)',
          }}
        />
      )}

      {/* Cinematic letterbox bars during cutscenes */}
      {hud.letterbox && (
        <>
          <div className="pointer-events-none fixed top-0 left-0 right-0 h-10 bg-black/95" />
          <div className="pointer-events-none fixed bottom-0 left-0 right-0 h-10 bg-black/95" />
        </>
      )}

      {/* Top row: Compact corner status + utility controls */}
      <div className="flex items-start justify-between gap-2">
        {/* Top-left: Hero Vitality & Power Level */}
        <div className={`rpg-panel rounded-md px-2.5 py-1.5 sm:px-3 sm:py-2 min-w-[172px] max-w-[208px] min-[390px]:max-w-[228px] sm:max-w-[310px] transition-opacity ${hideCombatHud ? 'opacity-0 pointer-events-none' : 'opacity-100'}`}>
          <div className="flex items-baseline justify-between gap-2">
            <div className="flex items-baseline gap-1 flex-wrap min-w-0">
              <span className="font-display text-base sm:text-lg font-extrabold tracking-wide text-amber-300 leading-none">
                {(hud.playableCharacter ?? 'liam').toUpperCase()}
              </span>
              <span className="font-mono-num text-[11px] font-bold text-slate-300">
                NV.{hud.level}
              </span>
              {hud.activeTransform && hud.activeTransform !== 'base' ? (
                <span
                  className="font-display text-xs font-extrabold tracking-wider"
                  style={{ color: TRANSFORMATIONS[hud.activeTransform]?.auraColor ?? '#4ade80' }}
                >
                  {TRANSFORMATIONS[hud.activeTransform]?.shortLabel ?? hud.activeTransform.toUpperCase()}
                </span>
              ) : hud.lssjActive ? (
                <span className="font-display text-xs font-extrabold tracking-wider text-emerald-300">
                  LSSJ
                </span>
              ) : hud.transformed ? (
                <span className="font-display text-xs font-extrabold tracking-wider text-emerald-400">
                  IKARI
                </span>
              ) : null}
              {(hud.kaiokenLevel ?? 0) > 0 && (
                <span className="font-display text-xs font-extrabold tracking-wider text-rose-400">
                  KK x{hud.kaiokenLevel}
                </span>
              )}
              {hud.playableCharacter === 'abel' && (hud.abelZenkaiStage ?? 0) > 0 && (
                <span className="font-display text-xs font-extrabold tracking-wider text-purple-300">
                  ZENKAI {hud.abelZenkaiStage}
                </span>
              )}
            </div>
            <span className="font-mono-num text-[10px] font-bold text-sky-300">
              PL {hud.powerLevel.toLocaleString('pt-BR')}
            </span>
          </div>

          {/* HP Bar with delayed trailing ghost bar */}
          <div className="mt-1.5 flex items-center gap-1.5">
            <span className="font-mono-num text-[9px] font-bold text-emerald-300 w-6">VIDA</span>
            <div className="relative h-2.5 flex-1 overflow-hidden rounded-[2px] bg-slate-950 border border-slate-600">
              <div
                className="absolute inset-y-0 left-0 bg-amber-300/80 transition-transform duration-150 origin-left"
                style={{ transform: `scaleX(${ghostPct / 100})`, width: '100%' }}
              />
              <div
                className={`absolute inset-y-0 left-0 origin-left ${hud.isLowHp ? 'bg-red-500' : 'bg-emerald-500'}`}
                style={{ transform: `scaleX(${hpPct / 100})`, width: '100%' }}
              />
            </div>
            <span className="font-mono-num text-[10px] font-bold text-slate-100 w-14 text-right">
              {hud.hp}/{hud.maxHp}
            </span>
          </div>

          {/* KI Bar */}
          <div className="mt-1 flex items-center gap-1.5">
            <span className="font-mono-num text-[9px] font-bold text-sky-300 w-6">KI</span>
            <div className="relative h-2 flex-1 overflow-hidden rounded-[2px] bg-slate-950 border border-slate-600">
              <div
                className={`absolute inset-y-0 left-0 origin-left ${hud.transformed ? 'bg-emerald-400' : 'bg-sky-400'}`}
                style={{ transform: `scaleX(${kiPct / 100})`, width: '100%' }}
              />
            </div>
            <span className="font-mono-num text-[10px] font-bold text-slate-200 w-14 text-right">
              {hud.ki}/{hud.maxKi}
            </span>
          </div>

          {/* Active Quest Tracker */}
          <div className="mt-1.5 border-t border-slate-700/80 pt-1 space-y-0.5">
            <div className="flex items-center justify-between gap-2 text-[9px] font-bold tracking-wide">
              <span className={hud.activeQuestKind === 'side' ? 'text-sky-300' : 'text-amber-300'}>
                {hud.activeQuestKind === 'side' ? '[SECUNDÁRIA]' : '[PRINCIPAL]'}
                {hud.activeQuestProgress ? ` · ${hud.activeQuestProgress.current}/${hud.activeQuestProgress.target}` : ''}
              </span>
              <div className="flex items-center gap-1.5 shrink-0">
                {hud.activeQuestLocation && (
                  <span className="text-slate-400 truncate max-w-[115px]">{hud.activeQuestLocation}</span>
                )}
                {hud.skillPoints > 0 && (
                  <span className="font-mono-num text-amber-300">+{hud.skillPoints}PH</span>
                )}
              </div>
            </div>
            <div className="text-[10px] text-amber-100/95 truncate" title={adaptPrompt(hud.activeQuestNextStep || hud.activeQuestObjective)}>
              {adaptPrompt(hud.activeQuestNextStep || hud.activeQuestObjective)}
            </div>
          </div>

          {hud.activeStageGate && (
            <div className="mt-1 flex items-center justify-between gap-2 rounded border border-amber-400/70 bg-amber-950/55 px-2 py-0.5 text-[9px] font-bold text-amber-200">
              <span className="truncate">{hud.activeStageGate.title.replace(/^Etapa \d+ · /, '')}</span>
              <span className="font-mono-num shrink-0">
                Obrig. {hud.activeStageGate.completedCount}/{hud.activeStageGate.totalCount}
              </span>
            </div>
          )}

          {hud.yoruSupportActive && (
            <div className="mt-1 flex items-center justify-between gap-2 rounded border border-emerald-400/70 bg-emerald-950/60 px-2 py-0.5 text-[9px] font-bold text-emerald-200">
              <span>Suporte de Yoru Ativo</span>
              <span>CURA + KI</span>
            </div>
          )}

          {hud.activeMealBuff && hud.activeMealBuff.remainingSec > 0 && (
            <div className="mt-1 flex items-center justify-between gap-2 rounded border border-emerald-500/60 bg-emerald-950/55 px-2 py-0.5 text-[9px] font-bold text-emerald-200">
              <span className="truncate">{hud.activeMealBuff.name}</span>
              <span className="font-mono-num shrink-0">{Math.ceil(hud.activeMealBuff.remainingSec)}s</span>
            </div>
          )}
        </div>

        {/* Top-center: Boss bar when fighting a boss (independent full HP bar per phase) */}
        {hud.boss && !hud.letterbox && (
          <div className="rpg-panel-amber rounded-md px-3 py-1.5 w-full max-w-[460px] hidden sm:block">
            <div className="flex items-center justify-between gap-3">
              <span className="font-display text-sm font-extrabold tracking-wide text-amber-300 whitespace-nowrap">
                {hud.boss.name}
              </span>
              <div className="flex items-center gap-1.5 shrink-0">
                <div className="flex items-center gap-0.5" aria-label={`Fase ${hud.boss.phase} de ${hud.boss.phases}`}>
                  {Array.from({ length: hud.boss.phases }).map((_, idx) => {
                    const phaseNum = idx + 1;
                    const remaining = phaseNum >= hud.boss!.phase;
                    const current = phaseNum === hud.boss!.phase;
                    return (
                      <span
                        key={phaseNum}
                        className={`inline-block h-2 w-2 rounded-full border ${
                          current
                            ? 'bg-amber-300 border-white'
                            : remaining
                              ? 'bg-red-500 border-amber-300/70'
                              : 'bg-slate-800 border-slate-600'
                        }`}
                      />
                    );
                  })}
                </div>
                <span className="font-mono-num text-[10px] text-slate-300">
                  F{hud.boss.phase}/{hud.boss.phases}
                  {hud.boss.powerLevel ? ` · PL ${hud.boss.powerLevel.toLocaleString('pt-BR')}` : ''}
                </span>
              </div>
            </div>
            <div className="relative mt-1 h-2 w-full overflow-hidden rounded-[2px] bg-slate-950 border border-amber-500/70">
              <div
                className="absolute inset-y-0 left-0 bg-amber-200/80 origin-left"
                style={{ transform: `scaleX(${hud.boss.ghostHp / Math.max(1, hud.boss.phaseMaxHp || hud.boss.maxHp)})`, width: '100%' }}
              />
              <div
                className="absolute inset-y-0 left-0 bg-red-600 origin-left"
                style={{ transform: `scaleX(${hud.boss.hp / Math.max(1, hud.boss.phaseMaxHp || hud.boss.maxHp)})`, width: '100%' }}
              />
            </div>
          </div>
        )}

        {/* Top-right: Utility Icon Buttons */}
        <div className={`flex items-center gap-1.5 shrink-0 transition-opacity ${hideCombatHud ? 'opacity-0 pointer-events-none' : 'opacity-100 pointer-events-auto'}`}>
          {hud.comboCount >= 2 && (
            <div className="pointer-events-none mr-1 font-display text-2xl font-extrabold italic text-amber-300 stroke-text">
              {hud.comboCount} ACERTOS
            </div>
          )}
          <button
            type="button"
            tabIndex={-1}
            aria-label={hud.muted ? 'Ativar áudio' : 'Silenciar áudio'}
            onClick={(e) => {
              e.currentTarget.blur();
              onToggleMute();
            }}
            className="rpg-btn flex h-9 w-9 items-center justify-center rounded-md border-2 border-slate-300/80 bg-[#0d1526]/90 text-slate-100 hover:border-amber-300 cursor-pointer"
          >
            {hud.muted ? <VolumeX className="h-4 w-4 text-red-400" /> : <Volume2 className="h-4 w-4" />}
          </button>
          <button
            type="button"
            tabIndex={-1}
            aria-label="Salvamento rápido"
            onClick={(e) => {
              e.currentTarget.blur();
              onQuickSave();
            }}
            className={`rpg-btn flex h-9 w-9 items-center justify-center rounded-md border-2 bg-[#0d1526]/90 text-slate-100 hover:border-amber-300 cursor-pointer ${
              hud.saveFlash ? 'border-emerald-400 text-emerald-300' : 'border-slate-300/80'
            }`}
          >
            <Save className="h-4 w-4" />
          </button>
          <button
            type="button"
            tabIndex={-1}
            aria-label="Abrir menu do jogo"
            onClick={(e) => {
              e.currentTarget.blur();
              onPause();
            }}
            className="rpg-btn flex h-9 w-9 items-center justify-center rounded-md border-2 border-slate-300/80 bg-[#0d1526]/90 text-slate-100 hover:border-amber-300 cursor-pointer"
          >
            <Menu className="h-4 w-4" />
          </button>
        </div>
      </div>

      {/* Slim wide Mobile Boss Bar (stays clear of combat & touch buttons) */}
      {hud.boss && !hud.letterbox && (
        <div className="sm:hidden mt-1 mx-auto w-[92vw] max-w-[420px] rpg-panel-amber rounded px-2.5 py-1">
          <div className="flex items-center justify-between gap-2 text-[10px] font-bold leading-none">
            <span className="font-display text-xs text-amber-300 truncate">{hud.boss.name}</span>
            <div className="flex items-center gap-1 shrink-0">
              <div className="flex items-center gap-0.5">
                {Array.from({ length: hud.boss.phases }).map((_, idx) => {
                  const phaseNum = idx + 1;
                  const remaining = phaseNum >= hud.boss!.phase;
                  const current = phaseNum === hud.boss!.phase;
                  return (
                    <span
                      key={phaseNum}
                      className={`inline-block h-1.5 w-1.5 rounded-full ${
                        current ? 'bg-amber-300' : remaining ? 'bg-red-500' : 'bg-slate-700'
                      }`}
                    />
                  );
                })}
              </div>
              <span className="font-mono-num text-[9px] text-slate-300">
                F{hud.boss.phase}/{hud.boss.phases}
              </span>
            </div>
          </div>
          <div className="relative mt-1 h-1.5 w-full overflow-hidden rounded-[2px] bg-slate-950 border border-amber-500/60">
            <div
              className="absolute inset-y-0 left-0 bg-amber-200/75 origin-left"
              style={{ transform: `scaleX(${hud.boss.ghostHp / Math.max(1, hud.boss.phaseMaxHp || hud.boss.maxHp)})`, width: '100%' }}
            />
            <div
              className="absolute inset-y-0 left-0 bg-red-600 origin-left"
              style={{ transform: `scaleX(${hud.boss.hp / Math.max(1, hud.boss.phaseMaxHp || hud.boss.maxHp)})`, width: '100%' }}
            />
          </div>
        </div>
      )}

      {/* Buu Regeneration Warning */}
      {hud.buuRegenNotice && !hud.letterbox && (
        <div className="pointer-events-none fixed left-1/2 top-24 sm:top-20 -translate-x-1/2 rounded border border-pink-400/80 bg-pink-950/85 px-3.5 py-1 text-xs font-bold text-pink-200 shadow-lg">
          {hud.buuRegenNotice}
        </div>
      )}

      {/* Center Area Banner (positioned cleanly below HUD on narrow mobile) */}
      {hud.areaBanner && !hideCombatHud && (
        <div
          className="pointer-events-none fixed left-1/2 top-44 min-[480px]:top-36 sm:top-24 -translate-x-1/2 flex flex-col items-center text-center px-4 py-1.5 transition-opacity max-w-[92vw]"
          style={{ opacity: hud.areaBanner.alpha }}
        >
          <span className="font-display text-xl sm:text-4xl font-extrabold tracking-widest text-amber-300 stroke-text whitespace-nowrap">
            {hud.areaBanner.title}
          </span>
          {hud.areaBanner.subtitle && (
            <span className="font-medium text-xs sm:text-sm text-slate-100 stroke-text-sm whitespace-nowrap">
              {hud.areaBanner.subtitle}
            </span>
          )}
        </div>
      )}

      {/* Active Training Challenge HUD */}
      {hud.trainingHud && !hud.letterbox && (
        <div className="pointer-events-none fixed left-1/2 top-24 sm:top-20 -translate-x-1/2 rpg-panel rounded-md px-3.5 py-1.5 border border-cyan-400/80 text-center min-w-[200px]">
          <div className="font-display text-sm font-extrabold tracking-wide text-cyan-300 leading-none">
            {hud.trainingHud.title}
          </div>
          <div className="mt-1 flex items-center justify-center gap-3 font-mono-num text-[11px] font-bold text-slate-100">
            <span>Alvos: {hud.trainingHud.progress}/{hud.trainingHud.target}</span>
            <span className="text-amber-300">{Math.ceil(hud.trainingHud.timeLeft)}s</span>
          </div>
        </div>
      )}

      {/* Interactive Beam Clash Overlay */}
      {hud.beamClash && (
        <div
          className="pointer-events-auto fixed left-1/2 bottom-16 sm:bottom-20 -translate-x-1/2 z-30 w-[92vw] max-w-[440px] rpg-panel-amber rounded-md px-4 py-3 text-center"
          role="region"
          aria-label="Confronto de Técnicas"
        >
          <div className="flex items-baseline justify-between gap-2 text-[11px] font-bold">
            <span className="text-sky-300 truncate">{hud.beamClash.playerSkillName}</span>
            <span className="font-display text-base font-extrabold tracking-wide text-amber-300 whitespace-nowrap">
              CONFRONTO DE TÉCNICAS
            </span>
            <span className="text-orange-400 truncate">{hud.beamClash.bossSkillName}</span>
          </div>
          <div className="relative mt-2 h-4 w-full overflow-hidden rounded border-2 border-amber-200 bg-orange-950">
            <div
              className="absolute inset-y-0 left-0 bg-sky-500 transition-transform duration-75 origin-left"
              style={{ transform: `scaleX(${Math.max(0.02, Math.min(1, hud.beamClash.progress))})`, width: '100%' }}
            />
            <div
              className="absolute inset-y-0 w-2 -ml-1 bg-yellow-200 shadow-[0_0_8px_#fef08a]"
              style={{ left: `${Math.max(2, Math.min(98, hud.beamClash.progress * 100))}%` }}
            />
          </div>
          <div className="mt-2.5 flex items-center justify-between gap-3">
            <span className="font-mono-num text-[11px] font-bold text-slate-200">
              {hud.beamClash.timeRemaining.toFixed(1)}s · {hud.beamClash.pressCount}x
            </span>
            <button
              type="button"
              onClick={onBeamClashPress}
              className="rpg-btn rounded-md border-2 border-yellow-200 bg-amber-500 px-5 py-1.5 font-display text-base font-extrabold tracking-wide text-slate-950 hover:bg-amber-400 active:scale-95 cursor-pointer"
            >
              PRESSIONAR KI!
            </button>
            <span className="text-[10px] font-semibold text-slate-300 hidden sm:inline">
              Espaço / J / K
            </span>
          </div>
        </div>
      )}

      {/* Toast message */}
      {hud.toast && !hud.dialogue && !hud.beamClash && (
        <div className="pointer-events-none fixed left-1/2 bottom-48 sm:bottom-16 -translate-x-1/2 z-30 rpg-panel rounded-md px-4 py-1.5 text-xs sm:text-sm font-semibold text-amber-200 whitespace-nowrap max-w-[92vw] truncate">
          {hud.toast}
        </div>
      )}

      {/* Bottom Desktop Technique Strip & Interact Prompt */}
      <div className="flex items-end justify-between gap-2">
        {/* Subtle map name + currencies */}
        <div className={`hidden sm:flex items-center gap-2 text-xs font-medium text-slate-200/90 stroke-text-sm ${hideCombatHud ? 'opacity-0' : ''}`}>
          <span>{hud.mapName}</span>
          <span aria-hidden="true">·</span>
          <span className="font-mono-num text-amber-300">{hud.zeni} Z</span>
          <span aria-hidden="true">·</span>
          <span className="font-mono-num text-cyan-300">{hud.zOrbs ?? 0} Orbs</span>
        </div>

        {/* Hidden-by-default diagnostic overlay (enabled only via Settings) */}
        {hud.debugStats && (
          <div className="pointer-events-none fixed left-2 bottom-12 z-20 rounded border border-cyan-500/60 bg-slate-950/88 px-2.5 py-1.5 font-mono-num text-[10px] leading-tight text-cyan-200 space-y-0.5">
            <div>FPS: {hud.debugStats.fps} · Upd: {hud.debugStats.updateMs.toFixed(2)}ms</div>
            <div>Ent: {hud.debugStats.entities} · Part: {hud.debugStats.particles} · Inim: {hud.debugStats.enemies} (Guard: {hud.debugStats.stashedEnemies})</div>
            <div>Chefe: {hud.debugStats.bossActive ? 'SIM' : 'NÃO'} · CS: {hud.debugStats.cutsceneId ?? '-'}</div>
          </div>
        )}

        {/* Center Interact button/prompt */}
        {hud.interactPrompt && !hud.dialogue && !hud.letterbox && (
          <button
            type="button"
            onClick={onInteract}
            className="pointer-events-auto rpg-btn fixed left-1/2 -translate-x-1/2 bottom-36 md:static md:translate-x-0 md:mx-auto z-20 rounded-md border-2 border-amber-300 bg-[#0d1526]/95 px-4 py-1.5 text-xs font-bold text-amber-200 shadow-lg hover:bg-amber-500 hover:text-slate-950 cursor-pointer whitespace-nowrap"
          >
            {adaptPrompt(hud.interactPrompt)}
          </button>
        )}

        {/* Right Desktop Hotbar (hidden on narrow mobile where TouchControls take over) */}
        <div className={`hidden md:flex items-center gap-1.5 ${hideCombatHud || hud.dialogue ? 'opacity-0 pointer-events-none' : 'opacity-100'}`}>
          <HotbarSlot keyLabel="J" label="Golpe" color="border-slate-300" />
          <HotbarSlot keyLabel="K" label="Ki" color="border-sky-400" cooldown={hud.blastCooldown} maxCd={0.24} />
          <HotbarSlot keyLabel="U" label="Investida" color="border-amber-400" locked={hud.level < 2} />
          <HotbarSlot
            keyLabel="I"
            label={hud.unlockedSkills.length > 1 ? special.name : 'Especial'}
            color={hud.unlockedSkills.length > 1 ? 'border-amber-300' : 'border-slate-500'}
            cooldown={hud.specialCooldown}
            maxCd={hud.specialMaxCooldown}
            locked={
              !hud.unlockedSkills.includes('dragon_pulse') &&
              !hud.unlockedSkills.includes('tempest_blast') &&
              !hud.unlockedSkills.includes('tempest_100') &&
              !hud.unlockedSkills.includes('trio_kamehameha') &&
              !hud.unlockedSkills.includes('rebirth_nova') &&
              !hud.unlockedSkills.includes('crimson_breaker') &&
              !hud.unlockedSkills.includes('shine_break_cannon') &&
              !hud.unlockedSkills.includes('liabel_ikari_combo') &&
              !hud.unlockedSkills.includes('dragon_pulse_ssj4') &&
              !hud.unlockedSkills.includes('tempest_barrage_ssj4') &&
              !hud.unlockedSkills.includes('dragon_fist_ssj4')
            }
          />
          {(hud.maxKaiokenUnlocked ?? 0) > 0 && hud.playableCharacter === 'liam' && (
            <HotbarSlot
              keyLabel="V"
              label={(hud.kaiokenLevel ?? 0) > 0 ? `KK x${hud.kaiokenLevel}` : 'Kaioken'}
              color={(hud.kaiokenLevel ?? 0) > 0 ? 'border-rose-400' : 'border-red-900'}
              active={(hud.kaiokenLevel ?? 0) > 0}
            />
          )}
          <HotbarSlot
            keyLabel="T"
            label={
              hud.equippedTransform && hud.equippedTransform !== 'base'
                ? (TRANSFORMATIONS[hud.equippedTransform]?.shortLabel ?? hud.equippedTransform.toUpperCase())
                : hud.lssjUnlocked
                  ? 'LSSJ'
                  : 'Ikari'
            }
            color={
              hud.activeTransform && hud.activeTransform !== 'base'
                ? 'border-amber-300'
                : hud.lssjActive
                  ? 'border-emerald-300'
                  : hud.transformed
                    ? 'border-emerald-400'
                    : 'border-slate-500'
            }
            active={Boolean((hud.activeTransform && hud.activeTransform !== 'base') || hud.lssjActive || hud.transformed)}
            locked={!hud.canTransform && !hud.ikariUnlocked && !hud.lssjUnlocked}
          />
        </div>
      </div>
    </div>
  );
}

function HotbarSlot({
  keyLabel,
  label,
  color,
  cooldown = 0,
  maxCd = 1,
  active = false,
  locked = false,
}: {
  keyLabel: string;
  label: string;
  color: string;
  cooldown?: number;
  maxCd?: number;
  active?: boolean;
  locked?: boolean;
}) {
  const pct = cooldown > 0 ? Math.min(100, (cooldown / maxCd) * 100) : 0;
  return (
    <div
      className={`relative overflow-hidden rounded border-2 ${color} ${
        active ? 'bg-emerald-950/90' : 'bg-[#0d1526]/90'
      } ${locked ? 'opacity-45' : ''} px-2.5 py-1 min-w-[60px] text-center`}
    >
      {pct > 0 && (
        <div
          className="absolute inset-0 bg-black/65 origin-bottom"
          style={{ transform: `scaleY(${pct / 100})` }}
        />
      )}
      <div className="relative z-10 font-mono-num text-[9px] font-bold text-amber-300">[{keyLabel}]</div>
      <div className="relative z-10 text-[10px] font-semibold text-slate-100 whitespace-nowrap leading-tight">
        {label}
      </div>
    </div>
  );
}
