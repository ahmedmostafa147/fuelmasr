import React from 'react'
import { Fuel, RotateCcw } from 'lucide-react'
import { fuelPrices } from '@/data/fuel-prices'
import { InputRow } from './InputRow'
import type { CalculatorInputs } from '@/types'
import type { TabType } from './CalculatorTabs'

interface CalculatorInputsPanelProps {
  activeTab: TabType
  inputs: CalculatorInputs
  setInputs: React.Dispatch<React.SetStateAction<CalculatorInputs>>
  onReset: () => void
}

export function CalculatorInputsPanel({
  activeTab,
  inputs,
  setInputs,
  onReset,
}: CalculatorInputsPanelProps) {
  const isTrip = activeTab === 'trip'
  const isImpact = activeTab === 'impact'

  return (
    <div className="lg:col-span-2 rounded-2xl border border-[var(--surface-border)] bg-[var(--surface-card)] p-6 shadow-sm">
      <div className="flex items-center justify-between mb-6">
        <h3 className="font-bold text-[var(--text-primary)] flex items-center gap-2">
          <Fuel className="w-5 h-5 text-orange-500" />
          {isTrip ? 'بيانات الرحلة' : isImpact ? 'بيانات الزيادة' : 'بيانات الحساب'}
        </h3>
        <button
          onClick={onReset}
          className="flex items-center gap-1 text-xs text-[var(--text-muted)] hover:text-orange-500 transition-colors"
        >
          <RotateCcw className="w-3 h-3" />
          إعادة
        </button>
      </div>

      <div className="space-y-5">
        {/* Distance Input */}
        {isTrip ? (
          <InputRow label="مسافة الرحلة" hint={`${inputs.tripDistance ?? 100} كم`}>
            <input
              type="range"
              min="10"
              max="1000"
              step="10"
              value={inputs.tripDistance ?? 100}
              onChange={e => setInputs(p => ({ ...p, tripDistance: +e.target.value }))}
              className="w-full h-2 rounded-full bg-[var(--surface-border)] appearance-none cursor-pointer accent-blue-500"
            />
            <div className="flex justify-between text-xs text-[var(--text-muted)]">
              <span>10 كم</span><span>1000 كم</span>
            </div>
          </InputRow>
        ) : (
          <InputRow label="المسافة اليومية" hint={`${inputs.dailyDistance} كم`}>
            <input
              type="range"
              min="5"
              max="300"
              step="5"
              value={inputs.dailyDistance}
              onChange={e => setInputs(p => ({ ...p, dailyDistance: +e.target.value }))}
              className="w-full h-2 rounded-full bg-[var(--surface-border)] appearance-none cursor-pointer accent-orange-500"
            />
            <div className="flex justify-between text-xs text-[var(--text-muted)]">
              <span>5 كم</span><span>300 كم</span>
            </div>
          </InputRow>
        )}

        {/* Fuel Consumption */}
        <InputRow label="استهلاك الوقود" hint={`${inputs.consumption} لتر/100كم`}>
          <input
            type="range"
            min="4"
            max="20"
            step="0.5"
            value={inputs.consumption}
            onChange={e => setInputs(p => ({ ...p, consumption: +e.target.value }))}
            className="w-full h-2 rounded-full bg-[var(--surface-border)] appearance-none cursor-pointer accent-orange-500"
          />
          <div className="flex justify-between text-xs text-[var(--text-muted)]">
            <span>4 لتر</span><span>20 لتر</span>
          </div>
        </InputRow>

        {/* Fuel Type selector */}
        <InputRow label="نوع الوقود">
          <div className="grid grid-cols-4 gap-2">
            {fuelPrices.map(fuel => (
              <button
                key={fuel.type}
                onClick={() => setInputs(p => ({ ...p, fuelType: fuel.type }))}
                className={`py-2.5 rounded-xl text-xs font-bold border-2 transition-all duration-200 ${
                  inputs.fuelType === fuel.type
                    ? `bg-gradient-to-br ${fuel.gradient} text-white border-transparent shadow-md scale-105`
                    : 'border-[var(--surface-border)] text-[var(--text-secondary)] hover:border-orange-500/40'
                }`}
              >
                {fuel.nameAr.replace('بنزين ', '').replace('سولار', '🚛')}
              </button>
            ))}
          </div>
        </InputRow>

        {/* Price Inputs */}
        {isImpact ? (
          <div className="grid grid-cols-2 gap-3">
            <InputRow label="السعر القديم" hint="ج.م">
              <input
                type="number"
                min="1"
                max="50"
                step="0.25"
                value={inputs.oldFuelPrice ?? (inputs.fuelPrice - 2 > 0 ? inputs.fuelPrice - 2 : 10)}
                onChange={e => setInputs(p => ({ ...p, oldFuelPrice: +e.target.value }))}
                className="w-full px-3 py-2.5 rounded-xl border border-[var(--surface-border)] bg-[var(--surface-subtle)] text-[var(--text-primary)] font-bold focus:outline-none focus:border-emerald-500 text-center ltr-number"
              />
            </InputRow>
            <InputRow label="السعر الجديد" hint="ج.م">
              <input
                type="number"
                min="1"
                max="50"
                step="0.25"
                value={inputs.fuelPrice}
                onChange={e => setInputs(p => ({ ...p, fuelPrice: +e.target.value }))}
                className="w-full px-3 py-2.5 rounded-xl border border-[var(--surface-border)] bg-[var(--surface-subtle)] text-[var(--text-primary)] font-bold focus:outline-none focus:border-emerald-500 text-center ltr-number"
              />
            </InputRow>
          </div>
        ) : (
          <InputRow label="سعر اللتر" hint="جنيه مصري">
            <div className="relative">
              <input
                type="number"
                min="1"
                max="50"
                step="0.25"
                value={inputs.fuelPrice}
                onChange={e => setInputs(p => ({ ...p, fuelPrice: +e.target.value }))}
                className="w-full px-4 py-3 rounded-xl border border-[var(--surface-border)] bg-[var(--surface-subtle)] text-[var(--text-primary)] font-bold text-base focus:outline-none focus:border-orange-500 transition-colors ltr-number text-right"
              />
              <span className="absolute left-3 top-1/2 -translate-y-1/2 text-sm text-[var(--text-muted)]">ج.م</span>
            </div>
          </InputRow>
        )}

        {/* Days or Passengers */}
        {isTrip ? (
          <InputRow label="عدد الركاب لتقسيم التكلفة" hint={`${inputs.passengers ?? 1} فرد`}>
            <input
              type="range"
              min="1"
              max="5"
              step="1"
              value={inputs.passengers ?? 1}
              onChange={e => setInputs(p => ({ ...p, passengers: +e.target.value }))}
              className="w-full h-2 rounded-full bg-[var(--surface-border)] appearance-none cursor-pointer accent-blue-500"
            />
            <div className="flex justify-between text-xs text-[var(--text-muted)]">
              <span>فرد واحد</span><span>5 أفراد</span>
            </div>
          </InputRow>
        ) : (
          <InputRow label="أيام الاستخدام شهرياً" hint={`${inputs.daysPerMonth} يوم`}>
            <input
              type="range"
              min="1"
              max="31"
              step="1"
              value={inputs.daysPerMonth}
              onChange={e => setInputs(p => ({ ...p, daysPerMonth: +e.target.value }))}
              className="w-full h-2 rounded-full bg-[var(--surface-border)] appearance-none cursor-pointer accent-orange-500"
            />
            <div className="flex justify-between text-xs text-[var(--text-muted)]">
              <span>1 يوم</span><span>31 يوم</span>
            </div>
          </InputRow>
        )}
      </div>
    </div>
  )
}
