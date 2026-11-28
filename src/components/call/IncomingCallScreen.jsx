import React, { useState, useRef } from 'react'
import { Phone, Wifi, Battery, Signal } from 'lucide-react'
import { triggerPetalShower } from '../common/FloatingPetals'
import { assetUrl } from '../../lib/assets'

export default function IncomingCallScreen({
  onAnswer,
  onStartAudio,
  onPrimeAudio,
  onCancelPrimeAudio,
  t,
  content
}) {
  const [sliderPos, setSliderPos] = useState(0)
  const [isDragging, setIsDragging] = useState(false)
  const [isAccepted, setIsAccepted] = useState(false)
  const trackRef = useRef(null)
  const acceptedRef = useRef(false)

  const couple1 = content?.couple_name_1 || 'Jigar'
  const couple2 = content?.couple_name_2 || 'Henal'

  const acceptCall = () => {
    if (acceptedRef.current) return
    acceptedRef.current = true
    setIsAccepted(true)
    setIsDragging(false)

    // Must run synchronously inside user gesture so iOS/mobile browsers allow audio autoplay
    onStartAudio?.()
    triggerPetalShower()

    setTimeout(() => {
      onAnswer()
    }, 550)
  }

  const handleStart = (e) => {
    e.stopPropagation()
    if (acceptedRef.current) return
    setIsDragging(true)
    onPrimeAudio?.()
  }

  const handleMove = (clientX) => {
    if (!isDragging || !trackRef.current || acceptedRef.current) return
    const rect = trackRef.current.getBoundingClientRect()
    const maxDrag = rect.width - 64
    let pos = clientX - rect.left - 32
    if (pos < 0) pos = 0
    if (pos > maxDrag) pos = maxDrag
    setSliderPos(pos)

    if (pos > maxDrag * 0.65) {
      acceptCall()
    }
  }

  const handleEnd = () => {
    if (!acceptedRef.current) {
      setIsDragging(false)
      setSliderPos(0)
      onCancelPrimeAudio?.()
    } else {
      // Ensure audio play is also triggered on touchend/mouseup for strict iOS Safari policies
      onStartAudio?.()
    }
  }

  return (
    <div
      className={`fixed inset-0 z-50 flex flex-col justify-between items-center transition-all duration-700 select-none overflow-hidden ${
        isAccepted ? 'opacity-0 pointer-events-none scale-105' : 'opacity-100'
      }`}
      style={{
        backgroundImage: `linear-gradient(rgba(43, 31, 29, 0.45), rgba(139, 58, 75, 0.75)), url('${assetUrl('/images/palace/Dreamy-Pink-Palace-Lake-Terrace.webp')}')`,
        backgroundSize: 'cover',
        backgroundPosition: 'center'
      }}
      onMouseMove={(e) => isDragging && handleMove(e.clientX)}
      onTouchMove={(e) => isDragging && handleMove(e.touches[0].clientX)}
      onMouseUp={handleEnd}
      onTouchEnd={handleEnd}
    >
      {/* Top Smartphone Status Bar */}
      <div className="w-full max-w-md px-6 pt-4 flex justify-between items-center text-white/80 text-xs font-medium">
        <span>11:00 AM</span>
        <div className="flex items-center gap-2">
          <Signal className="w-3.5 h-3.5" />
          <Wifi className="w-3.5 h-3.5" />
          <Battery className="w-4 h-4" />
        </div>
      </div>

      {/* Main Calling Content */}
      <div className="flex flex-col items-center text-center px-4 pt-6 max-w-md w-full animate-fadeIn">
        <p className="text-white/85 tracking-[0.25em] text-xs font-semibold uppercase mb-2">
          {t.callScreen.incomingEn}
        </p>

        <div className="flex items-center justify-center gap-2 my-1">
          <h1 className="font-serif-grand text-4xl sm:text-5xl font-bold text-white tracking-wide drop-shadow-lg">
            {couple1}
          </h1>
          <span className="text-rose-400 text-2xl animate-heart-pulse">❤️</span>
          <h1 className="font-serif-grand text-4xl sm:text-5xl font-bold text-white tracking-wide drop-shadow-lg">
            {couple2}
          </h1>
        </div>

        <p className="text-amber-200 text-sm font-medium tracking-wide mt-1">
          {t.callScreen.coupleSub}
        </p>

        {/* Couple Portrait Avatar */}
        <div className="relative mt-8 mb-4">
          <div className="w-40 h-40 sm:w-48 sm:h-48 rounded-full p-1.5 gold-gradient-bg shadow-2xl">
            <div className="w-full h-full rounded-full overflow-hidden bg-[#FFF9F5] border-2 border-white shadow-inner">
              <img
                src={assetUrl(content?.couple_photo_1_url || '/images/palace/Romantic_Indian_Wedding_Couple.webp')}
                alt={`${couple1} and ${couple2}`}
                className="w-full h-full object-cover object-top"
              />
            </div>
          </div>
        </div>
      </div>

      {/* Bottom Slide To Answer Track */}
      <div className="w-full max-w-sm px-6 pb-14 flex flex-col items-center gap-4">
        <div
          ref={trackRef}
          className="relative w-full h-16 rounded-full slider-track flex items-center p-1.5 cursor-pointer shadow-2xl overflow-hidden"
          onClick={acceptCall}
        >
          <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
            <span className="text-white font-medium text-sm tracking-widest uppercase opacity-90 pl-12 animate-pulse">
              {t.callScreen.slideHint}
            </span>
          </div>

          <div
            onMouseDown={handleStart}
            onTouchStart={handleStart}
            style={{ transform: `translate3d(${sliderPos}px, 0, 0)` }}
            className="z-10 w-13 h-13 rounded-full bg-emerald-500 hover:bg-emerald-400 text-white flex items-center justify-center shadow-lg transition-transform duration-75 cursor-grab active:cursor-grabbing border-2 border-white/80"
          >
            <Phone className="w-6 h-6 animate-bounce" />
          </div>
        </div>

        <p className="text-white/75 text-[11px] tracking-wide font-light">
          Tap or slide to receive the royal invitation
        </p>
      </div>
    </div>
  )
}
