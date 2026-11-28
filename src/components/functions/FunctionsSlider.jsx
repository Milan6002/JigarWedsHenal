import React, { useState } from 'react'
import { Calendar, Clock, MapPin, Navigation, ChevronLeft, ChevronRight } from 'lucide-react'
import ScrollReveal from '../common/ScrollReveal'
import { assetUrl } from '../../lib/assets'

export default function FunctionsSlider({ events = [], t, lang }) {
  const [currentIndex, setCurrentIndex] = useState(0)

  if (!events || !events.length) return null

  const safeIndex = currentIndex >= events.length ? 0 : currentIndex
  const current = events[safeIndex]

  const prev = () => {
    setCurrentIndex((i) => (i > 0 ? i - 1 : events.length - 1))
  }

  const next = () => {
    setCurrentIndex((i) => (i < events.length - 1 ? i + 1 : 0))
  }

  const handleDirections = (mapUrl) => {
    window.open(mapUrl || current.map_url || current.directions_url, '_blank', 'noopener,noreferrer')
  }

  const displayTitle = lang === 'gu'
    ? (current.title_gu || current.title)
    : (current.title_en || current.title)
  const displayDate = lang === 'gu'
    ? (current.date_display || current.event_date)
    : (current.date_display_en || current.event_date)
  const displayTime = lang === 'gu'
    ? (current.time_display || current.start_time)
    : (current.time_display_en || current.start_time)

  return (
    <section id="celebrations" className="relative w-full py-16 px-4 flex flex-col items-center">
      <ScrollReveal animation="fade-down" className="text-center max-w-xl mb-10">
        <p className="font-script text-3xl sm:text-4xl text-[#C9A55D] mb-1">
          {t.invocations.subTitle}
        </p>
        <h2 className="font-serif-grand text-3xl sm:text-5xl font-bold text-[#8B3A4B]">
          {t.events.sectionTitle}
        </h2>
        <p className="text-xs sm:text-sm text-[#2B1F1D]/75 font-medium mt-1">
          {t.events.sectionSub}
        </p>
      </ScrollReveal>

      {/* Ceremony Chips Navigation */}
      <div className="flex flex-wrap justify-center gap-2 max-w-3xl mb-8">
        {events.map((evt, idx) => (
          <button
            type="button"
            key={evt.id || idx}
            onClick={() => setCurrentIndex(idx)}
            className={`px-4 py-2 rounded-full text-xs sm:text-sm font-semibold transition-all duration-200 ${
              safeIndex === idx
                ? 'burgundy-gradient-bg text-white shadow-lg ring-2 ring-[#C9A55D] scale-105'
                : 'royal-glass text-[#8B3A4B] hover:bg-[#FAC9CC]/50'
            }`}
          >
            {lang === 'gu' ? (evt.title_gu || evt.title) : (evt.title_en || evt.title)}
          </button>
        ))}
      </div>

      {/* Royal Palace Gate Showcase Frame */}
      <ScrollReveal animation="fade-up" delay={80} className="relative w-full max-w-2xl flex flex-col items-center">
        <div className="relative w-full rounded-3xl overflow-hidden royal-glass border-2 border-[#E6CA85] shadow-2xl p-4 sm:p-8 flex flex-col items-center">
          {/* Ceremony Image / Illustration */}
          <div className="relative w-full h-56 sm:h-72 rounded-2xl overflow-hidden mb-6 border border-[#E6CA85]/40 shadow-inner">
            <img
              src={assetUrl(current.image || '/images/palace/custom-event.webp')}
              alt={displayTitle}
              loading="lazy"
              decoding="async"
              className="w-full h-full object-cover object-center"
            />
            {current.attire && (
              <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent flex items-end p-4">
                <span className="px-3 py-1 rounded-full bg-black/45 text-white text-xs font-medium border border-white/25">
                  {current.attire}
                </span>
              </div>
            )}
          </div>

          {/* Ceremony Details Card */}
          <div className="w-full text-center">
            <h3 className="font-serif-grand text-2xl sm:text-3xl font-bold text-[#8B3A4B] mb-2">
              {displayTitle}
            </h3>

            {current.description && (
              <p className="text-xs sm:text-sm text-[#2B1F1D]/75 max-w-lg mx-auto mb-3 font-gujarati-serif">
                {current.description}
              </p>
            )}

            {/* Date & Time Badges */}
            <div className="flex flex-wrap justify-center gap-3 text-xs sm:text-sm text-[#2B1F1D] my-3">
              <span className="flex items-center gap-1.5 px-3 py-1 rounded-full bg-[#FFF9F5] border border-[#FAC9CC]">
                <Calendar className="w-4 h-4 text-[#C9A55D]" />
                {displayDate}
              </span>

              <span className="flex items-center gap-1.5 px-3 py-1 rounded-full bg-[#FFF9F5] border border-[#FAC9CC]">
                <Clock className="w-4 h-4 text-[#C9A55D]" />
                {displayTime}
              </span>
            </div>

            {/* Venue Details */}
            <div className="my-4 p-3.5 rounded-2xl bg-[#FFF9F5]/95 border border-[#E6CA85]/50 text-left sm:text-center">
              <p className="font-bold text-sm text-[#8B3A4B] flex items-center justify-start sm:justify-center gap-1.5 mb-1">
                <MapPin className="w-4 h-4 text-[#C9A55D] shrink-0" />
                {current.venue_name}
              </p>
              <p className="text-xs text-[#2B1F1D]/80 leading-relaxed">
                {current.venue_address}
              </p>
            </div>

            {/* Action Button: Get Directions Only */}
            <div className="flex justify-center mt-6">
              <button
                type="button"
                onClick={() => handleDirections(current.map_url || current.directions_url)}
                className="w-full sm:w-auto px-6 py-2.5 rounded-full burgundy-gradient-bg text-white text-xs font-semibold tracking-wider flex items-center justify-center gap-2 shadow-lg hover:shadow-xl transition-transform hover:scale-105 active:scale-95"
              >
                <Navigation className="w-4 h-4 text-[#E6CA85]" />
                <span>{t.events.getDirections}</span>
              </button>
            </div>
          </div>

          {/* Stepper Dots & Left/Right Arrows */}
          <div className="w-full flex items-center justify-between mt-8 pt-4 border-t border-[#E6CA85]/30">
            <button
              type="button"
              onClick={prev}
              className="p-2 rounded-full royal-glass hover:bg-[#8B3A4B] hover:text-white transition-colors"
              aria-label="Previous event"
            >
              <ChevronLeft className="w-5 h-5" />
            </button>

            <div className="flex items-center gap-2">
              {events.map((_, idx) => (
                <button
                  type="button"
                  key={idx}
                  aria-label={`Select event ${idx + 1}`}
                  onClick={() => setCurrentIndex(idx)}
                  className={`cursor-pointer rounded-full transition-all duration-300 ${
                    safeIndex === idx
                      ? 'w-6 h-2 bg-[#8B3A4B]'
                      : 'w-2 h-2 bg-[#E6CA85] opacity-60'
                  }`}
                />
              ))}
            </div>

            <button
              type="button"
              onClick={next}
              className="p-2 rounded-full royal-glass hover:bg-[#8B3A4B] hover:text-white transition-colors"
              aria-label="Next event"
            >
              <ChevronRight className="w-5 h-5" />
            </button>
          </div>
        </div>
      </ScrollReveal>
    </section>
  )
}
