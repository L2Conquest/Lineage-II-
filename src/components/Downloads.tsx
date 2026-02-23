function Downloads() {
  return (
    <section id="downloads" className="relative min-h-screen min-h-[100dvh] py-12 md:py-0 md:h-screen bg-[#1A1A1A] text-white flex items-center flex-shrink-0 overflow-hidden">
      {/* Background - sem sombreamento */}
      <div
        className="absolute inset-0 bg-cover bg-center bg-no-repeat"
        style={{ backgroundImage: 'url(/img/bgdwarf.png)' }}
        aria-hidden
      />
      <div className="container relative z-10 mx-auto px-4 sm:px-6 w-full h-full">
        <div className="flex flex-col items-center justify-center h-full min-h-0">

          {/* Conteúdo centralizado - deslocado à direita apenas em telas grandes */}
          <div className="flex flex-col items-center w-full max-w-2xl ml-0 lg:ml-[400px]">
            {/* Título */}
            <h2 className="text-3xl sm:text-4xl md:text-6xl font-bold text-center w-full mb-6 sm:mb-8 md:mb-12 text-white">
              Install Aegis
            </h2>
            
            {/* Botões de download */}
            <div className="flex flex-col sm:flex-row gap-4 sm:gap-6 w-full sm:w-auto justify-center">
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
