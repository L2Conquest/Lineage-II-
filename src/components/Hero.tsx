function Hero() {
  return (
    <section 
      id="inicio" 
      className="relative -mt-20 h-screen flex items-center bg-dark overflow-hidden snap-start"
      style={{
        backgroundImage: 'url(/elfa3.png)',
        backgroundSize: 'cover',
        backgroundPosition: 'center',
        backgroundRepeat: 'no-repeat'
      }}
    >
      {/* Overlay escuro para melhorar legibilidade do texto */}
      <div className="absolute inset-0 z-0"></div>
      
      {/* Textos sobrepostos */}
      <div className="relative z-10 text-white px-4 w-full flex items-center justify-between">
        <div>
         
          <h1 className="text-5xl md:text-5xl lg:text-7xl font-bold mb-4 tracking-wide text-white">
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
