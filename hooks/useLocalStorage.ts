// hooks/useLocalStorage.ts
'use client'
import { useState, useEffect, useCallback } from 'react'

export function useLocalStorage<T>(key: string, initialValue: T) {
  const [storedValue, setStoredValue] = useState<T>(initialValue)
  const [isLoaded, setIsLoaded] = useState(false)

  useEffect(() => {
    try {
      const item = window.localStorage.getItem(key)
      if (item) {
        setStoredValue(JSON.parse(item))
      }
    } catch (error) {
      console.warn(`Error reading localStorage key "${key}":`, error)
    }
    setIsLoaded(true)
  }, [key])

  const setValue = useCallback(
    (value: T | ((val: T) => T)) => {
      try {
        const valueToStore = value instanceof Function ? value(storedValue) : value
        setStoredValue(valueToStore)
        window.localStorage.setItem(key, JSON.stringify(valueToStore))
      } catch (error) {
        console.warn(`Error setting localStorage key "${key}":`, error)
      }
    },
    [key, storedValue]
  )

  const removeValue = useCallback(() => {
    try {
      window.localStorage.removeItem(key)
      setStoredValue(initialValue)
    } catch (error) {
      console.warn(`Error removing localStorage key "${key}":`, error)
    }
  }, [key, initialValue])

  return { value: storedValue, setValue, removeValue, isLoaded }
}

// hooks/useSearchHistory.ts
import type { SearchHistory } from '@/types'

const HISTORY_KEY = 'fuelmasr_history'
const MAX_HISTORY = 10

export function useSearchHistory() {
  const { value: history, setValue: setHistory, isLoaded } = useLocalStorage<SearchHistory[]>(
    HISTORY_KEY,
    []
  )

  const addToHistory = useCallback(
    (entry: Omit<SearchHistory, 'id' | 'timestamp'>) => {
      const newEntry: SearchHistory = {
        ...entry,
        id: Math.random().toString(36).slice(2),
        timestamp: Date.now(),
      }
      setHistory((prev) => [newEntry, ...prev.slice(0, MAX_HISTORY - 1)])
    },
    [setHistory]
  )

  const clearHistory = useCallback(() => {
    setHistory([])
  }, [setHistory])

  return { history, addToHistory, clearHistory, isLoaded }
}
