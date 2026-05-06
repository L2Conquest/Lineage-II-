import { useState } from 'react'

function Downloads() {
  const [isHowToPlayOpen, setIsHowToPlayOpen] = useState(false)
  const fullGameDownloadUrl = 'https://downloads.l2Eregion.org/fullgame/L2Eregion.zip'
  const launcherDownloadUrl = 'https://downloads.l2Eregion.org/launcher/LauncherEregion.exe'

  const DownloadIcon = ({ className = '' }: { className?: string }) => (
    <svg className={className} fill="none" stroke="currentColor" viewBox="0 0 24 24">
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 10v6m0 0l-3-3m3 3l3-3m2 8H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
    </svg>
  )

  return (
    <section
      id="downloads"
      className="relative min-h-screen min-h-[100dvh] py-16 md:py-0 md:h-screen bg-[#1A1A1A] text-white flex items-center flex-shrink-0 overflow-hidden font-cinzel"
    >
      {/* Background */}
      <div
        className="absolute inset-0 bg-cover bg-center bg-no-repeat"
        style={{ backgroundImage: 'url(/img/bgdwarf.png)' }}
        aria-hidden
      />
      <div className="absolute inset-0 bg-black/40 z-0" aria-hidden />
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,rgba(255,255,255,0.08)_0%,rgba(0,0,0,0.22)_48%,rgba(0,0,0,0.58)_100%)] z-0" aria-hidden />

      <div className="container relative z-10 mx-auto px-4 sm:px-6 w-full h-full">
        <div className="flex flex-col items-center justify-center h-full min-h-0 pt-12 md:pt-16">
          <div className="flex flex-col items-center w-full max-w-5xl">
            {/* Título */}
            <h2 className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-bold text-center w-full text-white tracking-wide leading-none drop-shadow-[0_0_10px_rgba(255,255,255,0.10)]">
              Instalar o Eregion
            </h2>

            <div className="flex items-center justify-center gap-3 mt-5 mb-5 text-[#C8A84B]">
              <span className="h-px w-24 bg-gradient-to-r from-transparent to-[#C8A84B]/70" />
              <span className="text-lg leading-none">◆</span>
              <span className="h-px w-24 bg-gradient-to-l from-transparent to-[#C8A84B]/70" />
            </div>

            <p className="max-w-2xl text-center text-sm sm:text-base md:text-lg text-white/75 leading-relaxed mb-8 md:mb-12 font-inter">
              Baixe o cliente completo ou launcher e prepare-se para entrar no mundo de Eregion.
            </p>

            {/* Cards */}
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-5 md:gap-7 w-full max-w-4xl">
              {/* Jogo Completo */}
              <a
                href={fullGameDownloadUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="relative overflow-hidden bg-black/25 backdrop-blur-xl border border-[#C8A84B]/45 rounded-2xl p-7 md:p-8 text-center group transition-all duration-300 hover:border-[#E8C97A]/80 hover:bg-black/35 hover:-translate-y-1 shadow-[0_0_35px_rgba(200,168,75,0.16)]"
              >
                <div className="absolute inset-0 bg-gradient-to-b from-[#C8A84B]/10 via-transparent to-transparent opacity-60" aria-hidden />
                <div className="relative flex flex-col items-center">
                  <div className="w-20 h-20 rounded-full bg-[#C8A84B]/10 border border-[#C8A84B]/35 flex items-center justify-center mb-5 text-[#F4D27A] shadow-[0_0_24px_rgba(200,168,75,0.22)] group-hover:shadow-[0_0_34px_rgba(200,168,75,0.35)] transition-all">
                    <DownloadIcon className="w-10 h-10" />
                  </div>

                  <div className="flex items-center justify-center gap-2 mb-4 text-[#C8A84B]/80">
                    <span className="h-px w-10 bg-[#C8A84B]/50" />
                    <span className="text-xs">◆</span>
                    <span className="h-px w-10 bg-[#C8A84B]/50" />
                  </div>

                  <h3 className="text-2xl md:text-3xl font-bold text-white leading-tight mb-4 drop-shadow-[0_2px_10px_rgba(0,0,0,0.6)]">
                    Jogo<br />Completo
                  </h3>

                  <p className="text-sm text-white/70 leading-relaxed font-inter min-h-[44px]">
                    Download completo do cliente (ZIP)
                  </p>

                  <span className="mt-7 inline-flex items-center justify-center gap-2 px-5 py-3 rounded-xl border border-[#C8A84B]/50 bg-gradient-to-b from-[#D8B75A] to-[#8C681C] text-white text-xs md:text-sm font-bold tracking-wide shadow-[0_0_18px_rgba(200,168,75,0.22)] group-hover:brightness-110 transition-all">
                    BAIXAR CLIENTE
                    <DownloadIcon className="w-4 h-4" />
                  </span>

                  <p className="mt-5 text-xs text-[#E8C97A]/80 font-inter">
                    Cliente FULL
                  </p>
                </div>
              </a>

              {/* Launcher */}
              <a
                href={launcherDownloadUrl}
                title="Temporariamente desativado"
                aria-disabled="true"
                onClick={(e) => e.preventDefault()}
                className="relative overflow-hidden bg-black/22 backdrop-blur-xl border border-white/10 rounded-2xl p-7 md:p-8 text-center group cursor-not-allowed opacity-75 transition-all duration-300 shadow-2xl pointer-events-none"
              >
                <div className="relative flex flex-col items-center">
                  <div className="w-20 h-20 rounded-full bg-white/5 border border-white/10 flex items-center justify-center mb-5 text-white/65">
                    <DownloadIcon className="w-10 h-10" />
                  </div>

                  <div className="flex items-center justify-center gap-2 mb-4 text-[#C8A84B]/55">
                    <span className="h-px w-10 bg-[#C8A84B]/30" />
                    <span className="text-xs">◆</span>
                    <span className="h-px w-10 bg-[#C8A84B]/30" />
                  </div>

                  <h3 className="text-2xl md:text-3xl font-bold text-white/85 leading-tight mb-4">
                    Launcher
                  </h3>

                  <p className="text-sm text-white/60 leading-relaxed font-inter min-h-[44px]">
                    Download do launcher atualizador
                  </p>

                  <span className="mt-7 inline-flex items-center justify-center gap-2 px-5 py-3 rounded-xl border border-white/15 bg-black/20 text-white/55 text-xs md:text-sm font-bold tracking-wide">
                    BAIXAR LAUNCHER
                    <DownloadIcon className="w-4 h-4" />
                  </span>

                  <p className="mt-5 text-xs text-[#C8A84B] font-inter">
                    Temporariamente desativado
                  </p>
                </div>
              </a>

              {/* Como Jogar */}
              <button
                type="button"
                onClick={() => setIsHowToPlayOpen(true)}
                className="relative overflow-hidden bg-black/25 backdrop-blur-xl border border-white/10 rounded-2xl p-7 md:p-8 text-center group transition-all duration-300 hover:border-[#C8A84B]/60 hover:bg-black/35 hover:-translate-y-1 shadow-2xl"
              >
                <div className="relative flex flex-col items-center">
                  <div className="w-20 h-20 rounded-full bg-white/5 border border-white/10 flex items-center justify-center mb-5 text-[#F4D27A] text-4xl font-bold group-hover:border-[#C8A84B]/45 group-hover:bg-[#C8A84B]/10 transition-all">
                    ?
                  </div>

                  <div className="flex items-center justify-center gap-2 mb-4 text-[#C8A84B]/55">
                    <span className="h-px w-10 bg-[#C8A84B]/30" />
                    <span className="text-xs">◆</span>
                    <span className="h-px w-10 bg-[#C8A84B]/30" />
                  </div>

                  <h3 className="text-2xl md:text-3xl font-bold text-white leading-tight mb-4">
                    Como<br />Jogar?
                  </h3>

                  <p className="text-sm text-white/70 leading-relaxed font-inter min-h-[44px]">
                    Guia passo a passo para começar a jogar
                  </p>

                  <span className="mt-7 inline-flex items-center justify-center gap-2 px-5 py-3 rounded-xl border border-[#C8A84B]/40 bg-[#C8A84B]/10 text-[#F4D27A] text-xs md:text-sm font-bold tracking-wide group-hover:bg-[#C8A84B]/15 transition-all">
                    VER GUIA
                    <span className="text-lg leading-none">›</span>
                  </span>

                  <p className="mt-5 text-xs text-white/55 font-inter">
                    Tutorial completo para iniciantes
                  </p>
                </div>
              </button>
            </div>

            {/* Barra inferior */}
            <div className="hidden md:grid grid-cols-3 gap-8 mt-10 w-full max-w-3xl rounded-2xl border border-[#C8A84B]/20 bg-black/18 backdrop-blur-md px-8 py-5 text-center shadow-2xl">
              <div>
                <p className="text-white font-bold text-sm tracking-wide">100% Seguro</p>
                <p className="text-white/55 text-xs font-inter mt-1">Arquivos verificados</p>
              </div>
              <div className="border-x border-white/10">
                <p className="text-white font-bold text-sm tracking-wide">Sempre Atualizado</p>
                <p className="text-white/55 text-xs font-inter mt-1">Launcher automático</p>
              </div>
              <div>
                <p className="text-white font-bold text-sm tracking-wide">Dúvidas</p>
                <p className="text-white/55 text-xs font-inter mt-1">Entre em contato</p>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Modal */}
      {isHowToPlayOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/75 backdrop-blur-sm px-4">
          <div className="bg-black/55 backdrop-blur-xl border border-white/10 rounded-2xl max-w-lg w-full p-6 shadow-2xl relative font-inter">
            <button
              type="button"
              onClick={() => setIsHowToPlayOpen(false)}
              className="absolute top-3 right-4 text-white/60 hover:text-white text-2xl transition-colors"
            >
              ×
            </button>

            <h3 className="font-cinzel text-3xl font-bold mb-5 text-white text-center">
              Como Jogar
            </h3>

            <div className="space-y-5 text-sm text-white/80 leading-relaxed">
              <div className="rounded-xl border border-white/10 bg-white/5 p-4">
                <h4 className="font-semibold text-[#F4D27A] mb-2">Launcher:</h4>
                <p>
                  Baixe o launcher, execute o instalador e instale no diretório padrão
                  <code className="text-white"> C:/Games/L2Eregion</code>.
                  Depois, selecione o servidor, clique em <strong>Instalar</strong> e aguarde.
                  Ao finalizar, clique em <strong>Jogar</strong>.
                </p>
              </div>

              <div className="rounded-xl border border-white/10 bg-white/5 p-4">
                <h4 className="font-semibold text-[#F4D27A] mb-2">Cliente Completo:</h4>
                <p>
                  Baixe o Cliente Completo se preferir instalar o jogo manualmente.
                  Após extrair os arquivos, abra o launcher dentro da pasta do jogo para atualizar e iniciar.
                  Para jogar, execute <code className="text-white">LauncherEregion.exe</code> na pasta principal.
                </p>
              </div>
            </div>
          </div>
        </div>
      )}
    </section>
  )
}

export default Downloads
