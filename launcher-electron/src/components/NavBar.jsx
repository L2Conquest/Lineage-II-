import React from 'react';
import WindowControls from './WindowControls';
import SettingsButton from './SettingsButton';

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

const NAV_ITEMS = [
  { label: 'News', href: 'https://discord.com/channels/1469853233752178794/1469856500368543898' },
  { label: 'Site', href: 'https://l2aegis.org' },
  { label: 'Discord', href: 'https://discord.gg/bQc8wJ55WK' },
];

function NavBar({ onOpenSettings }) {
  const ipc = getIpc();

  const handleNavClick = (e, href) => {
    if (href.startsWith('http://') || href.startsWith('https://')) {
      e.preventDefault();
      if (ipc) ipc.send('open-external', href);
    }
  };

  return (
    <header className="relative z-[2] w-full h-12 flex items-stretch justify-between border-b border-[rgba(252,183,85,0.3)] bg-[rgba(10,10,12,0.75)]">
      <div className="flex-1 min-w-0" aria-hidden />
      <nav className="flex items-center justify-center gap-12 shrink-0 px-6">
        {NAV_ITEMS.map(({ label, href }) => (
          <a
            key={label}
            href={href}
            onClick={(e) => handleNavClick(e, href)}
            className="group relative bg-transparent py-2 px-3 text-xs font-cinzel uppercase tracking-[0.22em] text-cream no-drag cursor-pointer no-underline after:content-[''] after:absolute after:left-3 after:right-3 after:bottom-1 after:h-0.5 after:bg-nav-underline after:max-w-0 after:mx-auto after:transition-[max-width] after:duration-150 after:ease-out hover:after:max-w-[calc(100%-24px)] focus-visible:after:max-w-[calc(100%-24px)]"
          >
            {label.toUpperCase()}
          </a>
        ))}
      </nav>
      <div className="flex-1 flex justify-end items-center min-w-0 gap-0">
        {onOpenSettings && (
          <SettingsButton onClick={onOpenSettings} className="w-10 h-12 rounded-none" />
        )}
        <WindowControls />
      </div>
    </header>
  );
}

export default NavBar;
