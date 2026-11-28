/**
 * Calendar utilities: .ics file download and Google Calendar web link generator
 */

export function createGoogleCalendarUrl(event) {
  const startIso = formatIsoForCalendar(event.startIso || '2026-12-13T11:00:00+05:30')
  const endIso = formatIsoForCalendar(event.endIso || '2026-12-13T14:00:00+05:30')
  
  const title = encodeURIComponent(event.title || 'Jigar & Henal Wedding')
  const details = encodeURIComponent(
    `${event.description || 'Wedding Ceremony of Jigar (CA) & Henal (CA)'}\n\nVenue: ${event.venueAddress || 'All Gujarat Resurgent Trust, Naroda, Ahmedabad'}`
  )
  const location = encodeURIComponent(event.venueAddress || 'Naroda, Ahmedabad, Gujarat')

  return `https://calendar.google.com/calendar/render?action=TEMPLATE&text=${title}&dates=${startIso}/${endIso}&details=${details}&location=${location}`
}

export function downloadIcsFile(event) {
  const startIso = formatIsoForCalendar(event.startIso || '2026-12-13T11:00:00+05:30')
  const endIso = formatIsoForCalendar(event.endIso || '2026-12-13T14:00:00+05:30')

  const icsData = [
    'BEGIN:VCALENDAR',
    'VERSION:2.0',
    'PRODID:-//Royal Palace Wedding//Jigar and Henal//EN',
    'CALSCALE:GREGORIAN',
    'METHOD:PUBLISH',
    'BEGIN:VEVENT',
    `UID:wedding-event-${Date.now()}@royalpalace.invitation`,
    `DTSTAMP:${formatIsoForCalendar(new Date().toISOString())}`,
    `DTSTART:${startIso}`,
    `DTEND:${endIso}`,
    `SUMMARY:${escapeIcs(event.title || 'Jigar & Henal Wedding')}`,
    `DESCRIPTION:${escapeIcs(event.description || 'Auspicious Wedding Ceremony of Jigar (CA) & Henal (CA)')}`,
    `LOCATION:${escapeIcs(event.venueAddress || 'All Gujarat Resurgent Trust, D-59, Diamond Park, GIDC, Naroda, Ahmedabad')}`,
    'STATUS:CONFIRMED',
    'BEGIN:VALARM',
    'TRIGGER:-P1D',
    'ACTION:DISPLAY',
    'DESCRIPTION:Reminder: Jigar & Henal Wedding Tomorrow',
    'END:VALARM',
    'END:VEVENT',
    'END:VCALENDAR'
  ].join('\r\n')

  const blob = new Blob([icsData], { type: 'text/calendar;charset=utf-8' })
  const url = URL.createObjectURL(blob)
  const link = document.createElement('a')
  link.href = url
  link.setAttribute('download', `${(event.title || 'Wedding_Event').replace(/\s+/g, '_')}.ics`)
  document.body.appendChild(link)
  link.click()
  document.body.removeChild(link)
  URL.revokeObjectURL(url)
}

function formatIsoForCalendar(isoString) {
  const date = new Date(isoString)
  return date.toISOString().replace(/[-:]/g, '').split('.')[0] + 'Z'
}

function escapeIcs(str) {
  return str.replace(/[\\;,]/g, (match) => '\\' + match).replace(/\n/g, '\\n')
}
