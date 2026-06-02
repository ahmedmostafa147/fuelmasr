// components/layout/Footer.tsx
import Link from 'next/link'
import { Fuel, Heart } from 'lucide-react'

const quickLinks = [
  { href: '/#calculator', label: 'الحاسبة' },
  { href: '/#fuel-prices', label: 'أسعار الوقود' },
  { href: '/#cars', label: 'دليل السيارات' },
  { href: '/#faq', label: 'الأسئلة الشائعة' },
]

const tripLinks = [
  { href: '/trip/cairo-to-alexandria', label: 'القاهرة → الإسكندرية' },
  { href: '/trip/cairo-to-hurghada', label: 'القاهرة → الغردقة' },
  { href: '/trip/cairo-to-sharm-el-sheikh', label: 'القاهرة → شرم الشيخ' },
  { href: '/trip/cairo-to-north-coast', label: 'القاهرة → الساحل' },
]

const carLinks = [
  { href: '/car-consumption/nissan-sunny-2026', label: 'نيسان صني' },
  { href: '/car-consumption/hyundai-elantra-2026', label: 'هيونداي إلنترا' },
  { href: '/car-consumption/toyota-corolla-2026', label: 'تويوتا كورولا' },
  { href: '/car-consumption/byd-f3-2026', label: 'BYD F3' },
]

export function Footer() {
  return (
    <footer className="border-t border-surface-border bg-surface-card mt-16 transition-colors duration-300">
      <div className="max-w-6xl mx-auto px-4 py-10">
        {/* Links grid */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-8 mb-8">
          {/* Brand */}
          <div>
            <Link href="/" className="flex items-center gap-2 group mb-4">
              <div className="w-8 h-8 rounded-xl bg-gradient-to-br from-orange-500 to-red-600 flex items-center justify-center shadow-md">
                <Fuel className="w-4 h-4 text-white" />
              </div>
              <span className="text-lg font-black text-text-primary">
                فيول<span className="text-orange-500">مصر</span>
              </span>
            </Link>
            <p className="text-xs text-text-muted leading-relaxed">
              حاسبة البنزين الأولى في مصر — كل أسعار الوقود والاستهلاك في مكان واحد.
            </p>
          </div>

          {/* Quick links */}
          <FooterLinkGroup title="روابط سريعة" links={quickLinks} />

          {/* Trips */}
          <FooterLinkGroup title="رحلات شائعة" links={tripLinks} />

          {/* Cars */}
          <FooterLinkGroup title="استهلاك السيارات" links={carLinks} />
        </div>

        {/* Bottom bar */}
        <div className="border-t border-surface-border pt-6 flex flex-col md:flex-row items-center justify-between gap-4">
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
    </footer>
  )
}

function FooterLinkGroup({ title, links }: { title: string; links: { href: string; label: string }[] }) {
  return (
    <div>
      <h3 className="text-sm font-bold text-text-primary mb-3">{title}</h3>
      <ul className="space-y-2">
        {links.map(link => (
          <li key={link.href}>
            <Link
              href={link.href}
              className="text-xs text-text-secondary hover:text-orange-500 transition-colors"
            >
              {link.label}
            </Link>
          </li>
        ))}
      </ul>
    </div>
  )
}
