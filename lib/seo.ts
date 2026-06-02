// lib/seo.ts
import type { Metadata } from 'next'
import { siteConfig, APP_URL } from '@/config/site'
import type { TripRoute } from '@/data/trips'

interface GenerateMetadataOptions {
  title?: string
  description?: string
  path?: string
  ogImage?: string
  keywords?: string[]
  noIndex?: boolean
}

export function generateMetadata({
  title,
  description,
  path = '',
  ogImage,
  keywords = [],
  noIndex = false,
}: GenerateMetadataOptions): Metadata {
  const fullTitle = title
    ? `${title} | ${siteConfig.nameAr}`
    : `${siteConfig.nameAr} - حاسبة البنزين الأولى في مصر`

  const fullDescription = description ?? siteConfig.descriptionAr
  const url = `${APP_URL}${path}`
  const image = ogImage ?? `${APP_URL}/opengraph-image`

  return {
    title: fullTitle,
    description: fullDescription,
    keywords: [...siteConfig.keywordsAr, ...keywords].join(', '),
    authors: [{ name: siteConfig.author }],
    creator: siteConfig.author,
    publisher: siteConfig.nameAr,
    metadataBase: new URL(APP_URL),
    alternates: {
      canonical: url,
      languages: {
        'ar-EG': url,
      },
    },
    openGraph: {
      type: 'website',
      locale: 'ar_EG',
      url,
      title: fullTitle,
      description: fullDescription,
      siteName: siteConfig.nameAr,
      images: [
        {
          url: image,
          width: 1200,
          height: 630,
          alt: fullTitle,
        },
      ],
    },
    twitter: {
      card: 'summary_large_image',
      title: fullTitle,
      description: fullDescription,
      images: [image],
      creator: '@fuelmasr',
    },
    robots: noIndex
      ? { index: false, follow: false }
      : {
          index: true,
          follow: true,
          googleBot: {
            index: true,
            follow: true,
            'max-video-preview': -1,
            'max-image-preview': 'large',
            'max-snippet': -1,
          },
        },
  }
}

/**
 * WebSite JSON-LD schema
 */
export function websiteSchema() {
  return {
    '@context': 'https://schema.org',
    '@type': 'WebSite',
    name: siteConfig.nameAr,
    url: APP_URL,
    description: siteConfig.descriptionAr,
    inLanguage: 'ar-EG',
    potentialAction: {
      '@type': 'SearchAction',
      target: {
        '@type': 'EntryPoint',
        urlTemplate: `${APP_URL}/search?q={search_term_string}`,
      },
      'query-input': 'required name=search_term_string',
    },
  }
}

/**
 * Car page JSON-LD schema
 */
export function carSchema(car: {
  brand: string
  model: string
  year: number
  consumption: number
  fuelType: string
  slug: string
}) {
  return {
    '@context': 'https://schema.org',
    '@type': 'Car',
    name: `${car.brand} ${car.model} ${car.year}`,
    brand: {
      '@type': 'Brand',
      name: car.brand,
    },
    vehicleModelDate: car.year.toString(),
    fuelType: car.fuelType === 'diesel' ? 'Diesel' : 'Gasoline',
    url: `${APP_URL}/cars/${car.slug}`,
  }
}

/**
 * FAQ JSON-LD schema
 */
export function faqSchema(faqs: { question: string; answer: string }[]) {
  return {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: faqs.map((faq) => ({
      '@type': 'Question',
      name: faq.question,
      acceptedAnswer: {
        '@type': 'Answer',
        text: faq.answer,
      },
    })),
  }
}

/**
 * Trip page JSON-LD schema (TravelAction)
 */
export function tripSchema(trip: TripRoute) {
  return {
    '@context': 'https://schema.org',
    '@type': 'TravelAction',
    name: `السفر من ${trip.fromAr} إلى ${trip.toAr}`,
    fromLocation: {
      '@type': 'Place',
      name: trip.fromAr,
    },
    toLocation: {
      '@type': 'Place',
      name: trip.toAr,
    },
    distance: {
      '@type': 'Distance',
      name: `${trip.distance} كم`,
    },
    url: `${APP_URL}/trip/${trip.slug}`,
  }
}
