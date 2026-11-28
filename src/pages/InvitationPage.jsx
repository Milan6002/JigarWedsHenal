import React, { useState, useEffect, useRef } from 'react'
import { translations } from '../lib/i18n'
import { assetUrl } from '../lib/assets'
import { useWeddingContent } from '../hooks/useWeddingContent'
import { useEvents } from '../hooks/useEvents'
import { useGallery } from '../hooks/useGallery'

import IncomingCallScreen from '../components/call/IncomingCallScreen'
import HeroPalaceArch from '../components/hero/HeroPalaceArch'
import StorySection from '../components/story/StorySection'
import EnvelopeCalendar from '../components/envelope/EnvelopeCalendar'
import PhotoCarousel3D from '../components/carousel/PhotoCarousel3D'
import FunctionsSlider from '../components/functions/FunctionsSlider'
import VenueSection from '../components/venue/VenueSection'
import FamilyHeritageSection from '../components/family/FamilyHeritageSection'
import FloatingPetals from '../components/common/FloatingPetals'
import MusicPlayer from '../components/common/MusicPlayer'
import { Navbar, Footer } from '../components/layout/Navbar'

export default function InvitationPage() {
  const [lang, setLang] = useState('gu')
  const [hasAnsweredCall, setHasAnsweredCall] = useState(false)
  const [isPlaying, setIsPlaying] = useState(false)

  const audioRef = useRef(null)
  const wasPlayingBeforeHidden = useRef(false)

  const { content, loading: contentLoading } = useWeddingContent()
  const { events } = useEvents(true)
  const { photos } = useGallery(true)

  const t = translations[lang]
  const enableMusic = content?.enable_music ?? true
  const resolvedAudioSrc = assetUrl(content?.music_url || '/audio/wedding-melody.mp3')

  useEffect(() => {
    const couple1 = content?.couple_name_1 || 'Jigar'
    const couple2 = content?.couple_name_2 || 'Henal'
    document.title = lang === 'gu'
      ? `ચિ. જીગર અને ચિ. હેનલ — શાહી લગ્ન આમંત્રણ | ૧૩-૧૨-૨૦૨૬`
      : `${couple1} & ${couple2} — Royal Palace Wedding Invitation | 13 Dec 2026`
  }, [content, lang])

  // Background / Foreground Audio Management
  useEffect(() => {
    const handleVisibilityChange = () => {
      if (!audioRef.current) return
      if (document.hidden) {
        if (!audioRef.current.paused) {
          wasPlayingBeforeHidden.current = true
          audioRef.current.pause()
          setIsPlaying(false)
        }
      } else if (wasPlayingBeforeHidden.current) {
        wasPlayingBeforeHidden.current = false
        audioRef.current
          .play()
          .then(() => setIsPlaying(true))
          .catch(() => {})
      }
    }

    const handlePageHide = () => {
      if (audioRef.current && !audioRef.current.paused) {
        wasPlayingBeforeHidden.current = true
        audioRef.current.pause()
        setIsPlaying(false)
      }
    }

    document.addEventListener('visibilitychange', handleVisibilityChange)
    window.addEventListener('pagehide', handlePageHide)
    return () => {
      document.removeEventListener('visibilitychange', handleVisibilityChange)
      window.removeEventListener('pagehide', handlePageHide)
    }
  }, [])

  // Unlock audio on touchstart/mousedown so swipe-to-answer works on strict mobile Safari
  const handlePrimeAudio = () => {
    if (!enableMusic || !audioRef.current) return
    const audio = audioRef.current
    if (audio.paused) {
      audio.muted = true
      audio.volume = 0.65
      audio.play().catch(() => {})
    }
  }

  const handleCancelPrimeAudio = () => {
    if (!audioRef.current) return
    const audio = audioRef.current
    if (audio.muted) {
      audio.pause()
      audio.currentTime = 0
      audio.muted = false
      setIsPlaying(false)
    }
  }

  // Called synchronously inside acceptCall() user gesture
  const handleStartAudio = () => {
    if (!enableMusic || !audioRef.current) return
    const audio = audioRef.current
    audio.muted = false
    audio.volume = 0.65
    if (audio.paused || audio.currentTime > 5) {
      audio.currentTime = 0
    }
    audio
      .play()
      .then(() => setIsPlaying(true))
      .catch((err) => {
        console.warn('Audio play prevented:', err)
      })
  }

  const handleTogglePlay = () => {
    if (!audioRef.current) return
    const audio = audioRef.current
    if (isPlaying) {
      wasPlayingBeforeHidden.current = false
      audio.pause()
      setIsPlaying(false)
    } else {
      audio.muted = false
      audio.volume = 0.65
      audio
        .play()
        .then(() => setIsPlaying(true))
        .catch((err) => console.warn('Play error:', err))
    }
  }

  const handleAnswerCall = () => {
    setHasAnsweredCall(true)
  }

  const handleReplayCall = () => {
    setHasAnsweredCall(false)
    if (audioRef.current && enableMusic) {
      audioRef.current.currentTime = 0
      audioRef.current.muted = false
      audioRef.current.volume = 0.65
      audioRef.current
        .play()
        .then(() => setIsPlaying(true))
        .catch(() => {})
    }
    window.scrollTo({ top: 0, behavior: 'smooth' })
  }

  if (!contentLoading && content && content.is_published === false) {
    return (
      <main className="min-h-screen flex flex-col items-center justify-center p-6 text-center bg-[#FFF9F5] text-[#2B1F1D]">
        <h1 className="font-serif-grand text-4xl font-bold text-[#8B3A4B] mb-3">
          {content?.couple_name_1 || 'Jigar'} &amp; {content?.couple_name_2 || 'Henal'}
        </h1>
        <p className="max-w-md text-sm text-[#2B1F1D]/75">
          This wedding invitation is currently being prepared by the family. Please check back soon!
        </p>
      </main>
    )
  }

  return (
    <div className="relative w-full min-h-screen bg-[#FFF9F5] text-[#2B1F1D]">
      {/* Persistent Audio Element mounted early for instant gesture-unlocked playback */}
      {enableMusic && resolvedAudioSrc && (
        <audio
          ref={audioRef}
          src={resolvedAudioSrc}
          loop
          preload="auto"
          onPlay={() => setIsPlaying(true)}
          onPause={() => setIsPlaying(false)}
        />
      )}

      {/* 1. Smartphone "Incoming Wedding Call" Entry Screen */}
      {!hasAnsweredCall && (
        <IncomingCallScreen
          onAnswer={handleAnswerCall}
          onStartAudio={handleStartAudio}
          onPrimeAudio={handlePrimeAudio}
          onCancelPrimeAudio={handleCancelPrimeAudio}
          t={t}
          content={content}
        />
      )}

      {/* Ambient Rose Petals & Gold Sparkles */}
      {hasAnsweredCall && <FloatingPetals />}

      {/* Floating Navigation Pill (Admin button hidden) */}
      <Navbar
        lang={lang}
        setLang={setLang}
        t={t}
        content={content}
        onReplayCall={handleReplayCall}
      />

      {/* Persistent Audio Visualizer Pill */}
      <MusicPlayer
        isPlaying={isPlaying}
        onTogglePlay={handleTogglePlay}
        enableMusic={enableMusic}
      />

      {/* Main Content Sections */}
      <main className="w-full overflow-x-hidden">
        {/* 2. Grand Royal Palace Archway Hero */}
        <HeroPalaceArch t={t} lang={lang} content={content} />

        {/* 3. Vivah Sanskar Invitation Story */}
        <StorySection t={t} content={content} />

        {/* 4. Shubh Lagna Tarikh & Wax Envelope Calendar + Countdown */}
        <EnvelopeCalendar t={t} lang={lang} weddingAt={content?.wedding_at} />

        {/* 5. Responsive 3D Photo Memories Carousel */}
        <PhotoCarousel3D photos={photos} t={t} />

        {/* 6. Royal Jharokha Wedding Functions Showcase */}
        <FunctionsSlider events={events} t={t} lang={lang} />

        {/* 7. Wedding Venues & Interactive Map */}
        <VenueSection t={t} />

        {/* 8. Sacred Family Heritage, Mosaal, Tahuko & Business Firms */}
        <FamilyHeritageSection t={t} lang={lang} />
      </main>

      {/* Romantic Outro Footer (Admin link hidden) */}
      <Footer t={t} content={content} onReplayCall={handleReplayCall} />
    </div>
  )
}
