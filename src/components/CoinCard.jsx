import React from 'react'
import { TrendingUp, TrendingDown } from 'lucide-react'

const CoinCard = ({ coin, onClick }) => {
  const isPositive = coin.price_change_percentage_24h > 0
  
  return (
    <div 
      className="bg-surface p-4 rounded-lg shadow-card cursor-pointer hover:shadow-lg transition-shadow duration-150"
      onClick={() => onClick?.(coin)}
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
            <p className="text-caption text-gray-500">{coin.symbol.toUpperCase()}</p>
          </div>
        </div>
        
        <div className="text-right">
          <p className="text-body font-semibold text-gray-900">
            ${coin.current_price.toLocaleString()}
          </p>
          <div className={`flex items-center space-x-1 ${isPositive ? 'text-positive' : 'text-negative'}`}>
            {isPositive ? <TrendingUp className="w-4 h-4" /> : <TrendingDown className="w-4 h-4" />}
            <span className="text-caption font-medium">
              {Math.abs(coin.price_change_percentage_24h).toFixed(2)}%
            </span>
          </div>
        </div>
      </div>
      
      <div className="mt-3 grid grid-cols-2 gap-4 text-caption text-gray-600">
        <div>
          <span>Market Cap</span>
          <p className="font-semibold text-gray-900">
            ${(coin.market_cap / 1e9).toFixed(1)}B
          </p>
        </div>
        <div>
          <span>Volume 24h</span>
          <p className="font-semibold text-gray-900">
            ${(coin.total_volume / 1e6).toFixed(1)}M
          </p>
        </div>
      </div>
    </div>
  )
}

export default CoinCard