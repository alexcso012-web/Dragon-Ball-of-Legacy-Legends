interface GameOverModalProps {
  level: number;
  powerLevel: number;
  enemiesDefeated: number;
  onRetry: () => void;
  onLoadSave: () => void;
  onTitle: () => void;
}

export function GameOverModal({
  level,
  powerLevel,
  enemiesDefeated,
  onRetry,
  onLoadSave,
  onTitle,
}: GameOverModalProps) {
  return (
    <div className="fixed inset-0 z-40 flex items-center justify-center bg-black/80 p-4">
      <div className="rpg-panel-amber w-full max-w-md rounded-md p-6 text-center space-y-5" role="dialog" aria-label="Derrotado">
        <div className="space-y-1">
          <h2 className="font-display text-4xl font-extrabold tracking-wider text-red-400 stroke-text">
            DERROTADO
          </h2>
          <p className="text-sm text-slate-300">
            Seu progresso está seguro. Levante-se novamente a partir do último ponto de salvamento.
          </p>
        </div>

        <div className="grid grid-cols-3 gap-2 border-y border-slate-700 py-3 font-mono-num text-xs">
          <div>
            <div className="text-slate-400 text-[10px]">NÍVEL</div>
            <div className="text-lg font-bold text-white">{level}</div>
          </div>
          <div>
            <div className="text-slate-400 text-[10px]">PODER</div>
            <div className="text-lg font-bold text-sky-300">{powerLevel.toLocaleString('pt-BR')}</div>
          </div>
          <div>
            <div className="text-slate-400 text-[10px]">KO</div>
            <div className="text-lg font-bold text-amber-300">{enemiesDefeated}</div>
          </div>
        </div>

        <div className="flex flex-col gap-2.5">
          <button
            type="button"
            data-start="true"
            onClick={onRetry}
            className="rpg-btn w-full rounded border-2 border-amber-300 bg-amber-500 py-2.5 font-display text-xl font-extrabold text-slate-950 hover:bg-amber-400 cursor-pointer"
          >
            Tentar Novamente
          </button>
          <div className="grid grid-cols-2 gap-2">
            <button
              type="button"
              onClick={onLoadSave}
              className="rpg-btn rounded border border-slate-400 bg-slate-800 py-2 text-xs font-bold text-slate-100 hover:border-amber-300 cursor-pointer"
            >
              Carregar Jogo
            </button>
            <button
              type="button"
              onClick={onTitle}
              className="rpg-btn rounded border border-slate-500 bg-slate-900 py-2 text-xs font-bold text-slate-300 hover:border-amber-300 cursor-pointer"
            >
              Tela Inicial
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
