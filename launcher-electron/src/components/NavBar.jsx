import React from 'react';

const NAV_ITEMS = [
  { label: 'News', href: '#' },
  { label: 'Site', href: '#' },
  { label: 'Discord', href: '#' },
];

function NavBar() {
  return (
    <header className="launcher-header">
      <nav className="launcher-nav">
        {NAV_ITEMS.map(({ label, href }, index) => (
          <React.Fragment key={label}>
            <a
              href={href}
              className="nav-item"
              target={href.startsWith('http') ? '_blank' : undefined}
              rel={href.startsWith('http') ? 'noreferrer' : undefined}
            >
              {label.toUpperCase()}
            </a>
            {index < NAV_ITEMS.length - 1 && (
              <span className="nav-pipe" aria-hidden>|</span>
            )}
          </React.Fragment>
        ))}
      </nav>
    </header>
  );
}

export default NavBar;
