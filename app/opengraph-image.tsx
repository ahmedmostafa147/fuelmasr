// app/opengraph-image.tsx
import { ImageResponse } from 'next/og'

export const runtime = 'edge'
export const alt = 'فيول مصر — حاسبة البنزين الأولى في مصر'
export const size = { width: 1200, height: 630 }
export const contentType = 'image/png'

export default async function OGImage() {
  return new ImageResponse(
    (
      <div
        style={{
          width: '100%',
          height: '100%',
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'center',
          justifyContent: 'center',
          background: 'linear-gradient(135deg, #0c0a09 0%, #1c1917 50%, #0c0a09 100%)',
          fontFamily: 'sans-serif',
        }}
      >
        {/* Brand glow */}
        <div
          style={{
            position: 'absolute',
            top: '50%',
            left: '50%',
            transform: 'translate(-50%, -50%)',
            width: 400,
            height: 400,
            borderRadius: '50%',
            background: 'radial-gradient(circle, rgba(249,115,22,0.3) 0%, transparent 70%)',
          }}
        />

        {/* Logo icon */}
        <div
          style={{
            display: 'flex',
            width: 80,
            height: 80,
            borderRadius: 24,
            background: 'linear-gradient(135deg, #f97316, #dc2626)',
            alignItems: 'center',
            justifyContent: 'center',
            marginBottom: 24,
            boxShadow: '0 0 60px rgba(249,115,22,0.5)',
            fontSize: 40,
          }}
        >
          ⛽
        </div>

        {/* Title */}
        <div
          style={{
            display: 'flex',
            fontSize: 56,
            fontWeight: 900,
            color: '#fafaf9',
            marginBottom: 8,
          }}
        >
          فيول
          <span style={{ color: '#f97316', marginRight: 4 }}>مصر</span>
        </div>

        {/* Subtitle */}
        <div
          style={{
            fontSize: 28,
            color: '#d6d3d1',
            marginBottom: 32,
          }}
        >
          حاسبة البنزين الأولى في مصر
        </div>

        {/* Fuel prices row */}
        <div style={{ display: 'flex', gap: 16 }}>
          {[
            { label: 'بنزين 80', price: '20.75', color: '#10b981' },
            { label: 'بنزين 92', price: '22.25', color: '#3b82f6' },
            { label: 'بنزين 95', price: '24.00', color: '#8b5cf6' },
            { label: 'سولار', price: '20.50', color: '#f59e0b' },
          ].map((fuel) => (
            <div
              key={fuel.label}
              style={{
                display: 'flex',
                flexDirection: 'column',
                alignItems: 'center',
                padding: '12px 24px',
                borderRadius: 16,
                background: 'rgba(255,255,255,0.05)',
                border: `1px solid ${fuel.color}33`,
              }}
            >
              <span style={{ fontSize: 14, color: '#8c8a87' }}>
                {fuel.label}
              </span>
              <span
                style={{
                  fontSize: 24,
                  fontWeight: 800,
                  color: fuel.color,
                }}
              >
                {fuel.price} ج.م
              </span>
            </div>
          ))}
        </div>

        {/* Footer */}
        <div
          style={{
            position: 'absolute',
            bottom: 24,
            fontSize: 14,
            color: '#78716c',
          }}
        >
          fuelmasr.com — أسعار 2026
        </div>
      </div>
    ),
    { ...size }
  )
}
