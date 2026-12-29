import type { HudSnapshot } from '../game/types';

interface EndingModalProps {
  hud: HudSnapshot;
  onFreeRoam: () => void;
  onTitle: () => void;
}

export function EndingModal({ hud, onFreeRoam, onTitle }: EndingModalProps) {
  const mins = Math.floor(hud.playTimeSec / 60);
  const secs = hud.playTimeSec % 60;

  return (
    <div className="fixed inset-0 z-40 flex items-center justify-center bg-[#060911]/92 p-4">
      <div
        className="rpg-panel-amber w-full max-w-lg rounded-md p-6 sm:p-8 text-center space-y-5"
        role="dialog"
        aria-label="Final Renascimento"
      >
        <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-md border-2 border-amber-300 bg-red-900 font-serif text-2xl font-bold text-amber-100 leading-none">
          再<br />生
        </div>

        <div className="space-y-1.5">
          <h2 className="font-display text-4xl font-extrabold tracking-widest text-amber-300">
            LEGADO DE NAMEKUSEI
          </h2>
          <p className="text-sm leading-relaxed text-slate-200 max-w-md mx-auto">
            Após despertar como o Lendário Super Saiyajin e derrotar Freeza, Liam retorna à Terra como o guerreiro mais forte do planeta — ao lado de Bulma e de Abel, agora oficialmente um Guerreiro Z. Enquanto Goku permanece desaparecido no espaço, um novo amanhecer nasce sobre o legado de Yoru.
          </p>
          <p className="text-xs italic text-amber-200/90">
            “A força não determina quem você é. As suas escolhas determinam.”
          </p>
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
          <button
            type="button"
            data-start="true"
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
