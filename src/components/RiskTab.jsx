import React, { useState } from 'react'
import { useCrypto } from '../context/CryptoContext'
import RiskMeter from './RiskMeter'
import CoinCard from './CoinCard'
import { Shield, AlertTriangle, CheckCircle, Info, Target } from 'lucide-react'

const RiskTab = () => {
  const { marketData } = useCrypto()
  const [selectedCoin, setSelectedCoin] = useState(null)

  const getRiskAssessment = (coin) => {
    // Simple risk scoring based on market cap and volatility
    let riskScore = 5 // Base score
    
    // Market cap risk (lower market cap = higher risk)
    if (coin.market_cap > 100e9) riskScore -= 2 // Top coins
    else if (coin.market_cap > 10e9) riskScore -= 1 // Large caps
    else if (coin.market_cap < 1e9) riskScore += 2 // Small caps
    
    // Price volatility risk
    const absChange = Math.abs(coin.price_change_percentage_24h)
    if (absChange > 10) riskScore += 2
    else if (absChange > 5) riskScore += 1
    else if (absChange < 2) riskScore -= 1
    
    // Clamp score between 1-10
    riskScore = Math.max(1, Math.min(10, riskScore))
    
    return {
      score: riskScore,
      volatility: absChange,
      marketCapRisk: coin.market_cap < 1e9 ? 'High' : coin.market_cap > 100e9 ? 'Low' : 'Medium',
      liquidityRisk: coin.total_volume < coin.market_cap * 0.1 ? 'High' : 'Low'
    }
  }

  const sortedCoins = [...marketData].sort((a, b) => {
    const riskA = getRiskAssessment(a)
    const riskB = getRiskAssessment(b)
    return riskA.score - riskB.score
  })

  return (
    <div className="space-y-6 animate-fade-in">
      {/* Header */}
      <div className="bg-surface p-6 rounded-lg shadow-card">
        <div className="flex items-center space-x-3 mb-4">
          <div className="p-2 bg-negative/10 rounded-md">
            <Shield className="w-6 h-6 text-negative" />
          </div>
          <div>
            <h1 className="text-heading">Risk Assessment</h1>
            <p className="text-caption text-gray-600">Understand and manage your crypto investment risks</p>
          </div>
        </div>

        <div className="bg-accent/10 border border-accent/20 rounded-lg p-4">
          <div className="flex items-start space-x-3">
            <Info className="w-5 h-5 text-accent mt-0.5" />
            <div>
              <p className="text-body text-gray-800">
                Risk scores are calculated based on market capitalization, volatility, and liquidity factors. 
                Always conduct your own research before investing.
              </p>
            </div>
          </div>
        </div>
      </div>

      {/* Selected Coin Analysis */}
      {selectedCoin && (
        <div className="bg-surface p-6 rounded-lg shadow-card">
          <h2 className="text-heading mb-4">Detailed Risk Analysis</h2>
          
          <div className="flex items-center space-x-4 mb-6">
            <img 
              src={selectedCoin.image} 
              alt={selectedCoin.name}
              className="w-12 h-12 rounded-full"
              onError={(e) => {
                e.target.src = `https://via.placeholder.com/48/4F46E5/FFFFFF?text=${selectedCoin.symbol.toUpperCase()}`
              }}
            />
            <div className="flex-1">
              <h3 className="text-body font-semibold text-gray-900">{selectedCoin.name}</h3>
              <p className="text-caption text-gray-500">{selectedCoin.symbol.toUpperCase()}</p>
            </div>
            <RiskMeter score={getRiskAssessment(selectedCoin).score} />
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {/* Risk Factors */}
            <div className="space-y-4">
              <h4 className="text-body font-semibold text-gray-900">Risk Factors</h4>
              
              <div className="space-y-3">
                <div className="flex items-center justify-between p-3 bg-gray-50 rounded-md">
                  <span className="text-body">Market Cap Risk</span>
                  <span className={`text-caption font-medium ${
                    getRiskAssessment(selectedCoin).marketCapRisk === 'Low' ? 'text-positive' :
                    getRiskAssessment(selectedCoin).marketCapRisk === 'Medium' ? 'text-accent' :
                    'text-negative'
                  }`}>
                    {getRiskAssessment(selectedCoin).marketCapRisk}
                  </span>
                </div>
                
                <div className="flex items-center justify-between p-3 bg-gray-50 rounded-md">
                  <span className="text-body">Volatility (24h)</span>
                  <span className="text-caption font-medium text-gray-900">
                    {getRiskAssessment(selectedCoin).volatility.toFixed(2)}%
                  </span>
                </div>
                
                <div className="flex items-center justify-between p-3 bg-gray-50 rounded-md">
                  <span className="text-body">Liquidity Risk</span>
                  <span className={`text-caption font-medium ${
                    getRiskAssessment(selectedCoin).liquidityRisk === 'Low' ? 'text-positive' : 'text-negative'
                  }`}>
                    {getRiskAssessment(selectedCoin).liquidityRisk}
                  </span>
                </div>
              </div>
            </div>

            {/* Risk Mitigation */}
            <div className="space-y-4">
              <h4 className="text-body font-semibold text-gray-900">Risk Mitigation Tips</h4>
              
              <div className="space-y-3">
                <div className="flex items-start space-x-3 p-3 bg-positive/10 rounded-md">
                  <CheckCircle className="w-5 h-5 text-positive mt-0.5" />
                  <span className="text-body text-gray-800">Diversify your portfolio across multiple assets</span>
                </div>
                
                <div className="flex items-start space-x-3 p-3 bg-positive/10 rounded-md">
                  <CheckCircle className="w-5 h-5 text-positive mt-0.5" />
                  <span className="text-body text-gray-800">Only invest what you can afford to lose</span>
                </div>
                
                <div className="flex items-start space-x-3 p-3 bg-positive/10 rounded-md">
                  <CheckCircle className="w-5 h-5 text-positive mt-0.5" />
                  <span className="text-body text-gray-800">Set stop-loss orders to limit downside</span>
                </div>
                
                <div className="flex items-start space-x-3 p-3 bg-positive/10 rounded-md">
                  <CheckCircle className="w-5 h-5 text-positive mt-0.5" />
                  <span className="text-body text-gray-800">Research fundamental analysis regularly</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Risk Ranking */}
      <div className="space-y-4">
        <div className="flex items-center space-x-2">
          <Target className="w-5 h-5 text-gray-500" />
          <h2 className="text-heading">Risk Ranking</h2>
        </div>
        
        <div className="space-y-3">
          {sortedCoins.map((coin) => {
            const riskAssessment = getRiskAssessment(coin)
            return (
              <div 
                key={coin.id}
                className="bg-surface p-4 rounded-lg shadow-card cursor-pointer hover:shadow-lg transition-shadow duration-150"
                onClick={() => setSelectedCoin(coin)}
              >
                <div className="flex items-center justify-between">
                  <div className="flex items-center space-x-3">
                    <img 
                      src={coin.image} 
                      alt={coin.name}
                      className="w-10 h-10 rounded-full"
                      onError={(e) => {
                        e.target.src = `https://via.placeholder.com/40/4F46E5/FFFFFF?text=${coin.symbol.toUpperCase()}`
                      }}
                    />
                    <div>
                      <h3 className="text-body font-semibold text-gray-900">{coin.name}</h3>
                      <p className="text-caption text-gray-500">
                        Market Cap: ${(coin.market_cap / 1e9).toFixed(1)}B
                      </p>
                    </div>
                  </div>
                  
                  <div className="text-right">
                    <RiskMeter score={riskAssessment.score} size="sm" />
                    <p className="text-caption text-gray-500 mt-1">
                      Volatility: {riskAssessment.volatility.toFixed(1)}%
                    </p>
                  </div>
                </div>
              </div>
            )
          })}
        </div>
      </div>

      {/* Educational Content */}
      <div className="bg-primary/10 border border-primary/20 rounded-lg p-6">
        <div className="flex items-center space-x-3 mb-3">
          <AlertTriangle className="w-6 h-6 text-primary" />
          <h3 className="text-heading text-primary">Risk Management Education</h3>
        </div>
        <p className="text-body text-gray-700 mb-4">
          Understanding risk is crucial for successful crypto investing. Learn about position sizing, 
          portfolio diversification, and risk-adjusted returns.
        </p>
        <button className="bg-primary text-white px-4 py-2 rounded-md text-body font-medium hover:bg-primary/90 transition-colors">
          Learn More
        </button>
      </div>
    </div>
  )
}

export default RiskTab