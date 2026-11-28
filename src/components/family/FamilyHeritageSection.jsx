import React from 'react'
import { Heart, Building2, Users, Baby, Phone, MapPin } from 'lucide-react'
import ScrollReveal from '../common/ScrollReveal'
import { assetUrl } from '../../lib/assets'

export default function FamilyHeritageSection({ t }) {
  return (
    <section id="family" className="relative w-full py-16 px-4 flex flex-col items-center">
      <img
        src={assetUrl('/images/palace/Watercolor_Pink_Floral_Garland_Divider-removebg-preview.png')}
        alt=""
        loading="lazy"
        decoding="async"
        className="w-full max-w-xl h-auto mb-6 pointer-events-none select-none"
      />

      <ScrollReveal animation="fade-down" className="text-center max-w-2xl mb-12">
        <p className="font-script text-3xl sm:text-4xl text-[#C9A55D] mb-1">
          {t.invocations.nathji}
        </p>
        <h2 className="font-serif-grand text-3xl sm:text-5xl font-bold text-[#8B3A4B]">
          {t.family.title}
        </h2>
        <p className="font-gujarati-serif text-xs sm:text-sm text-[#8B3A4B] font-semibold mt-2 tracking-wide">
          {t.invocations.shloka}
        </p>
      </ScrollReveal>

      {/* Traditional Parchment Grid */}
      <div className="w-full max-w-5xl grid grid-cols-1 md:grid-cols-2 gap-6 items-stretch">
        {/* 1. સ્નેહાધીન (Snehdhin - Elders) */}
        <ScrollReveal animation="fade-up" delay={50} className="h-full">
          <div className="h-full royal-glass rounded-3xl p-6 sm:p-8 border-2 border-[#E6CA85] shadow-xl flex flex-col justify-between">
            <div>
              <div className="flex items-center gap-2 mb-4 pb-2 border-b border-[#E6CA85]/40">
                <span className="w-2.5 h-2.5 rounded-full bg-[#8B3A4B]" />
                <h3 className="font-serif-grand text-2xl font-bold text-[#8B3A4B]">
                  {t.family.snehdhin}
                </h3>
              </div>

              <ul className="space-y-2 text-sm sm:text-base text-[#2B1F1D] leading-relaxed">
                <li className="font-medium text-[#8B3A4B]/90">
                  • સ્વ. અંબાવીભાઈ ગોકળભાઈ માકડિયા
                </li>
                <li className="font-medium text-[#8B3A4B]/90">
                  • સ્વ. જશોદાબેન અંબાવીભાઈ માકડિયા
                </li>
                <li>• શ્રી શાંતિલાલ અંબાવીભાઈ માકડિયા</li>
                <li className="pl-4 text-xs sm:text-sm text-[#2B1F1D]/80">
                  અ.સૌ. કંચનબેન શાંતિલાલ માકડિયા
                </li>
                <li>• શ્રી જગદીશભાઈ અંબાવીભાઈ માકડિયા</li>
                <li className="pl-4 text-xs sm:text-sm text-[#2B1F1D]/80">
                  અ.સૌ. પ્રફુલ્લાબેન જગદીશભાઈ માકડિયા
                </li>
              </ul>
            </div>

            <div className="mt-6 pt-3 border-t border-[#FAC9CC]/60 flex items-center justify-between text-xs text-[#C9A55D] font-semibold">
              <span>માકડિયા પરિવાર</span>
              <span>Blessings of Elders</span>
            </div>
          </div>
        </ScrollReveal>

        {/* 2. મોસાળ પક્ષ (Mosaal Paksh - Maternal Side) */}
        <ScrollReveal animation="fade-up" delay={110} className="h-full">
          <div className="h-full royal-glass rounded-3xl p-6 sm:p-8 border-2 border-[#E6CA85] shadow-xl flex flex-col justify-between">
            <div>
              <div className="flex items-center gap-2 mb-4 pb-2 border-b border-[#E6CA85]/40">
                <Users className="w-5 h-5 text-[#8B3A4B]" />
                <h3 className="font-serif-grand text-2xl font-bold text-[#8B3A4B]">
                  {t.family.mosaalPaksh}
                </h3>
              </div>

              <ul className="space-y-2 text-sm sm:text-base text-[#2B1F1D] leading-relaxed">
                <li>• શ્રી ભરતભાઈ વિઠ્ઠલભાઈ કનેરીયા</li>
                <li className="pl-4 text-xs sm:text-sm text-[#2B1F1D]/80">
                  અ.સૌ. હંસાબેન ભરતભાઈ કનેરીયા
                </li>
                <li>• શ્રી મહેશભાઈ વિઠ્ઠલભાઈ કનેરીયા</li>
                <li className="pl-4 text-xs sm:text-sm text-[#2B1F1D]/80">
                  અ.સૌ. પ્રજ્ઞાબેન મહેશભાઈ કનેરીયા
                </li>
              </ul>
            </div>

            <div className="mt-6 pt-3 border-t border-[#FAC9CC]/60 flex items-center justify-between text-xs text-[#C9A55D] font-semibold">
              <span>કનેરીયા પરિવાર</span>
              <span>Maternal Family</span>
            </div>
          </div>
        </ScrollReveal>

        {/* 3. દર્શનાભિલાષી (Darshanabhilashi) */}
        <ScrollReveal animation="fade-up" delay={170} className="h-full">
          <div className="h-full royal-glass rounded-3xl p-6 sm:p-8 border-2 border-[#E6CA85] shadow-xl flex flex-col justify-between">
            <div>
              <div className="flex items-center gap-2 mb-4 pb-2 border-b border-[#E6CA85]/40">
                <Heart className="w-5 h-5 text-[#8B3A4B]" />
                <h3 className="font-serif-grand text-2xl font-bold text-[#8B3A4B]">
                  {t.family.darshanabhilashi}
                </h3>
              </div>

              <ul className="space-y-1.5 text-sm sm:text-base text-[#2B1F1D] leading-relaxed">
                <li>• શ્રી હાર્દિકકુમાર વ્રજલાલ ભાલોડીયા</li>
                <li className="pl-4 text-xs sm:text-sm text-[#2B1F1D]/80">
                  અ.સૌ. રવિનાબેન હાર્દિકકુમાર ભાલોડીયા
                </li>
                <li>• શ્રી સાગરકુમાર રમેશભાઈ વજીફીયા</li>
                <li className="pl-4 text-xs sm:text-sm text-[#2B1F1D]/80">
                  અ.સૌ. માધુરીબેન સાગરકુમાર વજીફીયા
                </li>
                <li>• શ્રી હાર્દિકભાઈ શાંતિલાલ માકડિયા</li>
                <li>• શ્રી સંકેતભાઈ જગદીશભાઈ માકડિયા</li>
                <li>• શ્રી ક્રિશભાઈ જગદીશભાઈ માકડિયા</li>
              </ul>
            </div>

            <div className="mt-6 pt-3 border-t border-[#FAC9CC]/60 flex items-center justify-between text-xs text-[#C9A55D] font-semibold">
              <span>શુભેચ્છકો</span>
              <span>Well-Wishers</span>
            </div>
          </div>
        </ScrollReveal>

        {/* 4. વ્યવસાયિક પ્રતિષ્ઠાન (Business Enterprises) */}
        <ScrollReveal animation="fade-up" delay={230} className="h-full">
          <div className="h-full royal-glass rounded-3xl p-6 sm:p-8 border-2 border-[#E6CA85] shadow-xl flex flex-col justify-between">
            <div>
              <div className="flex items-center gap-2 mb-4 pb-2 border-b border-[#E6CA85]/40">
                <Building2 className="w-5 h-5 text-[#8B3A4B]" />
                <h3 className="font-serif-grand text-2xl font-bold text-[#8B3A4B]">
                  {t.family.businesses}
                </h3>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 text-xs sm:text-sm font-medium text-[#2B1F1D]">
                <div className="p-2.5 rounded-xl bg-[#FFF9F5]/85 border border-[#FAC9CC]/70">
                  મહાદેવ ટાયર રીટ્રેડર્સ
                </div>
                <div className="p-2.5 rounded-xl bg-[#FFF9F5]/85 border border-[#FAC9CC]/70">
                  ન્યુ મહાદેવ ટાયર સોલ્સ
                </div>
                <div className="p-2.5 rounded-xl bg-[#FFF9F5]/85 border border-[#FAC9CC]/70">
                  ક્રિએટીવ એલાઈનમેન્ટ
                </div>
                <div className="p-2.5 rounded-xl bg-[#FFF9F5]/85 border border-[#FAC9CC]/70">
                  જય ઉમિયા પોલી પ્લાસ્ટ
                </div>
              </div>
            </div>

            <div className="mt-6 pt-3 border-t border-[#FAC9CC]/60 flex items-center justify-between text-xs text-[#C9A55D] font-semibold">
              <span>ઔદ્યોગિક પ્રતિષ્ઠાન</span>
              <span>Family Firms</span>
            </div>
          </div>
        </ScrollReveal>
      </div>

      {/* 5. Kids' Tahuko Banner (Advit & Jensi) */}
      <ScrollReveal id="tahuko" animation="zoom-in" delay={100} className="w-full max-w-3xl mt-8">
        <div className="w-full royal-glass rounded-3xl p-6 sm:p-8 border-2 border-[#E6CA85] shadow-xl text-center relative overflow-hidden">
          <div className="inline-flex items-center gap-1.5 px-4 py-1 rounded-full bg-[#8B3A4B]/10 border border-[#8B3A4B]/30 text-[#8B3A4B] text-xs font-bold uppercase tracking-wider mb-3">
            <Baby className="w-4 h-4 text-[#C9A55D]" />
            <span>{t.family.tahukoTitle}</span>
          </div>

          <p className="font-gujarati-serif text-sm sm:text-base text-[#2B1F1D] leading-relaxed whitespace-pre-line font-medium">
            {t.family.tahukoText}
          </p>

          <p className="font-script text-2xl sm:text-3xl text-[#8B3A4B] font-bold mt-3">
            {t.family.tahukoBy}
          </p>
        </div>
      </ScrollReveal>

      {/* 6. Nimantrak (Host & Contact Card) */}
      <ScrollReveal animation="fade-up" delay={120} className="w-full max-w-3xl mt-6">
        <div className="w-full burgundy-gradient-bg text-white rounded-3xl p-6 sm:p-8 shadow-2xl flex flex-col sm:flex-row items-center justify-between gap-6 border-2 border-[#E6CA85]">
          <div className="text-center sm:text-left">
            <span className="text-xs uppercase tracking-widest text-[#E6CA85] font-semibold">
              ॥ {t.family.nimantrak} ॥
            </span>
            <h3 className="font-serif-grand text-2xl sm:text-3xl font-bold my-1 text-white">
              {t.family.nimantrakName}
            </h3>
            <p className="text-xs text-white/85 max-w-md flex items-center gap-1.5 justify-center sm:justify-start">
              <MapPin className="w-3.5 h-3.5 text-[#E6CA85] shrink-0" />
              {t.family.nimantrakAddress}
            </p>
          </div>

          <a
            href={`tel:${t.family.nimantrakPhone.replace(/\s+/g, '')}`}
            className="px-6 py-3 rounded-full gold-gradient-bg text-[#2B1F1D] font-bold text-xs sm:text-sm tracking-wider flex items-center gap-2 shadow-lg hover:shadow-2xl transition-transform hover:scale-105 active:scale-95 shrink-0"
          >
            <Phone className="w-4 h-4 text-[#8B3A4B]" />
            <span>{t.family.nimantrakPhone}</span>
          </a>
        </div>
      </ScrollReveal>
    </section>
  )
}
