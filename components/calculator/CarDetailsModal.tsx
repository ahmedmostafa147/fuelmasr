import React from 'react'
import { X, Gauge, Fuel, Car, Zap, Calculator } from 'lucide-react'
import { fuelPrices } from '@/data/fuel-prices'
import { PriceDisplay } from './PriceDisplay'
import type { CarModel } from '@/types'

interface CarDetailsModalProps {
  car: CarModel | null
  onClose: () => void
  onCalculateForCar: (consumption: number, fuelType: any, tankCapacity: number) => void
}

const categoryIcons: Record<string, string> = {
  sedan: '🚗',
  suv: '🚙',
  hatchback: '🚘',
  pickup: '🛻',
  electric: '⚡',
}

export function CarDetailsModal({
  car,
  onClose,
  onCalculateForCar,
}: CarDetailsModalProps) {
  if (!car) return null

  const fuel = fuelPrices.find(f => f.type === car.fuelType)
  const fuelPrice = fuel?.price ?? 22.25
  const tankFillCost = car.tankCapacity * fuelPrice
  const tankRange = Math.round((car.tankCapacity / car.consumption) * 100)

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-sm animate-fade-in">
      <div className="relative w-full max-w-lg rounded-3xl border border-surface-border bg-surface-card p-6 shadow-2xl animate-scale-in">
        {/* Close Button */}
        <button
          onClick={onClose}
          className="absolute left-4 top-4 w-9 h-9 rounded-xl flex items-center justify-center border border-surface-border text-text-secondary hover:text-text-primary hover:bg-surface-subtle transition-all"
        >
          <X className="w-5 h-5" />
        </button>

        {/* Header */}
        <div className="flex items-start gap-4 mt-4 mb-6">
          <div className="text-5xl">{categoryIcons[car.category] ?? '🚗'}</div>
          <div>
            <h3 className="text-xl font-black text-text-primary">
              {car.brandAr} {car.modelAr} {car.year}
            </h3>
            <p className="text-xs text-text-muted mt-0.5">{car.brand} {car.model}</p>
            {fuel && (
              <span className={`inline-block mt-2 px-2.5 py-0.5 rounded-full text-xs font-bold text-white bg-gradient-to-r ${fuel.gradient}`}>
                {fuel.nameAr} — {fuel.price} ج.م/لتر
              </span>
            )}
          </div>
        </div>

        {/* Specs Grid */}
        <div className="grid grid-cols-2 gap-3 mb-6">
          {[
            { icon: Gauge, label: 'الاستهلاك', value: `${car.consumption} لتر/100كم`, color: 'from-blue-500 to-indigo-600' },
            { icon: Fuel, label: 'سعة الخزان', value: `${car.tankCapacity} لتر`, color: 'from-emerald-500 to-teal-600' },
            { icon: Car, label: 'مدى الخزان', value: `~${tankRange} كم`, color: 'from-violet-500 to-purple-600' },
            { icon: Zap, label: 'تعبئة كاملة', value: <PriceDisplay amount={tankFillCost} className="text-base font-black" currencyClassName="text-xs font-bold opacity-80" />, color: 'from-orange-500 to-red-600' },
          ].map((stat, i) => (
            <div key={i} className="rounded-2xl border border-surface-border bg-surface-subtle p-3 text-center flex flex-col items-center justify-center">
              <div className={`w-8 h-8 rounded-lg bg-gradient-to-br ${stat.color} flex items-center justify-center mx-auto mb-1.5 shadow-sm`}>
                <stat.icon className="w-4 h-4 text-white" />
              </div>
              <div className="font-black text-text-primary text-base flex justify-center mb-1">
                {stat.value}
              </div>
              <p className="text-[10px] text-text-muted">{stat.label}</p>
            </div>
          ))}
        </div>

        {/* Specs detail list */}
        {car.specs && (
          <div className="rounded-2xl border border-surface-border bg-surface-subtle/50 p-4 mb-6">
            <h4 className="text-xs font-bold text-text-secondary mb-3">مواصفات المحرك والأداء:</h4>
            <div className="grid grid-cols-3 gap-2">
              {[
                { label: 'المحرك', value: car.specs.engine },
                { label: 'القوة', value: car.specs.power },
                { label: 'ناقل الحركة', value: car.specs.transmission },
              ].map(spec => (
                <div key={spec.label} className="text-center">
                  <p className="text-[10px] text-text-muted mb-0.5">{spec.label}</p>
                  <p className="text-xs font-bold text-text-primary">{spec.value}</p>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* CTA Button */}
        <button
          onClick={() => onCalculateForCar(car.consumption, car.fuelType, car.tankCapacity)}
          className="w-full flex items-center justify-center gap-2 py-3.5 rounded-xl bg-gradient-to-r from-orange-500 to-red-600 text-white font-black text-sm hover:scale-[1.02] transition-transform shadow-lg shadow-orange-500/20"
        >
          <Calculator className="w-4 h-4" />
          حساب تكلفة ومصروف هذه السيارة
        </button>
      </div>
    </div>
  )
}
