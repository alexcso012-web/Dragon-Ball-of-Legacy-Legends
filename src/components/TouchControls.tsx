import { useRef, useState } from 'react';
import type { GameSettings } from '../game/types';

interface TouchControlsProps {
  settings: GameSettings;
  ikariUnlocked: boolean;
  transformed: boolean;
  interactPrompt: string | null;
  onMove: (dx: number, dy: number) => void;
  onAction: (action: 'attack' | 'ki' | 'dodge' | 'block_start' | 'block_end' | 'special' | 'transform' | 'interact' | 'charge_start' | 'charge_end') => void;
}

export function TouchControls({
  settings,
  ikariUnlocked,
  transformed,
  interactPrompt,
  onMove,
  onAction,
}: TouchControlsProps) {
  const baseRef = useRef<HTMLDivElement | null>(null);
  const pointerIdRef = useRef<number | null>(null);
  const [knob, setKnob] = useState({ x: 0, y: 0 });

  const isTouchDevice =
    typeof window !== 'undefined' &&
    ('ontouchstart' in window || navigator.maxTouchPoints > 0 || window.innerWidth < 768);

  const visible =
    settings.showTouchControls === 'always' ||
    (settings.showTouchControls === 'auto' && isTouchDevice);

  if (!visible) return null;

  const updateStick = (clientX: number, clientY: number) => {
    const el = baseRef.current;
    if (!el) return;
    const rect = el.getBoundingClientRect();
    const cx = rect.left + rect.width / 2;
    const cy = rect.top + rect.height / 2;
    const maxR = rect.width * 0.38;
    let dx = clientX - cx;
    let dy = clientY - cy;
    const dist = Math.hypot(dx, dy);
    if (dist > maxR) {
      dx = (dx / dist) * maxR;
      dy = (dy / dist) * maxR;
    }
    setKnob({ x: dx, y: dy });
    const nx = dx / maxR;
    const ny = dy / maxR;
    const dead = 0.14;
    onMove(Math.abs(nx) < dead ? 0 : nx, Math.abs(ny) < dead ? 0 : ny);
  };

  const resetStick = () => {
    pointerIdRef.current = null;
    setKnob({ x: 0, y: 0 });
    onMove(0, 0);
  };

  const scale = Math.max(0.8, Math.min(1.25, settings.touchScale));
  const opacity = Math.max(0.35, Math.min(1, settings.touchOpacity));

  const joystickBlock = (
    <div
      ref={baseRef}
      style={{ opacity, transform: `scale(${scale})`, touchAction: 'none' }}
      onPointerDown={(e) => {
        e.preventDefault();
        e.currentTarget.setPointerCapture(e.pointerId);
        pointerIdRef.current = e.pointerId;
        updateStick(e.clientX, e.clientY);
      }}
      onPointerMove={(e) => {
        if (pointerIdRef.current !== e.pointerId) return;
        updateStick(e.clientX, e.clientY);
      }}
      onPointerUp={(e) => {
        if (pointerIdRef.current === e.pointerId) resetStick();
      }}
      onPointerCancel={resetStick}
      aria-label="Joystick de movimento"
      className="pointer-events-auto relative h-28 w-28 sm:h-32 sm:w-32 rounded-full border-2 border-slate-300/70 bg-slate-950/55 flex items-center justify-center origin-bottom-left"
    >
      <div className="h-12 w-12 rounded-full border-2 border-amber-300/80 bg-slate-800/80 pointer-events-none"
        style={{ transform: `translate(${knob.x}px, ${knob.y}px)` }}
      />
    </div>
  );

  const actionBlock = (
    <div
      style={{ opacity, transform: `scale(${scale})`, touchAction: 'none' }}
      className="pointer-events-auto flex flex-col items-end gap-2 origin-bottom-right"
    >
      {/* Top utility action row */}
      <div className="flex items-center gap-2">
        {interactPrompt && (
          <button
            type="button"
            onPointerDown={(e) => {
              e.preventDefault();
              onAction('interact');
            }}
            className="h-11 px-3 rounded-full border-2 border-amber-300 bg-amber-500/90 font-display text-sm font-extrabold text-slate-950"
          >
            USAR
          </button>
        )}
        {ikariUnlocked && (
          <button
            type="button"
            aria-label="Transformação Ikari"
            onPointerDown={(e) => {
              e.preventDefault();
              onAction('transform');
            }}
            className={`h-11 px-3 rounded-full border-2 font-display text-xs font-extrabold tracking-wide ${
              transformed ? 'border-emerald-300 bg-emerald-600/90 text-white' : 'border-emerald-400/80 bg-slate-950/75 text-emerald-300'
            }`}
          >
            IKARI
          </button>
        )}
        <button
          type="button"
          aria-label="Carregar Ki"
          onPointerDown={(e) => {
            e.preventDefault();
            onAction('charge_start');
          }}
          onPointerUp={() => onAction('charge_end')}
          onPointerCancel={() => onAction('charge_end')}
          className="h-11 w-11 rounded-full border-2 border-sky-300/80 bg-slate-950/70 font-display text-[11px] font-bold text-sky-200"
        >
          CHG
        </button>
        <button
          type="button"
          aria-label="Defender"
          onPointerDown={(e) => {
            e.preventDefault();
            onAction('block_start');
          }}
          onPointerUp={() => onAction('block_end')}
          onPointerCancel={() => onAction('block_end')}
          className="h-11 w-11 rounded-full border-2 border-slate-300/80 bg-slate-950/70 font-display text-[11px] font-bold text-slate-100"
        >
          DEF
        </button>
      </div>

      {/* Primary combat cluster */}
      <div className="flex items-end gap-2.5">
        <button
          type="button"
          aria-label="Esquivar"
          onPointerDown={(e) => {
            e.preventDefault();
            onAction('dodge');
          }}
          className="h-12 w-12 rounded-full border-2 border-slate-300/80 bg-slate-900/80 font-display text-xs font-bold text-slate-100"
        >
          ESQ
        </button>
        <button
          type="button"
          aria-label="Ataque especial"
          onPointerDown={(e) => {
            e.preventDefault();
            onAction('special');
          }}
          className="h-14 w-14 rounded-full border-2 border-amber-300 bg-amber-600/85 font-display text-xs font-extrabold text-white"
        >
          ESP
        </button>
        <button
          type="button"
          aria-label="Rajada de Ki"
          onPointerDown={(e) => {
            e.preventDefault();
            onAction('ki');
          }}
          className="h-14 w-14 rounded-full border-2 border-sky-300 bg-sky-600/85 font-display text-sm font-extrabold text-white"
        >
          KI
        </button>
        <button
          type="button"
          aria-label="Ataque corpo a corpo"
          onPointerDown={(e) => {
            e.preventDefault();
            onAction('attack');
          }}
          className="h-16 w-16 rounded-full border-2 border-red-300 bg-red-600/90 font-display text-base font-extrabold text-white"
        >
          ATK
        </button>
      </div>
    </div>
  );

  return (
    <div className="pointer-events-none fixed inset-x-0 bottom-0 z-20 flex items-end justify-between px-4 pb-4 safe-pad">
      {settings.touchSwap ? (
        <>
          {actionBlock}
          {joystickBlock}
        </>
      ) : (
        <>
          {joystickBlock}
          {actionBlock}
        </>
      )}
    </div>
  );
}
