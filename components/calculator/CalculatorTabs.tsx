import React from 'react'
import { Calendar, Route, TrendingUp } from 'lucide-react'

export type TabType = 'monthly' | 'trip' | 'impact'

interface CalculatorTabsProps {
  activeTab: TabType
  onTabChange: (tab: TabType) => void
}

export function CalculatorTabs({
  activeTab,
  onTabChange,
}: CalculatorTabsProps) {
  const tabs = [
    {
      id: 'monthly' as TabType,
      label: 'المصروف الشهري',
      icon: Calendar,
      gradient: 'from-orange-500 to-red-500',
    },
    {
      id: 'trip' as TabType,
      label: 'حاسبة الرحلة',
      icon: Route,
      gradient: 'from-blue-500 to-indigo-500',
    },
    {
      id: 'impact' as TabType,
      label: 'زيادة الأسعار',
      icon: TrendingUp,
      gradient: 'from-emerald-500 to-teal-500',
    },
  ]

  return (
    <div className="flex rounded-2xl bg-[var(--surface-subtle)] p-1.5 border border-[var(--surface-border)] mb-8">
      {tabs.map(tab => {
        const Icon = tab.icon
        const isActive = activeTab === tab.id
        return (
          <button
            key={tab.id}
            onClick={() => onTabChange(tab.id)}
            className={`flex-1 flex items-center justify-center gap-2 py-3 rounded-xl text-sm font-bold transition-all duration-300 ${
              isActive
                ? 'bg-gradient-to-r ' + tab.gradient + ' text-white shadow-md scale-[1.02]'
                : 'text-[var(--text-secondary)] hover:text-[var(--text-primary)] hover:bg-[var(--surface-card)]/50'
            }`}
          >
            <Icon className="w-4 h-4" />
            <span>{tab.label}</span>
          </button>
        )
      })}
    </div>
  )
}
