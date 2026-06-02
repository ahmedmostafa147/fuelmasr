import React from 'react'

interface InputRowProps {
  label: string
  hint?: string
  highlightHint?: boolean
  children: React.ReactNode
}

export function InputRow({
  label,
  hint,
  highlightHint,
  children,
}: InputRowProps) {
  return (
    <div className="flex flex-col gap-1.5">
      <label className="text-sm font-semibold text-[var(--text-primary)] flex items-center justify-between">
        {label}
        {hint && (
          <span
            className={`text-xs transition-colors ${
              highlightHint
                ? 'font-bold text-orange-600 dark:text-orange-400 bg-orange-500/10 px-2 py-0.5 rounded-md border border-orange-500/20'
                : 'text-[var(--text-muted)] font-normal'
            }`}
          >
            {hint}
          </span>
        )}
      </label>
      {children}
    </div>
  )
}
