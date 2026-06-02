// lib/calculator.ts
import type { CalculatorInputs, CalculationResult, TripCalculation, PriceComparison } from '@/types'
import { fuelPrices, getFuelPrice } from '@/data/fuel-prices'

/**
 * Core fuel cost calculation engine
 */
export function calculateFuelCost(inputs: CalculatorInputs): CalculationResult {
  const {
    dailyDistance,
    consumption,
    fuelPrice,
    daysPerMonth = 25,
    tankCapacity = 50,
  } = inputs

  const litersPerKm = consumption / 100
  const dailyLiters = dailyDistance * litersPerKm
  const dailyCost = dailyLiters * fuelPrice

  const weeklyLiters = dailyLiters * 7
  const monthlyLiters = dailyLiters * daysPerMonth
  const yearlyLiters = monthlyLiters * 12

  const weeklyCost = weeklyLiters * fuelPrice
  const monthlyCost = monthlyLiters * fuelPrice
  const yearlyCost = yearlyLiters * fuelPrice

  const costPer100km = consumption * fuelPrice
  const tankFillCost = tankCapacity * fuelPrice
  const tankFillCount = Math.ceil(yearlyLiters / tankCapacity)

  return {
    dailyCost: round(dailyCost),
    weeklyCost: round(weeklyCost),
    monthlyCost: round(monthlyCost),
    yearlyCost: round(yearlyCost),
    dailyLiters: round(dailyLiters),
    monthlyLiters: round(monthlyLiters),
    yearlyLiters: round(yearlyLiters),
    costPer100km: round(costPer100km),
    tankFillCost: round(tankFillCost),
    tankFillCount,
  }
}

/**
 * Calculate trip cost
 */
export function calculateTripCost(
  distance: number,
  consumption: number,
  fuelType: string,
  customPrice?: number
): TripCalculation {
  const fuelPrice = customPrice ?? getFuelPrice(fuelType)
  const totalLiters = (distance * consumption) / 100
  const totalCost = totalLiters * fuelPrice
  const co2Emission = totalLiters * 2.31 // kg CO2 per liter petrol

  return {
    distance,
    consumption,
    fuelType: fuelType as TripCalculation['fuelType'],
    fuelPrice,
    totalCost: round(totalCost),
    totalLiters: round(totalLiters),
    co2Emission: round(co2Emission),
  }
}

/**
 * Compare costs across all fuel types
 */
export function compareFuelTypes(
  dailyDistance: number,
  consumption: number,
  daysPerMonth: number
): PriceComparison[] {
  return fuelPrices.map((fuel) => {
    const result = calculateFuelCost({
      dailyDistance,
      consumption,
      fuelType: fuel.type,
      fuelPrice: fuel.price,
      daysPerMonth,
    })
    return {
      type: fuel.type,
      price: fuel.price,
      monthlyCost: result.monthlyCost,
      yearlyCost: result.yearlyCost,
    }
  })
}

/**
 * Calculate price increase impact
 */
export function calculatePriceImpact(
  oldPrice: number,
  newPrice: number,
  monthlyLiters: number
): {
  oldMonthlyCost: number
  newMonthlyCost: number
  monthlyIncrease: number
  yearlyIncrease: number
  percentageIncrease: number
} {
  const oldMonthlyCost = round(oldPrice * monthlyLiters)
  const newMonthlyCost = round(newPrice * monthlyLiters)
  const monthlyIncrease = round(newMonthlyCost - oldMonthlyCost)
  const yearlyIncrease = round(monthlyIncrease * 12)
  const percentageIncrease = round(((newPrice - oldPrice) / oldPrice) * 100)

  return {
    oldMonthlyCost,
    newMonthlyCost,
    monthlyIncrease,
    yearlyIncrease,
    percentageIncrease,
  }
}

/**
 * Format Egyptian Pounds
 */
export function formatEGP(amount: number): string {
  return new Intl.NumberFormat('ar-EG', {
    style: 'currency',
    currency: 'EGP',
    minimumFractionDigits: 0,
    maximumFractionDigits: 2,
  }).format(amount)
}

/**
 * Format number with Arabic numerals
 */
export function formatNumber(num: number, decimals = 1): string {
  return new Intl.NumberFormat('ar-EG', {
    minimumFractionDigits: decimals,
    maximumFractionDigits: decimals,
  }).format(num)
}

function round(n: number, decimals = 2): number {
  return Math.round(n * 10 ** decimals) / 10 ** decimals
}
