import { supabase, isSupabaseConfigured } from '../lib/supabaseClient'

const STORAGE_KEY = 'rp_events'

export const defaultEvents = [
  {
    id: 'evt-1',
    title: 'મંડપ મુહૂર્ત (Mandap Muhurat)',
    title_gu: 'મંડપ મુહૂર્ત',
    title_en: 'Mandap Muhurat',
    description: 'અમારા કુળદેવી શ્રી ઉમિયા માતાજી અને શ્રી નાથજી બાવાની અસીમ કૃપા સાથે મંડપ સ્થાપના.',
    event_date: '2026-12-12',
    start_time: '08:30 AM',
    end_time: '11:00 AM',
    date_display: 'તા. ૧૨-૧૨-૨૦૨૬, શનિવાર',
    date_display_en: 'Saturday, 12th December 2026',
    time_display: 'સવારે ૦૮:૩૦ કલાકે',
    time_display_en: '08:30 AM IST',
    start_iso: '2026-12-12T08:30:00+05:30',
    end_iso: '2026-12-12T11:00:00+05:30',
    venue_name: 'અવસરનું આંગણું (Residence)',
    venue_address: 'ઇ-૧, શિખર એપાર્ટમેન્ટ, જીવીબા સ્કુલ ની બાજુમાં, ઘોડાસર, અમદાવાદ-૩૮૦૦૫૦',
    lat: 22.9865,
    lng: 72.6074,
    map_url: 'https://maps.google.com/?q=22.9865,72.6074',
    directions_url: 'https://maps.google.com/?q=22.9865,72.6074',
    attire: 'Traditional Yellow / Festive Attire',
    image: '/images/palace/custom-event.webp',
    icon_name: 'Sparkles',
    display_order: 1,
    is_active: true
  },
  {
    id: 'evt-2',
    title: 'રાસ - ગરબા (Raas - Garba)',
    title_gu: 'રાસ - ગરબા',
    title_en: 'Raas - Garba',
    description: 'સ્નેહીજનો સંગાથે ઢોલના તાલે પારંપરિક દાંડિયા રાસ અને સંગીતની રમઝટ.',
    event_date: '2026-12-12',
    start_time: '08:00 PM',
    end_time: '11:59 PM',
    date_display: 'તા. ૧૨-૧૨-૨૦૨૬, શનિવાર',
    date_display_en: 'Saturday, 12th December 2026',
    time_display: 'રાત્રે ૦૮:૦૦ કલાકે',
    time_display_en: '08:00 PM IST',
    start_iso: '2026-12-12T20:00:00+05:30',
    end_iso: '2026-12-12T23:59:00+05:30',
    venue_name: 'ઓલ ગુજરાત રીસર્જન્ટ ટ્રસ્ટ (Naroda)',
    venue_address: 'ડી-૫૯, ડાયમંડ પાર્ક, જી.આઈ.ડી.સી., નેશનલ હાઈવે - ૮, નરોડા, અમદાવાદ - ૩૮૨૩૩૦',
    lat: 23.0805,
    lng: 72.6582,
    map_url: 'https://maps.google.com/?q=23.0805,72.6582',
    directions_url: 'https://maps.google.com/?q=23.0805,72.6582',
    attire: 'Chaniya Choli & Kurta Pajama with Dandiya',
    image: '/images/palace/Wedding-Corridor.webp',
    icon_name: 'Music',
    display_order: 2,
    is_active: true
  },
  {
    id: 'evt-3',
    title: 'જાન પ્રસ્થાન (Jaan Prasthan)',
    title_gu: 'જાન પ્રસ્થાન',
    title_en: 'Jaan Prasthan',
    description: 'વરરાજાની ભવ્ય જાનનું ઘોડાસર નિવાસસ્થાનેથી ઢોલ-નગારા અને પુષ્પવૃષ્ટિ સાથે પ્રસ્થાન.',
    event_date: '2026-12-13',
    start_time: '08:30 AM',
    end_time: '10:00 AM',
    date_display: 'તા. ૧૩-૧૨-૨૦૨૬, રવિવાર',
    date_display_en: 'Sunday, 13th December 2026',
    time_display: 'સવારે ૦૮:૩૦ કલાકે',
    time_display_en: '08:30 AM IST',
    start_iso: '2026-12-13T08:30:00+05:30',
    end_iso: '2026-12-13T10:00:00+05:30',
    venue_name: 'અવસરનું આંગણું (Departure from Residence)',
    venue_address: 'ઇ-૧, શિખર એપાર્ટમેન્ટ, જીવીબા સ્કુલ ની બાજુમાં, ઘોડાસર, અમદાવાદ-૩૮૦૦૫૦',
    lat: 22.9865,
    lng: 72.6074,
    map_url: 'https://maps.google.com/?q=22.9865,72.6074',
    directions_url: 'https://maps.google.com/?q=22.9865,72.6074',
    attire: 'Royal Sherwani & Safa (Turban)',
    image: '/images/palace/bg-run.webp',
    icon_name: 'Sun',
    display_order: 3,
    is_active: true
  },
  {
    id: 'evt-4',
    title: 'હસ્ત મેળાપ (Hasta Melap - Wedding Ceremony)',
    title_gu: 'હસ્ત મેળાપ',
    title_en: 'Hasta Melap (Wedding Ceremony)',
    description: 'અગ્નિદેવની સાક્ષીએ સાજન-માજન ના સથવારે વૈદિક મંત્રોચ્ચાર સાથે પવિત્ર લગ્ન સંસ્કાર.',
    event_date: '2026-12-13',
    start_time: '11:00 AM',
    end_time: '01:30 PM',
    date_display: 'તા. ૧૩-૧૨-૨૦૨૬, રવિવાર',
    date_display_en: 'Sunday, 13th December 2026',
    time_display: 'સવારે ૧૧:૦૦ કલાકે',
    time_display_en: '11:00 AM IST',
    start_iso: '2026-12-13T11:00:00+05:30',
    end_iso: '2026-12-13T13:30:00+05:30',
    venue_name: 'ઓલ ગુજરાત રીસર્જન્ટ ટ્રસ્ટ (Naroda)',
    venue_address: 'ડી-૫૯, ડાયમંડ પાર્ક, જી.આઈ.ડી.સી., નેશનલ હાઈવે - ૮, નરોડા, અમદાવાદ - ૩૮૨૩૩૦',
    lat: 23.0805,
    lng: 72.6582,
    map_url: 'https://maps.google.com/?q=23.0805,72.6582',
    directions_url: 'https://maps.google.com/?q=23.0805,72.6582',
    attire: 'Traditional Wedding Pithi & Panetar',
    image: '/images/palace/Ornate-Pastel-Palace-Archway.webp',
    icon_name: 'Heart',
    display_order: 4,
    is_active: true
  },
  {
    id: 'evt-5',
    title: 'ભોજન સમારંભ (Bhojan Samarambh - Grand Feast)',
    title_gu: 'ભોજન સમારંભ',
    title_en: 'Bhojan Samarambh (Grand Feast)',
    description: 'નવદંપતિને આશીર્વાદ સહ પારંપરિક સ્વાદિષ્ટ ભોજન સમારંભ.',
    event_date: '2026-12-13',
    start_time: '12:00 PM',
    end_time: '04:00 PM',
    date_display: 'તા. ૧૩-૧૨-૨૦૨૬, રવિવાર',
    date_display_en: 'Sunday, 13th December 2026',
    time_display: 'બપોરે ૧૨:૦૦ કલાકે',
    time_display_en: '12:00 PM onwards',
    start_iso: '2026-12-13T12:00:00+05:30',
    end_iso: '2026-12-13T16:00:00+05:30',
    venue_name: 'ઓલ ગુજરાત રીસર્જન્ટ ટ્રસ્ટ (Naroda)',
    venue_address: 'ડી-૫૯, ડાયમંડ પાર્ક, જી.આઈ.ડી.સી., નેશનલ હાઈવે - ૮, નરોડા, અમદાવાદ - ૩૮૨૩૩૦',
    lat: 23.0805,
    lng: 72.6582,
    map_url: 'https://maps.google.com/?q=23.0805,72.6582',
    directions_url: 'https://maps.google.com/?q=23.0805,72.6582',
    attire: 'Festive Royal Ensemble',
    image: '/images/palace/Romantic-Palace-Terrace-by-the-Lake.webp',
    icon_name: 'Utensils',
    display_order: 5,
    is_active: true
  }
]

