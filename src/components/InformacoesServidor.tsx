import { useState, useEffect, useRef } from 'react'

function InformacoesServidor() {
  const [activeSection, setActiveSection] = useState('taxas')
  const sectionsRef = useRef<{ [key: string]: HTMLElement | null }>({})

  const sections = [
    { id: 'taxas', label: 'Server Rates' },
    { id: 'caracteristicas', label: 'Features' },
    { id: 'requisitos', label: 'Requirements' },
  ]

  useEffect(() => {
    const observerOptions = {
      root: null,
      rootMargin: '-20% 0px -50% 0px',
      threshold: 0
    }

    const observerCallback = (entries: IntersectionObserverEntry[]) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          setActiveSection(entry.target.id)
        }
      })
    }

    const observer = new IntersectionObserver(observerCallback, observerOptions)

    sections.forEach((section) => {
      const element = sectionsRef.current[section.id]
      if (element) {
        observer.observe(element)
      }
    })

    return () => {
      sections.forEach((section) => {
        const element = sectionsRef.current[section.id]
        if (element) {
          observer.unobserve(element)
        }
      })
    }
  }, [])

  const scrollToSection = (sectionId: string) => {
    const element = sectionsRef.current[sectionId]
    if (element) {
      element.scrollIntoView({ behavior: 'smooth', block: 'start' })
    }
  }

  return (
    <section id="informacoes" className="relative h-screen bg-dark text-white py-20 scroll-smooth snap-start overflow-y-auto">
      <div className="container mx-auto px-4">
        <h2 className="text-4xl md:text-5xl font-bold text-center mb-12 text-white">
          Server Information
        </h2>
        
        <div className="max-w-7xl mx-auto">
          <div className="flex flex-col md:flex-row gap-8">
            {/* Sidebar */}
            <aside className="w-full md:w-64 flex-shrink-0 sticky top-24 self-start">
              <div className="bg-dark-2 border-2 border-white/30 rounded-lg p-4 space-y-2">
                {sections.map((section) => (
                  <button
                    key={section.id}
                    onClick={() => scrollToSection(section.id)}
                    className={`w-full text-left px-4 py-3 rounded-md transition-all duration-200 ${
                      activeSection === section.id
                        ? 'bg-[#21B36C] text-white font-semibold border-2 border-[#21B36C] shadow-lg shadow-[#21B36C]/50'
                        : 'bg-dark-3 text-white/80 border-2 border-transparent hover:border-[#21B36C]/50 hover:bg-dark-2'
                    }`}
                  >
                    {section.label}
                  </button>
                ))}
              </div>
            </aside>
            
            {/* Content Cards - Todas as seções */}
            <div className="flex-1 space-y-8">
              {/* Taxas do Servidor */}
              <div
                id="taxas"
                ref={(el) => (sectionsRef.current['taxas'] = el)}
                className="bg-dark-2 border-2 border-white/30 rounded-lg p-8 scroll-mt-24"
              >
                <h3 className="text-3xl font-bold mb-6 text-white">Server Rates</h3>
                <div className="grid md:grid-cols-2 gap-6">
                  <div className="bg-dark-3 border-2 border-white/30 p-6 rounded-lg hover:border-white transition-all">
                    <h4 className="text-xl font-bold mb-3 text-white">Experience Rate</h4>
                    <p className="text-4xl font-bold mb-2 text-white/80">48x</p>
                    <p className="text-white/80/80">
                      Optimized experience rate for balanced and fun progression.
                    </p>
                  </div>
                  
                  <div className="bg-dark-3 border-2 border-white/30 p-6 rounded-lg hover:border-white transition-all">
                    <h4 className="text-xl font-bold mb-3 text-white">SP Rate</h4>
                    <p className="text-4xl font-bold mb-2 text-white/80">48x</p>
                    <p className="text-white/80/80">
                      Gain skill points quickly to develop your characters.
                    </p>
                  </div>
                  
                  <div className="bg-dark-3 border-2 border-white/30 p-6 rounded-lg hover:border-white transition-all">
                    <h4 className="text-xl font-bold mb-3 text-white">Adena Rate</h4>
                    <p className="text-4xl font-bold mb-2 text-white/80">48x</p>
                    <p className="text-white/80/80">
                      Balanced economy for a fair and competitive gaming experience.
                    </p>
                  </div>
                  
                  <div className="bg-dark-3 border-2 border-white/30 p-6 rounded-lg hover:border-white transition-all">
                    <h4 className="text-xl font-bold mb-3 text-white">Drop Rate</h4>
                    <p className="text-4xl font-bold mb-2 text-white/80">48x</p>
                    <p className="text-white/80/80">
                      Increased chances to find rare items and powerful equipment.
                    </p>
                  </div>
                </div>
              </div>

              {/* Características */}
              <div
                id="caracteristicas"
                ref={(el) => (sectionsRef.current['caracteristicas'] = el)}
                className="bg-dark-2 border-2 border-white/30 rounded-lg p-8 scroll-mt-24"
              >
                <h3 className="text-3xl font-bold mb-6 text-white">Main Features</h3>
                <div className="grid md:grid-cols-2 gap-4">
                  <div className="flex items-start gap-3 bg-dark-3 border border-white/30 p-4 rounded-lg hover:border-white transition-all">
                    <span className="text-white text-xl">✓</span>
                    <div>
                      <h4 className="font-bold mb-1 text-white/80">Balanced Farming System</h4>
                      <p className="text-white/80/70 text-sm">Optimized farming areas for all levels.</p>
                    </div>
                  </div>
                  
                  <div className="flex items-start gap-3 bg-dark-3 border border-white/30 p-4 rounded-lg hover:border-white transition-all">
                    <span className="text-white text-xl">✓</span>
                    <div>
                      <h4 className="font-bold mb-1 text-white/80">Complete Craft System</h4>
                      <p className="text-white/80/70 text-sm">Create powerful items through the craft system.</p>
                    </div>
                  </div>
                  
                  <div className="flex items-start gap-3 bg-dark-3 border border-white/30 p-4 rounded-lg hover:border-white transition-all">
                    <span className="text-white text-xl">✓</span>
                    <div>
                      <h4 className="font-bold mb-1 text-white/80">Competitive PVP</h4>
                      <p className="text-white/80/70 text-sm">Regular arenas and PVP events.</p>
                    </div>
                  </div>
                  
                  <div className="flex items-start gap-3 bg-dark-3 border border-white/30 p-4 rounded-lg hover:border-white transition-all">
                    <span className="text-white text-xl">✓</span>
                    <div>
                      <h4 className="font-bold mb-1 text-white/80">Anti-Bot and Anti-Cheat</h4>
                      <p className="text-white/80/70 text-sm">Advanced protection system against cheating.</p>
                    </div>
                  </div>
                  
                  <div className="flex items-start gap-3 bg-dark-3 border border-white/30 p-4 rounded-lg hover:border-white transition-all">
                    <span className="text-white text-xl">✓</span>
                    <div>
                      <h4 className="font-bold mb-1 text-white/80">24/7 Support</h4>
                      <p className="text-white/80/70 text-sm">Support team always available.</p>
                    </div>
                  </div>
                  
                  <div className="flex items-start gap-3 bg-dark-3 border border-white/30 p-4 rounded-lg hover:border-white transition-all">
                    <span className="text-white text-xl">✓</span>
                    <div>
                      <h4 className="font-bold mb-1 text-white/80">Regular Updates</h4>
                      <p className="text-white/80/70 text-sm">New content and constant improvements.</p>
                    </div>
                  </div>
                </div>
              </div>

              {/* Requisitos */}
              <div
                id="requisitos"
                ref={(el) => (sectionsRef.current['requisitos'] = el)}
                className="bg-dark-2 border-2 border-white/30 rounded-lg p-8 scroll-mt-24"
              >
                <h3 className="text-3xl font-bold mb-6 text-white">System Requirements</h3>
                <div className="grid md:grid-cols-2 gap-6">
                  <div className="bg-dark-3 border-2 border-white/30 p-6 rounded-lg hover:border-white transition-all">
                    <h4 className="text-xl font-bold mb-4 text-white">Minimum:</h4>
                    <ul className="text-white/80 space-y-2">
                      <li className="flex items-start gap-2">
                        <span className="text-white">•</span>
                        <span>Windows 7 or higher</span>
                      </li>
                      <li className="flex items-start gap-2">
                        <span className="text-white">•</span>
                        <span>Dual Core 2.0GHz Processor</span>
                      </li>
                      <li className="flex items-start gap-2">
                        <span className="text-white">•</span>
                        <span>2GB RAM</span>
                      </li>
                      <li className="flex items-start gap-2">
                        <span className="text-white">•</span>
                        <span>Stable internet connection</span>
                      </li>
                    </ul>
                  </div>
                  <div className="bg-dark-3 border-2 border-white/30 p-6 rounded-lg hover:border-white transition-all">
                    <h4 className="text-xl font-bold mb-4 text-white">Recommended:</h4>
                    <ul className="text-white/80 space-y-2">
                      <li className="flex items-start gap-2">
                        <span className="text-white">•</span>
                        <span>Windows 10 or higher</span>
                      </li>
                      <li className="flex items-start gap-2">
                        <span className="text-white">•</span>
                        <span>Quad Core 3.0GHz Processor</span>
                      </li>
                      <li className="flex items-start gap-2">
                        <span className="text-white">•</span>
                        <span>4GB RAM</span>
                      </li>
                      <li className="flex items-start gap-2">
                        <span className="text-white">•</span>
                        <span>High-speed internet connection</span>
                      </li>
                    </ul>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}

export default InformacoesServidor
