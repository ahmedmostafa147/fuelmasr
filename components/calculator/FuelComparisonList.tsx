import React from 'react'
import { formatEGP } from '@/lib/calculator'
import type { FuelType, PriceComparison } from '@/types'

interface FuelComparisonListProps {
  comparisons: PriceComparison[]
  currentFuelType: FuelType
  currentMonthlyCost: number
}

export function FuelComparisonList({
  comparisons,
  currentFuelType,
  currentMonthlyCost,
}: FuelComparisonListProps) {
  return (
    <div className="rounded-2xl border border-[var(--surface-border)] bg-[var(--surface-card)] p-5">
      <h4 className="text-xs font-black text-[var(--text-secondary)] mb-4">
        مقارنة التكلفة الشهرية مع أنواع الوقود الأخرى:
      </h4>
      <div className="space-y-3">
        {comparisons.map(comp => {
          const diff = comp.monthlyCost - currentMonthlyCost
          const isCurrent = comp.type === currentFuelType
          const maxCost = Math.max(...comparisons.map(c => c.monthlyCost))
          const percentage = maxCost > 0 ? (comp.monthlyCost / maxCost) * 100 : 0
          return (
            <div key={comp.type} className="space-y-1">
              <div className="flex items-center justify-between text-xs font-semibold">
                <span className="flex items-center gap-1.5">
                  <span>بنزين {comp.type}</span>
                  {isCurrent && (
                    <span className="text-[10px] bg-orange-500/10 text-orange-500 px-1.5 py-0.5 rounded-md font-bold">
                      الحالي
                    </span>
                  )}
                </span>
                <span className="ltr-number text-[var(--text-primary)] font-bold">
                  {formatEGP(comp.monthlyCost)}
                  {!isCurrent && (
                    <span className={`text-[10px] font-bold mr-2 ${diff > 0 ? 'text-red-500' : 'text-emerald-500'}`}>
                      {diff > 0 ? `+${formatEGP(diff)}` : `${formatEGP(diff)}`}
                    </span>
                  )}
                </span>
              </div>
              <div className="h-2 rounded-full bg-[var(--surface-border)] overflow-hidden">
                <div
                  className={`h-full rounded-full transition-all duration-500 ${
                    isCurrent ? 'bg-orange-500' : diff > 0 ? 'bg-red-400' : 'bg-emerald-400'
                  }`}
                  style={{ width: `${percentage}%` }}
                />
              </div>
            </div>
          )
        })}
      </div>
    </div>
  )
}
