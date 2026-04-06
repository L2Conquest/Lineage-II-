import { useState } from 'react'

function Downloads() {
  const [isHowToPlayOpen, setIsHowToPlayOpen] = useState(false)
  const launcherDownloadUrl = 'https://downloads.l2aegisdev.workers.dev/launcher/LauncherAegis.exe'

  return (
    <section id="downloads" className="relative min-h-screen min-h-[100dvh] py-12 md:py-0 md:h-screen bg-[#1A1A1A] text-white flex items-center flex-shrink-0 overflow-hidden">
      {/* Background - no extra overlay */}
      <div
        className="absolute inset-0 bg-cover bg-center bg-no-repeat"
        style={{ backgroundImage: 'url(/img/bgdwarf.png)' }}
        aria-hidden
      />
      <div className="container relative z-10 mx-auto px-4 sm:px-6 w-full h-full">
        <div className="flex flex-col items-center justify-center h-full min-h-0">

          {/* Centered content - shifted to the right only on large screens */}
          <div className="flex flex-col items-center w-full max-w-2xl ml-0 lg:ml-[400px]">
            {/* Title */}
            <h2 className="text-3xl sm:text-4xl md:text-6xl font-bold text-center w-full mb-6 sm:mb-8 md:mb-12 text-white">
              Install Aegis
            </h2>
            
            {/* Download buttons */}
            <div className="flex flex-col sm:flex-row gap-4 sm:gap-6 w-full sm:w-auto justify-center">
              {/* Full game — download not yet available */}
              <div
                role="status"
                aria-live="polite"
                title="Full client download coming soon"
                className="flex-1 bg-dark-2 border-2 border-white/20 rounded-lg p-6 text-center group cursor-not-allowed opacity-70 hover:border-white/40 transition-all"
              >
                <div className="flex flex-col items-center gap-4">
                  <svg
                    className="w-12 h-12 text-white/70"
                    fill="none"
                    stroke="currentColor"
                    viewBox="0 0 24 24"
                    aria-hidden
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth={2}
                      d="M12 10v6m0 0l-3-3m3 3l3-3m2 8H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z"
                    />
                  </svg>
                  <div>
                    <h3 className="text-xl font-bold mb-1 text-white/80">
                      Full Game
                    </h3>
                    <p className="text-sm text-white/60">
                      Full client download (ZIP)
                    </p>
                    <p className="mt-2 text-xs text-amber-200/90 leading-snug max-w-[14rem] mx-auto">
                      Coming soon — the full client will be available here once the
                      package is finalized.
                    </p>
                  </div>
                </div>
              </div>

              {/* Launcher - temporarily disabled */}
              <a
                href={launcherDownloadUrl}
                title="Temporarily disabled"
                aria-disabled="true"
                onClick={(e) => e.preventDefault()}
                className="flex-1 bg-dark-2 border-2 border-white/20 rounded-lg p-6 text-center group cursor-not-allowed opacity-70 hover:border-white/40 transition-all pointer-events-none"
              >
                <div className="flex flex-col items-center gap-4">
                  <svg
                    className="w-12 h-12 text-white/70 group-hover:text-white transition-colors"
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
                    <h3 className="text-xl font-bold mb-1 text-white/80 group-hover:text-white transition-colors">
                      Launcher
                    </h3>
                    <p className="text-sm text-white/60">
                      Launcher download
                    </p>
                    <p className="mt-1 text-xs text-yellow-400 group-hover:text-yellow-300">
                      Temporarily disabled
                    </p>
                  </div>
                </div>
              </a>

              {/* How to Play? - opens modal */}
              <button
                type="button"
                onClick={() => setIsHowToPlayOpen(true)}
                className="flex-1 bg-dark-2 border-2 border-white/30 rounded-lg p-6 hover:border-white hover:bg-dark-3 transition-all text-center group"
              >
                <div className="flex flex-col items-center gap-4">
                  <div className="w-12 h-12 rounded-full bg-white/10 flex items-center justify-center text-white text-2xl font-bold group-hover:bg-white/20 transition-colors">
                    ?
                  </div>
                  <div>
                    <h3 className="text-xl font-bold mb-2 text-white group-hover:text-white transition-colors">
                      How to Play?
                    </h3>
                    <p className="text-sm text-white/70">
                      Step-by-step guide to start playing
                    </p>
                  </div>
                </div>
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* Modal How to Play */}
      {isHowToPlayOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/70 px-4">
          <div className="bg-[#1F1F1F] border border-white/10 rounded-xl max-w-lg w-full p-6 shadow-xl relative">
            <button
              type="button"
              onClick={() => setIsHowToPlayOpen(false)}
              className="absolute top-3 right-3 text-white/60 hover:text-white text-xl leading-none"
              aria-label="Close"
            >
              ×
            </button>
            <h3 className="text-2xl font-bold mb-4 text-white text-center">
              How to Play
            </h3>
            <div className="space-y-4 text-sm text-white/80">
              <div>
                <h4 className="font-semibold text-white mb-1">Launcher:</h4>
                <p>
                  Download the launcher, run the installer and install it to the
                  default folder <code>C:/Games/L2Aegis</code>. Then select the
                  server, click on <strong>Install</strong> and wait. When it&apos;s
                  done, click <strong>Play</strong>.
                </p>
              </div>
              <div>
                <h4 className="font-semibold text-white mb-1">Full Client:</h4>
                <p>
                  Download the Full Client if you prefer to install the whole game
                  manually. After extracting the files, open the launcher inside the
                  game folder to update and start the game.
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
