import type { HudSnapshot } from '../game/types';

interface EndingModalProps {
  hud: HudSnapshot;
  onFreeRoam: () => void;
  onContinueArc4?: () => void;
  onTitle: () => void;
}

export function EndingModal({ hud, onFreeRoam, onContinueArc4, onTitle }: EndingModalProps) {
  const mins = Math.floor(hud.playTimeSec / 60);
  const secs = hud.playTimeSec % 60;
  const isArc4Final = hud.endingTitle === 'O LENDÁRIO RENASCIDO';
  const heading = hud.endingTitle ?? 'LEGADO DE NAMEKUSEI';

  return (
    <div className="fixed inset-0 z-40 flex items-center justify-center bg-[#060911]/92 p-4">
      <div
        className="rpg-panel-amber w-full max-w-lg rounded-md p-6 sm:p-8 text-center space-y-5"
        role="dialog"
        aria-label={heading}
      >
        <div
          className={`mx-auto flex h-16 w-16 items-center justify-center rounded-md border-2 border-amber-300 font-serif text-2xl font-bold text-amber-100 leading-none ${
            isArc4Final ? 'bg-zinc-950 shadow-[0_0_24px_rgba(220,38,38,0.5)]' : 'bg-red-900'
          }`}
        >
          再<br />生
        </div>

        <div className="space-y-1.5">
          <h2 className="font-display text-4xl font-extrabold tracking-widest text-amber-300">
            {heading}
          </h2>
          {isArc4Final ? (
            <>
              <p className="text-sm leading-relaxed text-slate-200 max-w-md mx-auto">
                Dez anos após a queda de Kid Buu, a Terra vive em paz. Vestindo o manto preto, vermelho e dourado com o kanji 「再生」 em homenagem à Yoru, Liam encerra sua jornada principal ao lado de Bulma, Trunks, Bra, Abel, Hana, Renji e Ayame.
              </p>
              <p className="text-xs italic text-amber-200/90">
                “Obrigado a todos que caminharam com a gente desde aquela noite silenciosa na floresta. O poder nunca foi sobre vencer sozinho — foi sobre ter para quem voltar para casa.”
              </p>
            </>
          ) : (
            <>
              <p className="text-sm leading-relaxed text-slate-200 max-w-md mx-auto">
                {hud.canContinueToArc4
                  ? 'A paz conquistada após Cell durou sete anos. Uma nova geração cresceu — e o último grande capítulo do legado de Liam e Abel aguarda.'
                  : 'Após despertar como o Lendário Super Saiyajin e derrotar Freeza, Liam retorna à Terra como o guerreiro mais forte do planeta — ao lado de Bulma e de Abel, agora oficialmente um Guerreiro Z.'}
              </p>
              <p className="text-xs italic text-amber-200/90">
                “A força não determina quem você é. As suas escolhas determinam.”
              </p>
            </>
          )}
        </div>

        <div className="grid grid-cols-3 gap-2 border-y border-slate-700 py-3 font-mono-num text-xs">
          <div>
            <div className="text-slate-400 text-[10px]">NV FINAL</div>
            <div className="text-lg font-bold text-white">{hud.level}</div>
          </div>
          <div>
            <div className="text-slate-400 text-[10px]">PODER</div>
            <div className="text-lg font-bold text-sky-300">{hud.powerLevel.toLocaleString('pt-BR')}</div>
          </div>
          <div>
            <div className="text-slate-400 text-[10px]">TEMPO</div>
            <div className="text-lg font-bold text-amber-300">
              {mins}:{String(secs).padStart(2, '0')}
            </div>
          </div>
        </div>

        <div className="flex flex-col sm:flex-row gap-2.5 justify-center">
          {hud.canContinueToArc4 && onContinueArc4 && (
            <button
              type="button"
              data-start="true"
              onClick={onContinueArc4}
              className="rpg-btn rounded border-2 border-amber-300 bg-red-700 px-6 py-2.5 font-display text-xl font-extrabold text-amber-100 hover:bg-red-600 cursor-pointer"
            >
              Continuar para o Arco 4
            </button>
          )}
          <button
            type="button"
            data-start={hud.canContinueToArc4 ? undefined : 'true'}
            onClick={onFreeRoam}
            className="rpg-btn rounded border-2 border-amber-300 bg-amber-500 px-6 py-2.5 font-display text-xl font-extrabold text-slate-950 hover:bg-amber-400 cursor-pointer"
          >
            Continuar Livre
          </button>
          <button
            type="button"
            onClick={onTitle}
            className="rpg-btn rounded border border-slate-400 bg-slate-900 px-5 py-2.5 font-display text-xl font-bold text-slate-100 hover:border-amber-300 cursor-pointer"
          >
            Tela Inicial
          </button>
        </div>
      </div>
    </div>
  );
}
