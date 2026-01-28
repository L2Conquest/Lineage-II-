import { useState } from 'react'
import Header from './components/Header'
import Hero from './components/Hero'
import Downloads from './components/Downloads'
import InformacoesServidor from './components/InformacoesServidor'
import Account from './components/Account'
import Dashboard from './components/Dashboard'
import SocialIcons from './components/SocialIcons'

function App() {
  const [isLoggedIn, setIsLoggedIn] = useState(false)
  const [accountName, setAccountName] = useState('')

  const handleLogin = (name: string) => {
    setAccountName(name)
    setIsLoggedIn(true)
  }

  const handleLogout = () => {
    setIsLoggedIn(false)
    setAccountName('')
    // Scroll to top when logging out
    window.scrollTo({ top: 0, behavior: 'smooth' })
  }

  return (
    <div className="h-screen bg-dark overflow-hidden flex flex-col">
      <Header />
      {isLoggedIn ? (
        <main className="snap-y snap-mandatory overflow-y-scroll flex-1 scroll-smooth">
          <Dashboard accountName={accountName} onLogout={handleLogout} />
        </main>
      ) : (
        <main className="snap-y snap-mandatory overflow-y-scroll flex-1 scroll-smooth">
          <Hero />
          <Downloads />
          <InformacoesServidor />
          <Account onLogin={handleLogin} />
        </main>
      )}
      <SocialIcons />
    </div>
  )
}

export default App