function convertTo24Hr(timeStr) {
  if (!timeStr) return '12:00'
  const match = String(timeStr).match(/(\d+):(\d+)\s*(AM|PM)?/i)
  if (!match) return '12:00'
  let hours = parseInt(match[1], 10)
  const minutes = match[2]
  const period = match[3]?.toUpperCase()
  if (period === 'PM' && hours < 12) hours += 12
  if (period === 'AM' && hours === 12) hours = 0
  return `${String(hours).padStart(2, '0')}:${minutes}`
}

/**
 * Normalizes events from Supabase or localStorage so FunctionsSlider and Admin work identically
 */
function normalizeEvent(evt, index = 0) {
  const titleGu = evt.title_gu || evt.title || 'માંગલિક પ્રસંગ'
  const titleEn = evt.title_en || evt.title || 'Ceremony'
  const startIso = evt.start_iso || (evt.event_date ? `${evt.event_date}T${convertTo24Hr(evt.start_time)}:00+05:30` : '2026-12-13T11:00:00+05:30')
  const endIso = evt.end_iso || (evt.event_date && evt.end_time ? `${evt.event_date}T${convertTo24Hr(evt.end_time)}:00+05:30` : startIso)

  return {
    ...evt,
    title: evt.title || `${titleGu} (${titleEn})`,
    title_gu: titleGu,
    title_en: titleEn,
    date_display: evt.date_display || evt.event_date || '૧૩-૧૨-૨૦૨૬',
    date_display_en: evt.date_display_en || evt.event_date || '13th December 2026',
    time_display: evt.time_display || evt.start_time || '11:00 AM',
    time_display_en: evt.time_display_en || evt.start_time || '11:00 AM IST',
    start_iso: startIso,
    end_iso: endIso,
    map_url: evt.map_url || evt.directions_url || 'https://maps.google.com/?q=23.0805,72.6582',
    directions_url: evt.directions_url || evt.map_url || 'https://maps.google.com/?q=23.0805,72.6582',
    image: evt.image || '/images/palace/custom-event.webp',
    attire: evt.attire || 'Festive Royal Attire',
    display_order: evt.display_order ?? evt.sort_order ?? index + 1,
    is_active: evt.is_active ?? true
  }
}

