import { useState, useEffect } from 'react'
import './App.css'
import Header from './components/Header'
import Navbar from './components/Navbar'
import Footer from './components/Footer'
import StatScreen from './components/StatScreen'
import InvScreen from './components/InvScreen'
import DataScreen from './components/DataScreen'
import MapScreen from './components/MapScreen'
import RadioScreen from './components/RadioScreen'
import LoadingScreen from './components/LoadingScreen'

function App() {
  const [loading, setLoading] = useState(true)
  const [activeTab, setActiveTab] = useState('ABOUT')

  const tabs = ['ABOUT', 'SKILLS', 'EXPERIENCE', 'PROJECTS', 'EDUCATION']

  useEffect(() => {
    // Simulate initial load if needed, but LoadingScreen handles its own timing
  }, [])

  useEffect(() => {
    const handleKeyDown = (e) => {
      if (e.key === 'Tab') {
        e.preventDefault()
        setActiveTab(prev => {
          const currentIndex = tabs.indexOf(prev)
          const nextIndex = (currentIndex + 1) % tabs.length
          return tabs[nextIndex]
        })
      }
    }

    window.addEventListener('keydown', handleKeyDown)
    return () => window.removeEventListener('keydown', handleKeyDown)
  }, [])

  const renderScreen = () => {
    switch (activeTab) {
      case 'ABOUT': return <StatScreen />
      case 'SKILLS': return <InvScreen />
      case 'EXPERIENCE': return <DataScreen />
      case 'PROJECTS': return <MapScreen />
      case 'EDUCATION': return <RadioScreen />
      default: return <StatScreen />
    }
  }

  if (loading) {
    return <LoadingScreen onComplete={() => setLoading(false)} />
  }

  return (
    <div className="pipboy-container">
      <div className="crt-overlay"></div>
      <div className="scanline"></div>

      <div className="screen-bezel">
        <div className="screen-content">
          <Header activeTab={activeTab} />
          <Navbar activeTab={activeTab} setActiveTab={setActiveTab} />

          <main className="main-display" key={activeTab}>
            {renderScreen()}
          </main>

          <Footer />
        </div>
      </div>
    </div>
  )
}

export default App
