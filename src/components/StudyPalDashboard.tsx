import { useState, useEffect } from 'react'
import { useNavigate } from 'react-router-dom'
import { StarfieldBackground } from './StarfieldBackground'
import { ThemeToggle } from './ThemeToggle'
import { SidebarNavigation } from './SidebarNavigation'
import { StatisticsCards } from './StatisticsCards'
import { DailyGoals } from './DailyGoals'
import { LearningSuggestions } from './LearningSuggestions'
import { TrendCharts } from './TrendCharts'
import { useAuth } from '../contexts/AuthContext'

export function StudyPalDashboard() {
  const [activeModule, setActiveModule] = useState('dashboard')
  const navigate = useNavigate()
  const { isAuthenticated, user, logout, isLoading } = useAuth()

  useEffect(() => {
    if (!isLoading && !isAuthenticated) {
      navigate('/login')
    }
  }, [isLoading, isAuthenticated, navigate])

  const handleLogout = async () => {
    await logout()
    window.location.href = '/login'
  }

  if (isLoading) {
    return (
      <div className="flex items-center justify-center min-h-screen bg-gray-50 dark:bg-gray-900">
        <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600"></div>
      </div>
    )
  }

  if (!isAuthenticated) {
    return null // 会自动重定向到登录页
  }

  return (
    <section className="relative min-h-screen overflow-hidden">
      <StarfieldBackground />

      <div className="absolute top-4 right-4 z-50 flex items-center gap-4 bg-white/5 backdrop-blur-sm rounded-lg p-2 shadow-lg">
        {isAuthenticated ? (
          <div className="flex items-center gap-3">
            <span className="text-sm text-gray-700 dark:text-gray-300 hidden sm:inline">
              {user?.email}
            </span>
            <button
              onClick={handleLogout}
              className="px-3 py-1.5 text-sm font-medium text-white bg-red-600 hover:bg-red-700 rounded-md transition-colors"
            >
              登出
            </button>
          </div>
        ) : (
          <a
            href="/login"
            className="px-3 py-1.5 text-sm font-medium text-white bg-blue-600 hover:bg-blue-700 rounded-md transition-colors"
          >
            登录
          </a>
        )}
        <ThemeToggle />
      </div>

      <div className="flex min-h-screen">
        <SidebarNavigation
          activeItem={activeModule}
          onItemClick={setActiveModule}
        />

        <main className="flex-1 p-4 lg:p-8 pt-24 overflow-y-auto">
          <div className="max-w-7xl mx-auto">
            {activeModule === 'dashboard' && (
              <div className="space-y-6">
                <StatisticsCards />

                <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                  <DailyGoals />
                  <LearningSuggestions />
                </div>

                <TrendCharts />
              </div>
            )}

            {activeModule === 'courses' && (
              <div className="bg-white dark:bg-gray-800 rounded-xl p-6 shadow-sm">
                <h2 className="text-2xl font-bold text-gray-900 dark:text-white mb-4">课程管理</h2>
                <p className="text-gray-600 dark:text-gray-400">课程功能开发中...</p>
              </div>
            )}

            {activeModule === 'notes' && (
              <div className="bg-white dark:bg-gray-800 rounded-xl p-6 shadow-sm">
                <h2 className="text-2xl font-bold text-gray-900 dark:text-white mb-4">笔记管理</h2>
                <p className="text-gray-600 dark:text-gray-400">笔记功能开发中...</p>
              </div>
            )}

            {activeModule === 'statistics' && (
              <div className="space-y-6">
                <TrendCharts />
              </div>
            )}

            {activeModule === 'settings' && (
              <div className="bg-white dark:bg-gray-800 rounded-xl p-6 shadow-sm">
                <h2 className="text-2xl font-bold text-gray-900 dark:text-white mb-4">设置</h2>
                <p className="text-gray-600 dark:text-gray-400">设置功能开发中...</p>
              </div>
            )}
          </div>
        </main>
      </div>
    </section>
  )
}
