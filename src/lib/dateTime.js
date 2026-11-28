/**
 * Date and Time utilities for Asia/Kolkata timezone
 */

export const DEFAULT_TIMEZONE = 'Asia/Kolkata'
export const WEDDING_DATE_ISO = '2026-12-13T11:00:00+05:30'

/**
 * Calculates remaining days, hours, minutes, and seconds until the wedding
 */
export function getCountdown(targetIso = WEDDING_DATE_ISO) {
  if (!targetIso) {
    return { days: 0, hours: 0, minutes: 0, seconds: 0, isPast: true }
  }

  const target = new Date(targetIso).getTime()
  const now = Date.now()
  const diff = target - now

  if (Number.isNaN(diff) || diff <= 0) {
    return { days: 0, hours: 0, minutes: 0, seconds: 0, isPast: true }
  }

  const seconds = Math.floor((diff / 1000) % 60)
  const minutes = Math.floor((diff / (1000 * 60)) % 60)
  const hours = Math.floor((diff / (1000 * 60 * 60)) % 24)
  const days = Math.floor(diff / (1000 * 60 * 60 * 24))

  return { days, hours, minutes, seconds, isPast: false }
}

export const calculateCountdown = getCountdown

/**
 * Convert standard numerals to Gujarati numerals
 */
export function toGujaratiNumerals(num) {
  const gujaratiDigits = ['૦', '૧', '૨', '૩', '૪', '૫', '૬', '૭', '૮', '૯']
  return String(num).replace(/[0-9]/g, (digit) => gujaratiDigits[digit])
}

/**
 * Formats a date string into readable format: "13 December 2026"
 */
export function formatLongDate(dateString, timeZone = DEFAULT_TIMEZONE) {
  if (!dateString) return ''
  const date = new Date(dateString)
  if (Number.isNaN(date.getTime())) return dateString

  return new Intl.DateTimeFormat('en-IN', {
    day: 'numeric',
    month: 'long',
    year: 'numeric',
    timeZone
  }).format(date)
}

/**
 * Formats a Gregorian date into readable localized strings
 */
export function formatWeddingDate(dateString, lang = 'gu') {
  if (lang === 'gu') {
    return {
      dayOfWeek: 'રવિવાર',
      dateFormatted: '૧૩ ડિસેમ્બર ૨૦૨૬',
      tithi: 'વિક્રમ સંવત ૨૦૮૩ માગશર સુદ - ૪',
      muhuratTime: 'સવારે ૧૧:૦૦ કલાકે'
    }
  }

  return {
    dayOfWeek: 'Sunday',
    dateFormatted: '13th December 2026',
    tithi: 'Vikram Samvat 2083 Magshar Sud - 4',
    muhuratTime: '11:00 AM IST'
  }
}
