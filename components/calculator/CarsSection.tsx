import { useState } from 'react'
import { Car, Fuel, Gauge, ArrowLeft, ArrowUp } from 'lucide-react'
import { carDatabase, popularCars } from '@/data/cars'
import { fuelPrices } from '@/data/fuel-prices'

function FuelBadge({ type }: { type: string }) {
  const fuel = fuelPrices.find(f => f.type === type)
  if (!fuel) return null
  return (
    <span className={`inline-flex items-center gap-1 px-2 py-0.5 rounded-full text-xs font-bold text-white bg-gradient-to-r ${fuel.gradient}`}>
      {fuel.nameAr}
    </span>
  )
}

const categoryIcons: Record<string, string> = {
  sedan: '🚗',
  suv: '🚙',
  hatchback: '🚘',
  pickup: '🛻',
  electric: '⚡',
}

interface CarsSectionProps {
  onSelectCar: (slug: string) => void
}

export function CarsSection({ onSelectCar }: CarsSectionProps) {
  const [showAll, setShowAll] = useState(false)
  const displayedCars = showAll ? carDatabase : popularCars

  return (
    <section id="cars" className="py-16 px-4">
      <div className="max-w-6xl mx-auto">
        <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 mb-8">
          <div>
            <h2 className="text-2xl sm:text-3xl font-black text-text-primary">
              استهلاك السيارات في مصر لعام 2026
            </h2>
            <p className="text-text-secondary text-sm mt-1">
              تعرّف على معدل استهلاك الوقود للسيارات الأكثر انتشاراً في السوق المصري
            </p>
          </div>
          <button
            onClick={() => setShowAll(!showAll)}
            className="flex items-center gap-2 text-sm font-bold text-orange-500 hover:text-orange-600 transition-colors flex-shrink-0"
          >
            {showAll ? 'عرض السيارات الشائعة فقط' : 'عرض كافة السيارات'}
            {showAll ? <ArrowUp className="w-4 h-4" /> : <ArrowLeft className="w-4 h-4 rotate-180" />}
          </button>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4">
          {displayedCars.map((car, i) => (
            <button
              key={car.id}
              onClick={() => onSelectCar(car.slug)}
              className="text-right group rounded-2xl border border-surface-border bg-surface-card p-5 hover:border-orange-500/30 hover:shadow-lg transition-all duration-300 animate-fade-in-up w-full focus:outline-none"
              style={{ animationDelay: `${i * 50}ms` }}
            >
              {/* Car Icon + Category */}
              <div className="flex items-center justify-between mb-4">
                <div className="text-3xl">{categoryIcons[car.category] ?? '🚗'}</div>
                <FuelBadge type={car.fuelType} />
              </div>

              {/* Car Name */}
              <h3 className="font-black text-text-primary text-base mb-0.5">
                {car.brandAr} {car.modelAr}
              </h3>
              <p className="text-xs text-text-muted mb-4">{car.year}</p>

              {/* Stats */}
              <div className="space-y-2.5">
                <div className="flex items-center justify-between">
                  <span className="flex items-center gap-1.5 text-xs text-text-muted">
                    <Gauge className="w-3.5 h-3.5" />
                    الاستهلاك
                  </span>
                  <span className="text-sm font-black text-text-primary ltr-number">
                    {car.consumption} <span className="text-xs font-normal text-text-muted">لتر/100كم</span>
                  </span>
                </div>
                <div className="flex items-center justify-between">
                  <span className="flex items-center gap-1.5 text-xs text-text-muted">
                    <Fuel className="w-3.5 h-3.5" />
                    الخزان
                  </span>
                  <span className="text-sm font-bold text-text-primary ltr-number">
                    {car.tankCapacity} <span className="text-xs font-normal text-text-muted">لتر</span>
                  </span>
                </div>
              </div>

              {/* Fuel Efficiency Indicator */}
              <div className="mt-4">
                <div className="flex justify-between text-xs text-text-muted mb-1">
                  <span>كفاءة الوقود</span>
                  <span className={`font-bold ${car.consumption <= 7 ? 'text-emerald-500' : car.consumption <= 10 ? 'text-amber-500' : 'text-red-500'}`}>
                    {car.consumption <= 7 ? 'ممتازة' : car.consumption <= 10 ? 'جيدة' : 'متوسطة'}
                  </span>
                </div>
                <div className="h-1.5 rounded-full bg-surface-border overflow-hidden">
                  <div
                    className={`h-full rounded-full transition-all duration-500 ${
                      car.consumption <= 7
                        ? 'bg-gradient-to-r from-emerald-400 to-emerald-500'
                        : car.consumption <= 10
                        ? 'bg-gradient-to-r from-amber-400 to-amber-500'
                        : 'bg-gradient-to-r from-red-400 to-red-500'
                    }`}
                    style={{ width: `${Math.min(100, (car.consumption / 20) * 100)}%` }}
                  />
                </div>
              </div>

              <div className="mt-4 flex items-center justify-between text-xs font-bold text-orange-500 group-hover:gap-2 transition-all">
                <span>احسب تكلفتك</span>
                <ArrowLeft className="w-3.5 h-3.5 rotate-180" />
              </div>
            </button>
          ))}
        </div>
      </div>
    </section>
  )
}
