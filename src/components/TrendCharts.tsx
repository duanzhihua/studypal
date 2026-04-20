import { useState } from 'react'
import {
  LineChart,
  Line,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
  ReferenceLine
} from 'recharts'
import type { TimePeriod, TrendDataPoint } from '../types/learning'
import { mockTrendData } from '../lib/mockData'

interface TrendChartsProps {
  data?: { week: TrendDataPoint[]; month: TrendDataPoint[] }
}

export function TrendCharts({ data = mockTrendData }: TrendChartsProps) {
  const [period, setPeriod] = useState<TimePeriod>('week')

  const currentData = data[period]

  if (!currentData || currentData.length === 0) {
    return (
      <div className="bg-white dark:bg-gray-800 rounded-xl p-6 shadow-sm">
        <h2 className="text-xl font-bold text-gray-900 dark:text-white mb-4">学习趋势</h2>
        <div className="text-center text-gray-500 dark:text-gray-400 py-8">
          暂无数据
        </div>
      </div>
    )
  }

  return (
    <div className="bg-white dark:bg-gray-800 rounded-xl p-6 shadow-sm">
      <div className="flex items-center justify-between mb-6">
        <h2 className="text-xl font-bold text-gray-900 dark:text-white">学习趋势</h2>
        <div className="flex gap-2">
          <button
            onClick={() => setPeriod('week')}
            className={`px-4 py-2 rounded-lg text-sm font-medium transition-colors ${
              period === 'week'
                ? 'bg-indigo-600 text-white'
                : 'bg-gray-100 dark:bg-gray-700 text-gray-700 dark:text-gray-300 hover:bg-gray-200 dark:hover:bg-gray-600'
            }`}
          >
            周
          </button>
          <button
            onClick={() => setPeriod('month')}
            className={`px-4 py-2 rounded-lg text-sm font-medium transition-colors ${
              period === 'month'
                ? 'bg-indigo-600 text-white'
                : 'bg-gray-100 dark:bg-gray-700 text-gray-700 dark:text-gray-300 hover:bg-gray-200 dark:hover:bg-gray-600'
            }`}
          >
            月
          </button>
        </div>
      </div>

      <div className="h-64">
        <ResponsiveContainer width="100%" height="100%">
          <LineChart data={currentData}>
            <CartesianGrid
              strokeDasharray="3 3"
              stroke="#e5e7eb"
              className="dark:stroke-gray-700"
            />
            <XAxis
              dataKey="day"
              className="text-sm text-gray-600 dark:text-gray-400"
              tick={{ fill: 'currentColor' }}
            />
            <YAxis
              className="text-sm text-gray-600 dark:text-gray-400"
              tick={{ fill: 'currentColor' }}
              domain={[0, 'dataMax + 1']}
            />
            <Tooltip
              contentStyle={{
                backgroundColor: 'rgb(255, 255, 255)',
                border: '1px solid rgb(229, 231, 235)',
                borderRadius: '8px',
                color: 'rgb(17, 24, 39)'
              }}
              itemStyle={{ color: 'rgb(17, 24, 39)' }}
              formatter={(value: unknown) => {
                const num = typeof value === 'number' ? value : 0
                return [`${num} 小时`, '学习时长']
              }}
              labelFormatter={(label) => label}
            />
            <Line
              type="monotone"
              dataKey="hours"
              stroke="#4f46e5"
              strokeWidth={3}
              dot={{ fill: '#4f46e5', r: 4 }}
              activeDot={{ r: 6 }}
            />
            <ReferenceLine
              y={currentData.reduce((sum, d) => sum + d.hours, 0) / currentData.length}
              stroke="#9ca3af"
              strokeDasharray="3 3"
              label={{ value: '平均', position: 'insideTopRight' }}
            />
          </LineChart>
        </ResponsiveContainer>
      </div>
    </div>
  )
}
