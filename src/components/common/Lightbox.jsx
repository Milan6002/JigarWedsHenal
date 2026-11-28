import React, { useEffect, useCallback } from 'react'
import { X, ChevronLeft, ChevronRight } from 'lucide-react'
import { assetUrl } from '../../lib/assets'

export default function Lightbox({ photo, onClose, onPrev, onNext, hasPrev, hasNext }) {
  const handleKeyDown = useCallback((e) => {
    if (e.key === 'Escape') onClose()
    if (e.key === 'ArrowLeft' && hasPrev && onPrev) onPrev()
    if (e.key === 'ArrowRight' && hasNext && onNext) onNext()
  }, [onClose, onPrev, onNext, hasPrev, hasNext])

  useEffect(() => {
    if (!photo) return

    window.addEventListener('keydown', handleKeyDown)
    const originalOverflow = document.body.style.overflow
    document.body.style.overflow = 'hidden'
    return () => {
      window.removeEventListener('keydown', handleKeyDown)
      document.body.style.overflow = originalOverflow || ''
    }
  }, [photo, handleKeyDown])

  if (!photo) return null

  const imgSrc = assetUrl(photo.url || photo.public_url)

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label="Photo Lightbox"
      onClick={onClose}
      className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/85 animate-fadeIn"
    >
      <button
        onClick={onClose}
        aria-label="Close Lightbox"
        className="absolute top-5 right-5 z-10 p-2.5 rounded-full bg-white/20 hover:bg-white/40 text-white transition-transform hover:scale-110"
      >
        <X className="w-6 h-6" />
      </button>

      {hasPrev && (
        <button
          onClick={(e) => {
            e.stopPropagation()
            onPrev?.()
          }}
          aria-label="Previous photo"
          className="absolute left-3 sm:left-6 z-10 p-2.5 rounded-full bg-white/20 hover:bg-white/40 text-white transition-transform hover:scale-110"
        >
          <ChevronLeft className="w-6 h-6" />
        </button>
      )}

      {hasNext && (
        <button
          onClick={(e) => {
            e.stopPropagation()
            onNext?.()
          }}
          aria-label="Next photo"
          className="absolute right-3 sm:right-6 z-10 p-2.5 rounded-full bg-white/20 hover:bg-white/40 text-white transition-transform hover:scale-110"
        >
          <ChevronRight className="w-6 h-6" />
        </button>
      )}

      <div
        onClick={(e) => e.stopPropagation()}
        className="relative max-w-4xl max-h-[90vh] flex flex-col items-center rounded-2xl overflow-hidden royal-glass p-2 sm:p-3 border border-[#E6CA85]"
      >
        <img
          src={imgSrc}
          alt={photo.alt_text || 'Wedding memory'}
          className="max-h-[82vh] w-auto object-contain rounded-xl shadow-2xl"
        />
      </div>
    </div>
  )
}
