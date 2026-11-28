import React from 'react'
import { Calendar, MapPin, ChevronDown } from 'lucide-react'
import { assetUrl } from '../../lib/assets'
import { scrollToSection } from '../../lib/scroll'

export default function HeroPalaceArch({ t, content }) {
  return (
    <section
      id="hero"
      className="relative min-h-screen w-full flex flex-col items-center justify-center overflow-hidden pt-20 pb-20 px-4"
    >
      {/* Background Lake Palace Layer */}
      <div
        className="absolute inset-0 -z-30 bg-cover bg-center"
        style={{
          backgroundImage: `url('${assetUrl('/images/palace/Dreamy-Pink-Palace-Lake-Terrace.webp')}')`
        }}
      />

      {/* Soft Vignette Overlay */}
      <div className="absolute inset-0 -z-20 bg-gradient-to-b from-[#FFF9F5]/45 via-transparent to-[#FFF9F5]/95 pointer-events-none" />

      {/* Floating Sky Lanterns (GPU Composited) */}
      <img
        src={assetUrl('/images/palace/lantern.webp')}
        alt=""
        decoding="async"
        className="absolute w-12 sm:w-16 -z-10 animate-float-lantern opacity-75 left-[12%] pointer-events-none"
        style={{ animationDuration: '14s', animationDelay: '0s' }}
      />
      <img
        src={assetUrl('/images/palace/lantern.webp')}
        alt=""
        decoding="async"
        className="absolute w-10 sm:w-14 -z-10 animate-float-lantern opacity-60 right-[15%] pointer-events-none"
        style={{ animationDuration: '18s', animationDelay: '4s' }}
      />
      <img
        src={assetUrl('/images/palace/lantern.webp')}
        alt=""
        decoding="async"
        className="absolute w-8 sm:w-12 -z-10 animate-float-lantern opacity-80 left-[82%] pointer-events-none"
        style={{ animationDuration: '16s', animationDelay: '8s' }}
      />

      {/* Hanging Brass Lamps on Edges */}
      <div className="absolute top-0 left-4 sm:left-12 -z-10 animate-lamp-swing pointer-events-none">
        <img src={assetUrl('/images/palace/lamp.webp')} alt="" decoding="async" className="w-16 sm:w-24" />
      </div>
      <div
        className="absolute top-0 right-4 sm:right-12 -z-10 animate-lamp-swing pointer-events-none"
        style={{ animationDelay: '1.2s' }}
      >
        <img src={assetUrl('/images/palace/lamp.webp')} alt="" decoding="async" className="w-16 sm:w-24" />
      </div>

      {/* Top Auspicious Invocations */}
      <div id="shlokas" className="text-center z-10 max-w-2xl px-2 mb-4 animate-fadeIn">
        <div className="inline-block px-4 py-1.5 rounded-full royal-glass border border-[#C9A55D]/40 mb-3 shadow-md">
          <p className="font-gujarati-serif text-xs sm:text-sm font-semibold tracking-wide text-[#8B3A4B]">
            {content?.hero_title || `${t.invocations.ganesh} · ${t.invocations.umiya}`}
          </p>
        </div>

        <p className="font-serif-royal uppercase tracking-[0.16em] text-[#8B3A4B] text-xs sm:text-sm font-medium">
          {content?.hero_subtitle || t.hero.cordiallyInvited}
        </p>
      </div>

      {/* Grand Royal Palace Archway Frame */}
      <div className="relative z-10 w-full max-w-4xl flex flex-col items-center text-center p-4 sm:p-10 my-2">
        <img
          src={assetUrl('/images/palace/Watercolor_Pink_Floral_Garland_Divider-removebg-preview.png')}
          alt=""
          decoding="async"
          className="w-full max-w-xl h-auto mb-2 select-none pointer-events-none"
        />

        {/* Central Arch Card */}
        <div className="w-full max-w-2xl royal-glass rounded-3xl p-6 sm:p-10 border-2 border-[#E6CA85]/70 shadow-2xl relative">
          <p className="text-xs uppercase tracking-widest text-[#C9A55D] font-semibold mb-1">
            {content?.invitation_text || t.invocations.subTitle}
          </p>

          {/* Couple Names Display (Groom First for Groom's Side) */}
          <div className="flex flex-col sm:flex-row items-center justify-center gap-1 sm:gap-4 my-2">
            <div className="flex items-baseline gap-1.5">
              <h1 className="font-script text-4xl sm:text-6xl font-bold text-[#8B3A4B] tracking-wide">
                {t.hero.groomName}
              </h1>
              <span className="text-xs sm:text-sm font-semibold text-[#C9A55D] font-body">
                {t.hero.groomDegree}
              </span>
            </div>

            <span className="text-2xl sm:text-3xl text-[#D8647E] font-serif-grand font-light px-2">
              &amp;
            </span>

            <div className="flex items-baseline gap-1.5">
              <h1 className="font-script text-4xl sm:text-6xl font-bold text-[#8B3A4B] tracking-wide">
                {t.hero.brideName}
              </h1>
              <span className="text-xs sm:text-sm font-semibold text-[#C9A55D] font-body">
                {t.hero.brideDegree}
              </span>
            </div>
          </div>

          {/* Parent & Lineage Details */}
          <div className="my-4 pt-3 border-t border-[#E6CA85]/40 grid grid-cols-1 sm:grid-cols-2 gap-3 text-xs sm:text-sm text-[#2B1F1D]">
            <div className="p-2.5 rounded-xl bg-[#FFF9F5]/85 border border-[#FAC9CC]/60">
              <p className="font-medium text-[#8B3A4B] mb-0.5">વરપક્ષ (Groom&apos;s Side)</p>
              <p className="font-normal">{t.hero.groomFather}</p>
              <p className="text-[11px] text-[#2B1F1D]/70 mt-1">{t.hero.groomVillage}</p>
            </div>
            <div className="p-2.5 rounded-xl bg-[#FFF9F5]/85 border border-[#FAC9CC]/60">
              <p className="font-medium text-[#8B3A4B] mb-0.5">કન્યાપક્ષ (Bride&apos;s Side)</p>
              <p className="font-normal">{t.hero.brideFather}</p>
              <p className="text-[11px] text-[#2B1F1D]/70 mt-1">{t.hero.brideVillage}</p>
            </div>
          </div>

          {/* Date & Location Pill */}
          <div className="inline-flex flex-wrap items-center justify-center gap-3 px-5 py-2 rounded-2xl bg-[#8B3A4B] text-[#FFF9F5] shadow-lg text-xs sm:text-sm font-medium mt-2">
            <span className="flex items-center gap-1.5">
              <Calendar className="w-4 h-4 text-[#E6CA85]" />
              {t.hero.weddingDateText}
            </span>
            <span className="hidden sm:inline text-[#E6CA85]">|</span>
            <span className="flex items-center gap-1.5">
              <MapPin className="w-4 h-4 text-[#E6CA85]" />
              Naroda, Ahmedabad
            </span>
          </div>

          {/* Explore Ceremony Schedule */}
          <div className="mt-6 flex justify-center">
            <button
              type="button"
              onClick={() => scrollToSection('celebrations')}
              className="inline-flex items-center gap-2 px-6 py-2.5 rounded-full gold-gradient-bg text-[#2B1F1D] text-xs font-semibold tracking-wider shadow-lg hover:shadow-xl transition-transform hover:scale-105 active:scale-95 cursor-pointer"
            >
              <span>{t.nav.celebration}</span>
              <ChevronDown className="w-4 h-4 text-[#8B3A4B]" />
            </button>
          </div>
        </div>
      </div>
    </section>
  )
}
