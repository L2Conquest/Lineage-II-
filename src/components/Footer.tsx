interface FooterProps {
  onNavigate?: (href: string) => void
}

const Footer = ({ onNavigate }: FooterProps) => {
  const currentYear = new Date().getFullYear()

  const pageLinks = [
    { label: 'Início', href: '#inicio' },
    { label: 'informacoes', href: '#informacoes' },
    { label: 'Ranking', href: '#top-server' },
    { label: 'Downloads', href: '#downloads' },
    { label: 'Account', href: '#account' },
    { label: 'Regras', href: '#regras' },
  ]

  const handleLinkClick = (e: React.MouseEvent<HTMLAnchorElement>, href: string) => {
    e.preventDefault()
    window.location.hash = href
    if (onNavigate) onNavigate(href)
    else {
      const el = document.querySelector(href)
      if (el) el.scrollIntoView({ behavior: 'smooth' })
    }
  }

  return (
    <footer
      className="relative text-white/80 py-8 mt-auto"
      style={{
        background: 'linear-gradient(to bottom, transparent, #0A0A0A 40%)',
      }}
    >

      {/* Separador dourado no topo */}
      <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-[#C8A84B]/60 to-transparent" />

      <div className="relative z-10 max-w-5xl mx-auto px-4">
        {/* Links das páginas */}
        <nav className="flex flex-wrap items-center justify-center gap-x-6 gap-y-2 mb-6">
          {pageLinks.map(({ label, href }) => (
            <a
              key={href}
              href={href}
              onClick={(e) => handleLinkClick(e, href)}
              className="font-cinzel text-sm font-medium text-white/70 hover:text-[#C8A84B] transition-colors duration-200 uppercase tracking-wider"
            >
              {label}
            </a>
          ))}
        </nav>

        {/* Separador */}
        <div className="border-t border-white/10 pt-4 flex flex-col items-center gap-1 text-xs text-white/40">
          <p className="font-cinzel tracking-widest">© {currentYear} L2 Eregion. Todos os direitos reservados.</p>
        </div>
      </div>
    </footer>
  )
}

export default Footer
