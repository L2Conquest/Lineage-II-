import { useState, useEffect } from 'react'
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
  const [showDashboard, setShowDashboard] = useState(false)

  // Check if user is logged in on mount (from localStorage or session)
  useEffect(() => {
    const savedLogin = localStorage.getItem('isLoggedIn')
    const savedAccount = localStorage.getItem('accountName')
    if (savedLogin === 'true' && savedAccount) {
      setIsLoggedIn(true)
      setAccountName(savedAccount)
    }
  }, [])

  const handleLogin = (name: string) => {
    setAccountName(name)
    setIsLoggedIn(true)
    localStorage.setItem('isLoggedIn', 'true')
    localStorage.setItem('accountName', name)
    // Redirect to dashboard after login
    setShowDashboard(true)
  }

  const handleLogout = () => {
    setIsLoggedIn(false)
    setAccountName('')
    setShowDashboard(false)
    localStorage.removeItem('isLoggedIn')
    localStorage.removeItem('accountName')
    window.location.hash = ''
    // Scroll to top when logging out
    window.scrollTo({ top: 0, behavior: 'smooth' })
  }

  const handleAccessDashboard = () => {
    setShowDashboard(true)
    window.location.hash = '#dashboard'
  }

  const handleBackToMain = () => {
    setShowDashboard(false)
    window.location.hash = ''
  }

  // Handle hash changes for navigation
  useEffect(() => {
    const handleHashChange = () => {
      const hash = window.location.hash
      if (hash === '#account' && isLoggedIn) {
        setShowDashboard(true)
      } else if (hash === '#dashboard' && isLoggedIn) {
        setShowDashboard(true)
      } else if (hash === '#account' && !isLoggedIn) {
        setShowDashboard(false)
      } else if (hash && hash !== '#account' && hash !== '#dashboard') {
        // If clicking other links, go back to main page
        setShowDashboard(false)
      }
    }

    window.addEventListener('hashchange', handleHashChange)
    handleHashChange() // Check initial hash

    return () => {
      window.removeEventListener('hashchange', handleHashChange)
    }
  }, [isLoggedIn])

  // If showing dashboard, render it as a separate page
  if (showDashboard && isLoggedIn) {
    return (
      <div className="h-screen bg-dark overflow-hidden flex flex-col">
        <Header isLoggedIn={isLoggedIn} onDashboardClick={handleAccessDashboard} />
        <main className="flex-1 overflow-y-auto scroll-smooth">
          <Dashboard accountName={accountName} onLogout={handleLogout} />
        </main>
      </div>
    )
  }

  // Main page with all sections
  return (
    <div className="h-screen bg-dark overflow-hidden flex flex-col">
      <Header isLoggedIn={isLoggedIn} onDashboardClick={handleAccessDashboard} />
      <main className="snap-y snap-mandatory overflow-y-scroll flex-1 scroll-smooth">
        <Hero />
        <Downloads />
        <InformacoesServidor />
        <Account 
          onLogin={handleLogin} 
          isLoggedIn={isLoggedIn}
          onAccessDashboard={handleAccessDashboard}
        />
      </main>
      <SocialIcons />
    </div>
  )
}

export default App
