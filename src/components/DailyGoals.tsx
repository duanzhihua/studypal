import { useState, useEffect } from 'react'
import { Plus, Trash2 } from 'lucide-react'
import type { DailyGoal } from '../types/learning'
import { getGoals, saveGoals } from '../lib/storage'
import { mockInitialGoals } from '../lib/mockData'

export function DailyGoals() {
  const [goals, setGoals] = useState<DailyGoal[]>(() => {
    const savedGoals = getGoals()
    if (savedGoals.length === 0) {
      saveGoals(mockInitialGoals)
      return mockInitialGoals
    }
    return savedGoals
  })
  const [newGoalTitle, setNewGoalTitle] = useState('')
  const [showDeleteConfirm, setShowDeleteConfirm] = useState<string | null>(null)

  useEffect(() => {
    saveGoals(goals)
  }, [goals])

  const addGoal = () => {
    const trimmed = newGoalTitle.trim()
    if (!trimmed) return

    if (goals.some(g => g.title.toLowerCase() === trimmed.toLowerCase())) {
      alert('目标已存在')
      return
    }

    const newGoal: DailyGoal = {
      id: Date.now().toString(),
      title: trimmed,
      completed: false,
      createdAt: new Date().toISOString()
    }

    setGoals([newGoal, ...goals])
    setNewGoalTitle('')
  }

  const toggleGoal = (id: string) => {
    setGoals(goals.map(g =>
      g.id === id ? { ...g, completed: !g.completed } : g
    ))
  }

  const deleteGoal = (id: string) => {
    setGoals(goals.filter(g => g.id !== id))
    setShowDeleteConfirm(null)
  }

  const completedCount = goals.filter(g => g.completed).length
  const progress = goals.length > 0 ? (completedCount / goals.length) * 100 : 0
  const allCompleted = goals.length > 0 && completedCount === goals.length

  const getProgressColor = () => {
    if (progress < 34) return 'bg-red-500'
    if (progress < 67) return 'bg-yellow-500'
    return 'bg-green-500'
  }

  return (
    <div className="bg-white dark:bg-gray-800 rounded-xl p-6 shadow-sm">
      <div className="flex items-center justify-between mb-4">
        <h2 className="text-xl font-bold text-gray-900 dark:text-white">每日目标</h2>
        <span className="text-sm text-gray-600 dark:text-gray-400">
          {completedCount}/{goals.length}
        </span>
      </div>

      {goals.length > 0 && (
        <div className="mb-4">
          <div className="flex items-center justify-between text-sm mb-2">
            <span className="text-gray-600 dark:text-gray-400">完成进度</span>
            <span className="font-medium text-gray-900 dark:text-white">{Math.round(progress)}%</span>
          </div>
          <div className="w-full bg-gray-200 dark:bg-gray-700 rounded-full h-2">
            <div
              className={`h-2 rounded-full transition-all duration-300 ${getProgressColor()}`}
              style={{ width: `${progress}%` }}
            />
          </div>
          {allCompleted && (
            <p className="text-sm text-green-600 dark:text-green-400 mt-2">
              🎉 太棒了！所有目标已完成！
            </p>
          )}
        </div>
      )}

      <ul className="space-y-2 mb-4 max-h-64 overflow-y-auto">
        {goals.length === 0 ? (
          <li className="text-center text-gray-500 dark:text-gray-400 py-4">
            暂无目标
          </li>
        ) : (
          goals.slice(0, 10).map((goal) => (
            <li
              key={goal.id}
              className="flex items-center gap-3 p-3 rounded-lg hover:bg-gray-50 dark:hover:bg-gray-700/50 transition-colors group"
            >
              <input
                type="checkbox"
                checked={goal.completed}
                onChange={() => toggleGoal(goal.id)}
                className="w-5 h-5 rounded border-gray-300 text-indigo-600 focus:ring-indigo-500"
              />
              <span
                className={`flex-1 ${
                  goal.completed
                    ? 'line-through text-gray-400 dark:text-gray-500'
                    : 'text-gray-900 dark:text-white'
                }`}
              >
                {goal.title}
              </span>
              {showDeleteConfirm === goal.id ? (
                <div className="flex items-center gap-2">
                  <button
                    onClick={() => deleteGoal(goal.id)}
                    className="text-xs px-2 py-1 bg-red-600 text-white rounded hover:bg-red-700"
                  >
                    确认
                  </button>
                  <button
                    onClick={() => setShowDeleteConfirm(null)}
                    className="text-xs px-2 py-1 bg-gray-200 dark:bg-gray-700 text-gray-700 dark:text-gray-300 rounded hover:bg-gray-300 dark:hover:bg-gray-600"
                  >
                    取消
                  </button>
                </div>
              ) : (
                <button
                  onClick={() => setShowDeleteConfirm(goal.id)}
                  className="opacity-0 group-hover:opacity-100 p-1 text-gray-400 hover:text-red-600 transition-all"
                >
                  <Trash2 className="w-4 h-4" />
                </button>
              )}
            </li>
          ))
        )}
      </ul>

      {goals.length > 10 && (
        <button className="text-sm text-indigo-600 dark:text-indigo-400 hover:underline mb-4">
          查看更多 ({goals.length - 10} 个)
        </button>
      )}

      <div className="flex gap-2">
        <input
          type="text"
          value={newGoalTitle}
          onChange={(e) => setNewGoalTitle(e.target.value)}
          onKeyPress={(e) => e.key === 'Enter' && addGoal()}
          placeholder="添加新目标..."
          className="flex-1 px-4 py-2 border border-gray-300 dark:border-gray-600 rounded-lg focus:ring-2 focus:ring-indigo-500 focus:border-transparent bg-white dark:bg-gray-700 text-gray-900 dark:text-white"
        />
        <button
          onClick={addGoal}
          className="px-4 py-2 bg-indigo-600 text-white rounded-lg hover:bg-indigo-700 transition-colors"
        >
          <Plus className="w-5 h-5" />
        </button>
      </div>
    </div>
  )
}
