import React from 'react'
import { X, Calendar, TrendingUp, Info, Fuel } from 'lucide-react'
import { getFuelInfo } from '@/data/fuel-prices'
import { PriceDisplay } from './PriceDisplay'

interface FuelDetailsModalProps {
  fuelType: string | null
  onClose: () => void
  onSelectInCalculator: (type: string) => void
}

const fuelHistory = [
  { date: 'مارس 2026', price80: 20.75, price92: 22.25, price95: 24.00, diesel: 20.50 },
  { date: 'أكتوبر 2024', price80: 12.25, price92: 15.00, price95: 17.00, diesel: 10.25 },
  { date: 'مارس 2024', price80: 11.00, price92: 12.50, price95: 13.50, diesel: 10.00 },
]

export function FuelDetailsModal({
  fuelType,
  onClose,
  onSelectInCalculator,
}: FuelDetailsModalProps) {
  if (!fuelType) return null

  const fuel = getFuelInfo(fuelType)
  if (!fuel) return null

  const isDiesel = fuelType === 'diesel'
  const fillCost50 = fuel.price * 50
  const cost100km8L = fuel.price * 8
  const monthlyCost40km = fuel.price * 8 * 40 * 0.01 * 25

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
        <div className="text-center mt-4 mb-6">
          <div className={`w-12 h-12 rounded-2xl bg-gradient-to-br ${fuel.gradient} flex items-center justify-center text-white text-2xl mx-auto mb-3 shadow-md`}>
            {fuel.icon}
          </div>
          <h3 className="text-xl font-black text-text-primary">
            سعر {fuel.nameAr} في مصر 2026
          </h3>
          <div className="inline-flex items-end gap-1.5 bg-surface-subtle border border-surface-border rounded-2xl px-6 py-2.5 mt-3 shadow-inner">
            <span className="text-3xl font-black text-text-primary ltr-number">{fuel.price}</span>
            <span className="text-sm font-bold text-text-secondary mb-1">جنيه / لتر</span>
          </div>
          <p className="text-[10px] text-text-muted mt-2">آخر تحديث رسمي: {fuel.lastUpdated}</p>
        </div>

        {/* About & Quick stats */}
        <div className="space-y-4 mb-6">
          <div className="rounded-2xl bg-surface-subtle/50 p-4 border border-surface-border">
            <h4 className="text-xs font-bold text-text-secondary flex items-center gap-1 mb-2">
              <Info className="w-3.5 h-3.5 text-orange-500" />
              معدلات التكلفة التقريبية:
            </h4>
            <div className="grid grid-cols-3 gap-2 text-center">
              {[
                { label: 'تعبئة 50 لتر', amount: fillCost50 },
                { label: 'لكل 100 كم (8لتر)', amount: cost100km8L },
                { label: 'شهرياً (40كم/يوم)', amount: monthlyCost40km },
              ].map(stat => (
                <div key={stat.label} className="rounded-xl bg-surface-subtle p-2 flex flex-col items-center">
                  <p className="text-[9px] text-text-muted mb-0.5">{stat.label}</p>
                  <PriceDisplay amount={stat.amount} className="text-xs font-black" currencyClassName="text-[9px] font-bold opacity-80" />
                </div>
              ))}
            </div>
          </div>

          {/* Price History Table */}
          <div className="rounded-2xl border border-surface-border p-4 bg-surface-subtle/20">
            <h4 className="text-xs font-bold text-text-secondary flex items-center gap-1 mb-3">
              <Calendar className="w-3.5 h-3.5 text-orange-500" />
              سجل تغير الأسعار التاريخي:
            </h4>
            <div className="overflow-x-auto">
              <table className="w-full text-xs">
                <thead>
                  <tr className="border-b border-surface-border text-text-muted text-right">
                    <th className="pb-1.5 font-bold">التاريخ</th>
                    <th className="pb-1.5 text-center font-bold">السعر</th>
                    <th className="pb-1.5 text-center font-bold">الفارق</th>
                  </tr>
                </thead>
                <tbody>
                  {fuelHistory.map((row, i) => {
                    const price = isDiesel ? row.diesel : fuelType === '80' ? row.price80 : fuelType === '92' ? row.price92 : row.price95
                    const nextRow = fuelHistory[i + 1]
                    const nextPrice = nextRow ? (isDiesel ? nextRow.diesel : fuelType === '80' ? nextRow.price80 : fuelType === '92' ? nextRow.price92 : nextRow.price95) : null
                    const diff = nextPrice ? price - nextPrice : 0
                    return (
                      <tr key={i} className="border-b border-surface-border/50 text-text-primary">
                        <td className="py-2">{row.date} {i === 0 && <span className="text-[9px] text-emerald-500 font-bold mr-1">الحالي</span>}</td>
                        <td className="py-2 text-center font-black ltr-number">{price.toFixed(2)}</td>
                        <td className="py-2 text-center ltr-number font-bold text-[10px]">
                          {diff > 0 ? (
                            <span className="text-red-500">+{diff.toFixed(2)}</span>
                          ) : diff === 0 ? (
                            <span className="text-text-muted">-</span>
                          ) : (
                            <span className="text-emerald-500">{diff.toFixed(2)}</span>
                          )}
                        </td>
                      </tr>
                    )
                  })}
                </tbody>
              </table>
            </div>
          </div>
        </div>

        {/* CTA Button */}
        <button
          onClick={() => onSelectInCalculator(fuelType)}
          className="w-full flex items-center justify-center gap-2 py-3 rounded-xl bg-gradient-to-r from-orange-500 to-red-600 text-white font-black text-sm hover:scale-[1.02] transition-transform shadow-lg"
        >
          <Fuel className="w-4 h-4" />
          اختيار هذا الوقود في الحاسبة
        </button>
      </div>
    </div>
  )
}
