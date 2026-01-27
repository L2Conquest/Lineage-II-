function Hero() {
  return (
    <section id="inicio" className="relative h-[calc(100vh-5rem)] flex items-center bg-dark overflow-hidden">
      {/* Logo à esquerda */}
      <div className="absolute left-0 top-0 bottom-0 flex items-center">
        <img
          src="/dwarf.png"
          alt="L2 Aegis Logo"
          className="h-full w-auto object-contain"
        />
      </div>
      
      {/* Textos sobrepostos colados na logo */}
      <div className="relative z-10 text-white px-4 w-full flex items-center justify-between" style={{ marginLeft: '500px' }}>
        <div>
          <h2 className="text-2xl md:text-3xl font-semibold mb-6 text-gold">
            Lineage 2 Aegis 48x
          </h2>
          
          <h1 className="text-5xl md:text-7xl lg:text-8xl font-bold mb-4 tracking-wide bg-gradient-to-r from-gold via-gold-light to-gold bg-clip-text text-transparent">
            FARM, CRAFT
            <br />
            and PVP
          </h1>
          
          <p className="text-sm md:text-base uppercase tracking-wider text-gold-light font-semibold">
            LIVE!
          </p>
        </div>
        
        {/* Links de navegação à direita */}
        <div className="flex flex-col gap-4 text-lg mr-8">
          <a href="#inicio" className="text-gold-light border-l-2 border-gold pl-3 hover:text-gold hover:border-gold-light transition-all">
            Inicio
          </a>
          <a href="#comunidade" className="text-gold-light border-l-2 border-gold pl-3 hover:text-gold hover:border-gold-light transition-all">
            Comunidade
          </a>
          <a href="#informacoes" className="text-gold-light border-l-2 border-gold pl-3 hover:text-gold hover:border-gold-light transition-all">
            Informações do servidor
          </a>
        </div>
      </div>
    </section>
  )
}

export default Hero
