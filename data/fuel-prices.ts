// data/fuel-prices.ts
import type { FuelPrice } from '@/types'

export const fuelPrices: FuelPrice[] = [
  {
    type: '80',
    name: 'Petrol 80',
    nameAr: 'بنزين 80',
    price: 20.75,
    color: '#10b981',
    gradient: 'from-emerald-500 to-teal-600',
    icon: '⛽',
    description: 'البنزين الاقتصادي - الأكثر استخداماً',
    octane: 80,
    lastUpdated: '2026-03-10',
  },
  {
    type: '92',
    name: 'Petrol 92',
    nameAr: 'بنزين 92',
    price: 22.25,
    color: '#3b82f6',
    gradient: 'from-blue-500 to-indigo-600',
    icon: '⛽',
    description: 'البنزين القياسي - أداء محسّن',
    octane: 92,
    lastUpdated: '2026-03-10',
  },
  {
    type: '95',
    name: 'Petrol 95',
    nameAr: 'بنزين 95',
    price: 24.00,
    color: '#8b5cf6',
    gradient: 'from-violet-500 to-purple-600',
    icon: '⛽',
    description: 'البنزين الممتاز - أفضل أداء',
    octane: 95,
    lastUpdated: '2026-03-10',
  },
  {
    type: 'diesel',
    name: 'Diesel',
    nameAr: 'سولار',
    price: 20.50,
    color: '#f59e0b',
    gradient: 'from-amber-500 to-orange-600',
    icon: '🚛',
    description: 'السولار - للسيارات الديزل والنقل الثقيل',
    lastUpdated: '2026-03-10',
  },
]

export const getFuelPrice = (type: string): number => {
  return fuelPrices.find(f => f.type === type)?.price ?? 22.25
}

export const getFuelInfo = (type: string): FuelPrice | undefined => {
  return fuelPrices.find(f => f.type === type)
}
