/**
 * Statistics Page
 * Displays learning statistics with charts and visualizations
 */
import { mockStatistics } from '../data/mockData';
import StatCard from '../components/statistics/StatCard';
import TrendChart from '../components/statistics/TrendChart';
import CategoryBreakdown from '../components/statistics/CategoryBreakdown';
import { Flame, Target, Clock, TrendingUp } from 'lucide-react';

export default function StatisticsPage() {
  const { studyDays, totalHours, completedGoals, todayHours, weeklyData, categoryBreakdown } = mockStatistics;

  const stats = [
    {
      title: '连续学习',
      value: `${studyDays} 天`,
      icon: Flame,
      color: 'bg-orange-500',
      change: '+3 天'
    },
    {
      title: '总学习时长',
      value: `${totalHours} 小时`,
      icon: Clock,
      color: 'bg-blue-500',
      change: '+12 小时'
    },
    {
      title: '今日学习',
      value: `${todayHours} 小时`,
      icon: TrendingUp,
      color: 'bg-green-500',
      change: '进行中'
    },
    {
      title: '已完成目标',
      value: `${completedGoals} 个`,
      icon: Target,
      color: 'bg-purple-500',
      change: '+5 个'
    }
  ];

  return (
    <div className="p-6 max-w-7xl mx-auto">
      <header className="mb-8">
        <h1 className="text-3xl font-bold text-gray-900 dark:text-white mb-2">
          学习统计
        </h1>
        <p className="text-gray-600 dark:text-gray-400">
          追踪你的学习进度和成果
        </p>
      </header>

      {/* Stats Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 mb-8">
        {stats.map((stat) => (
          <StatCard key={stat.title} {...stat} />
        ))}
      </div>

      {/* Charts */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Weekly Trend */}
        <div className="bg-white dark:bg-gray-800 rounded-lg shadow-md p-6">
          <h2 className="text-xl font-semibold text-gray-900 dark:text-white mb-4">
            本周学习趋势
          </h2>
          <TrendChart data={weeklyData} />
        </div>

        {/* Category Breakdown */}
        <div className="bg-white dark:bg-gray-800 rounded-lg shadow-md p-6">
          <h2 className="text-xl font-semibold text-gray-900 dark:text-white mb-4">
            分类学习时长
          </h2>
          <CategoryBreakdown data={categoryBreakdown} />
        </div>
      </div>

      {/* Goal Completion */}
      <div className="mt-6 bg-white dark:bg-gray-800 rounded-lg shadow-md p-6">
        <h2 className="text-xl font-semibold text-gray-900 dark:text-white mb-4">
          目标完成情况
        </h2>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          {['每日目标', '每周目标', '每月目标'].map((goal) => {
            const percentage = Math.floor(Math.random() * 40) + 60;
            return (
              <div key={goal} className="text-center">
                <div className="text-sm text-gray-600 dark:text-gray-400 mb-2">
                  {goal}
                </div>
                <div className="text-3xl font-bold text-indigo-600 dark:text-indigo-400 mb-2">
                  {percentage}%
                </div>
                <div className="w-full bg-gray-200 dark:bg-gray-700 rounded-full h-2">
                  <div
                    className="bg-indigo-600 h-2 rounded-full transition-all duration-300"
                    style={{ width: `${percentage}%` }}
                  />
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
}
