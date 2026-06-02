import React from 'react'
import { InputRow } from './InputRow'

interface DistanceSliderProps {
  isTrip: boolean
  value: number
  onChange: (val: number) => void
}

export function DistanceSlider({ isTrip, value, onChange }: DistanceSliderProps) {
  if (isTrip) {
    return (
      <InputRow label="مسافة الرحلة" hint={`${value} كم`} highlightHint>
        <input
          type="range"
          min="10"
          max="1000"
          step="10"
          value={value}
          onChange={e => onChange(+e.target.value)}
          className="w-full h-2 rounded-full bg-[var(--surface-border)] appearance-none cursor-pointer accent-blue-500"
        />
        <div className="flex justify-between text-xs text-[var(--text-muted)]">
          <span>10 كم</span><span>1000 كم</span>
        </div>
      </InputRow>
    )
  }

  return (
    <InputRow label="المسافة اليومية" hint={`${value} كم`} highlightHint>
      <input
        type="range"
        min="5"
        max="300"
        step="5"
        value={value}
        onChange={e => onChange(+e.target.value)}
        className="w-full h-2 rounded-full bg-[var(--surface-border)] appearance-none cursor-pointer accent-orange-500"
      />
      <div className="flex justify-between text-xs text-[var(--text-muted)]">
        <span>5 كم</span><span>300 كم</span>
      </div>
    </InputRow>
  )
}
