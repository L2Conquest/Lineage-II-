import { useState } from 'react'
import Donations from './Donations'

interface DashboardProps {
  accountName: string
  onLogout: () => void
}

function Dashboard({ accountName, onLogout }: DashboardProps) {
  const [activeTab, setActiveTab] = useState<'characters' | 'donations'>('characters')

  // Mock characters data
  const characters = [
    { id: 1, name: 'WarriorHero', level: 75, class: 'Palus Knight' },
    { id: 2, name: 'MageMaster', level: 68, class: 'Soultaker' },
    { id: 3, name: 'ArcherElite', level: 52, class: 'Sagittarius' },
  ]

  return (
    <section 
      id="dashboard" 
      className="relative min-h-screen py-12 px-6 md:px-12 overflow-y-auto"
      style={{
        backgroundImage: 'url(/img/bgadencastle.webp)',
        backgroundSize: 'cover',
        backgroundPosition: 'center',
        backgroundRepeat: 'no-repeat'
      }}
    >
      {/* Overlay escuro para melhorar legibilidade */}
      <div className="absolute inset-0 bg-[#1A1A1A]/90 z-0"></div>
      
      <div className="relative z-10 container mx-auto">
        {/* Header */}
        <div className="flex flex-col md:flex-row items-start md:items-center justify-between mb-8 pb-6 border-b border-white/30">
          <div>
            <h2 className="text-4xl md:text-5xl font-bold text-white mb-2">Account Dashboard</h2>
            <p className="text-white/80 text-lg">Welcome, <span className="text-white font-semibold">{accountName}</span></p>
          </div>
          <button
            onClick={onLogout}
            className="mt-4 md:mt-0 px-6 py-3 bg-red-600 hover:bg-red-700 text-white rounded-md transition-all duration-200 font-medium"
          >
            Logout
          </button>
        </div>

        {/* Tabs */}
        <div className="flex gap-4 mb-8 border-b border-white/30">
          <button
            onClick={() => setActiveTab('characters')}
            className={`px-6 py-3 font-medium transition-all duration-200 ${
              activeTab === 'characters'
                ? 'text-white border-b-2 border-white'
                : 'text-white/80 hover:text-white'
            }`}
          >
            Characters
          </button>
          <button
            onClick={() => setActiveTab('donations')}
            className={`px-6 py-3 font-medium transition-all duration-200 ${
              activeTab === 'donations'
                ? 'text-white border-b-2 border-white'
                : 'text-white/80 hover:text-white'
            }`}
          >
            Donations
          </button>
        </div>

        {/* Content */}
        <div className="pb-12">
          {activeTab === 'characters' && (
            <div>
              <h3 className="text-3xl font-bold text-white mb-6">Your Characters</h3>
              {characters.length > 0 ? (
                <div className="grid md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
                  {characters.map((character) => (
                    <div
                      key={character.id}
                      className="bg-dark-2/80 backdrop-blur-sm border-2 border-white/30 rounded-lg p-6 hover:border-white transition-all"
                    >
                      <h4 className="text-xl font-bold text-white mb-3">{character.name}</h4>
                      <div className="space-y-2 text-white/80">
                        <p><span className="text-white font-semibold">Level:</span> {character.level}</p>
                        <p><span className="text-white font-semibold">Class:</span> {character.class}</p>
                      </div>
                    </div>
                  ))}
                </div>
              ) : (
                <p className="text-white/80 text-center py-12 text-lg">No characters found. Create your first character in-game!</p>
              )}
            </div>
          )}

          {activeTab === 'donations' && (
            <Donations accountName={accountName} characters={characters} />
          )}
        </div>
      </div>
    </section>
  )
}

export default Dashboard
