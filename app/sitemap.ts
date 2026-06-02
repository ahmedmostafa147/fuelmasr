// app/sitemap.ts
import type { MetadataRoute } from 'next'
import { carDatabase } from '@/data/cars'
import { fuelPrices } from '@/data/fuel-prices'
import { tripRoutes } from '@/data/trips'
import { APP_URL } from '@/config/site'

export default function sitemap(): MetadataRoute.Sitemap {
  const now = new Date()

  const staticPages = [
    { url: APP_URL, changeFrequency: 'daily' as const, priority: 1, lastModified: now },
    { url: `${APP_URL}/cars`, changeFrequency: 'weekly' as const, priority: 0.9, lastModified: now },
  ]

  const carPages = carDatabase.map(car => ({
    url: `${APP_URL}/cars/${car.slug}`,
    changeFrequency: 'monthly' as const,
    priority: 0.8,
    lastModified: now,
  }))

  const fuelPages = fuelPrices.map(fuel => ({
    url: `${APP_URL}/fuel-price/${fuel.type}`,
    changeFrequency: 'weekly' as const,
    priority: 0.85,
    lastModified: new Date(fuel.lastUpdated),
  }))

  const tripPages = tripRoutes.map(trip => ({
    url: `${APP_URL}/trip/${trip.slug}`,
    changeFrequency: 'monthly' as const,
    priority: 0.8,
    lastModified: now,
  }))

  const consumptionPages = carDatabase.map(car => ({
    url: `${APP_URL}/car-consumption/${car.slug}`,
    changeFrequency: 'monthly' as const,
    priority: 0.8,
    lastModified: now,
  }))

  return [
    ...staticPages,
    ...carPages,
    ...fuelPages,
    ...tripPages,
    ...consumptionPages,
  ]
}
