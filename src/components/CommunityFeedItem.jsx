import React from 'react'
import { Heart, MessageCircle, Share, TrendingUp, TrendingDown, Minus } from 'lucide-react'

const CommunityFeedItem = ({ post, variant = 'post', onClick }) => {
  const getSentimentColor = (sentiment) => {
    switch (sentiment) {
      case 'positive':
        return 'text-positive'
      case 'negative':
        return 'text-negative'
      default:
        return 'text-gray-500'
    }
  }

  const getSentimentIcon = (sentiment) => {
    switch (sentiment) {
      case 'positive':
        return <TrendingUp className="w-4 h-4" />
      case 'negative':
        return <TrendingDown className="w-4 h-4" />
      default:
        return <Minus className="w-4 h-4" />
    }
  }

  const formatTimeAgo = (timestamp) => {
    const now = new Date()
    const postTime = new Date(timestamp)
    const diffInHours = Math.floor((now - postTime) / (1000 * 60 * 60))
    
    if (diffInHours < 1) return 'Just now'
    if (diffInHours < 24) return `${diffInHours}h ago`
    return `${Math.floor(diffInHours / 24)}d ago`
  }

  return (
    <div 
      className={`bg-surface p-4 rounded-lg shadow-card ${onClick ? 'cursor-pointer hover:shadow-lg' : ''} ${
        variant === 'analysis' ? 'border-l-4 border-l-accent' : ''
      }`}
      onClick={onClick}
    >
      {/* Header */}
      <div className="flex items-center justify-between mb-3">
        <div className="flex items-center space-x-3">
          <div className="w-8 h-8 bg-primary/10 rounded-full flex items-center justify-center">
            <span className="text-caption font-semibold text-primary">
              {post.author.charAt(0).toUpperCase()}
            </span>
          </div>
          <div>
            <p className="text-body font-semibold text-gray-900">{post.author}</p>
            <p className="text-caption text-gray-500">{formatTimeAgo(post.timestamp)}</p>
          </div>
        </div>
        
        <div className={`flex items-center space-x-1 ${getSentimentColor(post.sentiment)}`}>
          {getSentimentIcon(post.sentiment)}
          <span className="text-caption font-medium capitalize">{post.sentiment}</span>
        </div>
      </div>

      {/* Content */}
      <div className="mb-4">
        <p className="text-body text-gray-800">{post.content}</p>
      </div>

      {/* Actions */}
      <div className="flex items-center justify-between pt-3 border-t border-gray-100">
        <div className="flex items-center space-x-4">
          <button className="flex items-center space-x-2 text-gray-500 hover:text-positive transition-colors">
            <Heart className="w-4 h-4" />
            <span className="text-caption">{post.likes}</span>
          </button>
          <button className="flex items-center space-x-2 text-gray-500 hover:text-primary transition-colors">
            <MessageCircle className="w-4 h-4" />
            <span className="text-caption">Reply</span>
          </button>
        </div>
        
        <button className="text-gray-500 hover:text-primary transition-colors">
          <Share className="w-4 h-4" />
        </button>
      </div>
    </div>
  )
}

export default CommunityFeedItem