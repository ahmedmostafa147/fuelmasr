// app/car-consumption/[slug]/page.tsx
import { notFound } from 'next/navigation'
import type { Metadata } from 'next'
import { generateMetadata as genMeta, faqSchema, carSchema } from '@/lib/seo'
import { carDatabase, getCarBySlug } from '@/data/cars'
import { CarConsumptionContent } from '@/components/seo/CarConsumptionContent'

interface Props {
  params: Promise<{ slug: string }>
}

export async function generateStaticParams() {
  return carDatabase.map(car => ({ slug: car.slug }))
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params
  const car = getCarBySlug(slug)
  if (!car) return {}

  return genMeta({
    title: `استهلاك بنزين ${car.brandAr} ${car.modelAr} ${car.year} — التكلفة الشهرية`,
    description: `استهلاك ${car.brandAr} ${car.modelAr} ${car.year} هو ${car.consumption} لتر/100 كم. اعرف التكلفة الشهرية والسنوية بأسعار البنزين الحالية في مصر.`,
    path: `/car-consumption/${slug}`,
    keywords: [
      `استهلاك بنزين ${car.brandAr} ${car.modelAr}`,
      `${car.brand} ${car.model} fuel consumption`,
      `مصروف بنزين ${car.brandAr} ${car.modelAr}`,
      `تكلفة ${car.brandAr} ${car.modelAr} شهريا`,
    ],
  })
}

const carFaqs = (car: typeof carDatabase[0]) => [
  {
    question: `كام لتر بتستهلك ${car.brandAr} ${car.modelAr} في 100 كم؟`,
    answer: `${car.brandAr} ${car.modelAr} ${car.year} بتستهلك حوالي ${car.consumption} لتر لكل 100 كم في ظروف القيادة العادية.`,
  },
  {
    question: `إيه نوع البنزين المناسب لـ ${car.brandAr} ${car.modelAr}؟`,
    answer: `الشركة المصنعة بتوصي باستخدام ${car.fuelType === 'diesel' ? 'السولار' : `بنزين ${car.fuelType}`} لأفضل أداء وعمر أطول للمحرك.`,
  },
  {
    question: `كام بيكلف تانك ${car.brandAr} ${car.modelAr} الفُل؟`,
    answer: `سعة التانك ${car.tankCapacity} لتر. بسعر البنزين الحالي هيكلفك حوالي ${(car.tankCapacity * 22.25).toFixed(0)} جنيه تقريباً.`,
  },
]

export default async function CarConsumptionPage({ params }: Props) {
  const { slug } = await params
  const car = getCarBySlug(slug)
  if (!car) notFound()

  const faqs = carFaqs(car)

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify([
            carSchema(car),
            faqSchema(faqs),
          ]),
        }}
      />
      <CarConsumptionContent car={car} />
    </>
  )
}
