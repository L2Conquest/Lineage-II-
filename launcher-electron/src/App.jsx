import React from 'react';

function App() {
  return (
    <div className="app-root">
      <video className="background-video" autoPlay muted playsInline>
        <source src="img/elfavideo.mp4" type="video/mp4" />
        Your browser does not support the video tag.
      </video>
      <div className="background-overlay" />

      <header className="launcher-header">
        <nav className="launcher-nav">
          <button type="button" className="nav-item">
            NEWS
          </button>
          <button type="button" className="nav-item">
            SITE
          </button>
          <button type="button" className="nav-item">
            DISCORD
          </button>
        </nav>
      </header>

      <main className="launcher-main">
        <div className="logo-area">
          <div className="logo-mark">
            <span className="logo-line" />
            <span className="logo-text">AEGIS</span>
            <span className="logo-line" />
          </div>
        </div>

        <button type="button" className="play-button">
          PLAY
        </button>
      </main>

      <footer className="launcher-footer">
        <div className="social-links">
          <a
            href="https://www.instagram.com"
            target="_blank"
            rel="noreferrer"
            className="social-link"
          >
            Instagram
          </a>
          <span className="social-separator">/</span>
          <a
            href="https://www.tiktok.com"
            target="_blank"
            rel="noreferrer"
            className="social-link"
          >
            TikTok
          </a>
        </div>
      </footer>
    </div>
  );
}

export default App;

