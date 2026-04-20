// localStorage utilities for StudyPal

import type { DailyGoal } from '../types/learning'

const STORAGE_KEY = 'studypal_daily_goals'

export function parse<T>(value: string | null, fallback: T): T {
  if (value === null) return fallback
  try {
    return JSON.parse(value) as T
  } catch {
    return fallback
  }
}

export function stringify<T>(value: T): string {
  return JSON.stringify(value)
}

export function getGoals(): DailyGoal[] {
  if (typeof window === 'undefined') return []
  try {
    const stored = localStorage.getItem(STORAGE_KEY)
    return parse<DailyGoal[]>(stored, [])
  } catch {
    return []
  }
}

export function saveGoals(goals: DailyGoal[]): boolean {
  if (typeof window === 'undefined') return false
  try {
    localStorage.setItem(STORAGE_KEY, stringify(goals))
    return true
  } catch {
    return false
  }
}
