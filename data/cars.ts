// data/cars.ts
import type { CarModel } from '@/types'

export const carDatabase: CarModel[] = [
  { id: '1', slug: 'hyundai-elantra-2026', brand: 'Hyundai', brandAr: 'هيونداي', model: 'Elantra', modelAr: 'إلنترا', year: 2026, consumption: 7.0, fuelType: '92', tankCapacity: 47, category: 'sedan', popular: true, specs: { engine: '1.6L 4-cylinder', power: '123 HP', transmission: 'Automatic 6-speed' } },
  { id: '2', slug: 'nissan-sunny-2026', brand: 'Nissan', brandAr: 'نيسان', model: 'Sunny', modelAr: 'صني', year: 2026, consumption: 7.2, fuelType: '92', tankCapacity: 41, category: 'sedan', popular: true, specs: { engine: '1.5L 4-cylinder', power: '108 HP', transmission: 'Automatic 4-speed' } },
  { id: '3', slug: 'toyota-corolla-2026', brand: 'Toyota', brandAr: 'تويوتا', model: 'Corolla', modelAr: 'كورولا', year: 2026, consumption: 6.5, fuelType: '92', tankCapacity: 50, category: 'sedan', popular: true, specs: { engine: '1.6L 4-cylinder', power: '120 HP', transmission: 'Automatic CVT' } },
  { id: '4', slug: 'kia-sportage-2026', brand: 'Kia', brandAr: 'كيا', model: 'Sportage', modelAr: 'سبورتاج', year: 2026, consumption: 8.5, fuelType: '95', tankCapacity: 54, category: 'suv', popular: true, specs: { engine: '1.6T GDI', power: '180 HP', transmission: 'Dual-Clutch 7-speed' } },
  { id: '5', slug: 'byd-f3-2026', brand: 'BYD', brandAr: 'بي واي دي', model: 'F3', modelAr: 'إف 3', year: 2026, consumption: 6.3, fuelType: '92', tankCapacity: 50, category: 'sedan', popular: true, specs: { engine: '1.5L 4-cylinder', power: '108 HP', transmission: 'Manual 5-speed' } },
  { id: '6', slug: 'chery-tiggo7-2026', brand: 'Chery', brandAr: 'شيري', model: 'Tiggo 7', modelAr: 'تيجو 7', year: 2026, consumption: 7.6, fuelType: '92', tankCapacity: 57, category: 'suv', popular: true, specs: { engine: '1.5L Turbo', power: '145 HP', transmission: 'Dual-Clutch 6-speed' } },
  { id: '7', slug: 'fiat-tipo-2026', brand: 'Fiat', brandAr: 'فيات', model: 'Tipo', modelAr: 'تيبو', year: 2026, consumption: 6.2, fuelType: '92', tankCapacity: 45, category: 'sedan', popular: true, specs: { engine: '1.4L 4-cylinder', power: '95 HP', transmission: 'Automatic 6-speed' } },
  { id: '8', slug: 'mg-5-2026', brand: 'MG', brandAr: 'إم جي', model: '5', modelAr: '5', year: 2026, consumption: 5.5, fuelType: '92', tankCapacity: 45, category: 'sedan', popular: true, specs: { engine: '1.5L 4-cylinder', power: '112 HP', transmission: 'Automatic CVT' } },
  { id: '9', slug: 'hyundai-verna-2026', brand: 'Hyundai', brandAr: 'هيونداي', model: 'Verna', modelAr: 'فيرنا', year: 2026, consumption: 6.8, fuelType: '92', tankCapacity: 45, category: 'sedan', popular: false, specs: { engine: '1.5L MPi', power: '115 HP', transmission: 'Manual 5-speed' } },
  { id: '10', slug: 'mitsubishi-l200-2026', brand: 'Mitsubishi', brandAr: 'ميتسوبيشي', model: 'L200', modelAr: 'إل 200', year: 2026, consumption: 11.5, fuelType: 'diesel', tankCapacity: 75, category: 'pickup', popular: false, specs: { engine: '2.4L Diesel', power: '181 HP', transmission: 'Automatic 6-speed' } }
]

export const popularCars = carDatabase.filter(c => c.popular)
export const getCarBySlug = (slug: string): CarModel | undefined => carDatabase.find(c => c.slug === slug)
export const getCarsByBrand = (brand: string): CarModel[] => carDatabase.filter(c => c.brand.toLowerCase() === brand.toLowerCase())
export const getCarsByCategory = (category: CarModel['category']): CarModel[] => carDatabase.filter(c => c.category === category)
