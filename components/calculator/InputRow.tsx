import React from 'react'

interface InputRowProps {
  label: string
  hint?: string
  children: React.ReactNode
}

export function InputRow({
  label,
  hint,
  children,
}: InputRowProps) {
  return (
    <div className="flex flex-col gap-1.5">
      <label className="text-sm font-semibold text-[var(--text-primary)] flex items-center justify-between">
        {label}
        {hint && <span className="text-xs text-[var(--text-muted)] font-normal">{hint}</span>}
      </label>
      {children}
    </div>
  )
}
