import { useCallback, useEffect, useMemo, useState } from 'react'
import { setSessionToken } from '../utils/authSession'

interface AccountProps {
  onLogin: (accountName: string) => void
  isLoggedIn?: boolean
  onAccessDashboard?: () => void
}

function Account({ onLogin, isLoggedIn = false, onAccessDashboard }: AccountProps) {
  const [view, setView] = useState<'login' | 'register' | 'forgot' | 'reset'>('login')
  const [isSubmitting, setIsSubmitting] = useState(false)
  const [error, setError] = useState('')
  const [success, setSuccess] = useState('')
  const [login, setLogin] = useState('')
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [confirmPassword, setConfirmPassword] = useState('')
  const [acceptedServerRules, setAcceptedServerRules] = useState(false)
  const [forgotEmail, setForgotEmail] = useState('')
  const [resetToken, setResetToken] = useState(() => {
    if (typeof window === 'undefined') return ''
    const params = new URLSearchParams(window.location.search)
    return (params.get('resetToken') || '').trim()
  })
  const [resetLoginFromLink, setResetLoginFromLink] = useState(() => {
    if (typeof window === 'undefined') return ''
    const params = new URLSearchParams(window.location.search)
    return (params.get('login') || '').trim()
  })
  const [resetAccounts, setResetAccounts] = useState<string[]>([])
  const [selectedResetLogin, setSelectedResetLogin] = useState('')

  const apiBaseUrl = useMemo(
    () => import.meta.env.VITE_TOP_SERVER_API_BASE_URL || '/api',
    []
  )

  async function handleLogin(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault()
    setError('')
    setSuccess('')
    setIsSubmitting(true)
    try {
      const response = await fetch(`${apiBaseUrl}/login`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        credentials: 'include',
        body: JSON.stringify({ login, password }),
      })
      const payload = await response.json().catch(() => ({}))
      if (!response.ok) {
        setError(payload?.error || 'Nao foi possivel realizar o login.')
        return
      }
      if (typeof payload?.token === 'string' && payload.token) {
        setSessionToken(payload.token)
      }
      onLogin(payload?.login || login)
    } catch {
      setError('Falha de conexao com o servidor.')
    } finally {
      setIsSubmitting(false)
    }
  }

  async function handleRegister(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault()
    setError('')
    setSuccess('')
    if (password !== confirmPassword) {
      setError('As senhas nao conferem.')
      return
    }
    setIsSubmitting(true)
    try {
      const response = await fetch(`${apiBaseUrl}/register`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        credentials: 'include',
        body: JSON.stringify({ login, email, password }),
      })
      const payload = await response.json().catch(() => ({}))
      if (!response.ok) {
        setError(payload?.error || 'Nao foi possivel criar a conta.')
        return
      }
      if (typeof payload?.token === 'string' && payload.token) {
        setSessionToken(payload.token)
      }
      setSuccess('Conta criada com sucesso! Redirecionando para o dashboard...')
      setPassword('')
      setConfirmPassword('')
      onLogin(payload?.login || login)
    } catch {
      setError('Falha de conexao com o servidor.')
    } finally {
      setIsSubmitting(false)
    }
  }

  async function handleForgotPassword(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault()
    setError('')
    setSuccess('')
    setIsSubmitting(true)
    try {
      const response = await fetch(`${apiBaseUrl}/auth/forgot-password/request`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        credentials: 'include',
        body: JSON.stringify({ email: forgotEmail }),
      })
      const payload = await response.json().catch(() => ({}))
      if (!response.ok) {
        setError(payload?.error || 'Nao foi possivel iniciar a recuperacao.')
        return
      }
      setSuccess(payload?.message || 'Se o email existir, um link foi enviado.')
    } catch {
      setError('Falha de conexao com o servidor.')
    } finally {
      setIsSubmitting(false)
    }
  }

  const loadResetAccounts = useCallback(async () => {
    if (!resetToken) {
      setError('Token de recuperacao nao encontrado na URL.')
      return
    }
    setError('')
    setSuccess('')
    setIsSubmitting(true)
    try {
      const response = await fetch(
        `${apiBaseUrl}/auth/forgot-password/accounts?token=${encodeURIComponent(resetToken)}`,
        { method: 'GET', credentials: 'include' }
      )
      const payload = await response.json().catch(() => ({}))
      if (!response.ok) {
        setError(payload?.error || 'Token invalido ou expirado.')
        return
      }
      const accounts = Array.isArray(payload?.accounts) ? payload.accounts : []
      setResetAccounts(accounts)
      if (accounts.length > 0) {
        const preselected = resetLoginFromLink && accounts.includes(resetLoginFromLink)
          ? resetLoginFromLink
          : accounts[0]
        setSelectedResetLogin(preselected)
      }
      setView('reset')
    } catch {
      setError('Falha de conexao com o servidor.')
    } finally {
      setIsSubmitting(false)
    }
  }, [apiBaseUrl, resetLoginFromLink, resetToken])

  useEffect(() => {
    if (!resetToken) return
    setView('reset')
    void loadResetAccounts()
  }, [loadResetAccounts, resetToken])

  async function handleResetPassword(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault()
    setError('')
    setSuccess('')
    if (password !== confirmPassword) {
      setError('As senhas nao conferem.')
      return
    }
    setIsSubmitting(true)
    try {
      const response = await fetch(`${apiBaseUrl}/auth/forgot-password/reset`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        credentials: 'include',
        body: JSON.stringify({
          token: resetToken,
          login: selectedResetLogin,
          newPassword: password,
        }),
      })
      const payload = await response.json().catch(() => ({}))
      if (!response.ok) {
        setError(payload?.error || 'Nao foi possivel redefinir a senha.')
        return
      }
      setSuccess(payload?.message || 'Senha alterada com sucesso.')
      setPassword('')
      setConfirmPassword('')
      setView('login')
      if (typeof window !== 'undefined') {
        const url = new URL(window.location.href)
        url.searchParams.delete('resetToken')
        window.history.replaceState({}, '', url.toString())
      }
      setResetToken('')
    } catch {
      setError('Falha de conexao com o servidor.')
    } finally {
      setIsSubmitting(false)
    }
  }

  return (
    <section 
      id="account" 
      className="relative min-h-screen min-h-[100dvh] flex items-center justify-center py-12 sm:py-20 px-4 flex-shrink-0"
      style={{
        backgroundImage: 'url(/img/bgadencastle.webp)',
        backgroundSize: 'cover',
        backgroundPosition: 'center',
        backgroundRepeat: 'no-repeat'
      }}
    >
      {/* Overlay escuro para melhorar legibilidade */}
      <div className="absolute inset-0 bg-[#1A1A1A]/80 z-0"></div>
      
      {/* Card de Login/Registro ou Botão de Acesso */}
      <div className="relative z-10 w-full max-w-md">
        <div className="bg-dark-2/95 backdrop-blur-sm border border-white/30 rounded-lg shadow-2xl p-5 sm:p-8">
          {isLoggedIn ? (
            <>
              <h2 className="text-3xl font-bold text-white mb-4 text-center">
                Welcome Back!
              </h2>
              <p className="text-white text-center mb-6">
                You are already logged in. Access your dashboard to manage your account.
              </p>
              <button
                onClick={onAccessDashboard}
                className="w-full py-3 bg-[#7060FF] hover:bg-[#5a4dd9] text-white font-bold rounded-md transition-all duration-200 hover:shadow-lg hover:shadow-[#7060FF]/50"
              >
                Access Dashboard
              </button>
            </>
          ) : (
            <>
              <h2 className="text-3xl font-bold text-white mb-6 text-center">
                {view === 'login' && 'Login'}
                {view === 'register' && 'Create Account'}
                {view === 'forgot' && 'Forgot Password'}
                {view === 'reset' && 'Reset Password'}
              </h2>
              {error && (
                <div className="mb-4 p-3 bg-red-500/20 border border-red-500/50 rounded-md text-red-300 text-sm">
                  {error}
                </div>
              )}
              {success && (
                <div className="mb-4 p-3 bg-emerald-500/20 border border-emerald-500/50 rounded-md text-emerald-200 text-sm">
                  {success}
                </div>
              )}

              {view === 'login' ? (
                <>
                  <form onSubmit={handleLogin} className="space-y-4">
                    <div>
                      <label htmlFor="login-login" className="block text-sm font-medium text-white mb-2">
                        Login
                      </label>
                      <input
                        type="text"
                        id="login-login"
                        name="login"
                        value={login}
                        onChange={(event) => setLogin(event.target.value)}
                        className="w-full px-4 py-2 bg-dark-3 border border-white/30 rounded-md text-white focus:outline-none focus:border-white focus:ring-1 focus:ring-white transition-all"
                        placeholder="Enter your login"
                        required
                        autoComplete="username"
                      />
                    </div>
                    <div>
                      <label htmlFor="login-password" className="block text-sm font-medium text-white mb-2">
                        Password
                      </label>
                      <input
                        type="password"
                        id="login-password"
                        name="password"
                        value={password}
                        onChange={(event) => setPassword(event.target.value)}
                        className="w-full px-4 py-2 bg-dark-3 border border-white/30 rounded-md text-white focus:outline-none focus:border-white focus:ring-1 focus:ring-white transition-all"
                        placeholder="Enter your password"
                        required
                        autoComplete="current-password"
                      />
                    </div>
                    <button
                      type="submit"
                      disabled={isSubmitting}
                      className="w-full py-3 bg-[#7060FF] hover:bg-[#5a4dd9] disabled:opacity-70 text-white font-bold rounded-md transition-all duration-200 hover:shadow-lg hover:shadow-[#7060FF]/50"
                    >
                      {isSubmitting ? 'Entrando...' : 'Login'}
                    </button>
                  </form>
                  <div className="mt-6 text-center">
                    <p className="text-white text-sm">
                      Don&apos;t have an account yet?{' '}
                      <button
                        type="button"
                        onClick={() => {
                          setView('register')
                          setError('')
                          setSuccess('')
                          setPassword('')
                          setConfirmPassword('')
                        }}
                        className="text-white hover:text-white-light font-medium underline transition-colors"
                      >
                        Create Account
                      </button>
                    </p>
                    <button
                      type="button"
                      onClick={() => {
                        setView('forgot')
                        setError('')
                        setSuccess('')
                      }}
                      className="mt-2 text-white/80 hover:text-white text-sm underline transition-colors"
                    >
                      Esqueci minha senha
                    </button>
                  </div>
                </>
              ) : view === 'register' ? (
                <>
                  <form onSubmit={handleRegister} className="space-y-4">
                    <div>
                      <label htmlFor="register-email" className="block text-sm font-medium text-white mb-2">
                        Email
                      </label>
                      <input
                        type="email"
                        id="register-email"
                        name="email"
                        value={email}
                        onChange={(event) => setEmail(event.target.value)}
                        className="w-full px-4 py-2 bg-dark-3 border border-white/30 rounded-md text-white focus:outline-none focus:border-white focus:ring-1 focus:ring-white transition-all"
                        placeholder="Enter your email"
                        required
                        autoComplete="email"
                      />
                    </div>
                    <div>
                      <label htmlFor="register-login" className="block text-sm font-medium text-white mb-2">
                        Login
                      </label>
                      <input
                        type="text"
                        id="register-login"
                        name="login"
                        value={login}
                        onChange={(event) => setLogin(event.target.value)}
                        className="w-full px-4 py-2 bg-dark-3 border border-white/30 rounded-md text-white focus:outline-none focus:border-white focus:ring-1 focus:ring-white transition-all"
                        placeholder="Enter your login"
                        required
                        autoComplete="username"
                      />
                    </div>
                    <div>
                      <label htmlFor="register-password" className="block text-sm font-medium text-white mb-2">
                        Password
                      </label>
                      <input
                        type="password"
                        id="register-password"
                        name="password"
                        value={password}
                        onChange={(event) => setPassword(event.target.value)}
                        className="w-full px-4 py-2 bg-dark-3 border border-white/30 rounded-md text-white focus:outline-none focus:border-white focus:ring-1 focus:ring-white transition-all"
                        placeholder="Enter your password"
                        required
                        autoComplete="new-password"
                      />
                    </div>
                    <div>
                      <label htmlFor="register-confirm-password" className="block text-sm font-medium text-white mb-2">
                        Confirm Password
                      </label>
                      <input
                        type="password"
                        id="register-confirm-password"
                        name="confirmPassword"
                        value={confirmPassword}
                        onChange={(event) => setConfirmPassword(event.target.value)}
                        className="w-full px-4 py-2 bg-dark-3 border border-white/30 rounded-md text-white focus:outline-none focus:border-white focus:ring-1 focus:ring-white transition-all"
                        placeholder="Confirm your password"
                        required
                        autoComplete="new-password"
                      />
                    </div>
                    <label className="flex items-start gap-2 text-sm text-white/90">
                      <input
                        type="checkbox"
                        checked={acceptedServerRules}
                        onChange={(event) => setAcceptedServerRules(event.target.checked)}
                        className="mt-0.5 h-4 w-4 rounded border-white/40 bg-dark-3 text-[#7060FF] focus:ring-[#7060FF]"
                      />
                      <span>I have read and agree with the server rules.</span>
                    </label>
                    <button
                      type="submit"
                      disabled={isSubmitting || !acceptedServerRules}
                      className="w-full py-3 bg-[#7060FF] hover:bg-[#5a4dd9] disabled:opacity-70 text-white font-bold rounded-md transition-all duration-200 hover:shadow-lg hover:shadow-[#7060FF]/50"
                    >
                      {isSubmitting ? 'Criando conta...' : 'Create Account'}
                    </button>
                  </form>
                  <div className="mt-6 text-center">
                    <p className="text-white text-sm">
                      Already have an account?{' '}
                      <button
                        type="button"
                        onClick={() => {
                          setView('login')
                          setError('')
                          setSuccess('')
                          setPassword('')
                          setConfirmPassword('')
                          setAcceptedServerRules(false)
                        }}
                        className="text-white hover:text-white-light font-medium underline transition-colors"
                      >
                        Login here
                      </button>
                    </p>
                  </div>
                </>
              ) : view === 'forgot' ? (
                <>
                  <form onSubmit={handleForgotPassword} className="space-y-4">
                    <div>
                      <label htmlFor="forgot-email" className="block text-sm font-medium text-white mb-2">
                        Email da conta
                      </label>
                      <input
                        type="email"
                        id="forgot-email"
                        name="forgotEmail"
                        value={forgotEmail}
                        onChange={(event) => setForgotEmail(event.target.value)}
                        className="w-full px-4 py-2 bg-dark-3 border border-white/30 rounded-md text-white focus:outline-none focus:border-white focus:ring-1 focus:ring-white transition-all"
                        placeholder="Enter your email"
                        required
                        autoComplete="email"
                      />
                    </div>
                    <button
                      type="submit"
                      disabled={isSubmitting}
                      className="w-full py-3 bg-[#7060FF] hover:bg-[#5a4dd9] disabled:opacity-70 text-white font-bold rounded-md transition-all duration-200"
                    >
                      {isSubmitting ? 'Enviando...' : 'Enviar link de recuperacao'}
                    </button>
                  </form>
                  <div className="mt-6 text-center">
                    <button
                      type="button"
                      onClick={() => {
                        setView('login')
                        setResetLoginFromLink('')
                      }}
                      className="text-white hover:text-white-light font-medium underline transition-colors"
                    >
                      Voltar para login
                    </button>
                  </div>
                </>
              ) : (
                <>
                  {resetAccounts.length === 0 ? (
                    <button
                      type="button"
                      onClick={loadResetAccounts}
                      disabled={isSubmitting}
                      className="w-full py-3 bg-[#7060FF] hover:bg-[#5a4dd9] disabled:opacity-70 text-white font-bold rounded-md transition-all duration-200"
                    >
                      {isSubmitting ? 'Carregando...' : 'Carregar contas vinculadas ao token'}
                    </button>
                  ) : (
                    <form onSubmit={handleResetPassword} className="space-y-4">
                      <div>
                        <label htmlFor="reset-login" className="block text-sm font-medium text-white mb-2">
                          Conta
                        </label>
                        <select
                          id="reset-login"
                          value={selectedResetLogin}
                          onChange={(event) => setSelectedResetLogin(event.target.value)}
                          className="w-full px-4 py-2 bg-dark-3 border border-white/30 rounded-md text-white focus:outline-none focus:border-white focus:ring-1 focus:ring-white transition-all"
                        >
                          {resetAccounts.map((item) => (
                            <option key={item} value={item}>
                              {item}
                            </option>
                          ))}
                        </select>
                      </div>
                      <div>
                        <label htmlFor="reset-password" className="block text-sm font-medium text-white mb-2">
                          Nova senha
                        </label>
                        <input
                          type="password"
                          id="reset-password"
                          value={password}
                          onChange={(event) => setPassword(event.target.value)}
                          className="w-full px-4 py-2 bg-dark-3 border border-white/30 rounded-md text-white focus:outline-none focus:border-white focus:ring-1 focus:ring-white transition-all"
                          required
                        />
                      </div>
                      <div>
                        <label htmlFor="reset-confirm-password" className="block text-sm font-medium text-white mb-2">
                          Confirmar nova senha
                        </label>
                        <input
                          type="password"
                          id="reset-confirm-password"
                          value={confirmPassword}
                          onChange={(event) => setConfirmPassword(event.target.value)}
                          className="w-full px-4 py-2 bg-dark-3 border border-white/30 rounded-md text-white focus:outline-none focus:border-white focus:ring-1 focus:ring-white transition-all"
                          required
                        />
                      </div>
                      <button
                        type="submit"
                        disabled={isSubmitting || !selectedResetLogin}
                        className="w-full py-3 bg-[#7060FF] hover:bg-[#5a4dd9] disabled:opacity-70 text-white font-bold rounded-md transition-all duration-200"
                      >
                        {isSubmitting ? 'Salvando...' : 'Redefinir senha'}
                      </button>
                    </form>
                  )}
                  <div className="mt-6 text-center">
                    <button
                      type="button"
                      onClick={() => {
                        setView('login')
                        setResetLoginFromLink('')
                      }}
                      className="text-white hover:text-white-light font-medium underline transition-colors"
                    >
                      Voltar para login
                    </button>
                  </div>
                </>
              )}
            </>
          )}
        </div>
      </div>
    </section>
  )
}

export default Account
