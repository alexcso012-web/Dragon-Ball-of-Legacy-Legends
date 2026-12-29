import { GAME_ASSETS } from '../game/assets';
import type { SaveData } from '../game/types';

interface TitleScreenProps {
  recentSave: SaveData | null;
  onNewGame: () => void;
  onContinue: () => void;
  onOpenLoad: () => void;
}

export function TitleScreen({ recentSave, onNewGame, onContinue, onOpenLoad }: TitleScreenProps) {
  return (
    <div className="fixed inset-0 z-20 flex flex-col justify-between overflow-hidden bg-[#0c1220]">
      {/* Illustrated Key-Art Backdrop */}
      <img
        src={GAME_ASSETS.titleBg}
        alt="Vale montanhoso ensolarado com vista para um dojo tradicional e a cratera da aterrissagem"
        referrerPolicy="no-referrer"
        className="absolute inset-0 h-full w-full object-cover object-right"
      />
      {/* Measured scrim strictly on left/bottom for WCAG AA text contrast while keeping hero silhouette clear */}
      <div
        className="pointer-events-none absolute inset-0"
        style={{
          background:
            'linear-gradient(90deg, rgba(10, 15, 28, 0.88) 0%, rgba(10, 15, 28, 0.56) 44%, rgba(10, 15, 28, 0.14) 75%, rgba(10, 15, 28, 0.25) 100%)',
        }}
      />
      <div
        className="pointer-events-none absolute inset-0"
        style={{
          background: 'linear-gradient(0deg, rgba(10, 15, 28, 0.85) 0%, rgba(10, 15, 28, 0) 32%)',
        }}
      />

      {/* Main focal title & actions anchored cleanly in left negative space */}
      <main className="relative z-10 flex flex-1 items-center px-6 sm:px-12 lg:px-16">
        <div className="flex max-w-xl flex-col items-start gap-7">
          {/* Bespoke inline SVG Title Lockup */}
          <div className="flex flex-col items-start gap-2">
            <svg
              viewBox="0 0 520 136"
              className="w-[300px] sm:w-[430px] lg:w-[490px] h-auto overflow-visible"
              role="img"
              aria-label="Dragon Ball Legends — O Legado Saiyajin"
            >
              {/* Rebirth Kanji Crest Seal */}
              <g transform="translate(0, 8)">
                <rect x="0" y="0" width="44" height="44" rx="6" fill="#991b1b" stroke="#fbbf24" strokeWidth="2.5" />
                <text
                  x="22"
                  y="20"
                  textAnchor="middle"
                  fill="#fef3c7"
                  fontSize="16"
                  fontWeight="800"
                  fontFamily="serif"
                >
                  再
                </text>
                <text
                  x="22"
                  y="37"
                  textAnchor="middle"
                  fill="#fef3c7"
                  fontSize="16"
                  fontWeight="800"
                  fontFamily="serif"
                >
                  生
                </text>
                <line x1="56" y1="22" x2="128" y2="22" stroke="#fbbf24" strokeWidth="2" opacity="0.85" />
                <circle cx="136" cy="22" r="4" fill="#fbbf24" />
              </g>

              {/* Main Display Wordmark */}
              <text
                x="0"
                y="92"
                fill="#f8fafc"
                stroke="#090d16"
                strokeWidth="7"
                paintOrder="stroke fill"
                fontFamily="'Barlow Condensed', 'Roboto Condensed', 'Arial Narrow', 'Liberation Sans Narrow', sans-serif"
                fontWeight="800"
                fontSize="50"
                letterSpacing="1"
                textLength="500"
                lengthAdjust="spacingAndGlyphs"
              >
                DRAGON BALL LEGENDS
              </text>
              <text
                x="2"
                y="124"
                fill="#fbbf24"
                stroke="#090d16"
                strokeWidth="5"
                paintOrder="stroke fill"
                fontFamily="'Barlow Condensed', 'Roboto Condensed', 'Arial Narrow', 'Liberation Sans Narrow', sans-serif"
                fontWeight="700"
                fontSize="28"
                letterSpacing="3.5"
              >
                O LEGADO SAIYAJIN
              </text>
            </svg>
          </div>

          {/* Primary Menu Actions (<= 3 actions) */}
          <div className="flex flex-col sm:flex-row flex-wrap items-stretch sm:items-center gap-3 w-full sm:w-auto">
            {recentSave ? (
              <button
                type="button"
                data-start="true"
                onClick={onContinue}
                className="rpg-btn rounded-md border-2 border-amber-300 bg-amber-500 px-7 py-3 font-display text-xl font-extrabold tracking-wide text-slate-950 shadow-lg hover:bg-amber-400 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-amber-300 whitespace-nowrap cursor-pointer"
              >
                Continuar Jogo
              </button>
            ) : (
              <button
                type="button"
                data-start="true"
                onClick={onNewGame}
                className="rpg-btn rounded-md border-2 border-amber-300 bg-amber-500 px-8 py-3 font-display text-xl font-extrabold tracking-wide text-slate-950 shadow-lg hover:bg-amber-400 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-amber-300 whitespace-nowrap cursor-pointer"
              >
                Novo Jogo
              </button>
            )}

            {recentSave && (
              <button
                type="button"
                onClick={onNewGame}
                className="rpg-btn rounded-md border-2 border-slate-300/80 bg-[#0d1526]/90 px-6 py-3 font-display text-xl font-bold tracking-wide text-slate-100 hover:border-amber-300 hover:text-amber-200 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-amber-300 whitespace-nowrap cursor-pointer"
              >
                Novo Jogo
              </button>
            )}

            <button
              type="button"
              onClick={onOpenLoad}
              className="rpg-btn rounded-md border-2 border-slate-400/70 bg-[#0d1526]/85 px-6 py-3 font-display text-xl font-bold tracking-wide text-slate-200 hover:border-amber-300 hover:text-white focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-amber-300 whitespace-nowrap cursor-pointer"
            >
              Carregar Jogo
            </button>
          </div>
        </div>
      </main>

      {/* Flat borderless bottom control hint */}
      <footer className="relative z-10 px-6 pb-5 sm:px-12 lg:px-16 text-xs sm:text-sm font-medium text-slate-200/85">
        <p className="stroke-text-sm">
          WASD / Setas Mover · J / Espaço Atacar · K Ki · Shift Esquivar · B Defender · C Carregar · I Especial · T Ikari · E Interagir · Esc Menu
        </p>
      </footer>
    </div>
  );
}
