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

  const cardClass = 'relative overflow-hidden bg-black/30 backdrop-blur-xl border border-white/10 rounded-2xl shadow-[0_0_40px_rgba(0,0,0,0.35)] p-5 sm:p-8'
  const titleClass = 'font-cinzel text-3xl font-bold text-white mb-6 text-center tracking-wide drop-shadow-[0_0_10px_rgba(255,255,255,0.12)]'
  const inputClass = 'w-full px-4 py-3 bg-black/20 backdrop-blur-md border border-white/10 rounded-xl text-white placeholder:text-white/40 focus:outline-none focus:border-[#E8C97A]/60 focus:ring-1 focus:ring-[#C8A84B]/35 transition-all font-inter'
  const labelClass = 'block text-sm font-cinzel font-bold text-white/90 mb-2 tracking-wide'
  const primaryButtonClass = 'w-full py-3 rounded-xl bg-gradient-to-b from-[#D8B75A] to-[#8C681C] border border-[#E8C97A]/50 text-white font-cinzel font-bold tracking-wide transition-all duration-300 shadow-[0_0_22px_rgba(200,168,75,0.22)] hover:brightness-110 hover:shadow-[0_0_28px_rgba(200,168,75,0.35)] disabled:opacity-60 disabled:cursor-not-allowed'
  const linkButtonClass = 'text-[#F4D27A] hover:text-white font-medium underline underline-offset-4 transition-colors'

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
      className="relative min-h-screen min-h-[100dvh] flex items-center justify-center py-12 sm:py-20 px-4 flex-shrink-0 overflow-hidden font-cinzel"
      style={{
        backgroundImage: 'url(/img/bgadencastle.png)',
        backgroundSize: 'cover',
        backgroundPosition: 'center',
        backgroundRepeat: 'no-repeat'
      }}
    >
      {/* Overlay escuro para melhorar legibilidade */}
      <div className="absolute inset-0 bg-black/28 z-0" aria-hidden />
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,rgba(255,255,255,0.06)_0%,rgba(0,0,0,0.10)_45%,rgba(0,0,0,0.42)_100%)] z-0" aria-hidden />
      
      {/* Card de Login/Registro ou Botão de Acesso */}
      <div className="relative z-10 w-full max-w-md">
        <div className={cardClass}>
          <div className="absolute inset-0 bg-gradient-to-b from-white/[0.035] via-transparent to-black/15 pointer-events-none" aria-hidden />
          <div className="relative">
          {isLoggedIn ? (
            <>
              <h2 className={titleClass}>
                Welcome Back!
              </h2>
              <p className="text-white/75 text-center mb-6 font-inter leading-relaxed">
                You are already logged in. Access your dashboard to manage your account.
              </p>
              <button
                onClick={onAccessDashboard}
                className={primaryButtonClass}
              >
                Access Dashboard
              </button>
            </>
          ) : (
            <>
              <h2 className={titleClass}>
                {view === 'login' && 'Login'}
                {view === 'register' && 'Create Account'}
                {view === 'forgot' && 'Forgot Password'}
                {view === 'reset' && 'Reset Password'}
              </h2>
              {error && (
                <div className="mb-4 rounded-xl border border-red-400/20 bg-red-500/10 backdrop-blur-md px-4 py-3 text-sm text-red-100/90 font-inter">
                  {error}
                </div>
              )}
              {success && (
                <div className="mb-4 rounded-xl border border-emerald-400/20 bg-emerald-500/10 backdrop-blur-md px-4 py-3 text-sm text-emerald-100/90 font-inter">
                  {success}
                </div>
              )}

              {view === 'login' ? (
                <>
                  <form onSubmit={handleLogin} className="space-y-4 font-inter">
                    <div>
                      <label htmlFor="login-login" className={labelClass}>
                        Login
                      </label>
                      <input
                        type="text"
                        id="login-login"
                        name="login"
                        value={login}
                        onChange={(event) => setLogin(event.target.value)}
                        className={inputClass}
                        placeholder="Digite seu login"
                        required
                        autoComplete="username"
                      />
                    </div>
                    <div>
                      <label htmlFor="login-password" className={labelClass}>
                        Password
                      </label>
                      <input
                        type="password"
                        id="login-password"
                        name="password"
                        value={password}
                        onChange={(event) => setPassword(event.target.value)}
                        className={inputClass}
                        placeholder="Digite sua senha"
                        required
                        autoComplete="current-password"
                      />
                    </div>
                    <button
                      type="submit"
                      disabled={isSubmitting}
                      className={primaryButtonClass}
                    >
                      {isSubmitting ? 'Entrando...' : 'Login'}
                    </button>
                  </form>
                  <div className="mt-6 text-center">
                    <p className="text-white/75 text-sm font-inter">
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
                        className={linkButtonClass}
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
                      className="mt-2 text-white/70 hover:text-[#F4D27A] text-sm underline underline-offset-4 transition-colors"
                    >
                      Esqueci minha senha
                    </button>
                  </div>
                </>
              ) : view === 'register' ? (
                <>
                  <form onSubmit={handleRegister} className="space-y-4 font-inter">
                    <div>
                      <label htmlFor="register-email" className={labelClass}>
                        Email
                      </label>
                      <input
                        type="email"
                        id="register-email"
                        name="email"
                        value={email}
                        onChange={(event) => setEmail(event.target.value)}
                        className={inputClass}
                        placeholder="Enter your email"
                        required
                        autoComplete="email"
                      />
                    </div>
                    <div>
                      <label htmlFor="register-login" className={labelClass}>
                        Login
                      </label>
                      <input
                        type="text"
                        id="register-login"
                        name="login"
                        value={login}
                        onChange={(event) => setLogin(event.target.value)}
                        className={inputClass}
                        placeholder="Digite seu login"
                        required
                        autoComplete="username"
                      />
                    </div>
                    <div>
                      <label htmlFor="register-password" className={labelClass}>
                        Password
                      </label>
                      <input
                        type="password"
                        id="register-password"
                        name="password"
                        value={password}
                        onChange={(event) => setPassword(event.target.value)}
                        className={inputClass}
                        placeholder="Digite sua senha"
                        required
                        autoComplete="new-password"
                      />
                    </div>
                    <div>
                      <label htmlFor="register-confirm-password" className={labelClass}>
                        Confirm Password
                      </label>
                      <input
                        type="password"
                        id="register-confirm-password"
                        name="confirmPassword"
                        value={confirmPassword}
                        onChange={(event) => setConfirmPassword(event.target.value)}
                        className={inputClass}
                        placeholder="Confirm your password"
                        required
                        autoComplete="new-password"
                      />
                    </div>
                    <label className="flex items-start gap-2 text-sm text-white/80 font-inter">
                      <input
                        type="checkbox"
                        checked={acceptedServerRules}
                        onChange={(event) => setAcceptedServerRules(event.target.checked)}
                        className="mt-0.5 h-4 w-4 rounded border-white/30 bg-black/30 text-[#C8A84B] focus:ring-[#C8A84B]"
                      />
                      <span>I have read and agree with the server rules.</span>
                    </label>
                    <button
                      type="submit"
                      disabled={isSubmitting || !acceptedServerRules}
                      className={primaryButtonClass}
                    >
                      {isSubmitting ? 'Criando conta...' : 'Create Account'}
                    </button>
                  </form>
                  <div className="mt-6 text-center">
                    <p className="text-white/75 text-sm font-inter">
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
                        className={linkButtonClass}
                      >
                        Login here
                      </button>
                    </p>
                  </div>
                </>
              ) : view === 'forgot' ? (
                <>
                  <form onSubmit={handleForgotPassword} className="space-y-4 font-inter">
                    <div>
                      <label htmlFor="forgot-email" className={labelClass}>
                        Email da conta
                      </label>
                      <input
                        type="email"
                        id="forgot-email"
                        name="forgotEmail"
                        value={forgotEmail}
                        onChange={(event) => setForgotEmail(event.target.value)}
                        className={inputClass}
                        placeholder="Enter your email"
                        required
                        autoComplete="email"
                      />
                    </div>
                    <button
                      type="submit"
                      disabled={isSubmitting}
                      className={primaryButtonClass}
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
                      className={linkButtonClass}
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
                      className={primaryButtonClass}
                    >
                      {isSubmitting ? 'Carregando...' : 'Carregar contas vinculadas ao token'}
                    </button>
                  ) : (
                    <form onSubmit={handleResetPassword} className="space-y-4 font-inter">
                      <div>
                        <label htmlFor="reset-login" className={labelClass}>
                          Conta
                        </label>
                        <select
                          id="reset-login"
                          value={selectedResetLogin}
                          onChange={(event) => setSelectedResetLogin(event.target.value)}
                          className={inputClass}
                        >
                          {resetAccounts.map((item) => (
                            <option key={item} value={item}>
                              {item}
                            </option>
                          ))}
                        </select>
                      </div>
                      <div>
                        <label htmlFor="reset-password" className={labelClass}>
                          Nova senha
                        </label>
                        <input
                          type="password"
                          id="reset-password"
                          value={password}
                          onChange={(event) => setPassword(event.target.value)}
                          className={inputClass}
                          required
                        />
                      </div>
                      <div>
                        <label htmlFor="reset-confirm-password" className={labelClass}>
                          Confirmar nova senha
                        </label>
                        <input
                          type="password"
                          id="reset-confirm-password"
                          value={confirmPassword}
                          onChange={(event) => setConfirmPassword(event.target.value)}
                          className={inputClass}
                          required
                        />
                      </div>
                      <button
                        type="submit"
                        disabled={isSubmitting || !selectedResetLogin}
                        className={primaryButtonClass}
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
                      className={linkButtonClass}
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
      </div>
    </section>
  )
}

export default Account
