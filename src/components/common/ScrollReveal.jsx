import { useEffect, useRef, useState } from 'react'

/**
 * GPU-Optimized Bidirectional Scroll Reveal
 * Uses transform3d + opacity only (no filter: blur) for 60fps scrolling.
 */
export default function ScrollReveal({
  children,
  animation = 'fade-up', // 'fade-up' | 'fade-down' | 'fade-left' | 'fade-right' | 'zoom-in'
  delay = 0,
  threshold = 0.06,
  once = true,
  className = '',
  style = {},
  ...rest
}) {
  const ref = useRef(null)
  const [isVisible, setIsVisible] = useState(false)

  useEffect(() => {
    const el = ref.current
    if (!el) return

    if (typeof IntersectionObserver === 'undefined') {
      setIsVisible(true)
      return
    }

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true)
          if (once) observer.unobserve(el)
        } else if (!once) {
          setIsVisible(false)
        }
      },
      {
        threshold,
        rootMargin: '40px 0px -20px 0px'
      }
    )

    observer.observe(el)

    return () => observer.disconnect()
  }, [threshold, once])

  return (
    <div
      ref={ref}
      className={`scroll-reveal-item ${animation} ${isVisible ? 'is-in-view' : ''} ${className}`}
      style={{
        transitionDelay: isVisible ? `${delay}ms` : '0ms',
        ...style
      }}
      {...rest}
    >
      {children}
    </div>
  )
}
