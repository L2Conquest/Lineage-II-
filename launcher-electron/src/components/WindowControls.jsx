import React from 'react';

function WindowControls() {
  const handleMinimize = () => {
    window.electronAPI.window.minimize();
  };

  const handleClose = () => {
    window.electronAPI.window.close();
  };

  return (
    <div className="flex items-center no-drag">
      <button
        type="button"
        onClick={handleMinimize}
        aria-label="Minimize"
        className="flex items-center justify-center w-10 h-12 text-cream/80 hover:bg-white/10 hover:text-cream transition-colors duration-150"
      >
        <svg className="w-4 h-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden>
          <path d="M5 12h14" />
        </svg>
      </button>
      <button
        type="button"
        onClick={handleClose}
        aria-label="Close"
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
