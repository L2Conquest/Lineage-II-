function Hero() {
  return (
    <section 
      id="inicio" 
      className="relative -mt-20 min-h-[calc(100vh+5rem)] h-[calc(100vh+5rem)] flex items-center bg-[#1A1A1A] overflow-hidden flex-shrink-0"
    >
      {/* Vídeo de fundo */}
      <video
        className="absolute inset-0 w-full h-full object-cover z-0"
        autoPlay
        muted
        loop
        playsInline
        aria-hidden
      >
        <source src="/img/elfavideo.mp4" type="video/mp4" />
      </video>
      {/* Overlay escuro para melhorar legibilidade do texto */}
      <div className="absolute inset-0 z-0 bg-black/30"></div>
      
      {/* Textos sobrepostos */}
      <div className="relative z-10 text-white px-4 sm:px-6 w-full flex items-center justify-between">
        <div className="max-w-full">
          <h1 className="text-4xl sm:text-5xl md:text-5xl lg:text-7xl font-bold mb-4 tracking-wide text-white break-words">
            THE SHIELD
            <br />
            OF ADEN
          </h1>
        </div>
      </div>
    </section>
  )
}

export default Hero
