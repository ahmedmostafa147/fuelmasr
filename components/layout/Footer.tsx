import Link from 'next/link'
import { Fuel, Heart } from 'lucide-react'

export function Footer() {
  const currentYear = new Date().getFullYear()

  return (
    <footer className="border-t border-surface-border bg-surface-card mt-16 transition-colors duration-300">
      <div className="max-w-6xl mx-auto px-4 py-8">
        <div className="flex flex-col md:flex-row items-center justify-between gap-6">
          {/* Logo */}
          <Link href="/" className="flex items-center gap-2 group">
            <div className="w-8 h-8 rounded-xl bg-gradient-to-br from-orange-500 to-red-600 flex items-center justify-center shadow-md">
              <Fuel className="w-4 h-4 text-white" />
            </div>
            <span className="text-lg font-black text-text-primary">
              فيول<span className="text-orange-500">مصر</span>
            </span>
          </Link>

          {/* Quick scroll links */}
          <div className="flex flex-wrap justify-center gap-6">
            {[
              { href: '/#calculator', label: 'الحاسبة' },
              { href: '/#fuel-prices', label: 'أسعار الوقود' },
              { href: '/#cars', label: 'دليل السيارات' },
              { href: '/#faq', label: 'الأسئلة الشائعة' },
            ].map(link => (
              <Link
                key={link.href}
                href={link.href}
                className="text-xs font-semibold text-text-secondary hover:text-orange-500 transition-colors"
              >
                {link.label}
              </Link>
            ))}
          </div>

          {/* Copyright & Credits */}
          <div className="flex flex-col items-center md:items-end gap-1">
            <p className="text-xs text-text-secondary flex items-center gap-1">
              صُنع بـ
              <Heart className="w-3 h-3 text-red-500 fill-red-500" />
              بواسطة <span className="font-bold text-orange-500">devIQ</span> عام 2026
            </p>
            <p className="text-[10px] text-text-muted">
              جميع الأسعار معتمدة رسمياً للعام 2026
            </p>
          </div>
        </div>
      </div>
    </footer>
  )
}
