import React, { useEffect, useMemo, useRef, useState } from 'react'

function clamp(n, min, max) {
  return Math.max(min, Math.min(max, n))
}

function toCssSize(squareSize, size) {
  const v = Number.isFinite(Number(squareSize)) ? Number(squareSize) : Number(size)
  return clamp(Number.isFinite(v) ? v : 40, 16, 96)
}

function shapeClass(shape) {
  switch (shape) {
    case 'circle':
      return 'rounded-full'
    case 'triangle':
      // square with clip-path triangle
      return '[clip-path:polygon(50%_0%,0%_100%,100%_100%)]'
    case 'hexagon':
      return '[clip-path:polygon(25%_6.7%,75%_6.7%,100%_50%,75%_93.3%,25%_93.3%,0%_50%)]'
    case 'square':
    default:
      return 'rounded-none'
  }
}

const ShapeGrid = ({
  speed = 0.5,
  squareSize,
  size,
  direction = 'diagonal', // up, down, left, right, diagonal
  borderColor = '#2F293A',
  hoverFillColor,
  hoverColor,
  shape = 'square', // square, hexagon, circle, triangle
  hoverTrailAmount = 0,
  className = '',
}) => {
  const cell = toCssSize(squareSize, size)
  const fill = hoverFillColor ?? hoverColor ?? '#222'
  const rootRef = useRef(null)

  const [dims, setDims] = useState({ w: 0, h: 0 })
  const [trail, setTrail] = useState([])

  useEffect(() => {
    const el = rootRef.current
    if (!el) return

    const ro = new ResizeObserver((entries) => {
      const r = entries[0]?.contentRect
      if (!r) return
      setDims({ w: r.width, h: r.height })
    })
    ro.observe(el)
    return () => ro.disconnect()
  }, [])

  const { cols, rows, total } = useMemo(() => {
    const cols = Math.max(1, Math.ceil((dims.w || 0) / cell) + 2)
    const rows = Math.max(1, Math.ceil((dims.h || 0) / cell) + 2)
    return { cols, rows, total: cols * rows }
  }, [dims.w, dims.h, cell])

  const [dx, dy] = useMemo(() => {
    const s = clamp(Number(speed) || 0.5, 0, 6)
    // Make drift clearly visible.
    // Example with squareSize=40, speed=0.5 => ~120px travel per cycle.
    const px = clamp(cell * 6 * Math.max(0.15, s), cell * 1.5, cell * 18)
    switch (direction) {
      case 'up':
        return [0, -px]
      case 'down':
        return [0, px]
      case 'left':
        return [-px, 0]
      case 'right':
        return [px, 0]
      case 'diagonal':
      default:
        return [px, px]
    }
  }, [speed, direction, cell])

  const onEnter = (idx) => {
    if (hoverTrailAmount <= 0) {
      setTrail([idx])
      return
    }

    setTrail((prev) => {
      const next = [idx, ...prev.filter((i) => i !== idx)].slice(0, hoverTrailAmount + 1)
      return next
    })
  }

  const onLeave = () => {
    if (hoverTrailAmount <= 0) setTrail([])
  }

  useEffect(() => {
    if (hoverTrailAmount <= 0) return
    if (trail.length === 0) return
    const t = window.setTimeout(() => setTrail((prev) => prev.slice(0, 1)), 220)
    return () => window.clearTimeout(t)
  }, [trail, hoverTrailAmount])

  const shapeCls = shapeClass(shape)

  return (
    <div ref={rootRef} className={`absolute inset-0 ${className}`}>
      <div
        className='absolute inset-[-10%]'
        style={{
          // Use CSS vars so keyframes control transform reliably.
          ['--sg-dx']: `${dx}px`,
          ['--sg-dy']: `${dy}px`,
          animation: `shapeGridDrift ${clamp(14 / Math.max(0.15, Number(speed) || 0.5), 4, 22)}s linear infinite`,
          willChange: 'transform',
        }}
      >
        <div
          className='grid'
          style={{
            gridTemplateColumns: `repeat(${cols}, ${cell}px)`,
            gridAutoRows: `${cell}px`,
            gap: 0,
          }}
        >
          {Array.from({ length: total }).map((_, idx) => {
            const active = trail.includes(idx)

            return (
              <div
                key={idx}
                onMouseEnter={() => onEnter(idx)}
                onMouseLeave={onLeave}
                className='relative'
              >
                <div
                  className={`w-full h-full ${shapeCls}`}
                  style={{
                    border: `1px solid ${borderColor}`,
                    background: 'transparent',
                    transition: 'background 160ms ease, transform 160ms ease',
                    transform: active ? 'scale(0.98)' : 'scale(1)',
                  }}
                />
                {active && (
                  <div
                    className={`absolute inset-0 ${shapeCls}`}
                    style={{
                      background: fill,
                      opacity: idx === trail[0] ? 0.22 : 0.12,
                      transition: 'opacity 160ms ease',
                      pointerEvents: 'none',
                    }}
                  />
                )}
              </div>
            )
          })}
        </div>
      </div>

      <style>{`
        @keyframes shapeGridDrift {
          0% { transform: translate3d(0, 0, 0); }
          100% { transform: translate3d(calc(-1 * var(--sg-dx)), calc(-1 * var(--sg-dy)), 0); }
        }
      `}</style>
    </div>
  )
}

export default ShapeGrid

