function Downloads() {
  return (
    <section id="downloads" className="relative h-screen bg-dark text-white flex items-center">
      {/* Setas de navegação - alinhadas com os botões da Hero */}
      <div className="absolute right-8 z-10 flex flex-col gap-4" style={{ top: '50%', transform: 'translateY(-50%)' }}>
        <a
          href="#inicio"
          className="flex items-center justify-center w-12 h-12 bg-dark-2 border-2 border-gold/50 rounded-full hover:bg-gold hover:border-gold transition-all"
          aria-label="Voltar para o início"
        >
          <svg
            className="w-6 h-6 text-gold"
            fill="none"
            stroke="currentColor"
            viewBox="0 0 24 24"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth={2}
              d="M5 15l7-7 7 7"
            />
          </svg>
        </a>
        
        <a
          href="#comunidade"
          className="flex items-center justify-center w-12 h-12 bg-dark-2 border-2 border-gold/50 rounded-full hover:bg-gold hover:border-gold transition-all"
          aria-label="Ir para comunidade"
        >
          <svg
            className="w-6 h-6 text-gold"
            fill="none"
            stroke="currentColor"
            viewBox="0 0 24 24"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth={2}
              d="M19 9l-7 7-7-7"
            />
          </svg>
        </a>
      </div>
      
      <div className="container mx-auto px-4 w-full">
        <div className="flex flex-col md:flex-row items-center justify-center gap-8 md:gap-16 h-full">
          {/* Imagem do dwarf - à esquerda */}
          <div className="flex-shrink-0 flex items-center justify-center md:w-1/2">
            <img
              src="/dwarfzdog1.png"
              alt="Dwarf"
              className="w-auto h-[800px] object-contain"
            />
          </div>
          
          {/* Conteúdo - à direita */}
          <div className="flex-1 flex flex-col items-center justify-center md:w-1/2">
            {/* Título */}
            <h2 className="text-4xl md:text-6xl font-bold text-center mb-8 md:mb-12 text-white">
              Install Aegis
            </h2>
            
            {/* Botões de download */}
            <div className="flex flex-col md:flex-row gap-6 w-full max-w-2xl">
            <a
              href="#"
              className="flex-1 bg-dark-2 border-2 border-white/30 rounded-lg p-6 hover:border-white hover:bg-dark-3 transition-all text-center group"
            >
              <div className="flex flex-col items-center gap-4">
                <svg
                  className="w-12 h-12 text-white group-hover:text-white transition-colors"
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M12 10v6m0 0l-3-3m3 3l3-3m2 8H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z"
                  />
                </svg>
                <div>
                  <h3 className="text-xl font-bold mb-2 text-white group-hover:text-white transition-colors">
                    Windows
                  </h3>
                  <p className="text-sm text-white/70">
                    Download para Windows
                  </p>
                </div>
              </div>
            </a>
            
            <a
              href="#"
              className="flex-1 bg-dark-2 border-2 border-white/30 rounded-lg p-6 hover:border-white hover:bg-dark-3 transition-all text-center group"
            >
              <div className="flex flex-col items-center gap-4">
                <svg
                  className="w-12 h-12 text-white group-hover:text-white transition-colors"
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M12 10v6m0 0l-3-3m3 3l3-3m2 8H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z"
                  />
                </svg>
                <div>
                  <h3 className="text-xl font-bold mb-2 text-white group-hover:text-white transition-colors">
                    Launcher
                  </h3>
                  <p className="text-sm text-white/70">
                    Download do Launcher
                  </p>
                </div>
              </div>
            </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}

export default Downloads
