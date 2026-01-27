import { useState } from 'react'

function InformacoesServidor() {
  const [activeTab, setActiveTab] = useState('taxas')

  const tabs = [
    { id: 'taxas', label: 'Taxas do Servidor' },
    { id: 'caracteristicas', label: 'Características' },
    { id: 'requisitos', label: 'Requisitos' },
  ]

  const renderContent = () => {
    switch (activeTab) {
      case 'taxas':
        return (
          <div className="space-y-6">
            <h3 className="text-3xl font-bold mb-6 text-gold">Taxas do Servidor</h3>
            <div className="grid md:grid-cols-2 gap-6">
              <div className="bg-dark-3 border-2 border-gold/30 p-6 rounded-lg hover:border-gold transition-all">
                <h4 className="text-xl font-bold mb-3 text-gold">Taxa de Experiência</h4>
                <p className="text-4xl font-bold mb-2 text-gold-light">48x</p>
                <p className="text-gold-light/80">
                  Taxa de experiência otimizada para um progresso equilibrado e divertido.
                </p>
              </div>
              
              <div className="bg-dark-3 border-2 border-gold/30 p-6 rounded-lg hover:border-gold transition-all">
                <h4 className="text-xl font-bold mb-3 text-gold">Taxa de SP</h4>
                <p className="text-4xl font-bold mb-2 text-gold-light">48x</p>
                <p className="text-gold-light/80">
                  Ganhe pontos de skill rapidamente para desenvolver seus personagens.
                </p>
              </div>
              
              <div className="bg-dark-3 border-2 border-gold/30 p-6 rounded-lg hover:border-gold transition-all">
                <h4 className="text-xl font-bold mb-3 text-gold">Taxa de Adena</h4>
                <p className="text-4xl font-bold mb-2 text-gold-light">48x</p>
                <p className="text-gold-light/80">
                  Economia balanceada para uma experiência de jogo justa e competitiva.
                </p>
              </div>
              
              <div className="bg-dark-3 border-2 border-gold/30 p-6 rounded-lg hover:border-gold transition-all">
                <h4 className="text-xl font-bold mb-3 text-gold">Taxa de Drop</h4>
                <p className="text-4xl font-bold mb-2 text-gold-light">48x</p>
                <p className="text-gold-light/80">
                  Chances aumentadas de encontrar itens raros e equipamentos poderosos.
                </p>
              </div>
            </div>
          </div>
        )
      
      case 'caracteristicas':
        return (
          <div>
            <h3 className="text-3xl font-bold mb-6 text-gold">Características Principais</h3>
            <div className="grid md:grid-cols-2 gap-4">
              <div className="flex items-start gap-3 bg-dark-3 border border-gold/30 p-4 rounded-lg hover:border-gold transition-all">
                <span className="text-gold text-xl">✓</span>
                <div>
                  <h4 className="font-bold mb-1 text-gold-light">Sistema de Farm Balanceado</h4>
                  <p className="text-gold-light/70 text-sm">Áreas de farm otimizadas para todos os níveis.</p>
                </div>
              </div>
              
              <div className="flex items-start gap-3 bg-dark-3 border border-gold/30 p-4 rounded-lg hover:border-gold transition-all">
                <span className="text-gold text-xl">✓</span>
                <div>
                  <h4 className="font-bold mb-1 text-gold-light">Sistema de Craft Completo</h4>
                  <p className="text-gold-light/70 text-sm">Crie itens poderosos através do sistema de craft.</p>
                </div>
              </div>
              
              <div className="flex items-start gap-3 bg-dark-3 border border-gold/30 p-4 rounded-lg hover:border-gold transition-all">
                <span className="text-gold text-xl">✓</span>
                <div>
                  <h4 className="font-bold mb-1 text-gold-light">PVP Competitivo</h4>
                  <p className="text-gold-light/70 text-sm">Arenas e eventos PVP regulares.</p>
                </div>
              </div>
              
              <div className="flex items-start gap-3 bg-dark-3 border border-gold/30 p-4 rounded-lg hover:border-gold transition-all">
                <span className="text-gold text-xl">✓</span>
                <div>
                  <h4 className="font-bold mb-1 text-gold-light">Anti-Bot e Anti-Cheat</h4>
                  <p className="text-gold-light/70 text-sm">Sistema avançado de proteção contra trapaças.</p>
                </div>
              </div>
              
              <div className="flex items-start gap-3 bg-dark-3 border border-gold/30 p-4 rounded-lg hover:border-gold transition-all">
                <span className="text-gold text-xl">✓</span>
                <div>
                  <h4 className="font-bold mb-1 text-gold-light">Suporte 24/7</h4>
                  <p className="text-gold-light/70 text-sm">Equipe de suporte sempre disponível.</p>
                </div>
              </div>
              
              <div className="flex items-start gap-3 bg-dark-3 border border-gold/30 p-4 rounded-lg hover:border-gold transition-all">
                <span className="text-gold text-xl">✓</span>
                <div>
                  <h4 className="font-bold mb-1 text-gold-light">Atualizações Regulares</h4>
                  <p className="text-gold-light/70 text-sm">Novo conteúdo e melhorias constantes.</p>
                </div>
              </div>
            </div>
          </div>
        )
      
      case 'requisitos':
        return (
          <div>
            <h3 className="text-3xl font-bold mb-6 text-gold">Requisitos do Sistema</h3>
            <div className="grid md:grid-cols-2 gap-6">
              <div className="bg-dark-3 border-2 border-gold/30 p-6 rounded-lg hover:border-gold transition-all">
                <h4 className="text-xl font-bold mb-4 text-gold">Mínimos:</h4>
                <ul className="text-gold-light space-y-2">
                  <li className="flex items-start gap-2">
                    <span className="text-gold">•</span>
                    <span>Windows 7 ou superior</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <span className="text-gold">•</span>
                    <span>Processador Dual Core 2.0GHz</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <span className="text-gold">•</span>
                    <span>2GB RAM</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <span className="text-gold">•</span>
                    <span>Conexão de internet estável</span>
                  </li>
                </ul>
              </div>
              <div className="bg-dark-3 border-2 border-gold/30 p-6 rounded-lg hover:border-gold transition-all">
                <h4 className="text-xl font-bold mb-4 text-gold">Recomendados:</h4>
                <ul className="text-gold-light space-y-2">
                  <li className="flex items-start gap-2">
                    <span className="text-gold">•</span>
                    <span>Windows 10 ou superior</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <span className="text-gold">•</span>
                    <span>Processador Quad Core 3.0GHz</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <span className="text-gold">•</span>
                    <span>4GB RAM</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <span className="text-gold">•</span>
                    <span>Conexão de internet de alta velocidade</span>
                  </li>
                </ul>
              </div>
            </div>
          </div>
        )
      
      default:
        return null
    }
  }

  return (
    <section id="informacoes" className="relative min-h-screen bg-dark text-white py-20">
      {/* Seta de navegação - alinhada com os botões da Hero */}
      <div className="absolute right-8 z-10 flex flex-col gap-4" style={{ top: '50%', transform: 'translateY(-50%)' }}>
        <a
          href="#comunidade"
          className="flex items-center justify-center w-12 h-12 bg-dark-2 border-2 border-gold/50 rounded-full hover:bg-gold hover:border-gold transition-all"
          aria-label="Voltar para comunidade"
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
      </div>
      
      <div className="container mx-auto px-4">
        <h2 className="text-4xl md:text-5xl font-bold text-center mb-12 text-gold">
          Informações do Servidor
        </h2>
        
        <div className="max-w-7xl mx-auto">
          <div className="flex flex-col md:flex-row gap-8">
            {/* Sidebar */}
            <aside className="w-full md:w-64 flex-shrink-0">
              <div className="bg-dark-2 border-2 border-gold/30 rounded-lg p-4 space-y-2">
                {tabs.map((tab) => (
                  <button
                    key={tab.id}
                    onClick={() => setActiveTab(tab.id)}
                    className={`w-full text-left px-4 py-3 rounded-md transition-all duration-200 ${
                      activeTab === tab.id
                        ? 'bg-gold text-black font-semibold border-2 border-gold shadow-lg shadow-gold/50'
                        : 'bg-dark-3 text-gold-light border-2 border-transparent hover:border-gold/50 hover:bg-dark-2'
                    }`}
                  >
                    {tab.label}
                  </button>
                ))}
              </div>
            </aside>
            
            {/* Content Card */}
            <div className="flex-1">
              <div className="bg-dark-2 border-2 border-gold/30 rounded-lg p-8 min-h-[500px]">
                {renderContent()}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}

export default InformacoesServidor
