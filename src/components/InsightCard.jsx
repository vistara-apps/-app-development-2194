import React from 'react'
import RiskMeter from './RiskMeter'
import { Brain, Target, CheckCircle, AlertTriangle } from 'lucide-react'

const InsightCard = ({ insight, coin, variant = 'guidance', onClick }) => {
  const isAlert = variant === 'alert'
  
  return (
    <div 
      className={`bg-surface p-6 rounded-lg shadow-card ${onClick ? 'cursor-pointer hover:shadow-lg' : ''} ${
        isAlert ? 'border-l-4 border-l-accent' : ''
      }`}
      onClick={onClick}
    >
      {/* Header */}
      <div className="flex items-center justify-between mb-4">
        <div className="flex items-center space-x-3">
          <img 
            src={coin.image} 
            alt={coin.name}
            className="w-8 h-8 rounded-full"
            onError={(e) => {
              e.target.src = `https://via.placeholder.com/32/4F46E5/FFFFFF?text=${coin.symbol.toUpperCase()}`
            }}
          />
          <div>
            <h3 className="text-body font-semibold text-gray-900">{coin.name}</h3>
            <p className="text-caption text-gray-500">
              {new Date(insight.generatedAt).toLocaleDateString()}
            </p>
          </div>
        </div>
        <div className="flex items-center space-x-2">
          <Brain className="w-5 h-5 text-primary" />
          <RiskMeter score={insight.riskScore} size="sm" />
        </div>
      </div>

      {/* Analysis */}
      <div className="space-y-4">
        <div>
          <h4 className="text-caption font-semibold text-gray-700 mb-2 flex items-center">
            <Target className="w-4 h-4 mr-2" />
            AI Analysis
          </h4>
          <p className="text-body text-gray-800">{insight.insights.analysis}</p>
        </div>

        {/* Recommendation */}
        <div className="bg-primary/5 p-4 rounded-md">
          <h4 className="text-caption font-semibold text-primary mb-2">
            Recommendation
          </h4>
          <p className="text-body font-medium text-gray-800">
            {insight.insights.recommendation}
          </p>
        </div>

        {/* Next Steps */}
        <div>
          <h4 className="text-caption font-semibold text-gray-700 mb-2">
            Next Steps
          </h4>
          <ul className="space-y-2">
            {insight.insights.nextSteps.map((step, index) => (
              <li key={index} className="flex items-start space-x-2">
                <CheckCircle className="w-4 h-4 text-positive mt-0.5 flex-shrink-0" />
                <span className="text-body text-gray-700">{step}</span>
              </li>
            ))}
          </ul>
        </div>
      </div>

      {/* Actions */}
      {!onClick && (
        <div className="flex space-x-3 mt-6 pt-4 border-t border-gray-100">
          <button className="flex-1 bg-primary text-white py-2 px-4 rounded-md text-body font-medium hover:bg-primary/90 transition-colors">
            View Details
          </button>
          <button className="px-4 py-2 border border-gray-300 rounded-md text-body font-medium hover:bg-gray-50 transition-colors">
            Save
          </button>
        </div>
      )}
    </div>
  )
}

export default InsightCard