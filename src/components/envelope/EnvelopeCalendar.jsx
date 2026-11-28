import React, { useState, useEffect } from 'react'
import { Heart, Sparkles } from 'lucide-react'
import { getCountdown, toGujaratiNumerals, WEDDING_DATE_ISO } from '../../lib/dateTime'
import ScrollReveal from '../common/ScrollReveal'
import RoyalMonogram from '../common/RoyalMonogram'

export default function EnvelopeCalendar({ t, lang, weddingAt }) {
  const [isOpen, setIsOpen] = useState(false)
  const targetDate = weddingAt || WEDDING_DATE_ISO
  const [countdown, setCountdown] = useState(() => getCountdown(targetDate))

  useEffect(() => {
    setCountdown(getCountdown(targetDate))
    const timer = setInterval(() => {
      setCountdown(getCountdown(targetDate))
    }, 1000)
    return () => clearInterval(timer)
  }, [targetDate])

  const handleEnvelopeClick = () => {
    setIsOpen((prev) => !prev)
  }

  const daysOfWeek = lang === 'gu'
    ? ['રવિ', 'સોમ', 'મંગળ', 'બુધ', 'ગુરુ', 'શુક્ર', 'શનિ']
    : ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat']

  const calendarCells = [
    null, null, 1, 2, 3, 4, 5,
    6, 7, 8, 9, 10, 11, 12,
    13, 14, 15, 16, 17, 18, 19,
    20, 21, 22, 23, 24, 25, 26,
    27, 28, 29, 30, 31, null, null
  ]

  return (
    <section id="countdown" className="relative w-full py-16 px-4 flex flex-col items-center">
      {/* Section Header */}
      <ScrollReveal animation="fade-down" className="text-center max-w-xl mb-8">
        <p className="font-script text-3xl sm:text-4xl text-[#C9A55D] mb-1">
          {t.envelope.saveTheDate}
        </p>
        <h2 className="font-serif-grand text-3xl sm:text-4xl font-bold text-[#8B3A4B]">
          {t.envelope.monthYear}
        </h2>
        <p className="text-xs sm:text-sm text-[#2B1F1D]/70 font-gujarati-serif mt-1">
          {t.envelope.tithi}
        </p>
      </ScrollReveal>

      {/* Interactive Envelope with Calendar inside */}
      <ScrollReveal animation="zoom-in" delay={100} className="w-full max-w-lg envelope-wrapper">
        <div
          role="button"
          tabIndex={0}
          onClick={handleEnvelopeClick}
          onKeyDown={(e) => {
            if (e.key === 'Enter' || e.key === ' ') {
              e.preventDefault()
              handleEnvelopeClick()
            }
          }}
          className={`relative w-full rounded-2xl royal-glass border-2 p-6 sm:p-8 shadow-2xl transition-all duration-300 cursor-pointer ${
            isOpen ? 'border-[#C9A55D] ring-2 ring-[#E6CA85]/60' : 'border-[#E6CA85]'
          }`}
        >
          {/* Top Wax Seal Tab */}
          <div className="flex justify-between items-center pb-4 mb-4 border-b border-[#E6CA85]/40">
            <div className="flex items-center gap-2">
              <span className="w-3 h-3 rounded-full bg-[#8B3A4B]" />
              <span className="text-xs font-semibold tracking-widest uppercase text-[#8B3A4B]">
                {t.envelope.badgeLabel}
              </span>
            </div>

            <div className={`transition-transform duration-300 ${isOpen ? 'rotate-12 scale-110' : 'hover:rotate-12'}`}>
              <RoyalMonogram size={42} className="drop-shadow-md" />
            </div>
          </div>

          {/* Calendar Grid Container */}
          <div className="w-full bg-[#FFF9F5]/95 rounded-xl p-4 border border-[#FAC9CC]/60 shadow-inner">
            <div className="grid grid-cols-7 gap-1 text-center font-semibold text-xs text-[#8B3A4B] pb-2 border-b border-[#FAC9CC]">
              {daysOfWeek.map((day, idx) => (
                <div key={idx} className={idx === 0 ? 'text-[#D8647E]' : ''}>
                  {day}
                </div>
              ))}
            </div>

            <div className="grid grid-cols-7 gap-1 text-center text-xs sm:text-sm pt-2">
              {calendarCells.map((val, idx) => {
                if (val === null) return <div key={idx} />
                const isWeddingDay = val === 13
                const displayVal = lang === 'gu' ? toGujaratiNumerals(val) : val

                return (
                  <div
                    key={idx}
                    className={`h-9 flex flex-col items-center justify-center rounded-lg transition-transform ${
                      isWeddingDay
                        ? 'burgundy-gradient-bg text-white font-bold shadow-lg ring-2 ring-[#C9A55D] scale-110 z-10'
                        : 'text-[#2B1F1D] hover:bg-[#FAC9CC]/40 font-medium'
                    }`}
                  >
                    <span>{displayVal}</span>
                    {isWeddingDay && (
                      <Heart className="w-2.5 h-2.5 text-amber-200 fill-amber-200 animate-heart-pulse mt-0.5" />
                    )}
                  </div>
                )
              })}
            </div>
          </div>

          <div className="mt-4 text-center">
            <span className="inline-flex items-center gap-1.5 text-xs text-[#8B3A4B] font-medium">
              <Sparkles className="w-3.5 h-3.5 text-[#C9A55D]" />
              {isOpen ? t.envelope.openedNote : t.envelope.clickToOpen}
            </span>
          </div>
        </div>
      </ScrollReveal>

      {/* Live Countdown Clock Cards */}
      <ScrollReveal animation="fade-up" delay={140} className="w-full max-w-xl mt-12">
        <div className="text-center mb-4">
          <p className="font-marcellus text-sm font-semibold tracking-widest text-[#8B3A4B] uppercase">
            {t.envelope.countdownTitle}
          </p>
        </div>

        {countdown.isPast ? (
          <div className="royal-glass rounded-2xl p-5 border border-[#E6CA85]/70 text-center shadow-lg">
            <p className="font-serif-grand text-xl sm:text-2xl font-bold text-[#8B3A4B]">
              {t.envelope.completed}
            </p>
          </div>
        ) : (
          <div className="grid grid-cols-4 gap-2 sm:gap-4 text-center">
            {[
              { label: t.envelope.days, val: countdown.days },
              { label: t.envelope.hours, val: countdown.hours },
              { label: t.envelope.minutes, val: countdown.minutes },
              { label: t.envelope.seconds, val: countdown.seconds }
            ].map((item, idx) => (
              <div
                key={idx}
                className="royal-glass rounded-2xl p-3 sm:p-4 border border-[#E6CA85]/60 shadow-lg flex flex-col items-center"
              >
                <span className="font-serif-grand text-2xl sm:text-4xl font-bold text-[#8B3A4B]">
                  {lang === 'gu'
                    ? toGujaratiNumerals(String(item.val).padStart(2, '0'))
                    : String(item.val).padStart(2, '0')}
                </span>
                <span className="text-[11px] sm:text-xs uppercase tracking-wider text-[#C9A55D] font-semibold mt-1">
                  {item.label}
                </span>
              </div>
            ))}
          </div>
        )}
      </ScrollReveal>
    </section>
  )
}
