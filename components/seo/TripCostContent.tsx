// components/seo/TripCostContent.tsx
'use client'

import Link from 'next/link'
import { Fuel, Clock, MapPin, ArrowLeft, Navigation } from 'lucide-react'
import { fuelPrices } from '@/data/fuel-prices'
import { getRelatedTrips } from '@/data/trips'
import type { TripRoute } from '@/data/trips'
import { formatEGP } from '@/lib/calculator'

interface Props {
  trip: TripRoute
}

export function TripCostContent({ trip }: Props) {
  const related = getRelatedTrips(trip.slug)

  return (
    <section className="py-12 px-4 max-w-4xl mx-auto">
      {/* Breadcrumb */}
      <nav className="flex items-center gap-2 text-xs text-text-muted mb-6">
        <Link href="/" className="hover:text-orange-500 transition-colors">الرئيسية</Link>
        <ArrowLeft className="w-3 h-3 rotate-180" />
        <span>تكلفة الرحلات</span>
        <ArrowLeft className="w-3 h-3 rotate-180" />
        <span className="text-text-primary font-semibold">{trip.fromAr} → {trip.toAr}</span>
      </nav>

      {/* Hero card */}
      <div className="rounded-2xl bg-gradient-to-br from-orange-500/10 to-red-600/10 border border-surface-border p-6 md:p-8 mb-8">
        <h1 className="text-2xl md:text-3xl font-black text-text-primary mb-3 leading-relaxed">
          تكلفة السفر من {trip.fromAr} لـ{trip.toAr} بالسيارة 2026
        </h1>
        <p className="text-text-secondary text-sm leading-relaxed">
          احسب تكلفة البنزين والسولار للرحلة من {trip.fromAr} إلى {trip.toAr} — المسافة {trip.distance} كم، الوقت التقريبي {trip.estimatedHours} ساعة.
        </p>

        <div className="flex flex-wrap gap-4 mt-5">
          <InfoBadge icon={<MapPin className="w-4 h-4" />} label="المسافة" value={`${trip.distance} كم`} />
          <InfoBadge icon={<Clock className="w-4 h-4" />} label="الوقت" value={`${trip.estimatedHours} ساعة`} />
          <InfoBadge icon={<Navigation className="w-4 h-4" />} label="الرسوم" value={`${trip.tollCost} ج.م`} />
        </div>
      </div>

      {/* Cost table */}
      <CostTable distance={trip.distance} />

      {/* Highlights */}
      {trip.highlights.length > 0 && (
        <div className="mt-8">
          <h2 className="text-lg font-bold text-text-primary mb-3">معلومات عن الطريق</h2>
          <ul className="space-y-2">
            {trip.highlights.map((h, i) => (
              <li key={i} className="flex items-start gap-2 text-sm text-text-secondary">
                <span className="text-orange-500 mt-0.5">●</span> {h}
              </li>
            ))}
          </ul>
        </div>
      )}

      {/* FAQ */}
      <FAQBlock faqs={trip.faqs} />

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

      {/* Related trips */}
      <RelatedTrips trips={related} />
    </section>
  )
}

function InfoBadge({ icon, label, value }: { icon: React.ReactNode; label: string; value: string }) {
  return (
    <div className="flex items-center gap-2 px-4 py-2 rounded-xl bg-surface-card border border-surface-border">
      <span className="text-orange-500">{icon}</span>
      <span className="text-xs text-text-muted">{label}:</span>
      <span className="text-sm font-bold text-text-primary ltr-number">{value}</span>
    </div>
  )
}

function CostTable({ distance }: { distance: number }) {
  return (
    <div>
      <h2 className="text-lg font-bold text-text-primary mb-4">تكلفة البنزين حسب النوع</h2>
      <div className="overflow-x-auto rounded-xl border border-surface-border">
        <table className="w-full text-sm">
          <thead>
            <tr className="bg-surface-subtle text-text-secondary">
              <th className="py-3 px-4 text-right font-semibold">نوع الوقود</th>
              <th className="py-3 px-4 text-right font-semibold">السعر/لتر</th>
              <th className="py-3 px-4 text-right font-semibold">لترات الرحلة</th>
              <th className="py-3 px-4 text-right font-semibold">التكلفة (رايح)</th>
              <th className="py-3 px-4 text-right font-semibold">التكلفة (رايح+جاي)</th>
            </tr>
          </thead>
          <tbody>
            {fuelPrices.map(fuel => {
              const consumption = 7 // avg L/100km
              const liters = (distance * consumption) / 100
              const oneWay = liters * fuel.price
              const roundTrip = oneWay * 2
              return (
                <tr key={fuel.type} className="border-t border-surface-border hover:bg-surface-subtle/50 transition-colors">
                  <td className="py-3 px-4 font-bold" style={{ color: fuel.color }}>{fuel.nameAr}</td>
                  <td className="py-3 px-4 ltr-number">{fuel.price} ج.م</td>
                  <td className="py-3 px-4 ltr-number">{liters.toFixed(1)} لتر</td>
                  <td className="py-3 px-4 ltr-number font-bold">{formatEGP(oneWay)}</td>
                  <td className="py-3 px-4 ltr-number font-bold text-orange-500">{formatEGP(roundTrip)}</td>
                </tr>
              )
            })}
          </tbody>
        </table>
      </div>
      <p className="text-xs text-text-muted mt-2">* الحسابات بناءً على متوسط استهلاك 7 لتر/100 كم. استخدم الحاسبة لنتيجة أدق حسب سيارتك.</p>
    </div>
  )
}

function FAQBlock({ faqs }: { faqs: { question: string; answer: string }[] }) {
  if (faqs.length === 0) return null
  return (
    <div className="mt-10">
      <h2 className="text-lg font-bold text-text-primary mb-4">أسئلة شائعة</h2>
      <div className="space-y-4">
        {faqs.map((faq, i) => (
          <div key={i} className="rounded-xl bg-surface-card border border-surface-border p-4">
            <h3 className="font-bold text-text-primary text-sm mb-2">{faq.question}</h3>
            <p className="text-text-secondary text-sm leading-relaxed">{faq.answer}</p>
          </div>
        ))}
      </div>
    </div>
  )
}

function RelatedTrips({ trips }: { trips: TripRoute[] }) {
  return (
    <div className="mt-12">
      <h2 className="text-lg font-bold text-text-primary mb-4">رحلات أخرى</h2>
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
        {trips.map(t => (
          <Link
            key={t.slug}
            href={`/trip/${t.slug}`}
            className="rounded-xl bg-surface-card border border-surface-border p-4 hover:border-orange-500/50 hover:shadow-md transition-all group"
          >
            <p className="font-bold text-text-primary text-sm group-hover:text-orange-500 transition-colors">
              {t.fromAr} → {t.toAr}
            </p>
            <p className="text-xs text-text-muted mt-1 ltr-number">{t.distance} كم · {t.estimatedHours} ساعة</p>
          </Link>
        ))}
      </div>
    </div>
  )
}
