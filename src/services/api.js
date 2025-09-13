import axios from 'axios'

const COINGECKO_BASE_URL = 'https://api.coingecko.com/api/v3'

// Mock data for development since we can't use external APIs in this environment
const mockMarketData = [
  {
    id: 'bitcoin',
    symbol: 'btc',
    name: 'Bitcoin',
    image: 'https://assets.coingecko.com/coins/images/1/large/bitcoin.png',
    current_price: 43250.75,
    price_change_percentage_24h: 2.34,
    market_cap: 846789123456,
    total_volume: 28456789123,
    market_cap_rank: 1
  },
  {
    id: 'ethereum',
    symbol: 'eth',
    name: 'Ethereum',
    image: 'https://assets.coingecko.com/coins/images/279/large/ethereum.png',
    current_price: 2678.45,
    price_change_percentage_24h: -1.23,
    market_cap: 321456789123,
    total_volume: 15234567890,
    market_cap_rank: 2
  },
  {
    id: 'solana',
    symbol: 'sol',
    name: 'Solana',
    image: 'https://assets.coingecko.com/coins/images/4128/large/solana.png',
    current_price: 98.67,
    price_change_percentage_24h: 5.67,
    market_cap: 42345678901,
    total_volume: 2345678901,
    market_cap_rank: 5
  },
  {
    id: 'cardano',
    symbol: 'ada',
    name: 'Cardano',
    image: 'https://assets.coingecko.com/coins/images/975/large/cardano.png',
    current_price: 0.487,
    price_change_percentage_24h: -3.45,
    market_cap: 17234567890,
    total_volume: 567890123,
    market_cap_rank: 8
  },
  {
    id: 'polygon',
    symbol: 'matic',
    name: 'Polygon',
    image: 'https://assets.coingecko.com/coins/images/4713/large/polygon.png',
    current_price: 0.876,
    price_change_percentage_24h: 1.89,
    market_cap: 8123456789,
    total_volume: 456789012,
    market_cap_rank: 12
  }
]

export const fetchMarketData = async () => {
  try {
    // In a real app, this would make an actual API call
    // const response = await axios.get(`${COINGECKO_BASE_URL}/coins/markets`, {
    //   params: {
    //     vs_currency: 'usd',
    //     order: 'market_cap_desc',
    //     per_page: 50,
    //     page: 1,
    //     sparkline: false
    //   }
    // })
    // return response.data
    
    // Simulate API delay
    await new Promise(resolve => setTimeout(resolve, 1000))
    return mockMarketData
  } catch (error) {
    console.error('Error fetching market data:', error)
    throw error
  }
}

export const generateInsights = async (coinId, userPreferences) => {
  try {
    // Mock AI-generated insights
    const insightTemplates = {
      bitcoin: {
        analysis: "Bitcoin shows strong institutional adoption momentum with recent ETF approvals. Technical indicators suggest a bullish trend continuation.",
        riskScore: 6,
        recommendation: "HOLD - Consider accumulating on dips below $42,000",
        nextSteps: ["Monitor institutional flow data", "Watch key resistance at $45,000"]
      },
      ethereum: {
        analysis: "Ethereum's upcoming upgrades and growing DeFi ecosystem provide strong fundamental support despite short-term volatility.",
        riskScore: 7,
        recommendation: "BUY - Strong fundamental value at current levels",
        nextSteps: ["Track Ethereum 2.0 progress", "Monitor gas fee trends"]
      },
      solana: {
        analysis: "Solana demonstrates impressive growth in NFT and DeFi sectors. Network improvements addressing stability concerns.",
        riskScore: 8,
        recommendation: "SPECULATIVE BUY - High growth potential with elevated risk",
        nextSteps: ["Monitor network uptime", "Track developer adoption"]
      },
      cardano: {
        analysis: "Cardano's methodical approach to development shows promise, but adoption lags behind competitors.",
        riskScore: 7,
        recommendation: "WATCH - Wait for clearer adoption signals",
        nextSteps: ["Monitor smart contract deployment", "Track ecosystem growth"]
      },
      polygon: {
        analysis: "Polygon benefits from Ethereum scaling demand and enterprise partnerships. Strong technical momentum.",
        riskScore: 6,
        recommendation: "BUY - Well-positioned for Ethereum ecosystem growth",
        nextSteps: ["Watch Ethereum scaling developments", "Monitor partnership announcements"]
      }
    }

    await new Promise(resolve => setTimeout(resolve, 1500))
    
    const template = insightTemplates[coinId] || {
      analysis: "Market analysis in progress. Limited data available for comprehensive assessment.",
      riskScore: 5,
      recommendation: "RESEARCH - Gather more information before investing",
      nextSteps: ["Conduct fundamental analysis", "Review market sentiment"]
    }

    return {
      reportId: `report_${coinId}_${Date.now()}`,
      coinId,
      reportType: 'ai_analysis',
      generatedAt: new Date().toISOString(),
      insights: template,
      riskScore: template.riskScore
    }
  } catch (error) {
    console.error('Error generating insights:', error)
    throw error
  }
}

export const fetchCommunityData = async (coinId) => {
  // Mock community sentiment data
  const mockCommunityData = [
    {
      postId: '1',
      userId: 'user1',
      coinId: coinId,
      content: 'BTC looking strong above $43k resistance. Institutional buying continues.',
      timestamp: new Date(Date.now() - 3600000).toISOString(),
      sentiment: 'positive',
      author: 'CryptoAnalyst',
      likes: 24
    },
    {
      postId: '2',
      userId: 'user2',
      coinId: coinId,
      content: 'ETH gas fees are dropping significantly. Great sign for adoption.',
      timestamp: new Date(Date.now() - 7200000).toISOString(),
      sentiment: 'positive',
      author: 'EthMaxi',
      likes: 18
    },
    {
      postId: '3',
      userId: 'user3',
      coinId: coinId,
      content: 'Market volatility increasing. Consider taking some profits here.',
      timestamp: new Date(Date.now() - 10800000).toISOString(),
      sentiment: 'neutral',
      author: 'RiskManager',
      likes: 12
    }
  ]

  await new Promise(resolve => setTimeout(resolve, 800))
  return mockCommunityData
}