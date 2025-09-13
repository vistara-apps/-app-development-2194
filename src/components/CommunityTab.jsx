import React, { useState, useEffect } from 'react'
import { fetchCommunityData } from '../services/api'
import CommunityFeedItem from './CommunityFeedItem'
import { Users, MessageCircle, TrendingUp, Filter } from 'lucide-react'

const CommunityTab = () => {
  const [communityData, setCommunityData] = useState([])
  const [loading, setLoading] = useState(false)
  const [filter, setFilter] = useState('all')

  useEffect(() => {
    loadCommunityData()
  }, [])

  const loadCommunityData = async () => {
    try {
      setLoading(true)
      const data = await fetchCommunityData('bitcoin')
      setCommunityData(data)
    } catch (error) {
      console.error('Error loading community data:', error)
    } finally {
      setLoading(false)
    }
  }

  const filteredData = communityData.filter(post => {
    if (filter === 'all') return true
    return post.sentiment === filter
  })

  if (loading) {
    return (
      <div className="space-y-4">
        {[...Array(3)].map((_, i) => (
          <div key={i} className="bg-surface p-4 rounded-lg shadow-card animate-pulse">
            <div className="flex items-center space-x-3 mb-3">
              <div className="w-8 h-8 bg-gray-200 rounded-full"></div>
              <div className="flex-1">
                <div className="h-4 bg-gray-200 rounded w-1/4 mb-1"></div>
                <div className="h-3 bg-gray-200 rounded w-1/6"></div>
              </div>
            </div>
            <div className="space-y-2">
              <div className="h-4 bg-gray-200 rounded"></div>
              <div className="h-4 bg-gray-200 rounded w-3/4"></div>
            </div>
          </div>
        ))}
      </div>
    )
  }

  return (
    <div className="space-y-6 animate-fade-in">
      {/* Header */}
      <div className="bg-surface p-6 rounded-lg shadow-card">
        <div className="flex items-center space-x-3 mb-4">
          <div className="p-2 bg-primary/10 rounded-md">
            <Users className="w-6 h-6 text-primary" />
          </div>
          <div>
            <h1 className="text-heading">Community Insights</h1>
            <p className="text-caption text-gray-600">Learn from the collective wisdom of crypto enthusiasts</p>
          </div>
        </div>

        {/* Stats */}
        <div className="grid grid-cols-3 gap-4">
          <div className="text-center">
            <div className="text-display font-semibold text-gray-900">24.8K</div>
            <div className="text-caption text-gray-600">Active Users</div>
          </div>
          <div className="text-center">
            <div className="text-display font-semibold text-gray-900">156</div>
            <div className="text-caption text-gray-600">Posts Today</div>
          </div>
          <div className="text-center">
            <div className="text-display font-semibold text-positive">+68%</div>
            <div className="text-caption text-gray-600">Bullish Sentiment</div>
          </div>
        </div>
      </div>

      {/* Filters */}
      <div className="bg-surface p-4 rounded-lg shadow-card">
        <div className="flex items-center justify-between mb-3">
          <h2 className="text-body font-semibold">Community Feed</h2>
          <Filter className="w-5 h-5 text-gray-500" />
        </div>
        <div className="flex space-x-2">
          {['all', 'positive', 'neutral', 'negative'].map((filterOption) => (
            <button
              key={filterOption}
              onClick={() => setFilter(filterOption)}
              className={`px-3 py-1 rounded-md text-caption font-medium transition-colors ${
                filter === filterOption
                  ? 'bg-primary text-white'
                  : 'bg-gray-100 text-gray-600 hover:bg-gray-200'
              }`}
            >
              {filterOption.charAt(0).toUpperCase() + filterOption.slice(1)}
            </button>
          ))}
        </div>
      </div>

      {/* Community Feed */}
      <div className="space-y-4">
        {filteredData.map((post) => (
          <CommunityFeedItem key={post.postId} post={post} variant="post" />
        ))}
      </div>

      {/* Engagement Prompt */}
      <div className="bg-primary/10 border border-primary/20 rounded-lg p-6">
        <div className="flex items-center space-x-3 mb-3">
          <MessageCircle className="w-6 h-6 text-primary" />
          <h3 className="text-heading text-primary">Join the Conversation</h3>
        </div>
        <p className="text-body text-gray-700 mb-4">
          Share your insights and connect with other crypto enthusiasts. Your perspective matters!
        </p>
        <button className="bg-primary text-white px-4 py-2 rounded-md text-body font-medium hover:bg-primary/90 transition-colors">
          Share Insight
        </button>
      </div>
    </div>
  )
}

export default CommunityTab