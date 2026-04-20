// Learning Dashboard Type Definitions

export interface DailyGoal {
  id: string
  title: string
  completed: boolean
  createdAt: string
}

export interface StatisticsData {
  todayTasks: number
  weekTasks: number
  completedGoals: number
  totalStudyHours: number
  trends: {
    todayTasks: number
    weekTasks: number
    completedGoals: number
    totalStudyHours: number
  }
}

export type SuggestionType = 'tip' | 'warning' | 'suggestion'
export type Priority = 'high' | 'medium' | 'low'

export interface LearningSuggestion {
  id: string
  type: SuggestionType
  priority: Priority
  content: string
  createdAt?: string
}

export interface TrendDataPoint {
  day: string
  hours: number
}

export interface TrendData {
  week: TrendDataPoint[]
  month: TrendDataPoint[]
}

export type TimePeriod = 'week' | 'month'

export interface StudyPalStorage {
  dailyGoals: DailyGoal[]
}
