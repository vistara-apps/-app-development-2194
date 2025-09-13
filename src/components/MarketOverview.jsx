import React from 'react'
import { useCrypto } from '../context/CryptoContext'
import MetricCard from './MetricCard'
import CoinCard from './CoinCard'
import { TrendingUp, TrendingDown, Activity, DollarSign } from 'lucide-react'

const MarketOverview = () => {
  const { marketData, loading, error } = useCrypto()

  if (loading) {
    return (
      <div className="space-y-6">
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
          {[...Array(4)].map((_, i) => (
            <div key={i} className="bg-surface p-4 rounded-lg shadow-card animate-pulse">
              <div className="h-4 bg-gray-200 rounded w-3/4 mb-2"></div>
              <div className="h-6 bg-gray-200 rounded w-1/2"></div>
            </div>
          ))}
        </div>
      </div>
    )
  }

  if (error) {
    return (
      <div className="bg-negative/10 border border-negative/20 rounded-lg p-4 text-center">
        <p className="text-negative">{error}</p>
      </div>
    )
  }

  const totalMarketCap = marketData.reduce((sum, coin) => sum + coin.market_cap, 0)
  const totalVolume = marketData.reduce((sum, coin) => sum + coin.total_volume, 0)
  const gainers = marketData.filter(coin => coin.price_change_percentage_24h > 0).length
  const losers = marketData.filter(coin => coin.price_change_percentage_24h < 0).length

  return (
    <div className="space-y-6 animate-fade-in">
      {/* Market Metrics */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        <MetricCard
          title="Market Cap"
          value={`$${(totalMarketCap / 1e12).toFixed(2)}T`}
          icon={DollarSign}
          variant="default"
        />
        <MetricCard
          title="24h Volume"
          value={`$${(totalVolume / 1e9).toFixed(1)}B`}
          icon={Activity}
          variant="default"
        />
        <MetricCard
          title="Gainers"
          value={gainers}
          icon={TrendingUp}
          variant="featured"
          color="positive"
        />
        <MetricCard
          title="Losers"
          value={losers}
          icon={TrendingDown}
          variant="featured"
          color="negative"
        />
      </div>

      {/* Market Sentiment */}
      <div className="bg-surface p-6 rounded-lg shadow-card">
        <h2 className="text-heading mb-4">Market Sentiment</h2>
        <div className="flex items-center justify-between mb-4">
          <span className="text-body">Overall sentiment</span>
          <span className="text-positive font-semibold">Bullish</span>
        </div>
        <div className="w-full bg-gray-200 rounded-full h-2">
          <div className="bg-positive h-2 rounded-full" style={{ width: '68%' }}></div>
        </div>
        <div className="flex justify-between text-caption mt-2">
          <span>Bearish</span>
          <span>68% Bullish</span>
        </div>
      </div>

      {/* Top Coins */}
      <div className="space-y-4">
        <h2 className="text-heading">Top Cryptocurrencies</h2>
        <div className="space-y-3">
          {marketData.map((coin) => (
            <CoinCard key={coin.id} coin={coin} />
          ))}
        </div>
      </div>
    </div>
  )
}

export default MarketOverview