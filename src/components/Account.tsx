import { useState } from 'react'

interface AccountProps {
  onLogin: (accountName: string) => void
  isLoggedIn?: boolean
  onAccessDashboard?: () => void
}

function Account({ onLogin, isLoggedIn = false, onAccessDashboard }: AccountProps) {
  const [isLogin, setIsLogin] = useState(true)
  const [error, setError] = useState('')
  const [formData, setFormData] = useState({
    account: '',
    password: '',
    confirmPassword: '',
    email: ''
  })

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value } = e.target
    setFormData(prev => ({
      ...prev,
      [name]: value
    }))
    setError('')
  }

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    if (isLogin) {
      // Hardcoded login: teste / teste
      if (formData.account === 'teste' && formData.password === 'teste') {
        onLogin('teste')
      } else {
        setError('Invalid account or password')
      }
    } else {
      // Registration logic
      if (formData.password !== formData.confirmPassword) {
        setError('Passwords do not match!')
        return
      }
      setError('Registration is currently disabled. Please use the test account: teste / teste')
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
                {isLogin ? 'Login' : 'Create Account'}
              </h2>

          {error && (
            <div className="mb-4 p-3 bg-red-500/20 border border-red-500/50 rounded-md text-red-300 text-sm">
              {error}
            </div>
          )}

          {isLogin ? (
            <>
              {/* Login Form */}
              <form onSubmit={handleSubmit} className="space-y-4">
                <div>
                  <label htmlFor="login-account" className="block text-sm font-medium text-white mb-2">
                    Account
                  </label>
                  <input
                    type="text"
                    id="login-account"
                    name="account"
                    value={formData.account}
                    onChange={handleInputChange}
                    className="w-full px-4 py-2 bg-dark-3 border border-white/30 rounded-md text-white focus:outline-none focus:border-white focus:ring-1 focus:ring-white transition-all"
                    placeholder="Enter your account"
                    required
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
                    value={formData.password}
                    onChange={handleInputChange}
                    className="w-full px-4 py-2 bg-dark-3 border border-white/30 rounded-md text-white focus:outline-none focus:border-white focus:ring-1 focus:ring-white transition-all"
                    placeholder="Enter your password"
                    required
                  />
                </div>

                <button
                  type="submit"
                  className="w-full py-3 bg-[#7060FF] hover:bg-[#5a4dd9] text-white font-bold rounded-md transition-all duration-200 hover:shadow-lg hover:shadow-[#7060FF]/50"
                >
                  Login
                </button>
              </form>

              {/* Link to create account */}
              <div className="mt-6 text-center">
                <p className="text-white text-sm">
                  Don't have an account yet?{' '}
                  <button
                    onClick={() => {
                      setIsLogin(false)
                      setFormData({ account: '', password: '', confirmPassword: '', email: '' })
                    }}
                    className="text-white hover:text-white-light font-medium underline transition-colors"
                  >
                    Create one here
                  </button>
                </p>
              </div>
            </>
          ) : (
            <>
              {/* Registration Form */}
              <form onSubmit={handleSubmit} className="space-y-4">
                <div>
                  <label htmlFor="register-account" className="block text-sm font-medium text-white mb-2">
                    Account
                  </label>
                  <input
                    type="text"
                    id="register-account"
                    name="account"
                    value={formData.account}
                    onChange={handleInputChange}
                    className="w-full px-4 py-2 bg-dark-3 border border-white/30 rounded-md text-white focus:outline-none focus:border-white focus:ring-1 focus:ring-white transition-all"
                    placeholder="Enter your account"
                    required
                  />
                </div>

                <div>
                  <label htmlFor="register-email" className="block text-sm font-medium text-white mb-2">
                    Email
                  </label>
                  <input
                    type="email"
                    id="register-email"
                    name="email"
                    value={formData.email}
                    onChange={handleInputChange}
                    className="w-full px-4 py-2 bg-dark-3 border border-white/30 rounded-md text-white focus:outline-none focus:border-white focus:ring-1 focus:ring-white transition-all"
                    placeholder="Enter your email"
                    required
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
                    value={formData.password}
                    onChange={handleInputChange}
                    className="w-full px-4 py-2 bg-dark-3 border border-white/30 rounded-md text-white focus:outline-none focus:border-white focus:ring-1 focus:ring-white transition-all"
                    placeholder="Enter your password"
                    required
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
                    value={formData.confirmPassword}
                    onChange={handleInputChange}
                    className="w-full px-4 py-2 bg-dark-3 border border-white/30 rounded-md text-white focus:outline-none focus:border-white focus:ring-1 focus:ring-white transition-all"
                    placeholder="Confirm your password"
                    required
                  />
                </div>

                <button
                  type="submit"
                  className="w-full py-3 bg-[#7060FF] hover:bg-[#5a4dd9] text-white font-bold rounded-md transition-all duration-200 hover:shadow-lg hover:shadow-[#7060FF]/50"
                >
                  Create Account
                </button>
              </form>

              {/* Link back to login */}
              <div className="mt-6 text-center">
                <p className="text-white text-sm">
                  Already have an account?{' '}
                  <button
                    onClick={() => {
                      setIsLogin(true)
                      setFormData({ account: '', password: '', confirmPassword: '', email: '' })
                    }}
                    className="text-white hover:text-white-light font-medium underline transition-colors"
                  >
                    Login here
                  </button>
                </p>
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
