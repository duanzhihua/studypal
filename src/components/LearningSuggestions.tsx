import { useState } from 'react'
import { Lightbulb, AlertTriangle, Sparkles, X, RefreshCw } from 'lucide-react'
import type { LearningSuggestion } from '../types/learning'
import { mockSuggestions } from '../lib/mockData'

const typeConfig = {
  tip: {
    icon: Lightbulb,
    color: 'blue',
    bgClass: 'bg-blue-50 dark:bg-blue-900/20',
    borderClass: 'border-blue-200 dark:border-blue-800',
    textClass: 'text-blue-800 dark:text-blue-200'
  },
  warning: {
    icon: AlertTriangle,
    color: 'orange',
    bgClass: 'bg-orange-50 dark:bg-orange-900/20',
    borderClass: 'border-orange-200 dark:border-orange-800',
    textClass: 'text-orange-800 dark:text-orange-200'
  },
  suggestion: {
    icon: Sparkles,
    color: 'purple',
    bgClass: 'bg-purple-50 dark:bg-purple-900/20',
    borderClass: 'border-purple-200 dark:border-purple-800',
    textClass: 'text-purple-800 dark:text-purple-200'
  }
} as const

interface LearningSuggestionsProps {
  suggestions?: LearningSuggestion[]
}

export function LearningSuggestions({ suggestions = mockSuggestions }: LearningSuggestionsProps) {
  const [displayedSuggestions, setDisplayedSuggestions] = useState<LearningSuggestion[]>(suggestions)
  const [isRefreshing, setIsRefreshing] = useState(false)

  const handleRefresh = () => {
    setIsRefreshing(true)
    setTimeout(() => {
      setDisplayedSuggestions([...mockSuggestions].sort(() => Math.random() - 0.5))
      setIsRefreshing(false)
    }, 500)
  }

  const handleDismiss = (id: string) => {
    setDisplayedSuggestions(prev => prev.filter(s => s.id !== id))
  }

  const handleDismissAll = () => {
    if (confirm('确定要忽略所有建议吗？')) {
      setDisplayedSuggestions([])
    }
  }

  if (displayedSuggestions.length === 0) {
    return (
      <div className="bg-white dark:bg-gray-800 rounded-xl p-6 shadow-sm">
        <h2 className="text-xl font-bold text-gray-900 dark:text-white mb-4">AI 学习建议</h2>
        <div className="text-center text-gray-500 dark:text-gray-400 py-8">
          暂无建议
        </div>
      </div>
    )
  }

  return (
    <div className="bg-white dark:bg-gray-800 rounded-xl p-6 shadow-sm">
      <div className="flex items-center justify-between mb-4">
        <h2 className="text-xl font-bold text-gray-900 dark:text-white">AI 学习建议</h2>
        <button
          onClick={handleRefresh}
          disabled={isRefreshing}
          className="p-2 rounded-lg hover:bg-gray-100 dark:hover:bg-gray-700 disabled:opacity-50"
        >
          <RefreshCw className={`w-5 h-5 text-gray-600 dark:text-gray-400 ${isRefreshing ? 'animate-spin' : ''}`} />
        </button>
      </div>

      <ul className="space-y-3">
        {displayedSuggestions.slice(0, 5).map((suggestion) => {
          const config = typeConfig[suggestion.type]
          const Icon = config.icon

          return (
            <li
              key={suggestion.id}
              className={`relative p-4 rounded-lg border ${config.bgClass} ${config.borderClass}`}
            >
              <div className="flex items-start gap-3">
                <Icon className={`w-5 h-5 ${config.textClass} flex-shrink-0 mt-0.5`} />
                <div className="flex-1 min-w-0">
                  <p className={`text-sm ${config.textClass}`}>
                    {suggestion.content}
                  </p>
                </div>
                <button
                  onClick={() => handleDismiss(suggestion.id)}
                  className="flex-shrink-0 p-1 hover:bg-black/5 dark:hover:bg-white/10 rounded"
                >
                  <X className="w-4 h-4 text-gray-500 dark:text-gray-400" />
                </button>
              </div>

              {suggestion.priority === 'high' && (
                <div className="mt-2 flex items-center gap-2">
                  <span className="px-2 py-0.5 text-xs font-medium bg-red-600 text-white rounded">
                    重要
                  </span>
                </div>
              )}
            </li>
          )
        })}
      </ul>

      {displayedSuggestions.length > 5 && (
        <button className="mt-4 text-sm text-indigo-600 dark:text-indigo-400 hover:underline">
          查看更多 ({displayedSuggestions.length - 5} 个)
        </button>
      )}

      {displayedSuggestions.length > 1 && (
        <button
          onClick={handleDismissAll}
          className="mt-4 text-sm text-gray-600 dark:text-gray-400 hover:underline"
        >
          全部忽略
        </button>
      )}
    </div>
  )
}
