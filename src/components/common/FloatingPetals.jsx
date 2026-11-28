import { useEffect, useRef } from 'react'
import confetti from 'canvas-confetti'

/**
 * Triggers a royal rose petal & gold dust confetti shower
 */
export function triggerPetalShower() {
  const duration = 2.6 * 1000
  const animationEnd = Date.now() + duration
  const defaults = { startVelocity: 25, spread: 360, ticks: 70, zIndex: 9999 }

  function randomInRange(min, max) {
    return Math.random() * (max - min) + min
  }

  const interval = setInterval(function () {
    const timeLeft = animationEnd - Date.now()

    if (timeLeft <= 0) {
      return clearInterval(interval)
    }

    const particleCount = 36 * (timeLeft / duration)

    confetti({
      ...defaults,
      particleCount,
      origin: { x: randomInRange(0.1, 0.3), y: Math.random() - 0.2 },
      colors: ['#D8647E', '#FAC9CC', '#C9A55D', '#E6CA85', '#FFF0F5'],
      shapes: ['circle']
    })

    confetti({
      ...defaults,
      particleCount,
      origin: { x: randomInRange(0.7, 0.9), y: Math.random() - 0.2 },
      colors: ['#8B3A4B', '#C9A55D', '#D8647E', '#FFE4E1', '#F5DEB3'],
      shapes: ['circle']
    })
  }, 260)
}

/**
 * Lightweight ambient falling rose petals & golden sparkles canvas.
 * Pauses automatically when tab is hidden or prefers-reduced-motion is set.
 */
export default function FloatingPetals() {
  const canvasRef = useRef(null)

  useEffect(() => {
    const prefersReduced = window.matchMedia?.('(prefers-reduced-motion: reduce)')?.matches
    if (prefersReduced) return

    const canvas = canvasRef.current
    if (!canvas) return
    const ctx = canvas.getContext('2d')
    if (!ctx) return

    let animationFrameId = null
    let width = (canvas.width = window.innerWidth)
    let height = (canvas.height = window.innerHeight)

    const handleResize = () => {
      width = canvas.width = window.innerWidth
      height = canvas.height = window.innerHeight
    }
    window.addEventListener('resize', handleResize, { passive: true })

    const totalPetals = Math.min(14, Math.max(8, Math.floor(width / 95)))
    const totalSparkles = Math.min(18, Math.max(10, Math.floor(width / 75)))

    const petals = Array.from({ length: totalPetals }, () => ({
      x: Math.random() * width,
      y: Math.random() * height - height,
      size: Math.random() * 8 + 10,
      speedY: Math.random() * 0.7 + 0.45,
      speedX: Math.random() * 0.45 - 0.22,
      angle: Math.random() * 360,
      spinSpeed: (Math.random() - 0.5) * 1.1,
      opacity: Math.random() * 0.32 + 0.28,
      color: Math.random() > 0.35 ? '#E8A598' : '#F4C2BA'
    }))

    const sparkles = Array.from({ length: totalSparkles }, () => ({
      x: Math.random() * width,
      y: Math.random() * height,
      size: Math.random() * 2 + 1,
      speedY: Math.random() * 0.25 + 0.15,
      opacity: Math.random() * 0.45 + 0.2,
      pulse: Math.random() * Math.PI
    }))

    const render = () => {
      if (document.hidden) {
        animationFrameId = requestAnimationFrame(render)
        return
      }

      ctx.clearRect(0, 0, width, height)

      for (const s of sparkles) {
        s.y -= s.speedY
        s.pulse += 0.025
        if (s.y < 0) s.y = height

        const currentOpacity = s.opacity * (0.6 + 0.4 * Math.sin(s.pulse))
        ctx.fillStyle = `rgba(201, 165, 93, ${currentOpacity})`
        ctx.beginPath()
        ctx.arc(s.x, s.y, s.size, 0, Math.PI * 2)
        ctx.fill()
      }

      for (const p of petals) {
        p.y += p.speedY
        p.x += Math.sin(p.angle * 0.02) * 0.6 + p.speedX
        p.angle += p.spinSpeed

        if (p.y > height + 20) {
          p.y = -20
          p.x = Math.random() * width
        }

        ctx.save()
        ctx.translate(p.x, p.y)
        ctx.rotate((p.angle * Math.PI) / 180)
        ctx.globalAlpha = p.opacity
        ctx.fillStyle = p.color

        ctx.beginPath()
        ctx.moveTo(0, 0)
        ctx.bezierCurveTo(-p.size / 2, -p.size / 2, -p.size / 2, p.size / 2, 0, p.size)
        ctx.bezierCurveTo(p.size / 2, p.size / 2, p.size / 2, -p.size / 2, 0, 0)
        ctx.fill()

        ctx.restore()
      }

      animationFrameId = requestAnimationFrame(render)
    }

    animationFrameId = requestAnimationFrame(render)

    return () => {
      window.removeEventListener('resize', handleResize)
      if (animationFrameId) cancelAnimationFrame(animationFrameId)
    }
  }, [])

  return (
    <canvas
      ref={canvasRef}
      style={{
        position: 'fixed',
        inset: 0,
        pointerEvents: 'none',
        zIndex: 35
      }}
      aria-hidden="true"
    />
  )
}
