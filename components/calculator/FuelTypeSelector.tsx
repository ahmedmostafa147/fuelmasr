import React from 'react'
import { fuelPrices } from '@/data/fuel-prices'
import type { FuelType } from '@/types'

interface FuelTypeSelectorProps {
  selectedType: FuelType
  onChange: (type: FuelType) => void
}

export function FuelTypeSelector({ selectedType, onChange }: FuelTypeSelectorProps) {
  return (
    <div className="grid grid-cols-4 gap-2">
      {fuelPrices.map(fuel => (
        <button
          key={fuel.type}
          type="button"
          onClick={() => onChange(fuel.type)}
          className={`py-2.5 rounded-xl text-xs font-bold border-2 transition-all duration-200 ${
            selectedType === fuel.type
              ? `bg-gradient-to-br ${fuel.gradient} text-white border-transparent shadow-md scale-105`
              : 'border-[var(--surface-border)] text-[var(--text-secondary)] hover:border-orange-500/40'
          }`}
        >
          {fuel.nameAr.replace('بنزين ', '').replace('سولار', '🚛')}
        </button>
      ))}
    </div>
  )
}
