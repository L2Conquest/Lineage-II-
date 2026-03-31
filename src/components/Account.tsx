interface AccountProps {
  onLogin: (accountName: string) => void
  isLoggedIn?: boolean
  onAccessDashboard?: () => void
}

function Account({ onLogin, isLoggedIn = false, onAccessDashboard }: AccountProps) {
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
                Account Panel Preview
              </h2>
              <p className="text-white/85 text-center mb-4">
                O login real ainda nao esta habilitado. Esta secao mostra apenas o layout do painel.
              </p>
              <p className="text-white/70 text-center text-sm mb-6">
                Quando a autenticacao real for implementada, este acesso de demonstracao sera removido.
              </p>
              <button
                type="button"
                onClick={() => onLogin('Demo User')}
                className="w-full py-3 bg-[#7060FF] hover:bg-[#5a4dd9] text-white font-bold rounded-md transition-all duration-200 hover:shadow-lg hover:shadow-[#7060FF]/50"
              >
                Acessar painel de demonstracao
              </button>
            </>
          )}
        </div>
      </div>
    </section>
  )
}

export default Account
