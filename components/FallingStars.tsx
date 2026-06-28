'use client'

import { useEffect, useRef } from 'react'

interface Star {
  x: number
  y: number
  vx: number
  vy: number
  size: number
  opacity: number
  maxOpacity: number
  phase: number   // 0=fade-in, 1=falling, 2=fade-out
  zigDir: number  // zigzag direction
  zigPhase: number
  trail: { x: number; y: number }[]
}

export default function FallingStars() {
  const canvasRef = useRef<HTMLCanvasElement>(null)

  useEffect(() => {
    const canvas = canvasRef.current
    if (!canvas) return
    const ctx = canvas.getContext('2d')
    if (!ctx) return

    const stars: Star[] = []
    const MAX_STARS = 55

    const resize = () => {
      canvas.width = canvas.offsetWidth
      canvas.height = canvas.offsetHeight
    }
    resize()
    window.addEventListener('resize', resize)

    const spawnStar = (): Star => {
      const x = Math.random() * canvas.width
      const size = 0.8 + Math.random() * 2.2
      return {
        x,
        y: -10 - Math.random() * 120,
        vx: (Math.random() - 0.5) * 0.5,
        vy: 0.6 + Math.random() * 1.4,
        size,
        opacity: 0,
        maxOpacity: 0.4 + Math.random() * 0.6,
        phase: 0,
        zigDir: Math.random() > 0.5 ? 1 : -1,
        zigPhase: Math.random() * Math.PI * 2,
        trail: [],
      }
    }

    // Seed initial stars spread across screen
    for (let i = 0; i < MAX_STARS; i++) {
      const s = spawnStar()
      s.y = Math.random() * canvas.height  // start distributed
      s.opacity = s.maxOpacity * Math.random()
      s.phase = 1
      stars.push(s)
    }

    let raf: number

    const draw = () => {
      ctx.clearRect(0, 0, canvas.width, canvas.height)

      // Spawn new stars occasionally
      if (stars.length < MAX_STARS && Math.random() < 0.15) {
        stars.push(spawnStar())
      }

      for (let i = stars.length - 1; i >= 0; i--) {
        const s = stars[i]

        // Zigzag horizontal drift
        s.zigPhase += 0.025
        const zigX = Math.sin(s.zigPhase) * 1.4 * s.zigDir

        s.x += s.vx + zigX
        s.y += s.vy

        // Phase transitions
        if (s.phase === 0) {
          s.opacity = Math.min(s.opacity + 0.02, s.maxOpacity)
          if (s.opacity >= s.maxOpacity) s.phase = 1
        } else if (s.phase === 1) {
          if (s.y > canvas.height * 0.75) s.phase = 2
        } else {
          s.opacity = Math.max(s.opacity - 0.015, 0)
        }

        // Remove if out of bounds and faded
        if (s.y > canvas.height + 20 || s.opacity <= 0) {
          stars.splice(i, 1)
          continue
        }

        // Trail
        s.trail.push({ x: s.x, y: s.y })
        if (s.trail.length > 14) s.trail.shift()

        // Draw trail
        for (let t = 0; t < s.trail.length - 1; t++) {
          const alpha = (t / s.trail.length) * s.opacity * 0.35
          ctx.beginPath()
          ctx.moveTo(s.trail[t].x, s.trail[t].y)
          ctx.lineTo(s.trail[t + 1].x, s.trail[t + 1].y)
          ctx.strokeStyle = `rgba(212, 175, 55, ${alpha})`
          ctx.lineWidth = s.size * 0.4
          ctx.stroke()
        }

        // Draw star glow
        const gradient = ctx.createRadialGradient(s.x, s.y, 0, s.x, s.y, s.size * 3)
        gradient.addColorStop(0, `rgba(255, 255, 220, ${s.opacity})`)
        gradient.addColorStop(0.4, `rgba(212, 175, 55, ${s.opacity * 0.7})`)
        gradient.addColorStop(1, `rgba(200, 16, 46, 0)`)

        ctx.beginPath()
        ctx.arc(s.x, s.y, s.size * 3, 0, Math.PI * 2)
        ctx.fillStyle = gradient
        ctx.fill()

        // Core dot
        ctx.beginPath()
        ctx.arc(s.x, s.y, s.size * 0.6, 0, Math.PI * 2)
        ctx.fillStyle = `rgba(255, 255, 240, ${s.opacity})`
        ctx.fill()

        // 4-point sparkle cross
        if (s.size > 1.5) {
          const len = s.size * 5
          ctx.save()
          ctx.globalAlpha = s.opacity * 0.5
          ctx.strokeStyle = 'rgba(255,255,220,0.8)'
          ctx.lineWidth = 0.5
          ctx.beginPath()
          ctx.moveTo(s.x - len, s.y)
          ctx.lineTo(s.x + len, s.y)
          ctx.moveTo(s.x, s.y - len * 0.6)
          ctx.lineTo(s.x, s.y + len * 0.6)
          ctx.stroke()
          ctx.restore()
        }
      }

      raf = requestAnimationFrame(draw)
    }

    draw()
    return () => {
      cancelAnimationFrame(raf)
      window.removeEventListener('resize', resize)
    }
  }, [])

  return (
    <canvas
      ref={canvasRef}
      id="star-canvas"
      style={{
        position: 'absolute',
        inset: 0,
        width: '100%',
        height: '100%',
        pointerEvents: 'none',
        zIndex: 2,
      }}
    />
  )
}
