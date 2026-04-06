import React from 'react';

// phase: 'idle' | 'checking' | 'updating' | 'ready' | 'error'
function ActionBar({ onCancel, onExit, onPlay, progress = 0, phase = 'idle' }) {
  const percent = Math.min(100, Math.max(0, progress));
  const isActive  = phase === 'checking' || phase === 'updating';
  const isReady   = phase === 'ready';
  const isDone    = isReady;

  return (
    <div className="flex items-center gap-4 w-full max-w-[560px] px-5 no-drag">

      {/* Botão esquerdo: CANCEL durante update / SAIR quando pronto / CANCEL idle */}
      <button
        type="button"
        onClick={isDone ? onExit : onCancel}
        disabled={!isActive && !isDone}
        className="flex-shrink-0 min-w-[72px] py-1 px-2.5 rounded-md border border-[rgba(231,224,208,0.4)] bg-[rgba(26,26,26,0.8)] text-[10px] font-cinzel uppercase tracking-[0.18em] text-cream no-drag cursor-pointer transition-[border-color,background,color] duration-150 ease-out hover:not(:disabled):border-[rgba(252,183,85,0.5)] hover:not(:disabled):bg-[rgba(40,40,42,0.9)] hover:not(:disabled):text-cream-light disabled:opacity-60 disabled:cursor-not-allowed"
      >
        {isDone ? 'EXIT' : 'CANCEL'}
      </button>

      {/* Barra de progresso */}
      <div className="flex-1 h-2.5 rounded-full bg-dark-2 border border-[rgba(252,183,85,0.25)] overflow-hidden">
        <div
          className="h-full rounded-full bg-progress-fill transition-[width] duration-200 ease-out"
          style={{ width: `${percent}%` }}
        />
      </div>

      {/* Botão PLAY: só habilitado quando phase === 'ready' */}
      <button
        type="button"
        onClick={onPlay}
        disabled={!isReady}
        className="flex-shrink-0 min-w-[96px] py-1 px-2.5 rounded-md border border-[rgba(198,143,50,0.9)] bg-[rgba(10,10,12,0.85)] text-[11px] font-cinzel uppercase tracking-[0.2em] text-gold-light no-drag cursor-pointer transition-[border-color,background,color,transform,box-shadow] duration-[180ms] ease-out shadow-[0_4px_20px_rgba(0,0,0,0.5)] hover:not(:disabled):border-gold-light hover:not(:disabled):bg-[rgba(198,143,50,0.2)] hover:not(:disabled):text-cream-light hover:not(:disabled):-translate-y-0.5 hover:not(:disabled):shadow-[0_8px_28px_rgba(0,0,0,0.6),0_0_24px_rgba(198,143,50,0.25)] active:not(:disabled):translate-y-0 disabled:opacity-70 disabled:cursor-not-allowed"
      >
        PLAY
      </button>

    </div>
  );
}

export default ActionBar;
