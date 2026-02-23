import React, { useState } from 'react';
import { VideoBackground, NavBar, ActionBar, SocialIcons, SettingsModal } from './components';

function App() {
  const [updaterProgress, setUpdaterProgress] = useState(0);
  const [isUpdating, setIsUpdating] = useState(false);
  const [settingsOpen, setSettingsOpen] = useState(false);
  const [gamePath, setGamePath] = useState('');
  const [autoUpdate, setAutoUpdate] = useState(true);
  const [minimizeOnStart, setMinimizeOnStart] = useState(true);

  const handlePlay = () => {
    // TODO: iniciar jogo / updater (usar gamePath, minimizeOnStart)
  };

  const handleCancel = () => {
    setIsUpdating(false);
    setUpdaterProgress(0);
  };

  return (
    <div className="relative h-full w-full overflow-hidden select-none drag-region [-webkit-user-select:none] [user-select:none]">
      <VideoBackground />
      <div className="absolute inset-0 z-10 flex flex-col pointer-events-none isolate [transform:translateZ(0)] [&>*]:pointer-events-auto [&>*]:drag-region">
        <NavBar onOpenSettings={() => setSettingsOpen(true)} />
        <main className="relative z-[2] flex flex-1 min-h-0 flex-col items-center justify-center gap-7">
          <div className="flex min-h-10 items-center justify-center" />
        </main>
        <section className="flex-shrink-0 w-full h-[52px] flex items-center gap-6 px-5 border-t border-[rgba(252,183,85,0.25)] bg-[rgba(10,10,12,0.7)] no-drag">
          <div className="flex items-center gap-3 shrink-0">
            <p className="text-[10px] font-cinzel uppercase tracking-widest text-cream/90 whitespace-nowrap">
              Acesse nossas redes sociais.
            </p>
            <SocialIcons />
          </div>
          <div className="flex-1 flex justify-center min-w-0">
            <ActionBar
            onCancel={handleCancel}
            onPlay={handlePlay}
            progress={updaterProgress}
            isUpdating={isUpdating}
            />
          </div>
        </section>
        <footer className="relative z-[2] h-11 flex items-center justify-center gap-4 px-4 pb-2 border-t border-[rgba(252,183,85,0.2)] bg-[rgba(10,10,12,0.5)] no-drag" />
      </div>

      <SettingsModal
        open={settingsOpen}
        onClose={() => setSettingsOpen(false)}
        gamePath={gamePath}
        onGamePathChange={setGamePath}
        autoUpdate={autoUpdate}
        onAutoUpdateChange={setAutoUpdate}
        minimizeOnStart={minimizeOnStart}
        onMinimizeOnStartChange={setMinimizeOnStart}
      />
    </div>
  );
}

export default App;