function getLocalDemoEvents() {
  try {
    const raw = localStorage.getItem(STORAGE_KEY)
    if (raw) {
      const parsed = JSON.parse(raw)
      if (Array.isArray(parsed) && parsed.length > 0) {
        return parsed.map((e, i) => normalizeEvent(e, i))
      }
    }
  } catch (err) {
    console.warn('Failed to read local events:', err)
  }
  return defaultEvents
}

function saveLocalDemoEvents(events) {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(events))
  } catch (err) {
    console.warn('Failed to save local events:', err)
  }
}

export async function getEvents(activeOnly = true) {
  if (!isSupabaseConfigured || !supabase) {
    const all = getLocalDemoEvents()
    const filtered = activeOnly ? all.filter((e) => e.is_active !== false) : all
    return {
      data: filtered.sort((a, b) => (a.display_order || 0) - (b.display_order || 0)),
      isDemo: true,
      error: null
    }
  }

  try {
    let query = supabase.from('groom_wedding_events').select('*').order('display_order', { ascending: true })
    if (activeOnly) {
      query = query.eq('is_active', true)
    }
    const { data, error } = await query
    if (error || !data || data.length === 0) {
      const all = getLocalDemoEvents()
      const filtered = activeOnly ? all.filter((e) => e.is_active !== false) : all
      return { data: filtered, isDemo: Boolean(error), error: error?.message || null }
    }
    return { data: data.map((e, i) => normalizeEvent(e, i)), isDemo: false, error: null }
  } catch (err) {
    return { data: getLocalDemoEvents(), isDemo: true, error: err.message }
  }
}

export async function createEvent(eventData) {
  const normalized = normalizeEvent(eventData)
  if (!isSupabaseConfigured || !supabase) {
    const current = getLocalDemoEvents()
    const newEvent = {
      ...normalized,
      id: `evt-${Date.now()}`,
      created_at: new Date().toISOString(),
      updated_at: new Date().toISOString()
    }
    current.push(newEvent)
    saveLocalDemoEvents(current)
    return { data: newEvent, isDemo: true, error: null }
  }

  try {
    const dbPayload = {
      title: normalized.title,
      description: normalized.description || '',
      event_date: normalized.event_date,
      start_time: normalized.start_time,
      end_time: normalized.end_time || null,
      venue_name: normalized.venue_name || '',
      venue_address: normalized.venue_address || '',
      directions_url: normalized.directions_url || '',
      icon_name: normalized.icon_name || 'Heart',
      display_order: normalized.display_order || 1,
      is_active: normalized.is_active ?? true
    }
    const { data, error } = await supabase.from('groom_wedding_events').insert([dbPayload]).select().single()
    if (error) return { data: null, error: error.message }
    return { data: normalizeEvent(data), error: null }
  } catch (err) {
    return { data: null, error: err.message }
  }
}

export async function updateEvent(id, fields) {
  if (!isSupabaseConfigured || !supabase) {
    const current = getLocalDemoEvents()
    const index = current.findIndex((e) => e.id === id)
    if (index !== -1) {
      current[index] = normalizeEvent({ ...current[index], ...fields, updated_at: new Date().toISOString() }, index)
      saveLocalDemoEvents(current)
      return { data: current[index], isDemo: true, error: null }
    }
    return { data: null, error: 'Event not found in local storage' }
  }

  try {
    const { data, error } = await supabase
      .from('groom_wedding_events')
      .update({ ...fields, updated_at: new Date().toISOString() })
      .match({ id })
      .select()
      .single()
    if (error) return { data: null, error: error.message }
    return { data: normalizeEvent(data), error: null }
  } catch (err) {
    return { data: null, error: err.message }
  }
}

export async function deleteEvent(id) {
  if (!isSupabaseConfigured || !supabase) {
    const current = getLocalDemoEvents()
    const filtered = current.filter((e) => e.id !== id)
    saveLocalDemoEvents(filtered)
    return { success: true, isDemo: true, error: null }
  }

  try {
    const { error } = await supabase.from('groom_wedding_events').delete().match({ id })
    if (error) return { success: false, error: error.message }
    return { success: true, error: null }
  } catch (err) {
    return { success: false, error: err.message }
  }
}

export const eventService = {
  async getEvents() {
    const res = await getEvents(true)
    return res.data
  },
  async saveEvents(events) {
    saveLocalDemoEvents(events)
    return events
  }
}
