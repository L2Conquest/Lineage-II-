import React, { useCallback, useEffect, useRef, useState } from 'react';
import { VideoBackground, NavBar, ActionBar, SettingsModal } from './components';
import { UpdateService } from './services/updateService';

// Phases: idle | checking | updating | ready | error
const PHASE = { IDLE: 'idle', CHECKING: 'checking', UPDATING: 'updating', READY: 'ready', ERROR: 'error' };

const DEFAULT_UPDATE_URLS = [
  'https://downloads.l2aegisdev.workers.dev/atualizacoes',
  'https://downloads.l2aegis.com/atualizacoes',
  'https://downloads.l2aegis.workers.dev/atualizacoes',
];

function App() {
  const [phase, setPhase]           = useState(PHASE.IDLE);
  const [progress, setProgress]     = useState(0);
  const [statusText, setStatusText] = useState('');
  const [settingsOpen, setSettingsOpen] = useState(false);
  const [gamePath, setGamePath]     = useState(localStorage.getItem('launcher_game_path') || '');
  const [autoUpdate, setAutoUpdate] = useState(true);
  const [minimizeOnStart, setMinimizeOnStart] = useState(true);
  const activeServiceRef = useRef(null);
  const mountedRef       = useRef(true);

  useEffect(() => {
    mountedRef.current = true;
    return () => { mountedRef.current = false; };
  }, []);

  const safe = (fn) => { if (mountedRef.current) fn(); };

  // ─────────────────────────────────────────────
  // Core sync: valida pasta + roda update
  // ─────────────────────────────────────────────
  const runSync = useCallback(async (targetPath, { openSettingsOnInvalid = false } = {}) => {
    if (!targetPath) {
      safe(() => { setPhase(PHASE.IDLE); setStatusText('Select the game folder in Settings.'); });
      if (openSettingsOnInvalid) safe(() => setSettingsOpen(true));
      return false;
    }

    safe(() => { setPhase(PHASE.CHECKING); setStatusText('Checking game folder...'); setProgress(0); });

    try {
      // 1. Valida a pasta do jogo
      let validation;
      try {
        validation = await window.electronAPI.game.validatePath(targetPath);
      } catch (ipcErr) {
        safe(() => { setPhase(PHASE.ERROR); setStatusText('Error validating folder: ' + (ipcErr?.message || String(ipcErr))); });
        if (openSettingsOnInvalid) safe(() => setSettingsOpen(true));
        return false;
      }

      if (!validation?.valid) {
        safe(() => { setPhase(PHASE.ERROR); setStatusText(validation?.error || 'Invalid game folder.'); });
        if (openSettingsOnInvalid) safe(() => setSettingsOpen(true));
        return false;
      }

      // 2. Auto-update desativado → já está pronto
      if (!autoUpdate) {
        safe(() => { setPhase(PHASE.READY); setStatusText('Game is ready to start.'); setProgress(100); });
        return true;
      }

      // 3. Tenta cada URL de atualização
      const envUrl = (import.meta.env.VITE_UPDATE_URL || '').trim();
      const urls   = envUrl ? [envUrl] : DEFAULT_UPDATE_URLS;

      safe(() => { setPhase(PHASE.UPDATING); setStatusText('Connecting to update server...'); });

      let lastError = null;
      for (const url of urls) {
        const service = new UpdateService(url, targetPath);
        activeServiceRef.current = service;
        try {
          await service.updateFiles((p) => {
            safe(() => {
              setProgress(p.fileProgress ?? 0);
              setStatusText(p.status || '');
            });
          });
          // Sucesso
          safe(() => {
            activeServiceRef.current = null;
            setProgress(100);
            setStatusText('Game updated and ready to launch.');
            setPhase(PHASE.READY);
          });
          return true;
        } catch (err) {
          lastError = err;
          activeServiceRef.current = null;
          // Se foi cancelamento intencional, para imediatamente
          if (/cancel/i.test(String(err?.message || ''))) {
            safe(() => { setPhase(PHASE.IDLE); setProgress(0); setStatusText('Update cancelled.'); });
            return false;
          }
        }
      }

      const msg = lastError?.message || 'Could not connect to the update server.';
      safe(() => { setPhase(PHASE.ERROR); setStatusText(msg); });
      return false;

    } catch (unexpectedErr) {
      // Garante que qualquer erro inesperado nunca deixa a UI travada
      safe(() => {
        setPhase(PHASE.ERROR);
        setStatusText('Unexpected error: ' + (unexpectedErr?.message || String(unexpectedErr)));
      });
      if (openSettingsOnInvalid) safe(() => setSettingsOpen(true));
      return false;
    }
  }, [autoUpdate]);

  // ─────────────────────────────────────────────
  // Bootstrap: roda ao abrir o launcher
  // ─────────────────────────────────────────────
  useEffect(() => {
    const bootstrap = async () => {
      try {
        const saved = localStorage.getItem('launcher_game_path') || '';
        if (saved) {
          const ok = await runSync(saved, { openSettingsOnInvalid: true });
          if (ok) { safe(() => setGamePath(saved)); return; }
        }

        const detected = await window.electronAPI.game.detectPath();
        if (detected?.valid && detected?.path) {
          safe(() => setGamePath(detected.path));
          localStorage.setItem('launcher_game_path', detected.path);
          await runSync(detected.path);
        } else {
          safe(() => { setPhase(PHASE.IDLE); setStatusText('Game folder not detected. Please configure it in Settings.'); setSettingsOpen(true); });
        }
      } catch (err) {
        safe(() => { setPhase(PHASE.IDLE); setStatusText(err?.message || 'Initialization error.'); setSettingsOpen(true); });
      }
    };
    bootstrap();
  }, [runSync]);

  // ─────────────────────────────────────────────
  // Handlers
  // ─────────────────────────────────────────────
  const handlePlay = async () => {
    if (phase !== PHASE.READY) return;
    try {
      const result = await window.electronAPI.game.launch(gamePath);
      if (!result?.success) {
        safe(() => { setPhase(PHASE.ERROR); setStatusText(result?.error || 'Failed to start the game.'); });
        return;
      }
      safe(() => setStatusText('Game started!'));
      if (minimizeOnStart) await window.electronAPI.window.minimize();
    } catch (err) {
      safe(() => { setPhase(PHASE.ERROR); setStatusText(err?.message || 'Error starting the game.'); });
    }
  };

  const handleCancel = () => {
    if (activeServiceRef.current) activeServiceRef.current.cancel();
    activeServiceRef.current = null;
    safe(() => { setPhase(PHASE.IDLE); setProgress(0); setStatusText('Update cancelled.'); });
  };

  const handleExit = () => window.electronAPI.window.close();

  const handleGamePathChange = (value) => {
    setGamePath(value);
    localStorage.setItem('launcher_game_path', value || '');
  };

  const handleSettingsClose = async () => {
    safe(() => setSettingsOpen(false));
    if (gamePath) await runSync(gamePath, { openSettingsOnInvalid: true });
  };

  return (
    <div className="relative h-full w-full overflow-hidden select-none drag-region [-webkit-user-select:none] [user-select:none]">
      <VideoBackground />
      <div className="absolute inset-0 z-10 flex flex-col pointer-events-none isolate [transform:translateZ(0)] [&>*]:pointer-events-auto [&>*]:drag-region">
        <NavBar onOpenSettings={() => setSettingsOpen(true)} />

        <main className="relative z-[2] flex flex-1 min-h-0 flex-col items-center justify-center gap-7">
          <div className="flex min-h-10 items-center justify-center text-xs text-cream/90 no-drag px-6 text-center">
            {statusText || 'Waiting...'}
          </div>
        </main>

        <section className="flex-shrink-0 w-full h-[52px] flex items-center justify-center px-5 border-t border-[rgba(252,183,85,0.25)] bg-[rgba(10,10,12,0.7)] no-drag">
          <ActionBar
            phase={phase}
            progress={progress}
            onCancel={handleCancel}
            onExit={handleExit}
            onPlay={handlePlay}
          />
        </section>
      </div>

      <SettingsModal
        open={settingsOpen}
        onClose={handleSettingsClose}
        gamePath={gamePath}
        onGamePathChange={handleGamePathChange}
        autoUpdate={autoUpdate}
        onAutoUpdateChange={setAutoUpdate}
        minimizeOnStart={minimizeOnStart}
        onMinimizeOnStartChange={setMinimizeOnStart}
      />
    </div>
  );
}

export default App;
