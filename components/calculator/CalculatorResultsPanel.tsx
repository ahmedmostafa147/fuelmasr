import React from 'react'
import { Fuel, Copy, Share2, Droplets, TrendingUp, Calendar, Users, Leaf } from 'lucide-react'
import { formatEGP, compareFuelTypes } from '@/lib/calculator'
import { StatCard } from './StatCard'
import { FuelComparisonList } from './FuelComparisonList'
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
    let text = ''
    if (isTrip && tripResult) {
      text = `تكلفة رحلتي: ${formatEGP(tripResult.totalCost)} لـ ${tripResult.distance} كم. احسب رحلتك على fuelmasr.com`
    } else if (isImpact && impactResult) {
      text = `معدل الزيادة في مصروفي الشهري للوقود: ${formatEGP(impactResult.monthlyIncrease)}. احسب تأثير الزيادة على fuelmasr.com`
    } else if (result) {
      text = `مصروف البنزين الشهري: ${formatEGP(result.monthlyCost)}. احسب تكلفة وقودك على fuelmasr.com`
    }
    if (typeof window !== 'undefined' && navigator.share) {
      navigator.share({ title: 'فيول مصر - حاسبة البنزين', text, url: window.location.href })
        .catch(err => console.log(err))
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
      {isTrip && tripResult && (
        <div className="relative rounded-2xl overflow-hidden bg-gradient-to-br from-blue-600 via-blue-500 to-indigo-600 p-6 text-white shadow-xl shadow-blue-500/20">
          <div className="absolute inset-0 noise" />
          <div className="relative z-10">
            <p className="text-blue-100 text-sm font-medium mb-1">إجمالي تكلفة الرحلة</p>
            <p className="text-5xl font-black mb-1 ltr-number">{formatEGP(tripResult.totalCost)}</p>
            <p className="text-blue-200 text-sm">لمسافة {tripResult.distance} كم بمعدل {tripResult.consumption} لتر/100كم</p>
            {inputs.passengers && inputs.passengers > 1 && (
              <div className="mt-4 rounded-xl bg-white/10 backdrop-blur-sm p-3 flex justify-between items-center">
                <span className="text-xs text-blue-100 flex items-center gap-1.5"><Users className="w-4 h-4" /> تكلفة الفرد ({inputs.passengers} ركاب)</span>
                <span className="text-lg font-black ltr-number">{formatEGP(tripResult.totalCost / inputs.passengers)}</span>
              </div>
            )}
          </div>
        </div>
      )}

      {isImpact && impactResult && (
        <div className="relative rounded-2xl overflow-hidden bg-gradient-to-br from-emerald-600 via-emerald-500 to-teal-600 p-6 text-white shadow-xl shadow-emerald-500/20">
          <div className="absolute inset-0 noise" />
          <div className="relative z-10">
            <p className="text-emerald-100 text-sm font-medium mb-1">الزيادة الشهرية في الميزانية</p>
            <p className="text-5xl font-black mb-1 ltr-number">{formatEGP(impactResult.monthlyIncrease)}</p>
            <p className="text-emerald-200 text-sm">معدل ارتفاع يبلغ {impactResult.percentageIncrease}%</p>
          </div>
        </div>
      )}

      {!isTrip && !isImpact && result && (
        <div className="relative rounded-2xl overflow-hidden bg-gradient-to-br from-orange-600 via-orange-500 to-red-600 p-6 text-white shadow-xl shadow-orange-500/20">
          <div className="absolute inset-0 noise" />
          <div className="relative z-10">
            <p className="text-orange-100 text-sm font-medium mb-1">التكلفة الشهرية التقديرية</p>
            <p className="text-5xl font-black mb-1 ltr-number">{formatEGP(result.monthlyCost)}</p>
            <p className="text-orange-200 text-sm">بناءً على {inputs.dailyDistance} كم يومياً × {inputs.daysPerMonth} يوم</p>
            <div className="mt-4 grid grid-cols-3 gap-3">
              {[{ label: 'يوميًا', value: formatEGP(result.dailyCost) }, { label: 'أسبوعياً', value: formatEGP(result.weeklyCost) }, { label: 'سنوياً', value: formatEGP(result.yearlyCost) }].map(item => (
                <div key={item.label} className="rounded-xl bg-white/10 backdrop-blur-sm p-3 text-center">
                  <p className="text-xs text-orange-200">{item.label}</p>
                  <p className="text-base font-black ltr-number">{item.value}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      )}

      {/* STATS DETAILS GRID */}
      {isTrip && tripResult && (
        <div className="grid grid-cols-2 gap-3">
          <StatCard icon={Droplets} label="الوقود المطلوب" value={`${tripResult.totalLiters} لتر`} color="from-blue-500 to-cyan-600" />
          <StatCard icon={Leaf} label="الانبعاثات الكربونية" value={`${tripResult.co2Emission} كجم`} sub="ثاني أكسيد الكربون CO₂" color="from-emerald-500 to-teal-600" />
        </div>
      )}

      {isImpact && impactResult && (
        <div className="grid grid-cols-3 gap-3">
          <StatCard icon={Calendar} label="المصروف القديم" value={formatEGP(impactResult.oldMonthlyCost)} color="from-blue-500 to-indigo-600" />
          <StatCard icon={TrendingUp} label="المصروف الجديد" value={formatEGP(impactResult.newMonthlyCost)} color="from-violet-500 to-purple-600" />
          <StatCard icon={Fuel} label="الزيادة السنوية" value={formatEGP(impactResult.yearlyIncrease)} color="from-orange-500 to-red-600" />
        </div>
      )}

      {!isTrip && !isImpact && result && (
        <>
          <div className="grid grid-cols-2 gap-3">
            <StatCard icon={Droplets} label="لترات شهرياً" value={`${result.monthlyLiters} لتر`} sub={`${result.dailyLiters} لتر/يوم`} color="from-blue-500 to-cyan-600" />
            <StatCard icon={TrendingUp} label="تكلفة كل 100 كم" value={formatEGP(result.costPer100km)} color="from-violet-500 to-purple-600" />
            <StatCard icon={Fuel} label="تعبئة خزان كاملة" value={formatEGP(result.tankFillCost)} sub={`${inputs.tankCapacity ?? 50} لتر`} color="from-emerald-500 to-teal-600" />
            <StatCard icon={Calendar} label="تعبئة في السنة" value={`${result.tankFillCount} مرة`} sub={formatEGP(result.yearlyCost)} color="from-amber-500 to-orange-600" />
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
