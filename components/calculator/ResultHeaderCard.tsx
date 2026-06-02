import React from 'react'
import { Users } from 'lucide-react'
import { PriceDisplay } from './PriceDisplay'
import type { TabType } from './CalculatorTabs'
import type { CalculatorInputs, CalculationResult, TripCalculation } from '@/types'

interface ResultHeaderCardProps {
  activeTab: TabType
  inputs: CalculatorInputs
  result: CalculationResult | null
  tripResult?: TripCalculation | null
  impactResult?: {
    oldMonthlyCost: number
    newMonthlyCost: number
    monthlyIncrease: number
    yearlyIncrease: number
    percentageIncrease: number
  } | null
}

export function ResultHeaderCard({
  activeTab,
  inputs,
  result,
  tripResult,
  impactResult,
}: ResultHeaderCardProps) {
  const isTrip = activeTab === 'trip'
  const isImpact = activeTab === 'impact'

  if (isTrip && tripResult) {
    return (
      <div className="relative rounded-2xl overflow-hidden bg-gradient-to-br from-blue-600 via-blue-500 to-indigo-600 p-6 text-white shadow-xl shadow-blue-500/20">
        <div className="absolute inset-0 noise" />
        <div className="relative z-10">
          <p className="text-blue-100 text-sm font-medium mb-1">إجمالي تكلفة الرحلة</p>
          <div className="mb-1">
            <PriceDisplay amount={tripResult.totalCost} className="text-5xl font-black" currencyClassName="text-2xl font-bold opacity-80" />
          </div>
          <p className="text-blue-200 text-sm">لمسافة {tripResult.distance} كم بمعدل {tripResult.consumption} لتر/100كم</p>
          {inputs.passengers && inputs.passengers > 1 && (
            <div className="mt-4 rounded-xl bg-white/10 backdrop-blur-sm p-3 flex justify-between items-center">
              <span className="text-xs text-blue-100 flex items-center gap-1.5"><Users className="w-4 h-4" /> تكلفة الفرد ({inputs.passengers} ركاب)</span>
              <PriceDisplay amount={tripResult.totalCost / inputs.passengers} className="text-lg font-black" currencyClassName="text-xs font-bold opacity-80" />
            </div>
          )}
        </div>
      </div>
    )
  }

  if (isImpact && impactResult) {
    return (
      <div className="relative rounded-2xl overflow-hidden bg-gradient-to-br from-emerald-600 via-emerald-500 to-teal-600 p-6 text-white shadow-xl shadow-emerald-500/20">
        <div className="absolute inset-0 noise" />
        <div className="relative z-10">
          <p className="text-emerald-100 text-sm font-medium mb-1">الزيادة الشهرية في الميزانية</p>
          <div className="mb-1">
            <PriceDisplay amount={impactResult.monthlyIncrease} className="text-5xl font-black" currencyClassName="text-2xl font-bold opacity-80" />
          </div>
          <p className="text-emerald-200 text-sm">معدل ارتفاع يبلغ {impactResult.percentageIncrease}%</p>
        </div>
      </div>
    )
  }

  if (!isTrip && !isImpact && result) {
    return (
      <div className="relative rounded-2xl overflow-hidden bg-gradient-to-br from-orange-600 via-orange-500 to-red-600 p-6 text-white shadow-xl shadow-orange-500/20">
        <div className="absolute inset-0 noise" />
        <div className="relative z-10">
          <p className="text-orange-100 text-sm font-medium mb-1">التكلفة الشهرية التقديرية</p>
          <div className="mb-1">
            <PriceDisplay amount={result.monthlyCost} className="text-5xl font-black" currencyClassName="text-2xl font-bold opacity-80" />
          </div>
          <p className="text-orange-200 text-sm">بناءً على {inputs.dailyDistance} كم يومياً × {inputs.daysPerMonth} يوم</p>
          <div className="mt-4 grid grid-cols-3 gap-3">
            {[
              { label: 'يوميًا', amount: result.dailyCost },
              { label: 'أسبوعياً', amount: result.weeklyCost },
              { label: 'سنوياً', amount: result.yearlyCost }
            ].map(item => (
              <div key={item.label} className="rounded-xl bg-white/10 backdrop-blur-sm p-3 text-center flex flex-col items-center">
                <p className="text-xs text-orange-200 mb-1">{item.label}</p>
                <PriceDisplay amount={item.amount} className="text-base font-black" currencyClassName="text-xs font-bold opacity-80" />
              </div>
            ))}
          </div>
        </div>
      </div>
    )
  }

  return null;
}
