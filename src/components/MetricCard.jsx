import React from 'react'

const MetricCard = ({ title, value, icon: Icon, variant = 'default', color = 'primary' }) => {
  const getColorClasses = () => {
    switch (color) {
      case 'positive':
        return 'text-positive bg-positive/10'
      case 'negative':
        return 'text-negative bg-negative/10'
      default:
        return 'text-primary bg-primary/10'
    }
  }

  return (
    <div className={`bg-surface p-4 rounded-lg shadow-card ${variant === 'featured' ? 'border-l-4 border-l-accent' : ''}`}>
      <div className="flex items-center justify-between mb-2">
        <span className="text-caption text-gray-600">{title}</span>
        <div className={`p-2 rounded-md ${getColorClasses()}`}>
          <Icon className="w-4 h-4" />
        </div>
      </div>
      <div className="text-display font-semibold text-gray-900">
        {value}
      </div>
    </div>
  )
}

export default MetricCard