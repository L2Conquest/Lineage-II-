function Comunidade() {
  return (
    <section id="comunidade" className="relative min-h-screen bg-dark text-white py-20">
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
          href="#informacoes"
          className="flex items-center justify-center w-12 h-12 bg-dark-2 border-2 border-gold/50 rounded-full hover:bg-gold hover:border-gold transition-all"
          aria-label="Ir para informações do servidor"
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
      
      <div className="container mx-auto px-4">
        <h2 className="text-4xl md:text-5xl font-bold text-center mb-12 text-gold">
          Comunidade
        </h2>
        
        <div className="max-w-4xl mx-auto">
          <p className="text-xl text-center mb-12 text-gold-light">
            Junte-se à nossa comunidade e fique por dentro de todas as novidades, eventos e atualizações do servidor.
          </p>
          
          {/* Redes Sociais */}
          <div className="flex justify-center items-center gap-8 flex-wrap">
            {/* Instagram */}
            <a
              href="#"
              className="flex flex-col items-center gap-2 p-6 bg-dark-2 border-2 border-gold/30 rounded-lg hover:border-gold hover:bg-dark-3 transition-all group"
              aria-label="Instagram"
            >
              <svg
                className="w-12 h-12 text-gold-light group-hover:text-gold transition-colors"
                fill="currentColor"
                viewBox="0 0 24 24"
              >
                <path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zm0-2.163c-3.259 0-3.667.014-4.947.072-4.358.2-6.78 2.618-6.98 6.98-.059 1.281-.073 1.689-.073 4.948 0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98 1.281.058 1.689.072 4.948.072 3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98-1.281-.059-1.69-.073-4.949-.073zm0 5.838c-3.403 0-6.162 2.759-6.162 6.162s2.759 6.163 6.162 6.163 6.162-2.759 6.162-6.163c0-3.403-2.759-6.162-6.162-6.162zm0 10.162c-2.209 0-4-1.79-4-4 0-2.209 1.791-4 4-4s4 1.791 4 4c0 2.21-1.791 4-4 4zm6.406-11.845c-.796 0-1.441.645-1.441 1.44s.645 1.44 1.441 1.44c.795 0 1.439-.645 1.439-1.44s-.644-1.44-1.439-1.44z" />
              </svg>
              <span className="text-sm group-hover:text-gold transition-colors">Instagram</span>
            </a>

            {/* Facebook */}
            <a
              href="#"
              className="flex flex-col items-center gap-2 p-6 bg-dark-2 border-2 border-gold/30 rounded-lg hover:border-gold hover:bg-dark-3 transition-all group"
              aria-label="Facebook"
            >
              <svg
                className="w-12 h-12 text-gold-light group-hover:text-gold transition-colors"
                fill="currentColor"
                viewBox="0 0 24 24"
              >
                <path d="M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.47h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.47h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z" />
              </svg>
              <span className="text-sm group-hover:text-gold transition-colors">Facebook</span>
            </a>

            {/* Discord */}
            <a
              href="#"
              className="flex flex-col items-center gap-2 p-6 bg-dark-2 border-2 border-gold/30 rounded-lg hover:border-gold hover:bg-dark-3 transition-all group"
              aria-label="Discord"
            >
              <svg
                className="w-12 h-12 text-gold-light group-hover:text-gold transition-colors"
                fill="currentColor"
                viewBox="0 0 24 24"
              >
                <path d="M20.317 4.37a19.791 19.791 0 0 0-4.885-1.515.074.074 0 0 0-.079.037c-.21.375-.444.864-.608 1.25a18.27 18.27 0 0 0-5.487 0 12.64 12.64 0 0 0-.617-1.25.077.077 0 0 0-.079-.037A19.736 19.736 0 0 0 3.677 4.37a.07.07 0 0 0-.032.027C.533 9.046-.32 13.58.099 18.057a.082.082 0 0 0 .031.057 19.9 19.9 0 0 0 5.993 3.03.078.078 0 0 0 .084-.028c.462-.63.874-1.295 1.226-1.994a.076.076 0 0 0-.041-.106 13.107 13.107 0 0 1-1.872-.892.077.077 0 0 1-.008-.128 10.2 10.2 0 0 0 .372-.292.074.074 0 0 1 .077-.01c3.928 1.793 8.18 1.793 12.062 0a.074.074 0 0 1 .078.01c.12.098.246.198.373.292a.077.077 0 0 1-.006.127 12.299 12.299 0 0 1-1.873.892.077.077 0 0 0-.041.107c.36.698.772 1.362 1.225 1.993a.076.076 0 0 0 .084.028 19.839 19.839 0 0 0 6.002-3.03.077.077 0 0 0 .032-.054c.5-5.177-.838-9.674-3.549-13.66a.061.061 0 0 0-.031-.03zM8.02 15.33c-1.183 0-2.157-1.085-2.157-2.419 0-1.333.956-2.419 2.157-2.419 1.21 0 2.176 1.096 2.157 2.42 0 1.333-.956 2.418-2.157 2.418zm7.975 0c-1.183 0-2.157-1.085-2.157-2.419 0-1.333.955-2.419 2.157-2.419 1.21 0 2.176 1.096 2.157 2.42 0 1.333-.946 2.418-2.157 2.418z" />
              </svg>
              <span className="text-sm group-hover:text-gold transition-colors">Discord</span>
            </a>

            {/* TikTok */}
            <a
              href="#"
              className="flex flex-col items-center gap-2 p-6 bg-dark-2 border-2 border-gold/30 rounded-lg hover:border-gold hover:bg-dark-3 transition-all group"
              aria-label="TikTok"
            >
              <svg
                className="w-12 h-12 text-gold-light group-hover:text-gold transition-colors"
                fill="currentColor"
                viewBox="0 0 24 24"
              >
                <path d="M19.59 6.69a4.83 4.83 0 0 1-3.77-4.25V2h-3.45v13.67a2.89 2.89 0 0 1-5.2 1.74 2.89 2.89 0 0 1 2.31-4.64 2.93 2.93 0 0 1 .88.13V9.4a6.84 6.84 0 0 0-1-.05A6.33 6.33 0 0 0 5 20.1a6.34 6.34 0 0 0 10.86-4.43v-7a8.16 8.16 0 0 0 4.77 1.52v-3.4a4.85 4.85 0 0 1-.04-.5z" />
              </svg>
              <span className="text-sm group-hover:text-gold transition-colors">TikTok</span>
            </a>
          </div>
          
          {/* Informações adicionais */}
          <div className="mt-16 grid md:grid-cols-2 gap-8">
            <div className="bg-dark-2 border-2 border-gold/30 p-6 rounded-lg hover:border-gold transition-all">
              <h3 className="text-2xl font-bold mb-4 text-gold">Eventos Semanais</h3>
              <p className="text-gold-light">
                Participe dos nossos eventos semanais e ganhe recompensas exclusivas. Confira nosso calendário de eventos nas redes sociais.
              </p>
            </div>
            
            <div className="bg-dark-2 border-2 border-gold/30 p-6 rounded-lg hover:border-gold transition-all">
              <h3 className="text-2xl font-bold mb-4 text-gold">Suporte ao Jogador</h3>
              <p className="text-gold-light">
                Nossa equipe está sempre disponível para ajudar. Entre em contato através do Discord para suporte rápido e eficiente.
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}

export default Comunidade
