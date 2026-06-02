import React from 'react'

interface PriceDisplayProps {
  amount: number
  className?: string
  currencyClassName?: string
}

export function PriceDisplay({
  amount,
  className = 'text-5xl font-black',
  currencyClassName = 'text-2xl font-bold opacity-80',
}: PriceDisplayProps) {
  const formatted = new Intl.NumberFormat('en-US', {
    minimumFractionDigits: 0,
    maximumFractionDigits: 2,
  }).format(amount)

  return (
    <span className="inline-flex items-baseline gap-1" style={{ direction: 'ltr' }}>
      <span className={className}>{formatted}</span>
      <span className={currencyClassName}>ج.م</span>
    </span>
  )
}
