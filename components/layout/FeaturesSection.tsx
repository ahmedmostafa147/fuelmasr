import { Calculator, TrendingUp, Car, Zap, Shield, RefreshCw } from 'lucide-react'

const features = [
  {
    icon: Calculator,
    title: 'حاسبة لحظية',
    desc: 'النتيجة بتتحدث مع كل رقم بتكتبه — مش محتاج تضغط أي زرار',
    gradient: 'from-orange-500 to-red-500',
    glow: 'shadow-orange-500/20',
  },
  {
    icon: TrendingUp,
    title: 'مقارنة أنواع الوقود',
    desc: 'شوف الفرق الحقيقي بين 80 و92 و95 في جيبك على مدار السنة',
    gradient: 'from-blue-500 to-indigo-600',
    glow: 'shadow-blue-500/20',
  },
  {
    icon: Car,
    title: 'قاعدة بيانات السيارات',
    desc: 'استهلاك +50 سيارة منتشرة في مصر — ابحث عن عربيتك في ثانية',
    gradient: 'from-emerald-500 to-teal-600',
    glow: 'shadow-emerald-500/20',
  },
  {
    icon: Zap,
    title: 'سريع بدون تسجيل',
    desc: 'افتح الموقع واحسب فوراً — مش محتاج حساب ولا إيميل ولا حاجة',
    gradient: 'from-amber-500 to-yellow-600',
    glow: 'shadow-amber-500/20',
  },
  {
    icon: Shield,
    title: 'خصوصيتك محفوظة',
    desc: 'كل البيانات على جهازك بس — مش بنبعت حاجة لأي سيرفر',
    gradient: 'from-violet-500 to-purple-600',
    glow: 'shadow-violet-500/20',
  },
  {
    icon: RefreshCw,
    title: 'أسعار محدّثة',
    desc: 'فور أي تغيير في أسعار الوقود الرسمية، الموقع بيتحدث فوراً',
    gradient: 'from-rose-500 to-pink-600',
    glow: 'shadow-rose-500/20',
  },
]

export function FeaturesSection() {
  return (
    <section className="py-16 px-4 bg-[var(--surface-subtle)]">
      <div className="max-w-6xl mx-auto">
        <div className="text-center mb-12">
          <h2 className="text-2xl sm:text-3xl font-black text-[var(--text-primary)] mb-3">
            ليه فيول مصر؟
          </h2>
          <p className="text-[var(--text-secondary)] max-w-xl mx-auto">
            مش مجرد حاسبة — منصة متكاملة لإدارة مصروفات السيارة
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {features.map((f, i) => (
            <div
              key={i}
              className={`group relative rounded-2xl p-6 border border-[var(--surface-border)] bg-[var(--surface-card)] hover:shadow-xl ${f.glow} hover:-translate-y-1 transition-all duration-300 animate-fade-in-up`}
              style={{ animationDelay: `${i * 80}ms` }}
            >
              <div className={`w-12 h-12 rounded-2xl bg-gradient-to-br ${f.gradient} flex items-center justify-center mb-4 shadow-lg group-hover:scale-110 transition-transform`}>
                <f.icon className="w-6 h-6 text-white" />
              </div>
              <h3 className="font-black text-[var(--text-primary)] mb-2">{f.title}</h3>
              <p className="text-sm text-[var(--text-secondary)] leading-relaxed">{f.desc}</p>

              {/* Hover gradient overlay */}
              <div className={`absolute inset-0 rounded-2xl opacity-0 group-hover:opacity-[0.04] transition-opacity bg-gradient-to-br ${f.gradient}`} />
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
