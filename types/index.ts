// types/index.ts

export type FuelType = '80' | '92' | '95' | 'diesel'
export type Theme = 'light' | 'dark'

export interface FuelPrice {
  type: FuelType
  name: string
  nameAr: string
  price: number
  color: string
  gradient: string
  icon: string
  description: string
  octane?: number
  lastUpdated: string
}

export interface CarModel {
  id: string
  slug: string
  brand: string
  brandAr: string
  model: string
  modelAr: string
  year: number
  consumption: number // L/100km
  fuelType: FuelType
  tankCapacity: number
  category: 'sedan' | 'suv' | 'hatchback' | 'pickup' | 'electric'
  popular: boolean
  image?: string
  specs?: {
    engine: string
    power: string
    transmission: string
  }
}

export interface CalculationResult {
  dailyCost: number
  weeklyCost: number
  monthlyCost: number
  yearlyCost: number
  dailyLiters: number
  monthlyLiters: number
  yearlyLiters: number
  costPer100km: number
  tankFillCost: number
  tankFillCount: number
}

export interface TripCalculation {
  distance: number
  consumption: number
  fuelType: FuelType
  fuelPrice: number
  totalCost: number
  totalLiters: number
  co2Emission: number
}

export interface CalculatorInputs {
  dailyDistance: number
  consumption: number
  fuelType: FuelType
  fuelPrice: number
  daysPerMonth: number
  tankCapacity?: number
  tripDistance?: number
  passengers?: number
  oldFuelPrice?: number
}


export interface PriceComparison {
  type: FuelType
  price: number
  monthlyCost: number
  yearlyCost: number
  savings?: number
}

export interface SearchHistory {
  id: string
  type: 'trip' | 'monthly' | 'yearly'
  inputs: Partial<CalculatorInputs>
  result: Partial<CalculationResult>
  timestamp: number
  label: string
}

export interface SiteConfig {
  name: string
  nameAr: string
  description: string
  descriptionAr: string
  url: string
  ogImage: string
  author: string
  keywords: string[]
  keywordsAr: string[]
}
