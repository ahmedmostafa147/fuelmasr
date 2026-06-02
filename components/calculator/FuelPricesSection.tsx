import { TrendingUp, ArrowLeft, Calendar } from 'lucide-react'
import { fuelPrices } from '@/data/fuel-prices'

interface FuelPricesSectionProps {
  onSelectFuel: (type: string) => void
}

export function FuelPricesSection({ onSelectFuel }: FuelPricesSectionProps) {
  return (
    <section id="fuel-prices" className="py-16 px-4 bg-surface-subtle transition-colors duration-300">
      <div className="max-w-6xl mx-auto">
        {/* Header */}
        <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 mb-8">
          <div>
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-emerald-500/10 border border-emerald-500/20 text-emerald-600 dark:text-emerald-400 text-xs font-bold mb-3">
              <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse" />
              أسعار محدّثة 2026
            </div>
            <h2 className="text-2xl sm:text-3xl font-black text-text-primary">
              أسعار الوقود في مصر
            </h2>
            <p className="text-text-secondary text-sm mt-1 flex items-center gap-1">
              <Calendar className="w-3.5 h-3.5" />
              آخر تحديث: مارس 2026
            </p>
          </div>
        </div>

        {/* Price Cards Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {fuelPrices.map((fuel, i) => (
            <button
              key={fuel.type}
              onClick={() => onSelectFuel(fuel.type)}
              className="text-right group relative rounded-2xl overflow-hidden border border-surface-border bg-surface-card hover:border-orange-500/30 hover:shadow-lg transition-all duration-300 animate-fade-in-up p-5 w-full focus:outline-none"
              style={{ animationDelay: `${i * 100}ms` }}
            >
              {/* Gradient accent */}
              <div className={`absolute top-0 inset-x-0 h-1 bg-gradient-to-r ${fuel.gradient}`} />

              <div className="flex items-start justify-between mb-4">
                <div className={`w-10 h-10 rounded-xl bg-gradient-to-br ${fuel.gradient} flex items-center justify-center text-white text-lg shadow-sm`}>
                  {fuel.icon}
                </div>
                <span className="text-xs font-medium text-text-muted bg-surface-subtle px-2 py-1 rounded-lg">
                  {fuel.octane ? `أوكتان ${fuel.octane}` : 'ديزل'}
                </span>
              </div>

              <h3 className="text-lg font-black text-text-primary mb-0.5">
                {fuel.nameAr}
              </h3>
              <p className="text-xs text-text-muted mb-4">{fuel.description}</p>

              <div className="flex items-end justify-between">
                <div>
                  <p className="text-3xl font-black text-text-primary ltr-number">
                    {fuel.price}
                  </p>
                  <p className="text-xs text-text-muted">جنيه / لتر</p>
                </div>
                <div className="flex items-center gap-1 text-xs font-bold text-orange-500 group-hover:gap-2 transition-all">
                  التفاصيل
                  <ArrowLeft className="w-3.5 h-3.5 rotate-180" />
                </div>
              </div>

              {/* Hover glow */}
              <div className={`absolute inset-0 opacity-0 group-hover:opacity-5 transition-opacity duration-300 bg-gradient-to-br ${fuel.gradient}`} />
            </button>
          ))}
        </div>

        {/* Comparison note */}
        <div className="mt-6 p-4 rounded-xl bg-surface-card border border-surface-border flex items-start gap-3">
          <TrendingUp className="w-5 h-5 text-orange-500 flex-shrink-0 mt-0.5" />
          <div>
            <p className="text-sm font-bold text-text-primary">نصيحة الاختيار</p>
            <p className="text-xs text-text-muted mt-1">
              معظم السيارات في مصر تعمل بكفاءة على بنزين 92. بنزين 95 للسيارات الحديثة والتوربو.
              راجع دليل سيارتك لمعرفة النوع الأنسب لها لعام 2026.
            </p>
          </div>
        </div>
      </div>
    </section>
  )
}
