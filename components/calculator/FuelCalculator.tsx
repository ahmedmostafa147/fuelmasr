'use client'
import { useState, useCallback, useEffect } from 'react'
import { useSearchParams } from 'next/navigation'
import { Zap } from 'lucide-react'
import {
  calculateFuelCost,
  calculateTripCost,
  calculatePriceImpact,
  formatEGP
} from '@/lib/calculator'
import { fuelPrices } from '@/data/fuel-prices'
import { CalculatorTabs, type TabType } from './CalculatorTabs'
import { CalculatorInputsPanel } from './CalculatorInputsPanel'
import { CalculatorResultsPanel } from './CalculatorResultsPanel'
import type { CalculatorInputs, CalculationResult, FuelType } from '@/types'

const defaultInputs: CalculatorInputs = {
  dailyDistance: 40,
  consumption: 8,
  fuelType: '92',
  fuelPrice: 22.25,
  daysPerMonth: 25,
  tankCapacity: 50,
  tripDistance: 100,
  passengers: 1,
  oldFuelPrice: 19.25,
}

interface FuelCalculatorProps {
  overrideInputs?: { consumption: number; fuelType: FuelType } | null
}

export function FuelCalculator({ overrideInputs }: FuelCalculatorProps) {
  const searchParams = useSearchParams()
  const [activeTab, setActiveTab] = useState<TabType>('monthly')
  const [inputs, setInputs] = useState<CalculatorInputs>(defaultInputs)
  const [result, setResult] = useState<CalculationResult | null>(null)
  const [copied, setCopied] = useState(false)

  // Listen for external inputs overrides from modals
  useEffect(() => {
    if (overrideInputs) {
      setInputs(prev => ({
        ...prev,
        consumption: overrideInputs.consumption,
        fuelType: overrideInputs.fuelType,
      }))
    }
  }, [overrideInputs])

  // Read URL query parameters for smart car integration
  useEffect(() => {
    const carConsumption = searchParams.get('consumption')
    const carFuelType = searchParams.get('fuelType')
    if (carConsumption || carFuelType) {
      setInputs(prev => ({
        ...prev,
        consumption: carConsumption ? parseFloat(carConsumption) : prev.consumption,
        fuelType: carFuelType ? (carFuelType as any) : prev.fuelType,
      }))
    }
  }, [searchParams])

  // Auto-sync fuel price when type changes
  useEffect(() => {
    const price = fuelPrices.find(f => f.type === inputs.fuelType)?.price
    if (price) {
      setInputs(prev => ({
        ...prev,
        fuelPrice: price,
        oldFuelPrice: prev.oldFuelPrice ?? (price - 3 > 0 ? price - 3 : 15)
      }))
    }
  }, [inputs.fuelType])

  const handleCalculate = useCallback(() => {
    setResult(calculateFuelCost(inputs))
  }, [inputs])

  // Live calculation on input change
  useEffect(() => {
    const timeout = setTimeout(handleCalculate, 300)
    return () => clearTimeout(timeout)
  }, [handleCalculate])

  // Compute Trip and Price Impact results
  const tripResult = calculateTripCost(
    inputs.tripDistance ?? 100,
    inputs.consumption,
    inputs.fuelType,
    inputs.fuelPrice
  )

  const litersPerKm = inputs.consumption / 100
  const monthlyLiters = inputs.dailyDistance * litersPerKm * inputs.daysPerMonth
  const oldPrice = inputs.oldFuelPrice ?? (inputs.fuelPrice - 3 > 0 ? inputs.fuelPrice - 3 : 15)
  const impactResult = calculatePriceImpact(oldPrice, inputs.fuelPrice, monthlyLiters)

  const handleReset = () => {
    setInputs(defaultInputs)
  }

  const handleCopy = () => {
    let text = ''
    if (activeTab === 'trip' && tripResult) {
      text = `حساب تكلفة الرحلة - فيول مصر\nمسافة الرحلة: ${tripResult.distance} كم\nالتكلفة الإجمالية: ${formatEGP(tripResult.totalCost)}\nعدد الركاب: ${inputs.passengers} فرد\nالتكلفة للفرد: ${formatEGP(tripResult.totalCost / (inputs.passengers ?? 1))}\nfuelmasr.com`
    } else if (activeTab === 'impact' && impactResult) {
      text = `تأثير زيادة الأسعار - فيول مصر\nالمصروف القديم: ${formatEGP(impactResult.oldMonthlyCost)}\nالمصروف الجديد: ${formatEGP(impactResult.newMonthlyCost)}\nالزيادة الشهرية: ${formatEGP(impactResult.monthlyIncrease)}\nنسبة الارتفاع: ${impactResult.percentageIncrease}%\nfuelmasr.com`
    } else if (result) {
      text = `حساب البنزين - فيول مصر\nمسافة يومية: ${inputs.dailyDistance} كم\nالتكلفة اليومية: ${formatEGP(result.dailyCost)}\nالتكلفة الشهرية: ${formatEGP(result.monthlyCost)}\nالتكلفة السنوية: ${formatEGP(result.yearlyCost)}\nfuelmasr.com`
    }
    if (text) {
      navigator.clipboard.writeText(text)
      setCopied(true)
      setTimeout(() => setCopied(false), 2000)
    }
  }

  return (
    <section id="calculator" className="py-16 px-4">
      <div className="max-w-6xl mx-auto">
        {/* Header */}
        <div className="text-center mb-8 animate-fade-in-up">
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-orange-500/10 border border-orange-500/20 text-orange-500 text-sm font-bold mb-4">
            <Zap className="w-4 h-4" />
            حاسبة ذكية ومتكاملة
          </div>
          <h2 className="text-3xl sm:text-4xl font-black text-text-primary mb-3">
            احسب مصروف البنزين <span className="gradient-text">في ثواني</span>
          </h2>
          <p className="text-text-secondary max-w-xl mx-auto">
            أدخل بيانات سيارتك وشوف التكلفة الحقيقية — للرحلات والمصروف وزيادة الأسعار لعام 2026
          </p>
        </div>

        {/* Tab switcher */}
        <CalculatorTabs activeTab={activeTab} onTabChange={setActiveTab} />

        <div className="grid lg:grid-cols-5 gap-6">
          <CalculatorInputsPanel
            activeTab={activeTab}
            inputs={inputs}
            setInputs={setInputs}
            onReset={handleReset}
          />
          <CalculatorResultsPanel
            activeTab={activeTab}
            inputs={inputs}
            result={result}
            tripResult={tripResult}
            impactResult={impactResult}
            copied={copied}
            onCopy={handleCopy}
          />
        </div>
      </div>
    </section>
  )
}
