import React, { useState, useEffect } from 'react'
import AppShell from './components/AppShell'
import MarketOverview from './components/MarketOverview'
import InsightsTab from './components/InsightsTab'
import CommunityTab from './components/CommunityTab'
import RiskTab from './components/RiskTab'
import { CryptoProvider } from './context/CryptoContext'

function App() {
  const [activeTab, setActiveTab] = useState('overview')

  const renderActiveTab = () => {
    switch (activeTab) {
      case 'overview':
        return <MarketOverview />
      case 'insights':
        return <InsightsTab />
      case 'community':
        return <CommunityTab />
      case 'risk':
        return <RiskTab />
      default:
        return <MarketOverview />
    }
  }

  return (
    <CryptoProvider>
      <AppShell activeTab={activeTab} onTabChange={setActiveTab}>
        {renderActiveTab()}
      </AppShell>
    </CryptoProvider>
  )
}

export default App