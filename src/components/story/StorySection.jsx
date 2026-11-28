import React from 'react'
import ScrollReveal from '../common/ScrollReveal'
import { assetUrl } from '../../lib/assets'

export default function StorySection({ t, content }) {
  return (
    <section id="story" className="relative w-full py-14 px-4 flex flex-col items-center">
      <ScrollReveal animation="fade-down" className="text-center max-w-2xl mb-8">
        <p className="font-gujarati-serif text-sm font-semibold tracking-widest text-[#C9A55D] mb-1">
          {t.story.eyebrow}
        </p>
        <h2 className="font-serif-grand text-3xl sm:text-4xl font-bold text-[#8B3A4B]">
          {content?.story_heading || t.story.heading}
        </h2>
        <p className="font-serif-grand italic text-base text-[#C9A55D] mt-1">
          {t.story.hashtag}
        </p>
      </ScrollReveal>

      <ScrollReveal animation="zoom-in" delay={100} className="w-full max-w-3xl">
        <div className="royal-glass rounded-3xl p-6 sm:p-10 border-2 border-[#E6CA85] shadow-xl text-center relative overflow-hidden">
          <img
            src={assetUrl('/images/palace/Watercolor_Pink_Floral_Garland_Divider-removebg-preview.png')}
            alt=""
            loading="lazy"
            decoding="async"
            className="w-64 sm:w-80 mx-auto h-auto mb-4 opacity-90 select-none pointer-events-none"
          />

          <p className="font-gujarati-serif text-lg sm:text-xl font-bold text-[#8B3A4B] mb-3">
            {t.story.greeting}
          </p>

          <p className="font-gujarati-serif text-sm sm:text-base text-[#2B1F1D]/85 leading-loose max-w-2xl mx-auto">
            {content?.story_text || t.story.copy}
          </p>

          <div className="mt-6 pt-5 border-t border-[#E6CA85]/40">
            <p className="font-gujarati-serif text-sm sm:text-base font-semibold text-[#8B3A4B]">
              {content?.family_line || t.story.muhurat}
            </p>
            <p className="text-xs sm:text-sm font-semibold text-[#C9A55D] mt-1 tracking-wide">
              {t.story.withLove}
            </p>
          </div>
        </div>
      </ScrollReveal>
    </section>
  )
}
