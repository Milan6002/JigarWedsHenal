import React, { useState, useRef } from 'react'
import { ChevronLeft, ChevronRight } from 'lucide-react'
import Lightbox from '../common/Lightbox'
import ScrollReveal from '../common/ScrollReveal'
import { assetUrl } from '../../lib/assets'

export default function PhotoCarousel3D({ photos = [], t }) {
  const [activeIndex, setActiveIndex] = useState(0)
  const [dragOffset, setDragOffset] = useState(0)
  const [isDragging, setIsDragging] = useState(false)
  const [selectedIndex, setSelectedIndex] = useState(null)

  const touchStartXRef = useRef(0)
  const touchStartYRef = useRef(0)
  const swipeAxisRef = useRef(null) // 'horizontal' | 'vertical' | null
  const didDragRef = useRef(false)

  const total = photos.length
  if (total === 0) return null

  const safeActive = ((activeIndex % total) + total) % total

  const prev = () => setActiveIndex((i) => (i - 1 + total) % total)
  const next = () => setActiveIndex((i) => (i + 1) % total)

  const getOffset = (idx) => {
    let diff = idx - safeActive
    if (diff > total / 2) diff -= total
    if (diff < -total / 2) diff += total
    return diff
  }

  // Mouse Drag Handlers (Desktop)
  const handleMouseDown = (e) => {
    setIsDragging(true)
    didDragRef.current = false
    touchStartXRef.current = e.clientX
    setDragOffset(0)
  }

  const handleMouseMove = (e) => {
    if (!isDragging) return
    const dx = e.clientX - touchStartXRef.current
    if (Math.abs(dx) > 8) didDragRef.current = true
    setDragOffset(dx)
  }

  const handleMouseEnd = () => {
    if (!isDragging) return
    if (dragOffset > 50) prev()
    else if (dragOffset < -50) next()
    setIsDragging(false)
    setDragOffset(0)
  }

  // Touch Swipe Handlers (Mobile — prioritizes vertical page scrolling)
  const handleTouchStart = (e) => {
    const touch = e.touches[0]
    touchStartXRef.current = touch.clientX
    touchStartYRef.current = touch.clientY
    swipeAxisRef.current = null
    didDragRef.current = false
    setDragOffset(0)
  }

  const handleTouchMove = (e) => {
    const touch = e.touches[0]
    const dx = touch.clientX - touchStartXRef.current
    const dy = touch.clientY - touchStartYRef.current

    if (!swipeAxisRef.current) {
      if (Math.abs(dy) >= Math.abs(dx) && Math.abs(dy) > 5) {
        swipeAxisRef.current = 'vertical'
        return
      }
      if (Math.abs(dx) > 14 && Math.abs(dx) > Math.abs(dy) * 1.25) {
        swipeAxisRef.current = 'horizontal'
        setIsDragging(true)
      }
    }

    if (swipeAxisRef.current === 'horizontal') {
      didDragRef.current = true
      setDragOffset(dx * 0.75)
    }
  }

  const handleTouchEnd = () => {
    if (swipeAxisRef.current === 'horizontal') {
      if (dragOffset > 40) prev()
      else if (dragOffset < -40) next()
    }
    swipeAxisRef.current = null
    setIsDragging(false)
    setDragOffset(0)
  }

  const selectedPhoto = selectedIndex !== null ? photos[selectedIndex] : null

  return (
    <section id="gallery" className="relative w-full py-20 px-4 flex flex-col items-center">
      <img
        src={assetUrl('/images/palace/Watercolor_Pink_Floral_Garland_Divider-removebg-preview.png')}
        alt=""
        loading="lazy"
        decoding="async"
        className="w-full max-w-xl h-auto mb-6 pointer-events-none select-none"
      />

      <ScrollReveal animation="fade-down" className="text-center max-w-xl mb-10 select-none">
        <p className="font-script text-3xl sm:text-4xl text-[#C9A55D] mb-1">
          {t.gallery.caption}
        </p>
        <h2 className="font-serif-grand text-3xl sm:text-5xl font-bold text-[#8B3A4B]">
          {t.gallery.title}
        </h2>
        <p className="text-xs sm:text-sm text-[#2B1F1D]/75 font-medium mt-2">
          {t.gallery.sub}
        </p>
      </ScrollReveal>

      {/* Responsive Coverflow Card Deck */}
      <div
        className="relative w-full max-w-4xl h-[355px] sm:h-[405px] flex items-center justify-center select-none touch-pan-y cursor-grab active:cursor-grabbing"
        onMouseDown={handleMouseDown}
        onMouseMove={handleMouseMove}
        onMouseUp={handleMouseEnd}
        onMouseLeave={handleMouseEnd}
        onTouchStart={handleTouchStart}
        onTouchMove={handleTouchMove}
        onTouchEnd={handleTouchEnd}
      >
        {photos.map((item, idx) => {
          const offset = getOffset(idx)
          const absOffset = Math.abs(offset)
          const isVisible = absOffset <= 2
          const isCenter = offset === 0
          const imgSrc = assetUrl(item.url || item.public_url)

          const translateX = offset * 150 + (isDragging ? dragOffset * 0.6 : 0)
          const scale = isCenter ? 1 : absOffset === 1 ? 0.84 : 0.68
          const opacity = !isVisible ? 0 : isCenter ? 1 : absOffset === 1 ? 0.82 : 0.42
          const zIndex = 20 - absOffset

          return (
            <div
              key={item.id || idx}
              onClick={() => {
                if (didDragRef.current) return
                if (isCenter) setSelectedIndex(idx)
                else setActiveIndex(idx)
              }}
              className={`absolute w-[235px] sm:w-[275px] h-[325px] sm:h-[365px] rounded-2xl overflow-hidden bg-[#FFFBF8] p-2 border-2 shadow-2xl group cursor-pointer ${
                isCenter ? 'border-[#C9A55D]' : 'border-[#E6CA85]/70'
              }`}
              style={{
                zIndex,
                opacity,
                pointerEvents: isVisible ? 'auto' : 'none',
                transform: `translate3d(${translateX}px, 0, 0) scale(${scale})`,
                transition: isDragging
                  ? 'none'
                  : 'transform 0.45s cubic-bezier(0.22, 1, 0.36, 1), opacity 0.4s ease'
              }}
            >
              <div className="relative w-full h-full rounded-xl overflow-hidden bg-[#F7ECE6] shadow-inner">
                <img
                  src={imgSrc}
                  alt={item.alt_text || 'Wedding memory'}
                  loading="eager"
                  decoding="async"
                  draggable={false}
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                />
              </div>
            </div>
          )
        })}
      </div>

      {/* Navigation Controls & Dots */}
      <div className="mt-6 flex items-center gap-4 sm:gap-6">
        <button
          type="button"
          onClick={prev}
          aria-label="Previous photo"
          className="w-11 h-11 rounded-full royal-glass border border-[#E6CA85] flex items-center justify-center text-[#8B3A4B] shadow-md hover:bg-[#8B3A4B] hover:text-white transition-all hover:scale-105 active:scale-95"
        >
          <ChevronLeft className="w-5 h-5" />
        </button>

        <div className="flex flex-col items-center gap-2">
          <div className="flex items-center gap-1.5">
            {photos.map((_, idx) => (
              <button
                type="button"
                key={idx}
                aria-label={`Photo ${idx + 1}`}
                onClick={() => setActiveIndex(idx)}
                className={`rounded-full transition-all duration-300 ${
                  safeActive === idx ? 'w-6 h-2 bg-[#8B3A4B]' : 'w-2 h-2 bg-[#E6CA85] opacity-65'
                }`}
              />
            ))}
          </div>
          <span className="text-[11px] font-medium text-[#8B3A4B]/80 tracking-wider text-center">
            {t.gallery.dragHint}
          </span>
        </div>

        <button
          type="button"
          onClick={next}
          aria-label="Next photo"
          className="w-11 h-11 rounded-full royal-glass border border-[#E6CA85] flex items-center justify-center text-[#8B3A4B] shadow-md hover:bg-[#8B3A4B] hover:text-white transition-all hover:scale-105 active:scale-95"
        >
          <ChevronRight className="w-5 h-5" />
        </button>
      </div>

      {selectedPhoto && (
        <Lightbox
          photo={selectedPhoto}
          onClose={() => setSelectedIndex(null)}
          onPrev={() => setSelectedIndex((i) => (i > 0 ? i - 1 : photos.length - 1))}
          onNext={() => setSelectedIndex((i) => (i < photos.length - 1 ? i + 1 : 0))}
          hasPrev={photos.length > 1}
          hasNext={photos.length > 1}
        />
      )}
    </section>
  )
}
