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

// Expressions that benefit heavily from dynamic face-acting pixel-art portraits
const DYNAMIC_EXPRESSIONS = new Set<Expression>([
  'worried',
  'tired',
  'scared',
  'affectionate',
  'annoyed',
  'emotional',
  'crying',
  'sleeping',
  'shocked',
  'angry',
  'sad',
  'injured',
]);

export function DialogueBox({ dialogue, onAdvance, onSelectChoice }: DialogueBoxProps) {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const [imgFailed, setImgFailed] = useState<string | null>(null);

  const keyArtPath =
    dialogue.useKeyPortrait &&
    dialogue.character &&
    GAME_ASSETS.portraits[dialogue.character] &&
    !DYNAMIC_EXPRESSIONS.has(dialogue.expression)
      ? GAME_ASSETS.portraits[dialogue.character]
      : null;

  const showKeyArt = Boolean(keyArtPath && imgFailed !== keyArtPath);

  useEffect(() => {
    if (!showKeyArt && canvasRef.current && dialogue.character) {
      renderPixelPortrait(canvasRef.current, dialogue.character, dialogue.expression);
    }
  }, [dialogue.character, dialogue.expression, showKeyArt]);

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
            <div className="shrink-0 overflow-hidden rounded border-2 border-amber-400/90 bg-slate-900 w-16 h-16 sm:w-20 sm:h-20">
              {showKeyArt && keyArtPath ? (
                <img
                  src={keyArtPath}
                  alt={dialogue.speaker}
                  referrerPolicy="no-referrer"
                  onError={() => setImgFailed(keyArtPath)}
                  className="h-full w-full object-cover object-top"
                />
              ) : (
                <canvas
                  ref={canvasRef}
                  className="pixelated h-full w-full"
                />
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
