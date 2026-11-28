import React, { useState } from 'react'
import { Globe, Share2, Check, PhoneCall, Menu, X } from 'lucide-react'
import RoyalMonogram from '../common/RoyalMonogram'
import { scrollToSection } from '../../lib/scroll'

export function Navbar({ lang, setLang, t, content, onReplayCall }) {
  const [menuOpen, setMenuOpen] = useState(false)
  const [copied, setCopied] = useState(false)

  const couple1 = content?.couple_name_1 || 'Jigar'
  const couple2 = content?.couple_name_2 || 'Henal'

  const navItems = [
    { id: 'story', label: t.nav.story },
    { id: 'countdown', label: t.nav.countdown },
    { id: 'gallery', label: t.nav.gallery },
    { id: 'celebrations', label: t.nav.celebration },
    { id: 'venue', label: t.nav.venue },
    { id: 'family', label: t.nav.family }
  ]

  const handleNavClick = (id) => {
    setMenuOpen(false)
    scrollToSection(id)
  }

  const handleShare = async () => {
    if (navigator.share) {
      try {
        await navigator.share({
          title: `જીગર અને હેનલ - શુભ લગ્ન નિમંત્રણ | ${couple1} & ${couple2} Wedding Invitation`,
          text: `સહર્ષ ખુશાલી સાથે જણાવવાનું કે અમારા વર ચિ. જીગર (CA) તથા કન્યા ચિ. હેનલ (CA) ના શુભ લગ્ન પ્રસંગે આપનું હાર્દિક સ્વાગત છે.`,
          url: window.location.href
        })
        return
      } catch (err) {
        if (err.name !== 'AbortError') console.warn('Share error:', err)
      }
    }

    try {
      await navigator.clipboard.writeText(window.location.href)
      setCopied(true)
      setTimeout(() => setCopied(false), 2500)
    } catch (err) {
      console.warn('Clipboard write failed:', err)
    }
  }

  return (
    <header className="fixed top-3 inset-x-0 z-40 max-w-5xl mx-auto px-3 sm:px-4 pointer-events-none">
      <nav
        aria-label="Main Navigation"
        className="w-full royal-glass-fixed rounded-full px-3.5 sm:px-5 py-1.5 flex items-center justify-between border border-[#E6CA85]/70 shadow-lg pointer-events-auto"
      >
        {/* Ornate Royal JH Monogram Brand */}
        <button
          type="button"
          onClick={() => handleNavClick('hero')}
          className="flex items-center gap-2.5 shrink-0 group cursor-pointer"
        >
          <RoyalMonogram size={38} className="drop-shadow-md transition-transform duration-300 group-hover:scale-105" />
          <span className="font-serif-grand font-bold text-sm sm:text-base text-[#8B3A4B] tracking-wide hidden sm:inline">
            {couple1} &amp; {couple2}
          </span>
        </button>

        {/* Desktop Anchor Links */}
        <div className="hidden md:flex items-center gap-4 text-[11px] font-semibold tracking-wider text-[#8B3A4B]/85">
          {navItems.map((item) => (
            <button
              type="button"
              key={item.id}
              onClick={() => handleNavClick(item.id)}
              className="hover:text-[#C9A55D] transition-colors whitespace-nowrap cursor-pointer"
            >
              {item.label}
            </button>
          ))}
        </div>

        {/* Actions: Replay Call, Language Toggle, Share */}
        <div className="flex items-center gap-1.5 sm:gap-2">
          {onReplayCall && (
            <button
              type="button"
              onClick={onReplayCall}
              aria-label={t.nav.replayCall}
              title={t.nav.replayCall}
              className="w-8 h-8 rounded-full bg-[#FFF9F5] hover:bg-[#FAC9CC]/60 border border-[#FAC9CC] flex items-center justify-center text-[#8B3A4B] transition-colors shadow-sm"
            >
              <PhoneCall className="w-3.5 h-3.5 text-[#C9A55D]" />
            </button>
          )}

          <button
            type="button"
            onClick={() => setLang(lang === 'gu' ? 'en' : 'gu')}
            className="flex items-center gap-1.5 px-2.5 sm:px-3 py-1.5 rounded-full bg-[#FFF9F5] hover:bg-[#FAC9CC]/60 border border-[#FAC9CC] text-[11px] sm:text-xs font-semibold text-[#8B3A4B] transition-colors shadow-sm"
          >
            <Globe className="w-3.5 h-3.5 text-[#C9A55D]" />
            <span>{lang === 'gu' ? 'English' : 'ગુજરાતી'}</span>
          </button>

          <button
            type="button"
            onClick={handleShare}
            aria-label={t.nav.share}
            title={copied ? t.nav.copied : t.nav.share}
            className="w-8 h-8 rounded-full bg-[#FFF9F5] hover:bg-[#FAC9CC]/60 border border-[#FAC9CC] flex items-center justify-center text-[#8B3A4B] transition-colors shadow-sm"
          >
            {copied ? (
              <Check className="w-3.5 h-3.5 text-emerald-600" />
            ) : (
              <Share2 className="w-3.5 h-3.5 text-[#8B3A4B]" />
            )}
          </button>

          <button
            type="button"
            onClick={() => setMenuOpen((prev) => !prev)}
            aria-label="Toggle navigation menu"
            aria-expanded={menuOpen}
            className="md:hidden w-8 h-8 rounded-full bg-[#FFF9F5] hover:bg-[#FAC9CC]/60 border border-[#FAC9CC] flex items-center justify-center text-[#8B3A4B]"
          >
            {menuOpen ? <X className="w-4 h-4" /> : <Menu className="w-4 h-4" />}
          </button>
        </div>
      </nav>

      {/* Mobile Navigation Drawer */}
      {menuOpen && (
        <div className="md:hidden mt-2 rounded-3xl royal-glass-fixed border border-[#E6CA85]/70 shadow-2xl p-4 pointer-events-auto flex flex-col gap-2 text-center animate-fadeIn">
          {navItems.map((item) => (
            <button
              type="button"
              key={item.id}
              onClick={() => handleNavClick(item.id)}
              className="py-2 rounded-xl text-xs font-semibold tracking-wider text-[#8B3A4B] hover:bg-[#FAC9CC]/30 transition-colors cursor-pointer"
            >
              {item.label}
            </button>
          ))}
          {onReplayCall && (
            <button
              type="button"
              onClick={() => {
                setMenuOpen(false)
                onReplayCall()
              }}
              className="mt-1 py-2 rounded-full burgundy-gradient-bg text-white text-xs font-semibold flex items-center justify-center gap-1.5"
            >
              <PhoneCall className="w-3.5 h-3.5 text-[#E6CA85]" />
              <span>{t.nav.replayCall}</span>
            </button>
          )}
        </div>
      )}
    </header>
  )
}

