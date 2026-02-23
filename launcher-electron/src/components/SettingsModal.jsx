import React from 'react';

function getIpc() {
  if (typeof window !== 'undefined' && window.require) {
    try {
      return window.require('electron').ipcRenderer;
    } catch {
      return null;
    }
  }
  return null;
}

function SettingsModal({
  open,
  onClose,
  gamePath,
  onGamePathChange,
  autoUpdate,
  onAutoUpdateChange,
  minimizeOnStart,
  onMinimizeOnStartChange,
}) {
  const ipc = getIpc();

  const handleSelectFolder = async () => {
    if (!ipc) return;
    try {
      const path = await ipc.invoke('open-folder-dialog');
      if (path) onGamePathChange(path);
    } catch (err) {
      console.error('Erro ao selecionar pasta:', err);
    }
  };

  if (!open) return null;

  return (
    <>
      <div
        className="fixed inset-0 z-50 bg-black/60 no-drag"
        aria-hidden
        onClick={onClose}
      />
      <div
        className="fixed left-1/2 top-1/2 z-[51] w-[90%] max-w-md -translate-x-1/2 -translate-y-1/2 rounded-lg border border-[rgba(252,183,85,0.35)] bg-[rgba(18,18,20,0.98)] p-6 shadow-xl no-drag"
        role="dialog"
        aria-modal="true"
        aria-labelledby="settings-title"
      >
        <div className="flex items-center justify-between border-b border-[rgba(252,183,85,0.25)] pb-3 mb-4">
          <h2 id="settings-title" className="text-sm font-cinzel uppercase tracking-widest text-cream-light">
            Configurações
          </h2>
          <button
            type="button"
            onClick={onClose}
            aria-label="Fechar"
            className="p-1 text-cream/70 hover:text-cream transition-colors"
          >
            <svg className="w-5 h-5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              <path d="M18 6L6 18M6 6l12 12" strokeLinecap="round" strokeLinejoin="round" />
            </svg>
          </button>
        </div>

        <div className="space-y-4">
          <div>
            <label className="block text-xs font-cinzel uppercase tracking-wider text-cream/90 mb-2">
              Definir pasta do jogo
            </label>
            <div className="flex gap-2">
              <input
                type="text"
                readOnly
                value={gamePath || ''}
                placeholder="Nenhuma pasta selecionada"
                className="flex-1 min-w-0 rounded border border-[rgba(252,183,85,0.3)] bg-dark-2/80 px-3 py-2 text-xs text-cream placeholder-cream/40 focus:border-gold-light focus:outline-none"
              />
              <button
                type="button"
                onClick={handleSelectFolder}
                className="shrink-0 rounded border border-[rgba(252,183,85,0.5)] bg-[rgba(198,143,50,0.15)] px-3 py-2 text-xs font-cinzel uppercase tracking-wider text-gold-light hover:bg-[rgba(198,143,50,0.25)] transition-colors"
              >
                Selecionar
              </button>
            </div>
          </div>

          <label className="flex items-center gap-3 cursor-pointer no-drag">
            <input
              type="checkbox"
              checked={autoUpdate}
              onChange={(e) => onAutoUpdateChange(e.target.checked)}
              className="h-4 w-4 rounded border-[rgba(252,183,85,0.5)] bg-dark-2 text-gold focus:ring-gold-light"
            />
            <span className="text-xs font-cinzel uppercase tracking-wider text-cream/90">
              Atualizar jogo automaticamente
            </span>
          </label>

          <label className="flex items-center gap-3 cursor-pointer no-drag">
            <input
              type="checkbox"
              checked={minimizeOnStart}
              onChange={(e) => onMinimizeOnStartChange(e.target.checked)}
              className="h-4 w-4 rounded border-[rgba(252,183,85,0.5)] bg-dark-2 text-gold focus:ring-gold-light"
            />
            <span className="text-xs font-cinzel uppercase tracking-wider text-cream/90">
              Minimizar launcher ao iniciar o jogo
            </span>
          </label>
        </div>
      </div>
    </>
  );
}

export default SettingsModal;
