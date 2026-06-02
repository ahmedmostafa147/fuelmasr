import Link from 'next/link'
import { Fuel, Home } from 'lucide-react'

export default function NotFound() {
  return (
    <div className="min-h-screen flex items-center justify-center px-4 bg-[var(--surface-bg)]">
      <div className="text-center max-w-md">
        <div className="w-20 h-20 rounded-3xl bg-gradient-to-br from-orange-500 to-red-600 flex items-center justify-center mx-auto mb-6 shadow-xl shadow-orange-500/30">
          <Fuel className="w-10 h-10 text-white" />
        </div>
        <h1 className="text-6xl font-black text-[var(--text-primary)] mb-2 ltr-number">404</h1>
        <p className="text-xl font-bold text-[var(--text-secondary)] mb-2">الصفحة مش موجودة</p>
        <p className="text-[var(--text-muted)] mb-8">
          يمكن الرابط اتغير أو الصفحة اتحذفت
        </p>
        <Link
          href="/"
          className="inline-flex items-center gap-2 px-6 py-3 rounded-xl bg-gradient-to-r from-orange-500 to-red-600 text-white font-bold hover:scale-105 transition-transform shadow-lg"
        >
          <Home className="w-4 h-4" />
          ارجع للرئيسية
        </Link>
      </div>
    </div>
  )
}
