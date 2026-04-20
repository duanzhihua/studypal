// Mock Data for StudyPal Dashboard

import type { StatisticsData, LearningSuggestion, TrendData, DailyGoal } from '../types/learning'

export const mockStatistics: StatisticsData = {
  todayTasks: 5,
  weekTasks: 23,
  completedGoals: 42,
  totalStudyHours: 156,
  trends: {
    todayTasks: 20, // +20% from yesterday
    weekTasks: -5,  // -5% from last week
    completedGoals: 15, // +15% from last period
    totalStudyHours: 8  // +8% from last month
  }
}

export const mockSuggestions: LearningSuggestion[] = [
  {
    id: '1',
    type: 'warning',
    priority: 'high',
    content: '建议增加 TypeScript 类型练习，你最近的代码类型覆盖率为 45%，低于推荐的 60%'
  },
  {
    id: '2',
    type: 'tip',
    priority: 'medium',
    content: '你的学习时长比上周增加了 20%，保持这个势头！'
  },
  {
    id: '3',
    type: 'suggestion',
    priority: 'medium',
    content: '你已经连续 7 天完成每日目标，考虑设置更有挑战性的目标'
  },
  {
    id: '4',
    type: 'warning',
    priority: 'low',
    content: '注意到你在 React Hooks 方面投入较少，建议增加相关练习'
  },
  {
    id: '5',
    type: 'tip',
    priority: 'low',
    content: '你的笔记数量已达到 50 条，是时候复习和整理了'
  }
]

export const mockTrendData: TrendData = {
  week: [
    { day: '周一', hours: 3.5 },
    { day: '周二', hours: 4.2 },
    { day: '周三', hours: 2.8 },
    { day: '周四', hours: 5.1 },
    { day: '周五', hours: 4.5 },
    { day: '周六', hours: 6.2 },
    { day: '周日', hours: 0 }
  ],
  month: [
    { day: '4/1', hours: 3.2 },
    { day: '4/2', hours: 4.1 },
    { day: '4/3', hours: 2.5 },
    { day: '4/4', hours: 5.0 },
    { day: '4/5', hours: 4.8 },
    { day: '4/6', hours: 3.9 },
    { day: '4/7', hours: 6.1 },
    { day: '4/8', hours: 4.3 },
    { day: '4/9', hours: 3.7 },
    { day: '4/10', hours: 5.2 },
    { day: '4/11', hours: 4.6 },
    { day: '4/12', hours: 3.1 },
    { day: '4/13', hours: 5.5 },
    { day: '4/14', hours: 4.9 },
    { day: '4/15', hours: 0 },
    { day: '4/16', hours: 3.8 },
    { day: '4/17', hours: 4.4 },
    { day: '4/18', hours: 5.1 },
    { day: '4/19', hours: 3.6 },
    { day: '4/20', hours: 4.7 },
    { day: '4/21', hours: 5.3 },
    { day: '4/22', hours: 3.4 },
    { day: '4/23', hours: 4.8 },
    { day: '4/24', hours: 5.6 },
    { day: '4/25', hours: 4.2 },
    { day: '4/26', hours: 3.9 },
    { day: '4/27', hours: 5.0 },
    { day: '4/28', hours: 4.5 },
    { day: '4/29', hours: 3.3 },
    { day: '4/30', hours: 5.4 }
  ]
}

export const mockInitialGoals: DailyGoal[] = [
  {
    id: '1',
    title: '完成 React Hooks 学习',
    completed: true,
    createdAt: new Date().toISOString()
  },
  {
    id: '2',
    title: '复习 TypeScript 泛型',
    completed: false,
    createdAt: new Date().toISOString()
  },
  {
    id: '3',
    title: '阅读 RFC 2119 规范',
    completed: false,
    createdAt: new Date().toISOString()
  }
]
