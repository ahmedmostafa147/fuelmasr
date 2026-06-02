// app/sitemap.ts
import type { MetadataRoute } from 'next'
import { carDatabase } from '@/data/cars'
import { fuelPrices } from '@/data/fuel-prices'
import { APP_URL } from '@/config/site'

export default function sitemap(): MetadataRoute.Sitemap {
  const staticPages = [
    { url: APP_URL, changeFrequency: 'daily' as const, priority: 1 },
    { url: `${APP_URL}/cars`, changeFrequency: 'weekly' as const, priority: 0.9 },
  ]

  const carPages = carDatabase.map(car => ({
    url: `${APP_URL}/cars/${car.slug}`,
    changeFrequency: 'monthly' as const,
    priority: 0.8,
    lastModified: new Date(),
  }))

  const fuelPages = fuelPrices.map(fuel => ({
    url: `${APP_URL}/fuel-price/${fuel.type}`,
    changeFrequency: 'weekly' as const,
    priority: 0.85,
    lastModified: new Date(fuel.lastUpdated),
  }))

  return [...staticPages, ...carPages, ...fuelPages]
}