export function Footer({ t, content, onReplayCall }) {
  return (
    <footer className="relative w-full py-16 px-4 flex flex-col items-center text-center overflow-hidden border-t border-[#E6CA85]/40 bg-gradient-to-t from-[#FAC9CC]/30 via-[#FFF9F5] to-transparent">
      <div className="max-w-xl flex flex-col items-center">
        <span className="font-script text-4xl sm:text-5xl text-[#8B3A4B] mb-2">
          {t.outro.couple}
        </span>

        <p className="font-serif-grand italic text-lg sm:text-xl text-[#8B3A4B]/90 my-2">
          {t.outro.quote}
        </p>

        <p className="text-xs sm:text-sm text-[#2B1F1D]/70 font-medium mt-1">
          {content?.footer_text || t.outro.thankYou}
        </p>

        <div className="flex flex-wrap items-center justify-center gap-3 mt-6">
          {onReplayCall && (
            <button
              type="button"
              onClick={onReplayCall}
              className="inline-flex items-center gap-1.5 px-4 py-2 rounded-full royal-glass border border-[#E6CA85] text-xs font-semibold text-[#8B3A4B] hover:bg-[#8B3A4B] hover:text-white transition-colors"
            >
              <PhoneCall className="w-3.5 h-3.5" />
              <span>{t.outro.replayCall}</span>
            </button>
          )}

          <button
            type="button"
            onClick={() => scrollToSection('hero')}
            className="inline-flex items-center gap-1.5 px-4 py-2 rounded-full royal-glass border border-[#E6CA85] text-xs font-semibold text-[#8B3A4B] hover:bg-[#8B3A4B] hover:text-white transition-colors cursor-pointer"
          >
            {t.outro.backToTop}
          </button>
        </div>

        <div className="w-24 h-0.5 bg-[#E6CA85] my-6" />

        <p className="text-[11px] text-[#2B1F1D]/55 font-light tracking-widest uppercase">
          Sunday, 13th December 2026 · Ahmedabad, Gujarat
        </p>
      </div>
    </footer>
  )
}
