import React from 'react'

interface StatCardProps {
  icon: React.ElementType
  label: string
  value: React.ReactNode
  sub?: React.ReactNode
  color: string
  delay?: number
}

export function StatCard({
  icon: Icon,
  label,
  value,
  sub,
  color,
  delay = 0,
}: StatCardProps) {
  return (
    <div
      className="group relative rounded-2xl p-5 border border-[var(--surface-border)] bg-[var(--surface-card)] hover:border-orange-500/40 hover:shadow-lg transition-all duration-300 animate-fade-in-up overflow-hidden"
      style={{ animationDelay: `${delay}ms` }}
    >
      <div className={`absolute inset-0 opacity-0 group-hover:opacity-5 transition-opacity duration-300 bg-gradient-to-br ${color}`} />
      <div className="flex items-start justify-between mb-3">
        <div className={`w-10 h-10 rounded-xl bg-gradient-to-br ${color} flex items-center justify-center shadow-sm`}>
          <Icon className="w-5 h-5 text-white" />
        </div>
      </div>
      <p className="text-xs font-medium text-[var(--text-muted)] mb-1">{label}</p>
      <p className="text-2xl font-black text-[var(--text-primary)]">{value}</p>
      {sub && <p className="text-xs text-[var(--text-muted)] mt-1">{sub}</p>}
    </div>
  )
}
