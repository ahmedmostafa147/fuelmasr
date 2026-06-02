// components/seo/CarConsumptionContent.tsx
'use client'

import Link from 'next/link'
import { Fuel, ArrowLeft, Gauge, Zap, Settings } from 'lucide-react'
import { fuelPrices } from '@/data/fuel-prices'
import { carDatabase } from '@/data/cars'
import { formatEGP } from '@/lib/calculator'
import type { CarModel } from '@/types'

interface Props {
  car: CarModel
}

export function CarConsumptionContent({ car }: Props) {
  const relatedCars = carDatabase
    .filter(c => c.slug !== car.slug && c.category === car.category)
    .slice(0, 3)

  return (
    <section className="py-12 px-4 max-w-4xl mx-auto">
      {/* Breadcrumb */}
      <nav className="flex items-center gap-2 text-xs text-text-muted mb-6">
        <Link href="/" className="hover:text-orange-500 transition-colors">الرئيسية</Link>
        <ArrowLeft className="w-3 h-3 rotate-180" />
        <span>استهلاك السيارات</span>
        <ArrowLeft className="w-3 h-3 rotate-180" />
        <span className="text-text-primary font-semibold">{car.brandAr} {car.modelAr}</span>
      </nav>

      {/* Hero */}
      <div className="rounded-2xl bg-gradient-to-br from-blue-500/10 to-indigo-600/10 border border-surface-border p-6 md:p-8 mb-8">
        <h1 className="text-2xl md:text-3xl font-black text-text-primary mb-3 leading-relaxed">
          استهلاك بنزين {car.brandAr} {car.modelAr} {car.year}
        </h1>
        <p className="text-text-secondary text-sm leading-relaxed">
          تعرف على معدل استهلاك الوقود وتكلفة البنزين الشهرية والسنوية لسيارة {car.brandAr} {car.modelAr} موديل {car.year} في مصر.
        </p>
      </div>

      {/* Specs grid */}
      <SpecsGrid car={car} />

      {/* Monthly cost table */}
      <MonthlyCostTable car={car} />

      {/* Trip cost examples */}
      <TripExamples car={car} />

      {/* Tips */}
      <ConsumptionTips car={car} />

      {/* CTA */}
      <div className="mt-10 text-center">
        <Link
          href="/#calculator"
          className="inline-flex items-center gap-2 px-8 py-4 rounded-2xl bg-gradient-to-r from-orange-500 to-red-600 text-white font-bold text-lg hover:scale-105 transition-transform shadow-lg shadow-orange-500/30"
        >
          <Fuel className="w-5 h-5" />
          احسب تكلفتك بالضبط
        </Link>
      </div>

      {/* Related cars */}
      <RelatedCars cars={relatedCars} />
    </section>
  )
}

function SpecsGrid({ car }: { car: CarModel }) {
  const specs = [
    { icon: <Gauge className="w-5 h-5" />, label: 'الاستهلاك', value: `${car.consumption} لتر/100 كم`, color: 'text-blue-500' },
    { icon: <Fuel className="w-5 h-5" />, label: 'نوع الوقود', value: car.fuelType === 'diesel' ? 'سولار' : `بنزين ${car.fuelType}`, color: 'text-green-500' },
    { icon: <Zap className="w-5 h-5" />, label: 'سعة التانك', value: `${car.tankCapacity} لتر`, color: 'text-purple-500' },
    { icon: <Settings className="w-5 h-5" />, label: 'المحرك', value: car.specs?.engine ?? '-', color: 'text-orange-500' },
  ]

  return (
    <div className="grid grid-cols-2 md:grid-cols-4 gap-3 mb-8">
      {specs.map(s => (
        <div key={s.label} className="rounded-xl bg-surface-card border border-surface-border p-4 text-center">
          <span className={`${s.color} inline-block mb-2`}>{s.icon}</span>
          <p className="text-xs text-text-muted">{s.label}</p>
          <p className="text-sm font-bold text-text-primary ltr-number mt-1">{s.value}</p>
        </div>
      ))}
    </div>
  )
}

