import { useEffect, useRef, useState } from 'react';
import { GAME_ASSETS } from '../game/assets';
import { renderPixelPortrait } from '../game/portraits';
import type { CharacterId, DialogueChoice, Expression } from '../game/types';

interface DialogueBoxProps {
  dialogue: {
    speaker: string;
    character?: CharacterId;
    expression: Expression;
    text: string;
    fullText: string;
    useKeyPortrait?: boolean;
    choices?: DialogueChoice[];
    isCutscene: boolean;
  };
  onAdvance: () => void;
  onSelectChoice: (choice: DialogueChoice) => void;
}

export function DialogueBox({ dialogue, onAdvance, onSelectChoice }: DialogueBoxProps) {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const [imgFailed, setImgFailed] = useState<string | null>(null);

  const keyArtPath =
    dialogue.character && GAME_ASSETS.portraits[dialogue.character]
      ? GAME_ASSETS.portraits[dialogue.character]
      : null;

  const showKeyArt = Boolean(keyArtPath && imgFailed !== keyArtPath);

  useEffect(() => {
    if (!showKeyArt && canvasRef.current && dialogue.character) {
      renderPixelPortrait(canvasRef.current, dialogue.character, dialogue.expression);
    }
  }, [dialogue.character, dialogue.expression, showKeyArt]);

  const portraitMoodFilter =
    dialogue.expression === 'sad' || dialogue.expression === 'crying' || dialogue.expression === 'tired'
      ? 'saturate-75 brightness-90'
      : dialogue.expression === 'angry'
        ? 'contrast-110 saturate-125'
        : dialogue.expression === 'injured'
          ? 'sepia-[0.25] contrast-105'
          : '';

  const formStyle: { border: string; tint: string; badge?: string } = (() => {
    switch (dialogue.character) {
      case 'goku_ssj':
        return { border: 'border-yellow-300 shadow-[0_0_12px_rgba(250,204,21,0.6)]', tint: 'contrast-110 saturate-130 brightness-105', badge: 'SSJ' };
      case 'liam_kaioken':
        return { border: 'border-red-500 shadow-[0_0_12px_rgba(239,68,68,0.65)]', tint: 'contrast-115 saturate-140', badge: 'KK' };
      case 'liam_ikari':
      case 'abel_ssj_ikari':
        return { border: 'border-emerald-400 shadow-[0_0_12px_rgba(52,211,153,0.6)]', tint: 'contrast-110 saturate-125', badge: 'IKARI' };
      case 'liam_lssj':
      case 'liam_lssj_fp':
      case 'liam_lssj2':
      case 'abel_lssj':
      case 'abel_lssj2':
        return { border: 'border-lime-300 shadow-[0_0_14px_rgba(163,230,53,0.65)]', tint: 'contrast-110 saturate-130 brightness-105', badge: dialogue.character.includes('2') ? 'LSSJ2' : 'LSSJ' };
      case 'liam_lssj3':
        return { border: 'border-yellow-200 shadow-[0_0_16px_rgba(253,224,71,0.75)]', tint: 'contrast-115 saturate-135 brightness-110', badge: 'LSSJ3' };
      case 'liam_ssj4':
        return { border: 'border-rose-500 shadow-[0_0_15px_rgba(244,63,94,0.7)]', tint: 'contrast-115 saturate-125', badge: 'SSJ4' };
      case 'liabel_lssj_ikari2':
        return { border: 'border-rose-400 shadow-[0_0_16px_rgba(132,204,22,0.7)]', tint: 'contrast-115 saturate-140 brightness-105', badge: 'LSSJ2' };
      case 'cell_perfect':
        return { border: 'border-lime-400 shadow-[0_0_14px_rgba(132,204,22,0.65)]', tint: 'contrast-115 saturate-130' };
      case 'buutenks':
        return { border: 'border-fuchsia-400 shadow-[0_0_14px_rgba(232,121,249,0.65)]', tint: 'contrast-115 saturate-125', badge: 'TENKS' };
      case 'buuhan':
        return { border: 'border-fuchsia-500 shadow-[0_0_16px_rgba(217,70,239,0.7)]', tint: 'contrast-120 saturate-130', badge: 'GOHAN' };
      case 'kid_buu':
        return { border: 'border-rose-500 shadow-[0_0_15px_rgba(244,63,94,0.75)]', tint: 'contrast-120 saturate-140 brightness-95', badge: 'PURO' };
      case 'liam_reborn':
        return { border: 'border-amber-300 shadow-[0_0_14px_rgba(245,158,11,0.65)]', tint: 'contrast-105 saturate-115', badge: '再生' };
      default:
        return { border: 'border-amber-400/90', tint: '' };
    }
  })();

  const isDoneTyping = dialogue.text.length >= dialogue.fullText.length;

  if (!dialogue.fullText || !dialogue.fullText.trim()) {
    return null;
  }

  return (
    <div className="pointer-events-auto fixed inset-x-0 bottom-0 z-30 flex justify-center px-3 pb-3 sm:px-6 sm:pb-6">
      <div
        className="rpg-panel w-full max-w-3xl rounded-md p-3 sm:p-4"
        onClick={() => {
          if (!dialogue.choices?.length) onAdvance();
        }}
        role="dialog"
        aria-label={`Diálogo de ${dialogue.speaker}`}
      >
        <div className="flex items-start gap-3 sm:gap-4">
          {/* Expressive Character Portrait */}
          {dialogue.character && (
            <div className={`relative shrink-0 overflow-hidden rounded border-2 ${formStyle.border} bg-slate-900 w-16 h-16 sm:w-20 sm:h-20`}>
              {showKeyArt && keyArtPath ? (
                <img
                  src={keyArtPath}
                  alt={dialogue.speaker}
                  referrerPolicy="no-referrer"
                  onError={() => setImgFailed(keyArtPath)}
                  className={`h-full w-full object-cover object-top ${portraitMoodFilter} ${formStyle.tint}`}
                />
              ) : (
                <canvas
                  ref={canvasRef}
                  className="pixelated h-full w-full"
                />
              )}
              {formStyle.badge && (
                <span className="absolute bottom-0 right-0 rounded-tl bg-slate-950/90 px-1 py-0.5 text-[8px] font-black tracking-wider text-amber-200 border-t border-l border-amber-400/50">
                  {formStyle.badge}
                </span>
              )}
            </div>
          )}

          {/* Speaker & Text */}
          <div className="min-w-0 flex-1 flex flex-col gap-1">
            <div className="flex items-center justify-between gap-2">
              <span className="font-display text-lg sm:text-xl font-extrabold tracking-wide text-amber-300 leading-none">
                {dialogue.speaker}
              </span>
              {!dialogue.choices?.length && isDoneTyping && (
                <span className="font-mono-num text-[10px] font-bold text-amber-300">
                  ▼ PRÓXIMO
                </span>
              )}
            </div>
            <p className="text-sm sm:text-base leading-relaxed text-slate-100 min-h-[2.75rem]">
              {dialogue.text}
            </p>

            {/* Choices */}
            {dialogue.choices && dialogue.choices.length > 0 && (
              <div className="mt-2 flex flex-wrap gap-2">
                {dialogue.choices.map((ch, idx) => (
                  <button
                    key={idx}
                    type="button"
                    onClick={(e) => {
                      e.stopPropagation();
                      onSelectChoice(ch);
                    }}
                    className="rpg-btn rounded border-2 border-amber-300 bg-slate-900 px-3.5 py-1.5 text-xs sm:text-sm font-semibold text-amber-200 hover:bg-amber-500 hover:text-slate-950 cursor-pointer"
                  >
                    {ch.label}
                  </button>
                ))}
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
