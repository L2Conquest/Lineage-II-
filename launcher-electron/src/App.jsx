import React from 'react';
import { VideoBackground, NavBar, PlayButton, SocialIcons } from './components';

function App() {
  const handlePlay = () => {
    // TODO: iniciar jogo / launcher
  };

  return (
    <div className="app-root">
      <VideoBackground />
      <div className="launcher-content">
        <NavBar />
        <main className="launcher-main">
          <div className="logo-area">
            <div className="logo-mark">
              <span className="logo-line" />
              <span className="logo-text">AEGIS</span>
              <span className="logo-line" />
            </div>
          </div>
          <PlayButton onClick={handlePlay} />
        </main>
        <footer className="launcher-footer">
          <SocialIcons />
        </footer>
      </div>
    </div>
  );
}

export default App;
