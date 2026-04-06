import { useEffect, useState } from 'react'

const LAUNCH_DATE = new Date('2026-04-10T00:00:00')

function Hero() {
  const [timeLeft, setTimeLeft] = useState({ days: 0, hours: 0, minutes: 0, seconds: 0 })
  const [mounted, setMounted] = useState(false)

  useEffect(() => {
    setMounted(true)
    const tick = () => {
      const now = new Date()
      const diff = LAUNCH_DATE.getTime() - now.getTime()
      if (diff <= 0) {
        setTimeLeft({ days: 0, hours: 0, minutes: 0, seconds: 0 })
        return
      }
      setTimeLeft({
        days: Math.floor(diff / (1000 * 60 * 60 * 24)),
        hours: Math.floor((diff % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60)),
        minutes: Math.floor((diff % (1000 * 60 * 60)) / (1000 * 60)),
        seconds: Math.floor((diff % (1000 * 60)) / 1000),
      })
    }
    tick()
    const id = setInterval(tick, 1000)
    return () => clearInterval(id)
  }, [])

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
      <div className="relative z-10 text-white px-4 sm:px-6 w-full flex flex-col sm:flex-row items-center justify-between gap-8">
        <div className="max-w-full">
          <div className="flex flex-wrap gap-2 sm:gap-3 mb-4">
            <span className="text-amber-400 font-semibold text-sm sm:text-base uppercase tracking-wider">
              No Wipe
            </span>
            <span className="text-amber-400 font-semibold text-sm sm:text-base uppercase tracking-wider">
              Mode Season
            </span>
          </div>
          <h1 className="text-4xl sm:text-5xl md:text-5xl lg:text-7xl font-bold mb-4 tracking-wide text-white break-words">
            THE SHIELD
            <br />
            OF ADEN
          </h1>
        </div>

        {/* Contador regressivo de lançamento */}
        <div className="flex flex-col items-center gap-3 shrink-0 mr-[200px]">
          <span className="text-sm sm:text-base font-medium uppercase tracking-widest text-amber-400/90">
            Launch
          </span>
          <div className="flex gap-2 sm:gap-3">
            {mounted && (
              <>
                <div className="flex flex-col items-center min-w-[3rem] sm:min-w-[4rem] py-2 px-2 rounded-lg bg-black/50 border border-amber-500/40">
                  <span className="text-xl sm:text-2xl font-bold tabular-nums text-white">{String(timeLeft.days).padStart(2, '0')}</span>
                  <span className="text-[10px] sm:text-xs text-amber-400/80 uppercase">days</span>
                </div>
                <div className="flex flex-col items-center min-w-[3rem] sm:min-w-[4rem] py-2 px-2 rounded-lg bg-black/50 border border-amber-500/40">
                  <span className="text-xl sm:text-2xl font-bold tabular-nums text-white">{String(timeLeft.hours).padStart(2, '0')}</span>
                  <span className="text-[10px] sm:text-xs text-amber-400/80 uppercase">hours</span>
                </div>
                <div className="flex flex-col items-center min-w-[3rem] sm:min-w-[4rem] py-2 px-2 rounded-lg bg-black/50 border border-amber-500/40">
                  <span className="text-xl sm:text-2xl font-bold tabular-nums text-white">{String(timeLeft.minutes).padStart(2, '0')}</span>
                  <span className="text-[10px] sm:text-xs text-amber-400/80 uppercase">min</span>
                </div>
                <div className="flex flex-col items-center min-w-[3rem] sm:min-w-[4rem] py-2 px-2 rounded-lg bg-black/50 border border-amber-500/40">
                  <span className="text-xl sm:text-2xl font-bold tabular-nums text-white">{String(timeLeft.seconds).padStart(2, '0')}</span>
                  <span className="text-[10px] sm:text-xs text-amber-400/80 uppercase">sec</span>
                </div>
              </>
            )}
          </div>
          <span className="text-xs text-white/70">April 10, 2026</span>
          <div className="mt-1 rounded-lg border border-amber-500/40 bg-black/50 px-3 py-2 text-center">
            <span className="block text-[10px] sm:text-xs uppercase tracking-widest text-amber-400/90">Open Beta</span>
            <span className="block text-xs sm:text-sm text-white/85">Apr 07, 2026 - 20:00 to Apr 09, 2026 - 20:00</span>
          </div>
        </div>
      </div>
    </section>
  )
}

export default Hero
