import React, { useState } from 'react'
import { useCrypto } from '../context/CryptoContext'
import InsightCard from './InsightCard'
import CoinCard from './CoinCard'
import { Sparkles, Clock, Bookmark } from 'lucide-react'

const InsightsTab = () => {
  const { marketData, insights, loading, loadInsights } = useCrypto()
  const [selectedCoin, setSelectedCoin] = useState(null)
  const [activeInsight, setActiveInsight] = useState(null)

  const handleCoinSelect = async (coin) => {
    setSelectedCoin(coin)
    await loadInsights(coin.id)
    const insight = insights.find(i => i.coinId === coin.id)
    setActiveInsight(insight)
  }

  const currentInsight = insights.find(i => i.coinId === selectedCoin?.id)

  return (
    <div className="space-y-6 animate-fade-in">
      {/* Header */}
      <div className="bg-surface p-6 rounded-lg shadow-card">
        <div className="flex items-center space-x-3 mb-4">
          <div className="p-2 bg-accent/10 rounded-md">
            <Sparkles className="w-6 h-6 text-accent" />
          </div>
          <div>
            <h1 className="text-heading">AI-Powered Insights</h1>
            <p className="text-caption text-gray-600">Personalized guidance for your crypto journey</p>
          </div>
        </div>
        
        {!selectedCoin && (
          <div className="bg-primary/10 border border-primary/20 rounded-lg p-4">
            <p className="text-body text-primary">
              Select a cryptocurrency below to get personalized AI insights and recommendations.
            </p>
          </div>
        )}
      </div>

      {/* Active Insight */}
      {selectedCoin && currentInsight && (
        <InsightCard 
          insight={currentInsight} 
          coin={selectedCoin}
          variant="guidance"
        />
      )}

      {/* Loading State */}
      {loading && selectedCoin && (
        <div className="bg-surface p-6 rounded-lg shadow-card">
          <div className="flex items-center space-x-3 mb-4">
            <div className="animate-spin w-6 h-6 border-2 border-primary border-t-transparent rounded-full"></div>
            <span className="text-body">Generating AI insights for {selectedCoin.name}...</span>
          </div>
          <div className="space-y-3">
            <div className="h-4 bg-gray-200 rounded animate-pulse"></div>
            <div className="h-4 bg-gray-200 rounded animate-pulse w-3/4"></div>
            <div className="h-4 bg-gray-200 rounded animate-pulse w-1/2"></div>
          </div>
        </div>
      )}

      {/* Recent Insights */}
      {insights.length > 0 && (
        <div className="space-y-4">
          <div className="flex items-center space-x-2">
            <Clock className="w-5 h-5 text-gray-500" />
            <h2 className="text-heading">Recent Insights</h2>
          </div>
          <div className="grid gap-4">
            {insights.slice(0, 3).map((insight) => {
              const coin = marketData.find(c => c.id === insight.coinId)
              return coin ? (
                <InsightCard 
                  key={insight.reportId}
                  insight={insight} 
                  coin={coin}
                  variant="alert"
                  onClick={() => {
                    setSelectedCoin(coin)
                    setActiveInsight(insight)
                  }}
                />
              ) : null
            })}
          </div>
        </div>
      )}

      {/* Coin Selection */}
      <div className="space-y-4">
        <h2 className="text-heading">Select Cryptocurrency for Analysis</h2>
        <div className="space-y-3">
          {marketData.map((coin) => (
            <CoinCard 
              key={coin.id} 
              coin={coin} 
              onClick={handleCoinSelect}
            />
          ))}
        </div>
      </div>

      {/* Subscription Prompt */}
      <div className="bg-accent/10 border border-accent/20 rounded-lg p-6">
        <div className="flex items-center justify-between">
          <div>
            <h3 className="text-heading text-accent">Unlock Premium Insights</h3>
            <p className="text-body text-gray-600 mt-1">
              Get advanced analytics, real-time alerts, and unlimited AI insights for $9.99/month.
            </p>
          </div>
          <button className="bg-accent text-white px-4 py-2 rounded-md text-body font-medium hover:bg-accent/90 transition-colors">
            Upgrade
          </button>
        </div>
      </div>
    </div>
  )
}

export default InsightsTab