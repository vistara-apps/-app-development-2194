import React from 'react'

const RiskMeter = ({ score, size = 'default' }) => {
  const getRiskLevel = (score) => {
    if (score <= 3) return { level: 'low', color: 'positive', label: 'Low' }
    if (score <= 7) return { level: 'medium', color: 'accent', label: 'Medium' }
    return { level: 'high', color: 'negative', label: 'High' }
  }

  const risk = getRiskLevel(score)
  const percentage = (score / 10) * 100

  const sizeClasses = {
    sm: 'w-16 h-2',
    default: 'w-24 h-3'
  }

  const textSize = size === 'sm' ? 'text-xs' : 'text-caption'

  return (
    <div className="flex items-center space-x-2">
      <div className={`bg-gray-200 rounded-full ${sizeClasses[size]}`}>
        <div 
          className={`h-full rounded-full transition-all duration-300 ${
            risk.color === 'positive' ? 'bg-positive' :
            risk.color === 'accent' ? 'bg-accent' :
            'bg-negative'
          }`}
          style={{ width: `${percentage}%` }}
        />
      </div>
      <span className={`font-medium ${textSize} ${
        risk.color === 'positive' ? 'text-positive' :
        risk.color === 'accent' ? 'text-accent' :
        'text-negative'
      }`}>
        {risk.label}
      </span>
    </div>
  )
}

export default RiskMeter