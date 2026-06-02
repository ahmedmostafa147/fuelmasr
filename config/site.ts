// config/site.ts
import type { SiteConfig } from '@/types'

export const siteConfig: SiteConfig = {
  name: 'FuelMasr',
  nameAr: 'فيول مصر',
  description: 'Egypt\'s #1 fuel cost calculator — calculate trip cost, monthly fuel spending, and compare fuel prices in Egypt.',
  descriptionAr: 'حاسبة البنزين الأولى في مصر — احسب تكلفة الرحلة، والإنفاق الشهري على الوقود، وقارن أسعار البنزين في مصر.',
  url: 'https://fuelmasr.com',
  ogImage: 'https://fuelmasr.com/og-image.png',
  author: 'FuelMasr Team',
  keywords: [
    'fuel calculator egypt', 'petrol price egypt', 'benzin calculator',
    'fuel cost calculator', 'egypt gas price', 'car fuel consumption',
  ],
  keywordsAr: [
    'حاسبة البنزين', 'سعر البنزين مصر', 'تكلفة البنزين',
    'استهلاك الوقود', 'أسعار الوقود 2024', 'حساب مصروف السيارة',
    'سعر بنزين 80', 'سعر بنزين 92', 'سعر بنزين 95',
  ],
}

export const APP_URL = process.env.NEXT_PUBLIC_APP_URL || 'https://fuelmasr.com'
