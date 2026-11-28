import React from 'react'
import { Volume2, VolumeX, Music } from 'lucide-react'

export default function MusicPlayer({
  isPlaying = false,
  onTogglePlay,
  enableMusic = true
}) {
  if (!enableMusic) return null

  return (
    <div className="fixed bottom-5 right-5 z-40 flex items-center gap-2">
      <button
        type="button"
        onClick={onTogglePlay}
        aria-label={isPlaying ? 'Pause Wedding Music' : 'Play Wedding Music'}
        className="group relative flex items-center gap-2.5 px-3.5 py-2 rounded-full royal-glass-fixed border border-[#E6CA85]/70 shadow-xl hover:shadow-2xl transition-transform duration-200 hover:scale-105 active:scale-95"
      >
        <div className="flex items-end gap-1 h-5 w-5 justify-center">
          {isPlaying ? (
            <>
              <span className="w-1 bg-[#8B3A4B] rounded-full equalizer-bar-1" />
              <span className="w-1 bg-[#C9A55D] rounded-full equalizer-bar-2" />
              <span className="w-1 bg-[#8B3A4B] rounded-full equalizer-bar-3" />
              <span className="w-1 bg-[#C9A55D] rounded-full equalizer-bar-4" />
            </>
          ) : (
            <Music className="w-4 h-4 text-[#8B3A4B]" />
          )}
        </div>

        <span className="text-xs font-semibold tracking-wider text-[#8B3A4B] hidden sm:inline">
          {isPlaying ? 'Shehnai Melody' : 'Play Music'}
        </span>

        <div className="w-7 h-7 rounded-full bg-[#8B3A4B] text-[#FFF9F5] flex items-center justify-center">
          {isPlaying ? <Volume2 className="w-3.5 h-3.5" /> : <VolumeX className="w-3.5 h-3.5" />}
        </div>
      </button>
    </div>
  )
}
