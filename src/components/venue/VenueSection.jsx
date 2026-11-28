import React, { useState } from 'react'
import { MapPin, ExternalLink, MousePointerClick } from 'lucide-react'
import ScrollReveal from '../common/ScrollReveal'

export default function VenueSection({ t }) {
  const [mapInteractive, setMapInteractive] = useState(false)

  return (
    <section id="venue" className="relative w-full py-16 px-4 flex flex-col items-center">
      {/* Section Header */}
      <ScrollReveal animation="fade-down" className="text-center max-w-xl mb-10">
        <p className="font-script text-3xl sm:text-4xl text-[#C9A55D] mb-1">
          {t.venueMap.scriptTitle}
        </p>
        <h2 className="font-serif-grand text-3xl sm:text-5xl font-bold text-[#8B3A4B]">
          {t.venueMap.title}
        </h2>
        <p className="text-xs sm:text-sm text-[#2B1F1D]/75 font-medium mt-1">
          {t.venueMap.sub}
        </p>
      </ScrollReveal>

      <div className="w-full max-w-4xl flex flex-col gap-6">
        {/* Map Preview Container */}
        <ScrollReveal animation="zoom-in" delay={60} className="w-full h-64 sm:h-80 rounded-3xl overflow-hidden royal-glass border-2 border-[#E6CA85] shadow-xl relative">
          <iframe
            title="Wedding Venue Map"
            width="100%"
            height="100%"
            style={{ border: 0, pointerEvents: mapInteractive ? 'auto' : 'none' }}
            loading="lazy"
            allowFullScreen
            src="https://www.openstreetmap.org/export/embed.html?bbox=72.5800%2C22.9600%2C72.6800%2C23.1000&layer=mapnik&marker=23.0805%2C72.6582"
          />
          <div className="absolute top-3 left-3 bg-[#8B3A4B]/95 text-white text-xs font-semibold px-3 py-1.5 rounded-full shadow-md flex items-center gap-1.5 pointer-events-none">
            <MapPin className="w-3.5 h-3.5 text-[#E6CA85]" />
            Ahmedabad, Gujarat
          </div>

          {!mapInteractive && (
            <button
              type="button"
              onClick={() => setMapInteractive(true)}
              className="absolute bottom-3 right-3 bg-[#FFF9F5]/95 hover:bg-white text-[#8B3A4B] border border-[#E6CA85] text-[11px] font-semibold px-3 py-1.5 rounded-full shadow-md flex items-center gap-1.5 transition-transform hover:scale-105"
            >
              <MousePointerClick className="w-3.5 h-3.5 text-[#C9A55D]" />
              <span>{t.venueMap.mapInteractHint}</span>
            </button>
          )}
        </ScrollReveal>

        {/* Dual Venue Info Cards */}
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
          <ScrollReveal animation="fade-up" delay={80} className="royal-glass rounded-2xl p-5 border border-[#E6CA85]/70 shadow-lg">
            <p className="text-[11px] font-bold text-[#8B3A4B] uppercase tracking-wider mb-1">
              {t.venueMap.weddingVenueTitle}
            </p>
            <h3 className="font-serif-grand text-xl font-bold text-[#2B1F1D]">
              {t.venueMap.weddingVenueName}
            </h3>
            <p className="text-xs sm:text-sm text-[#2B1F1D]/80 mt-1.5 leading-relaxed">
              {t.venueMap.weddingVenueAddress}
            </p>
            <a
              href="https://maps.google.com/?q=23.0805,72.6582"
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#8B3A4B] mt-3 hover:underline"
            >
              <span>Google Maps</span>
              <ExternalLink className="w-3.5 h-3.5 text-[#C9A55D]" />
            </a>
          </ScrollReveal>

          <ScrollReveal animation="fade-up" delay={140} className="royal-glass rounded-2xl p-5 border border-[#E6CA85]/70 shadow-lg">
            <p className="text-[11px] font-bold text-[#8B3A4B] uppercase tracking-wider mb-1">
              {t.venueMap.residenceTitle}
            </p>
            <h3 className="font-serif-grand text-xl font-bold text-[#2B1F1D]">
              {t.venueMap.residenceName}
            </h3>
            <p className="text-xs sm:text-sm text-[#2B1F1D]/80 mt-1.5 leading-relaxed">
              {t.venueMap.residenceAddress}
            </p>
            <a
              href="https://maps.google.com/?q=22.9865,72.6074"
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#8B3A4B] mt-3 hover:underline"
            >
              <span>Google Maps</span>
              <ExternalLink className="w-3.5 h-3.5 text-[#C9A55D]" />
            </a>
          </ScrollReveal>
        </div>
      </div>
    </section>
  )
}
