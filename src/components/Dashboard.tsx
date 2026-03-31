import { useEffect, useMemo, useState } from 'react'
import Donations from './Donations'
import { getClassById } from '../data/classesData'
import { getClassIconPath } from '../data/classIcons'

interface DashboardProps {
  accountName: string
  onLogout: () => void
}

interface Character {
  id: number
  name: string
  level: number
  classId?: number
  class: string
  race: string
}

interface AccountSettings {
  email: string
  totalAccounts: number
  maxAccountsPerEmail: number
  remainingAccounts: number
}

function Dashboard({ accountName, onLogout }: DashboardProps) {
  const [activeTab, setActiveTab] = useState<'characters' | 'donations' | 'settings'>('characters')
  const [characters, setCharacters] = useState<Character[]>([])
  const [charactersLoading, setCharactersLoading] = useState(true)
  const [charactersError, setCharactersError] = useState('')
  const [settings, setSettings] = useState<AccountSettings | null>(null)
  const [settingsLoading, setSettingsLoading] = useState(true)
  const [settingsError, setSettingsError] = useState('')
  const [currentPassword, setCurrentPassword] = useState('')
  const [newPassword, setNewPassword] = useState('')
  const [confirmPassword, setConfirmPassword] = useState('')
  const [changePasswordLoading, setChangePasswordLoading] = useState(false)
  const [changePasswordMessage, setChangePasswordMessage] = useState('')
  const [changePasswordError, setChangePasswordError] = useState('')
  const apiBaseUrl = useMemo(
    () => import.meta.env.VITE_TOP_SERVER_API_BASE_URL || '/api',
    []
  )
  const authHeaders = useMemo<Record<string, string>>(() => {
    const headers: Record<string, string> = {}
    if (typeof window === 'undefined') return headers
    const token = window.localStorage.getItem('authToken')
    if (token) headers.Authorization = `Bearer ${token}`
    return headers
  }, [])

  useEffect(() => {
    let mounted = true
    async function loadCharacters() {
      setCharactersLoading(true)
      setCharactersError('')
      try {
        const response = await fetch(`${apiBaseUrl}/auth/characters`, {
          method: 'GET',
          credentials: 'include',
          headers: authHeaders,
        })
        const payload = await response.json().catch(() => null)
        if (!response.ok) {
          throw new Error(payload?.error || 'Nao foi possivel carregar os personagens.')
        }
        const list = Array.isArray(payload?.characters) ? payload.characters : []
        const mapped: Character[] = list.map((item: { id: number; name: string; level?: number; classID?: number }) => {
          const classId = item.classID !== undefined ? Number(item.classID) : undefined
          const classData = classId !== undefined ? getClassById(classId) : undefined
          const raceLabelByCode: Record<string, string> = {
            H: 'Human',
            DE: 'Dark Elf',
            E: 'Elven',
            D: 'Dwarf',
            O: 'Orc',
          }
          const race = classData?.race ? (raceLabelByCode[classData.race] || classData.race) : 'Unknown'
          return {
            id: Number(item.id),
            name: item.name,
            level: Number(item.level || 1),
            classId,
            class: classData?.className || (classId !== undefined ? `Class ${classId}` : 'Unknown'),
            race,
          }
        })
        if (mounted) {
          setCharacters(mapped)
        }
      } catch (error) {
        if (mounted) {
          setCharacters([])
          setCharactersError(error instanceof Error ? error.message : 'Erro ao carregar personagens.')
        }
      } finally {
        if (mounted) setCharactersLoading(false)
      }
    }

    loadCharacters()
    return () => {
      mounted = false
    }
  }, [apiBaseUrl, authHeaders])

  useEffect(() => {
    let mounted = true
    async function loadSettings() {
      setSettingsLoading(true)
      setSettingsError('')
      try {
        const response = await fetch(`${apiBaseUrl}/auth/settings`, {
          method: 'GET',
          credentials: 'include',
          headers: authHeaders,
        })
        const payload = await response.json().catch(() => null)
        if (!response.ok) {
          throw new Error(payload?.error || 'Nao foi possivel carregar configuracoes.')
        }
        if (mounted) {
          setSettings(payload as AccountSettings)
        }
      } catch (error) {
        if (mounted) {
          setSettings(null)
          setSettingsError(error instanceof Error ? error.message : 'Erro ao carregar configuracoes.')
        }
      } finally {
        if (mounted) setSettingsLoading(false)
      }
    }

    loadSettings()
    return () => {
      mounted = false
    }
  }, [apiBaseUrl, authHeaders])

  async function handleChangePassword(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault()
    setChangePasswordError('')
    setChangePasswordMessage('')

    if (newPassword !== confirmPassword) {
      setChangePasswordError('As novas senhas nao conferem.')
      return
    }

    setChangePasswordLoading(true)
    try {
      const response = await fetch(`${apiBaseUrl}/auth/change-password`, {
        method: 'POST',
        credentials: 'include',
        headers: {
          'Content-Type': 'application/json',
          ...authHeaders,
        },
        body: JSON.stringify({
          currentPassword,
          newPassword,
        }),
      })
      const payload = await response.json().catch(() => null)
      if (!response.ok) {
        throw new Error(payload?.error || 'Nao foi possivel alterar a senha.')
      }

      setChangePasswordMessage(payload?.message || 'Senha alterada com sucesso.')
      setCurrentPassword('')
      setNewPassword('')
      setConfirmPassword('')
    } catch (error) {
      setChangePasswordError(error instanceof Error ? error.message : 'Erro ao alterar senha.')
    } finally {
      setChangePasswordLoading(false)
    }
  }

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
          <button
            onClick={() => setActiveTab('settings')}
            className={`px-6 py-3 font-medium transition-all duration-200 ${
              activeTab === 'settings'
                ? 'text-white border-b-2 border-white'
                : 'text-white/80 hover:text-white'
            }`}
          >
            Settings
          </button>
        </div>

        {/* Content */}
        <div className="pb-12">
          {activeTab === 'characters' && (
            <div>
              <h3 className="text-3xl font-bold text-white mb-6">Your Characters</h3>
              {charactersLoading ? (
                <p className="text-white/80 text-center py-12 text-lg">Carregando personagens...</p>
              ) : charactersError ? (
                <p className="text-red-300 text-center py-12 text-lg">{charactersError}</p>
              ) : characters.length > 0 ? (
                <div className="grid md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
                  {characters.map((character) => {
                    const classIconPath = character.classId !== undefined
                      ? getClassIconPath(character.classId, character.class)
                      : null
                    return (
                      <div
                        key={character.id}
                        className="bg-dark-2/80 backdrop-blur-sm border-2 border-white/30 rounded-lg p-3 hover:border-white transition-all"
                      >
                        <div className="flex items-center gap-4">
                          {classIconPath && (
                            <img
                              src={classIconPath}
                              alt={character.class}
                              title={`Class: ${character.class} | Race: ${character.race}`}
                              className="w-[60px] h-[60px] object-contain rounded"
                              onError={(e) => {
                                ;(e.currentTarget as HTMLImageElement).style.display = 'none'
                              }}
                            />
                          )}
                          <div className="flex items-center gap-3 text-white">
                            <h4 className="text-xl font-bold">{character.name}</h4>
                            <span className="text-white/80">Lv. {character.level}</span>
                          </div>
                        </div>
                      </div>
                    )
                  })}
                </div>
              ) : (
                <p className="text-white/80 text-center py-12 text-lg">
                  Sua conta ainda não possui personagens criados. Entre no jogo, crie seu primeiro personagem e volte aqui para visualizar.
                </p>
              )}
            </div>
          )}

          {activeTab === 'donations' && (
            <Donations accountName={accountName} characters={characters} />
          )}

          {activeTab === 'settings' && (
            <div className="max-w-xl">
              <h3 className="text-3xl font-bold text-white mb-6">Account Settings</h3>

              {settingsLoading ? (
                <p className="text-white/80">Carregando configuracoes...</p>
              ) : settingsError ? (
                <p className="text-red-300">{settingsError}</p>
              ) : settings ? (
                <div className="space-y-6">
                  <div className="bg-dark-2/80 backdrop-blur-sm border border-white/30 rounded-lg p-4">
                    <p className="text-white mb-2">
                      <span className="font-semibold">Email:</span> {settings.email}
                    </p>
                    <p className="text-white/90">
                      Voce possui <span className="font-semibold">{settings.totalAccounts}</span> conta(s) neste email,
                      pode criar mais <span className="font-semibold">{settings.remainingAccounts}</span>.
                    </p>
                  </div>

                  <form
                    onSubmit={handleChangePassword}
                    className="bg-dark-2/80 backdrop-blur-sm border border-white/30 rounded-lg p-4 space-y-4"
                  >
                    <h4 className="text-xl font-bold text-white">Alterar senha</h4>

                    {changePasswordError && (
                      <p className="text-red-300 text-sm">{changePasswordError}</p>
                    )}
                    {changePasswordMessage && (
                      <p className="text-emerald-300 text-sm">{changePasswordMessage}</p>
                    )}

                    <div>
                      <label className="block text-sm font-medium text-white mb-2" htmlFor="current-password">
                        Senha atual
                      </label>
                      <input
                        id="current-password"
                        type="password"
                        value={currentPassword}
                        onChange={(event) => setCurrentPassword(event.target.value)}
                        className="w-full px-4 py-2 bg-dark-3 border border-white/30 rounded-md text-white focus:outline-none focus:border-white focus:ring-1 focus:ring-white transition-all"
                        required
                        autoComplete="current-password"
                      />
                    </div>

                    <div>
                      <label className="block text-sm font-medium text-white mb-2" htmlFor="new-password">
                        Nova senha
                      </label>
                      <input
                        id="new-password"
                        type="password"
                        value={newPassword}
                        onChange={(event) => setNewPassword(event.target.value)}
                        className="w-full px-4 py-2 bg-dark-3 border border-white/30 rounded-md text-white focus:outline-none focus:border-white focus:ring-1 focus:ring-white transition-all"
                        required
                        autoComplete="new-password"
                      />
                    </div>

                    <div>
                      <label className="block text-sm font-medium text-white mb-2" htmlFor="confirm-password">
                        Confirmar nova senha
                      </label>
                      <input
                        id="confirm-password"
                        type="password"
                        value={confirmPassword}
                        onChange={(event) => setConfirmPassword(event.target.value)}
                        className="w-full px-4 py-2 bg-dark-3 border border-white/30 rounded-md text-white focus:outline-none focus:border-white focus:ring-1 focus:ring-white transition-all"
                        required
                        autoComplete="new-password"
                      />
                    </div>

                    <button
                      type="submit"
                      disabled={changePasswordLoading}
                      className="w-full py-3 bg-[#7060FF] hover:bg-[#5a4dd9] disabled:opacity-70 text-white font-bold rounded-md transition-all duration-200"
                    >
                      {changePasswordLoading ? 'Salvando...' : 'Salvar nova senha'}
                    </button>
                  </form>
                </div>
              ) : null}
            </div>
          )}
        </div>
      </div>
    </section>
  )
}

export default Dashboard
