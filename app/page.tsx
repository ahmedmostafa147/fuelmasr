import { Suspense } from 'react'
import type { Metadata } from 'next'
import { generateMetadata as genMeta, faqSchema } from '@/lib/seo'
import { HomePageContent } from '@/components/layout/HomePageContent'

export const metadata: Metadata = genMeta({
  title: 'حاسبة البنزين في مصر 2026 — تكلفة الرحلة والمصروف الشهري',
  description: 'احسب تكلفة البنزين يومياً وشهرياً وسنوياً. قارن بين أنواع الوقود. أسعار بنزين 80 و92 و95 وسولار في مصر لعام 2026.',
  keywords: ['حاسبة بنزين مصر', 'سعر البنزين 2026', 'تكلفة السيارة شهرياً', 'سعر السولار 2026'],
})

const homeFaqs = [
  {
    question: 'إزاي أحسب مصروف البنزين الشهري؟',
    answer: 'أدخل المسافة اليومية واستهلاك السيارة ونوع البنزين وعدد أيام الاستخدام في الشهر، وهتشوف التكلفة الشهرية على طول.',
  },
  {
    question: 'إيه الفرق بين بنزين 80 و92 و95؟',
    answer: 'الأرقام بتمثل رقم الأوكتان. 80 للسيارات الاقتصادية القديمة، 92 للسيارات الحديثة الشائعة، 95 للسيارات الأوروبية والفارهة لعام 2026.',
  },
]

export default function HomePage() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema(homeFaqs)) }}
      />

      <Suspense fallback={
        <div className="py-24 text-center text-sm text-text-secondary animate-pulse">
          جاري تحميل الحاسبة الذكية...
        </div>
      }>
        <HomePageContent />
      </Suspense>
    </>
  )
}
