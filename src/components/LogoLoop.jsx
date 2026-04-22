import React, { useId, useMemo } from 'react'

function clamp(n, min, max) {
  return Math.max(min, Math.min(max, n))
}

function normalizeLogos(logos) {
  return (logos || []).map((l) => ({
    href: l?.href,
    title: l?.title ?? l?.alt ?? '',
    node: l?.node ?? null,
    src: l?.src ?? null,
    alt: l?.alt ?? l?.title ?? '',
  }))
}

const LogoLoop = ({
  logos = [],
  speed = 100,
  direction = 'left',
  logoHeight = 40,
  gap = 48,
  minLogos = 12,
  hoverSpeed = 0,
  scaleOnHover = false,
  fadeOut = true,
  fadeOutColor = '#ffffff',
  ariaLabel = 'Logo loop',
  useCustomRender = false,
  renderLogo,
}) => {
  const animId = useId()
  const animName = `logoLoopMarquee_${String(animId).replace(/[^a-zA-Z0-9_-]/g, '')}`

  const items = useMemo(() => {
    const base = normalizeLogos(logos).filter(Boolean)
    if (base.length <= 1) return base

    // If the list is short (ex: social icons), repeat it so the marquee never shows a "gap".
    const target = clamp(Number(minLogos) || 12, 2, 60)
    const repeated = [...base]
    while (repeated.length < target) repeated.push(...base)
    return repeated.slice(0, target)
  }, [logos, minLogos])
  const dir = direction === 'right' ? -1 : 1
  const pxPerSec = Math.max(10, Number(speed) || 100)

  // Approx duration: (itemWidth+gap)*count / pxPerSec
  // We don't know itemWidth, so we estimate a sane duration.
  const duration = clamp((items.length * (logoHeight + gap)) / pxPerSec, 8, 40)

  const maskStyle =
    fadeOut
      ? {
          WebkitMaskImage: `linear-gradient(to right, transparent 0%, ${fadeOutColor} 12%, ${fadeOutColor} 88%, transparent 100%)`,
          maskImage: `linear-gradient(to right, transparent 0%, ${fadeOutColor} 12%, ${fadeOutColor} 88%, transparent 100%)`,
        }
      : undefined

  const renderDefault = (l, idx) => {
    const inner = l.node ? (
      <span
        className='inline-flex items-center justify-center'
        style={{ height: logoHeight, fontSize: Math.round(logoHeight * 0.75) }}
        aria-hidden={l.title ? undefined : true}
      >
        {l.node}
      </span>
    ) : l.src ? (
      <img
        src={l.src}
        alt={l.alt || l.title || `logo-${idx}`}
        style={{ height: logoHeight, width: 'auto' }}
        className='block'
        loading='lazy'
      />
    ) : (
      <span className='text-sm text-gray-500 dark:text-white/60'>{l.title}</span>
    )

    const content = (
      <span
        className={`inline-flex items-center justify-center rounded-2xl border border-gray-200 dark:border-white/10 bg-white/70 dark:bg-white/5 px-5 ${
          scaleOnHover ? 'transition-transform hover:scale-[1.06]' : ''
        }`}
        style={{ height: logoHeight + 18 }}
        title={l.title}
      >
        {inner}
      </span>
    )

    if (!l.href) return content
    return (
      <a
        key={`${l.title}-${idx}`}
        href={l.href}
        target='_blank'
        rel='noreferrer'
        className='inline-flex'
        aria-label={l.title || 'logo'}
      >
        {content}
      </a>
    )
  }

  return (
    <div
      className='relative w-full overflow-hidden'
      aria-label={ariaLabel}
      style={maskStyle}
    >
      <div
        className='group flex w-max items-center'
        style={{
          gap,
          animationName: animName,
          animationDuration: `${duration}s`,
          animationTimingFunction: 'linear',
          animationIterationCount: 'infinite',
          animationDirection: dir === 1 ? 'normal' : 'reverse',
          animationFillMode: 'both',
        }}
      >
        {[...items, ...items].map((l, idx) => (
          <div
            key={`${l.title || l.alt || 'logo'}-${idx}`}
            className='shrink-0'
            style={{
              animationPlayState: 'running',
            }}
          >
            {useCustomRender && typeof renderLogo === 'function'
              ? renderLogo(l, idx)
              : renderDefault(l, idx)}
          </div>
        ))}
      </div>

      <style>{`
        @keyframes ${animName} {
          0% { transform: translateX(0); }
          100% { transform: translateX(-50%); }
        }
        /* Keep it continuous; optionally adjust speed on hover */
        .group:hover {
          animation-duration: ${
            hoverSpeed === 0
              ? `${duration}s`
              : `${clamp(duration * (speed / Math.max(1, hoverSpeed)), 6, 60)}s`
          };
        }
      `}</style>
    </div>
  )
}

export default LogoLoop

