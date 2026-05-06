import { useState, useEffect } from 'react'

function useCountdown(targetDate: Date) {
  const [timeLeft, setTimeLeft] = useState({ days: 0, hours: 0, minutes: 0, seconds: 0, expired: false })

  useEffect(() => {
    const update = () => {
      const now = new Date().getTime()
      const diff = targetDate.getTime() - now
      if (diff <= 0) {
        setTimeLeft({ days: 0, hours: 0, minutes: 0, seconds: 0, expired: true })
        return
      }
      setTimeLeft({
        days: Math.floor(diff / (1000 * 60 * 60 * 24)),
        hours: Math.floor((diff % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60)),
        minutes: Math.floor((diff % (1000 * 60 * 60)) / (1000 * 60)),
        seconds: Math.floor((diff % (1000 * 60)) / 1000),
        expired: false,
      })
    }
    update()
    const interval = setInterval(update, 1000)
    return () => clearInterval(interval)
  }, [targetDate])

  return timeLeft
}

function Hero() {
  // 03/07/2026 às 20:00 BRT (UTC-3) = 23:00 UTC
  const openingDate = new Date('2026-07-03T23:00:00Z')
  const countdown = useCountdown(openingDate)

  return (
    <section
      id="inicio"
      className="relative -mt-20 min-h-[calc(100vh+5rem)] h-[calc(100vh+5rem)] flex items-center bg-[#1A1A1A] overflow-hidden flex-shrink-0"
    >
      {/* Imagem de fundo */}
      <img
        src="/img/Home.png"
        alt="Background"
        className="absolute inset-0 w-full h-full object-cover z-0" style={{ objectPosition: 'center 0%' }}
        aria-hidden
      />
      {/* Overlay escuro para melhorar legibilidade do texto */}
      <div className="absolute inset-0 z-0 bg-black/00"></div>

      {/* Textos sobrepostos */}
      <div className="relative z-10 text-white px-4 sm:px-6 w-full flex flex-col sm:flex-row items-center justify-between gap-8">
        <div className="max-w-full scale-[0.80] origin-top-left mt-[420px]">
          <h1 className="text-4xl sm:text-5xl md:text-5xl lg:text-7xl font-bold mb-4 tracking-wide text-white break-words">
            
            <br />
            
          </h1>
        </div>

        {/* Countdown */}
        <div className="mt-[200px] sm:mt-[390px] flex-shrink-0 mr-8">
          {!countdown.expired ? (
            <div className="bg-black/0 rounded-xl px-8 py-6 flex flex-col items-center gap-4 backdrop-blur-sm">
              <p className="font-cinzel text-[#FFFFFF] font-bold uppercase tracking-widest text-sm">Abertura Oficial</p>
              <p className="text-white/60 text-xs">03 de Julho de 2026 — 20:00 BRT</p>
              <div className="flex items-center gap-3">
                {[
                  { label: 'Dias', value: countdown.days },
                  { label: 'Horas', value: countdown.hours },
                  { label: 'Min', value: countdown.minutes },
                  { label: 'Seg', value: countdown.seconds },
                ].map(({ label, value }, i) => (
                  <div key={label} className="flex items-center gap-3">
                    <div className="flex flex-col items-center bg-white/5 border border-white/10 rounded-lg px-4 py-3 min-w-[60px]">
                      <span className="font-mono font-bold text-white text-5xl leading-none">
                        {String(value).padStart(2, '0')}
                      </span>
                      <span className="text-[10px] text-white/40 uppercase tracking-wider mt-1">{label}</span>
                    </div>
                    {i < 3 && <span className="text-white/30 text-2xl font-bold mb-3">:</span>}
                  </div>
                ))}
              </div>
            </div>
          ) : (
            <div className="bg-black/0 border border-green-500/30 rounded-xl px-8 py-6 flex flex-col items-center gap-3 backdrop-blur-sm">
              <span className="w-3 h-3 rounded-full bg-green-400 animate-pulse"></span>
              <p className="font-cinzel text-green-400 font-bold uppercase tracking-widest text-sm">Servidor Online</p>
              <p className="text-white/50 text-xs">Bem-vindo a Eregion!</p>
            </div>
          )}
        </div>
      </div>
    </section>
  )
}

export default Hero
