'use client'
import { useState } from 'react'
import { HeroSection } from './HeroSection'
import { FuelCalculator } from '../calculator/FuelCalculator'
import { FuelPricesSection } from '../calculator/FuelPricesSection'
import { CarsSection } from '../calculator/CarsSection'
import { FeaturesSection } from './FeaturesSection'
import { FAQSection } from './FAQSection'
import { CarDetailsModal } from '../calculator/CarDetailsModal'
import { FuelDetailsModal } from '../calculator/FuelDetailsModal'
import { HeroAd, InFeedAd } from '../ads/AdSlot'
import { getCarBySlug } from '@/data/cars'
import type { FuelType } from '@/types'

export function HomePageContent() {
  const [selectedCarSlug, setSelectedCarSlug] = useState<string | null>(null)
  const [selectedFuelType, setSelectedFuelType] = useState<string | null>(null)
  const [overrideInputs, setOverrideInputs] = useState<{ consumption: number; fuelType: FuelType } | null>(null)

  const activeCar = selectedCarSlug ? getCarBySlug(selectedCarSlug) : null

  const handleCalculateForCar = (consumption: number, fuelType: FuelType) => {
    setOverrideInputs({ consumption, fuelType })
    setSelectedCarSlug(null)
    scrollToCalculator()
  }

  const handleSelectFuelInCalculator = (fuelType: any) => {
    setOverrideInputs(prev => ({
      consumption: prev?.consumption ?? 8,
      fuelType,
    }))
    setSelectedFuelType(null)
    scrollToCalculator()
  }

  const scrollToCalculator = () => {
    setTimeout(() => {
      const calcElement = document.getElementById('calculator')
      if (calcElement) {
        calcElement.scrollIntoView({ behavior: 'smooth' })
      }
    }, 100)
  }

  return (
    <>
      <HeroSection />

      {/* Ad above the fold - after hero */}
      <div className="py-4 bg-surface-subtle transition-colors duration-300">
        <HeroAd />
      </div>
      
      <FuelCalculator overrideInputs={overrideInputs} />

      <InFeedAd />
      
      <FuelPricesSection onSelectFuel={setSelectedFuelType} />
      
      <FeaturesSection />

      <InFeedAd />
      
      <CarsSection onSelectCar={setSelectedCarSlug} />
      
      <FAQSection />

      {/* Modals */}
      <CarDetailsModal
        car={activeCar ?? null}
        onClose={() => setSelectedCarSlug(null)}
        onCalculateForCar={handleCalculateForCar}
      />

      <FuelDetailsModal
        fuelType={selectedFuelType}
        onClose={() => setSelectedFuelType(null)}
        onSelectInCalculator={handleSelectFuelInCalculator}
      />
    </>
  )
}
