import React, { createContext, useContext, useState, useEffect } from 'react'
import { fetchMarketData, generateInsights } from '../services/api'

const CryptoContext = createContext()

export const useCrypto = () => {
  const context = useContext(CryptoContext)
  if (!context) {
    throw new Error('useCrypto must be used within a CryptoProvider')
  }
  return context
}

export const CryptoProvider = ({ children }) => {
  const [marketData, setMarketData] = useState([])
  const [insights, setInsights] = useState([])
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState(null)
  const [user, setUser] = useState({
    userId: '1',
    preferences: {
      riskTolerance: 'medium',
      interests: ['bitcoin', 'ethereum']
    },
    subscriptionTier: 'free'
  })

  const loadMarketData = async () => {
    try {
      setLoading(true)
      setError(null)
      const data = await fetchMarketData()
      setMarketData(data)
    } catch (err) {
      setError('Failed to load market data')
      console.error('Error loading market data:', err)
    } finally {
      setLoading(false)
    }
  }

  const loadInsights = async (coinId) => {
    try {
      setLoading(true)
      const insight = await generateInsights(coinId, user.preferences)
      setInsights(prev => {
        const existing = prev.find(i => i.coinId === coinId)
        if (existing) {
          return prev.map(i => i.coinId === coinId ? insight : i)
        }
        return [...prev, insight]
      })
    } catch (err) {
      setError('Failed to generate insights')
      console.error('Error generating insights:', err)
    } finally {
      setLoading(false)
    }
  }

  useEffect(() => {
    loadMarketData()
  }, [])

  const value = {
    marketData,
    insights,
    loading,
    error,
    user,
    loadMarketData,
    loadInsights,
    setUser
  }

  return (
    <CryptoContext.Provider value={value}>
      {children}
    </CryptoContext.Provider>
  )
}