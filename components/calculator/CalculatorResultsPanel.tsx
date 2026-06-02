import React from 'react'
import { Fuel, Copy, Share2, Droplets, TrendingUp, Calendar, Users, Leaf } from 'lucide-react'
import { formatEGP, compareFuelTypes } from '@/lib/calculator'
import { StatCard } from './StatCard'
import { FuelComparisonList } from './FuelComparisonList'
import { PriceDisplay } from './PriceDisplay'
import { ResultHeaderCard } from './ResultHeaderCard'
import type { CalculatorInputs, CalculationResult, TripCalculation } from '@/types'
import type { TabType } from './CalculatorTabs'

interface CalculatorResultsPanelProps {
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
  copied: boolean
  onCopy: () => void
}

export function CalculatorResultsPanel({
  activeTab,
  inputs,
  result,
  tripResult,
  impactResult,
  copied,
  onCopy,
}: CalculatorResultsPanelProps) {
  const isTrip = activeTab === 'trip'
  const isImpact = activeTab === 'impact'

  const handleShare = () => {
    const text = isTrip && tripResult
      ? `تكلفة رحلتي: ${formatEGP(tripResult.totalCost)} لـ ${tripResult.distance} كم. احسب رحلتك على fuelmasr.com`
      : isImpact && impactResult
      ? `معدل الزيادة في مصروفي الشهري للوقود: ${formatEGP(impactResult.monthlyIncrease)}. احسب تأثير الزيادة على fuelmasr.com`
      : result
      ? `مصروف البنزين الشهري: ${formatEGP(result.monthlyCost)}. احسب تكلفة وقودك على fuelmasr.com`
      : ''
    if (typeof window !== 'undefined' && navigator.share) {
      navigator.share({ title: 'فيول مصر - حاسبة البنزين', text, url: window.location.href }).catch(err => console.log(err))
    }
  }

  if ((isTrip && !tripResult) || (isImpact && !impactResult) || (!isTrip && !isImpact && !result)) {
    return (
      <div className="lg:col-span-3 flex-1 rounded-2xl border-2 border-dashed border-[var(--surface-border)] flex flex-col items-center justify-center gap-4 py-20 text-center animate-fade-in-up">
        <div className="w-16 h-16 rounded-2xl bg-orange-500/10 flex items-center justify-center">
          <Fuel className="w-8 h-8 text-orange-500/60" />
        </div>
        <div>
          <p className="font-bold text-[var(--text-secondary)]">اضبط البيانات وشوف النتيجة</p>
          <p className="text-sm text-[var(--text-muted)]">الحساب يتحدث تلقائياً</p>
        </div>
      </div>
    )
  }

  const comparisons = result ? compareFuelTypes(inputs.dailyDistance, inputs.consumption, inputs.daysPerMonth) : []

  return (
    <div className="lg:col-span-3 flex flex-col gap-4 animate-fade-in-up">
      {/* HERO RESULT CARD */}
      <ResultHeaderCard
        activeTab={activeTab}
        inputs={inputs}
        result={result}
        tripResult={tripResult}
        impactResult={impactResult}
      />

      {/* STATS DETAILS GRID */}
      {isTrip && tripResult && (
        <div className="grid grid-cols-2 gap-3">
          <StatCard icon={Droplets} label="الوقود المطلوب" value={`${tripResult.totalLiters} لتر`} color="from-blue-500 to-cyan-600" />
          <StatCard icon={Leaf} label="الانبعاثات الكربونية" value={`${tripResult.co2Emission} كجم`} sub="ثاني أكسيد الكربون CO₂" color="from-emerald-500 to-teal-600" />
        </div>
      )}

      {isImpact && impactResult && (
        <div className="grid grid-cols-3 gap-3">
          <StatCard icon={Calendar} label="المصروف القديم" value={<PriceDisplay amount={impactResult.oldMonthlyCost} className="text-2xl font-black" currencyClassName="text-sm font-bold opacity-80" />} color="from-blue-500 to-indigo-600" />
          <StatCard icon={TrendingUp} label="المصروف الجديد" value={<PriceDisplay amount={impactResult.newMonthlyCost} className="text-2xl font-black" currencyClassName="text-sm font-bold opacity-80" />} color="from-violet-500 to-purple-600" />
          <StatCard icon={Fuel} label="الزيادة السنوية" value={<PriceDisplay amount={impactResult.yearlyIncrease} className="text-2xl font-black" currencyClassName="text-sm font-bold opacity-80" />} color="from-orange-500 to-red-600" />
        </div>
      )}

      {!isTrip && !isImpact && result && (
        <>
          <div className="grid grid-cols-2 gap-3">
            <StatCard icon={Droplets} label="لترات شهرياً" value={`${result.monthlyLiters} لتر`} sub={`${result.dailyLiters} لتر/يوم`} color="from-blue-500 to-cyan-600" />
            <StatCard icon={TrendingUp} label="تكلفة كل 100 كم" value={<PriceDisplay amount={result.costPer100km} className="text-2xl font-black" currencyClassName="text-sm font-bold opacity-80" />} color="from-violet-500 to-purple-600" />
            <StatCard icon={Fuel} label="تعبئة خزان كاملة" value={<PriceDisplay amount={result.tankFillCost} className="text-2xl font-black" currencyClassName="text-sm font-bold opacity-80" />} sub={`${inputs.tankCapacity ?? 50} لتر`} color="from-emerald-500 to-teal-600" />
            <StatCard icon={Calendar} label="تعبئة في السنة" value={`${result.tankFillCount} مرة`} sub={<PriceDisplay amount={result.yearlyCost} className="text-xs font-bold" currencyClassName="text-[10px] font-bold" />} color="from-amber-500 to-orange-600" />
          </div>

          <FuelComparisonList comparisons={comparisons} currentFuelType={inputs.fuelType} currentMonthlyCost={result.monthlyCost} />
        </>
      )}

      {/* ACTIONS */}
      <div className="flex gap-3">
        <button onClick={onCopy} className="flex-1 flex items-center justify-center gap-2 py-3 rounded-xl border border-[var(--surface-border)] bg-[var(--surface-card)] text-sm font-bold text-[var(--text-secondary)] hover:border-orange-500/40 hover:text-orange-500 transition-all">
          <Copy className="w-4 h-4" />
          {copied ? 'تم النسخ ✓' : 'نسخ النتيجة'}
        </button>
        <button onClick={handleShare} className="flex-1 flex items-center justify-center gap-2 py-3 rounded-xl border border-[var(--surface-border)] bg-[var(--surface-card)] text-sm font-bold text-[var(--text-secondary)] hover:border-orange-500/40 hover:text-orange-500 transition-all">
          <Share2 className="w-4 h-4" />
          مشاركة
        </button>
      </div>
    </div>
  )
}
