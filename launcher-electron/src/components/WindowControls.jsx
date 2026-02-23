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

function WindowControls() {
  const ipc = getIpc();

  const handleMinimize = () => {
    if (ipc) ipc.send('window-minimize');
  };

  const handleClose = () => {
    if (ipc) ipc.send('window-close');
  };

  if (!ipc) return null;

  return (
    <div className="flex items-center no-drag">
      <button
        type="button"
        onClick={handleMinimize}
        aria-label="Minimizar"
        className="flex items-center justify-center w-10 h-12 text-cream/80 hover:bg-white/10 hover:text-cream transition-colors duration-150"
      >
        <svg className="w-4 h-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden>
          <path d="M5 12h14" />
        </svg>
      </button>
      <button
        type="button"
        onClick={handleClose}
        aria-label="Fechar"
        className="flex items-center justify-center w-10 h-12 text-cream/80 hover:bg-red-500/80 hover:text-white transition-colors duration-150"
      >
        <svg className="w-4 h-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden>
          <path d="M18 6L6 18M6 6l12 12" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
      </button>
    </div>
  );
}

export default WindowControls;
