import Header from './components/Header'
import Hero from './components/Hero'
import Downloads from './components/Downloads'
import Comunidade from './components/Comunidade'
import InformacoesServidor from './components/InformacoesServidor'

function App() {
  return (
    <div className="min-h-screen bg-dark">
      <Header />
      <main>
        <Hero />
        <Downloads />
        <Comunidade />
        <InformacoesServidor />
      </main>
    </div>
  )
}

export default App
