// app/trip/[slug]/page.tsx
import { notFound } from 'next/navigation'
import type { Metadata } from 'next'
import { generateMetadata as genMeta, faqSchema, tripSchema } from '@/lib/seo'
import { tripRoutes, getTripBySlug } from '@/data/trips'
import { TripCostContent } from '@/components/seo/TripCostContent'

interface Props {
  params: Promise<{ slug: string }>
}

export async function generateStaticParams() {
  return tripRoutes.map(trip => ({ slug: trip.slug }))
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params
  const trip = getTripBySlug(slug)
  if (!trip) return {}

  return genMeta({
    title: `تكلفة السفر من ${trip.fromAr} لـ${trip.toAr} بالسيارة 2026`,
    description: `احسب تكلفة البنزين من ${trip.fromAr} إلى ${trip.toAr} — المسافة ${trip.distance} كم، الوقت ${trip.estimatedHours} ساعة. أسعار بنزين 80 و92 و95 وسولار.`,
    path: `/trip/${slug}`,
    keywords: [
      `تكلفة السفر من ${trip.fromAr} لـ${trip.toAr}`,
      `بنزين ${trip.fromAr} ${trip.toAr}`,
      `مسافة ${trip.fromAr} ${trip.toAr} بالسيارة`,
      `سفر ${trip.toAr}`,
    ],
  })
}

export default async function TripPage({ params }: Props) {
  const { slug } = await params
  const trip = getTripBySlug(slug)
  if (!trip) notFound()

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify([
            tripSchema(trip),
            faqSchema(trip.faqs),
          ]),
        }}
      />
      <TripCostContent trip={trip} />
    </>
  )
}