function MonthlyCostTable({ car }: { car: CarModel }) {
  const distances = [30, 50, 80, 100]
  const daysPerMonth = 25
  const fuelPrice = fuelPrices.find(f => f.type === car.fuelType)?.price ?? 22.25

  return (
    <div className="mb-8">
      <h2 className="text-lg font-bold text-text-primary mb-4">
        التكلفة الشهرية حسب المسافة اليومية
      </h2>
      <div className="overflow-x-auto rounded-xl border border-surface-border">
        <table className="w-full text-sm">
          <thead>
            <tr className="bg-surface-subtle text-text-secondary">
              <th className="py-3 px-4 text-right font-semibold">المسافة اليومية</th>
              <th className="py-3 px-4 text-right font-semibold">لترات/شهر</th>
              <th className="py-3 px-4 text-right font-semibold">التكلفة الشهرية</th>
              <th className="py-3 px-4 text-right font-semibold">التكلفة السنوية</th>
            </tr>
          </thead>
          <tbody>
            {distances.map(d => {
              const monthlyLiters = (d * car.consumption / 100) * daysPerMonth
              const monthlyCost = monthlyLiters * fuelPrice
              return (
                <tr key={d} className="border-t border-surface-border hover:bg-surface-subtle/50 transition-colors">
                  <td className="py-3 px-4 font-bold ltr-number">{d} كم</td>
                  <td className="py-3 px-4 ltr-number">{monthlyLiters.toFixed(1)} لتر</td>
                  <td className="py-3 px-4 ltr-number font-bold text-orange-500">{formatEGP(monthlyCost)}</td>
                  <td className="py-3 px-4 ltr-number font-bold">{formatEGP(monthlyCost * 12)}</td>
                </tr>
              )
            })}
          </tbody>
        </table>
      </div>
      <p className="text-xs text-text-muted mt-2">* الحسابات بسعر {car.fuelType === 'diesel' ? 'السولار' : `بنزين ${car.fuelType}`} = {fuelPrice} ج.م/لتر — 25 يوم عمل/شهر.</p>
    </div>
  )
}

function TripExamples({ car }: { car: CarModel }) {
  const trips = [
    { name: 'القاهرة → الإسكندرية', km: 220 },
    { name: 'القاهرة → الغردقة', km: 460 },
    { name: 'القاهرة → العين السخنة', km: 130 },
  ]
  const fuelPrice = fuelPrices.find(f => f.type === car.fuelType)?.price ?? 22.25

  return (
    <div className="mb-8">
      <h2 className="text-lg font-bold text-text-primary mb-4">أمثلة تكلفة رحلات</h2>
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
        {trips.map(t => {
          const liters = (t.km * car.consumption) / 100
          const cost = liters * fuelPrice
          return (
            <div key={t.name} className="rounded-xl bg-surface-card border border-surface-border p-4">
              <p className="text-sm font-bold text-text-primary">{t.name}</p>
              <p className="text-xs text-text-muted mt-1 ltr-number">{t.km} كم</p>
              <p className="text-lg font-black text-orange-500 mt-2 ltr-number">{formatEGP(cost)}</p>
              <p className="text-xs text-text-muted ltr-number">{liters.toFixed(1)} لتر</p>
            </div>
          )
        })}
      </div>
    </div>
  )
}

function ConsumptionTips({ car }: { car: CarModel }) {
  return (
    <div className="rounded-xl bg-surface-subtle border border-surface-border p-6">
      <h2 className="text-lg font-bold text-text-primary mb-3">
        نصائح لتقليل استهلاك {car.brandAr} {car.modelAr}
      </h2>
      <ul className="space-y-2 text-sm text-text-secondary">
        <li className="flex items-start gap-2"><span className="text-green-500 mt-0.5">✓</span> حافظ على ضغط الإطارات الصحيح</li>
        <li className="flex items-start gap-2"><span className="text-green-500 mt-0.5">✓</span> تجنب التسارع المفاجئ والفرملة القوية</li>
        <li className="flex items-start gap-2"><span className="text-green-500 mt-0.5">✓</span> غيّر فلتر الهواء بانتظام</li>
        <li className="flex items-start gap-2"><span className="text-green-500 mt-0.5">✓</span> استخدم نوع البنزين الموصى به ({car.fuelType === 'diesel' ? 'سولار' : `بنزين ${car.fuelType}`})</li>
        <li className="flex items-start gap-2"><span className="text-green-500 mt-0.5">✓</span> قلّل استخدام التكييف على سرعات منخفضة</li>
      </ul>
    </div>
  )
}

function RelatedCars({ cars }: { cars: CarModel[] }) {
  if (cars.length === 0) return null
  return (
    <div className="mt-12">
      <h2 className="text-lg font-bold text-text-primary mb-4">سيارات مشابهة</h2>
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
        {cars.map(c => (
          <Link
            key={c.slug}
            href={`/car-consumption/${c.slug}`}
            className="rounded-xl bg-surface-card border border-surface-border p-4 hover:border-orange-500/50 hover:shadow-md transition-all group"
          >
            <p className="font-bold text-text-primary text-sm group-hover:text-orange-500 transition-colors">
              {c.brandAr} {c.modelAr} {c.year}
            </p>
            <p className="text-xs text-text-muted mt-1 ltr-number">{c.consumption} لتر/100 كم</p>
          </Link>
        ))}
      </div>
    </div>
  )
}
