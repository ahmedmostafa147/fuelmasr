'use client'
import { useEffect, useState } from 'react'
import Link from 'next/link'
import { Fuel, ArrowDown, Zap, Shield, TrendingUp } from 'lucide-react'

const stats = [
  { target: 4, label: 'أنواع وقود', prefix: '', suffix: '' },
  { target: 50, label: 'سيارة في القاعدة', prefix: '+', suffix: '' },
  { target: 100, label: 'مجاني دائماً', prefix: '', suffix: '%' },
]

function AnimatedNumber({ target, prefix = '', suffix = '' }: { target: number; prefix?: string; suffix?: string }) {
  const [current, setCurrent] = useState(0)
  useEffect(() => {
    const steps = 40
    const increment = target / steps
    let step = 0
    const timer = setInterval(() => {
      step++
      setCurrent(Math.min(Math.round(increment * step), target))
      if (step >= steps) clearInterval(timer)
    }, 40)
    return () => clearInterval(timer)
  }, [target])
  return <>{prefix}{current}{suffix}</>
}

export function HeroSection() {
  return (
    <section className="relative min-h-screen flex flex-col items-center justify-center overflow-hidden px-4 pt-20 pb-24">
      {/* Background */}
      <div className="absolute inset-0 bg-gradient-to-br from-surface-bg via-surface-subtle to-surface-bg dark:from-slate-950 dark:via-slate-900 dark:to-slate-950 transition-colors duration-300" />

      {/* Grid overlay */}
      <div
        className="absolute inset-0 opacity-[0.03] dark:opacity-[0.02]"
        style={{
          backgroundImage: `linear-gradient(rgba(249,115,22,0.8) 1px, transparent 1px), linear-gradient(90deg, rgba(249,115,22,0.8) 1px, transparent 1px)`,
          backgroundSize: '60px 60px',
        }}
      />

      {/* Glow orbs */}
      <div className="absolute top-1/4 right-1/4 w-96 h-96 bg-orange-500/10 rounded-full blur-3xl animate-pulse-slow" />
      <div className="absolute bottom-1/4 left-1/4 w-72 h-72 bg-red-500/8 rounded-full blur-3xl animate-pulse-slow" style={{ animationDelay: '2s' }} />

      {/* Content */}
      <div className="relative z-10 text-center max-w-4xl mx-auto">
        {/* Badge */}
        <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-orange-500/10 border border-orange-500/20 text-orange-500 dark:text-orange-400 text-sm font-bold mb-6 animate-fade-in-up backdrop-blur-sm">
          <span className="w-2 h-2 rounded-full bg-orange-400 animate-pulse" />
          حاسبة البنزين الأولى في مصر 🇪🇬
        </div>

        {/* Headline */}
        <h1 className="text-4xl sm:text-5xl lg:text-7xl font-black text-text-primary mb-6 leading-tight animate-fade-in-up delay-100">
          اعرف بتصرف{' '}
          <span className="relative">
            <span className="gradient-text">كام على البنزين؟</span>
            <svg className="absolute -bottom-2 inset-x-0 w-full" viewBox="0 0 300 8" fill="none">
              <path d="M0 4 Q75 0 150 4 Q225 8 300 4" stroke="#f97316" strokeWidth="2.5" strokeLinecap="round" />
            </svg>
          </span>
        </h1>

        {/* Subtext */}
        <p className="text-lg sm:text-xl text-text-secondary mb-10 max-w-2xl mx-auto leading-relaxed animate-fade-in-up delay-200">
          أدخل مسافتك اليومية وشوف تكلفة البنزين{' '}
          <strong className="text-text-primary">يومياً — شهرياً — سنوياً</strong>
          <br className="hidden sm:block" />
          مع مقارنة أنواع الوقود وقاعدة بيانات السيارات في السوق المصري
        </p>

        {/* CTA */}
        <div className="flex flex-col sm:flex-row items-center justify-center gap-4 mb-14 animate-fade-in-up delay-300">
          <Link
            href="#calculator"
            className="group flex items-center gap-3 px-8 py-4 rounded-2xl bg-gradient-to-r from-orange-500 to-red-600 text-white font-black text-lg shadow-xl shadow-orange-500/30 hover:shadow-orange-500/50 hover:scale-105 transition-all duration-300"
          >
            <Fuel className="w-5 h-5 group-hover:rotate-12 transition-transform" />
            احسب دلوقتي — مجاني
            <Zap className="w-4 h-4" />
          </Link>
          <Link
            href="/cars"
            className="flex items-center gap-2 px-8 py-4 rounded-2xl border border-surface-border text-text-secondary font-bold text-base hover:bg-surface-subtle hover:text-text-primary transition-all duration-200"
          >
            <TrendingUp className="w-5 h-5" />
            استهلاك السيارات
          </Link>
        </div>

        {/* Stats */}
        <div className="flex items-center justify-center gap-8 sm:gap-12 animate-fade-in-up delay-400">
          {stats.map((stat, i) => (
            <div key={i} className="text-center">
              <p className="text-2xl sm:text-3xl font-black text-text-primary ltr-number">
                <AnimatedNumber target={stat.target} prefix={stat.prefix} suffix={stat.suffix} />
              </p>
              <p className="text-xs sm:text-sm text-text-secondary">{stat.label}</p>
            </div>
          ))}
        </div>
      </div>

      {/* Scroll indicator */}
      <div className="absolute bottom-8 left-1/2 -translate-x-1/2 z-20 flex flex-col items-center gap-2 text-text-muted animate-bounce">
        <span className="text-xs">اسكرول</span>
        <ArrowDown className="w-4 h-4" />
      </div>

      {/* Trust badges */}
      <div className="absolute bottom-8 right-4 hidden lg:flex items-center gap-2 text-xs text-text-muted">
        <Shield className="w-3.5 h-3.5" />
        بدون بيانات شخصية — بدون تسجيل
      </div>
    </section>
  )
}
