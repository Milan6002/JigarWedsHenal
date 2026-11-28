import { supabase, isSupabaseConfigured } from '../lib/supabaseClient'

const STORAGE_KEY = 'rp_rsvps'

function getLocalDemoRsvps() {
  try {
    const raw = localStorage.getItem(STORAGE_KEY)
    if (raw) return JSON.parse(raw)
  } catch (err) {
    console.warn('Failed to read local RSVPs:', err)
  }
  return []
}

function saveLocalDemoRsvps(rsvps) {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(rsvps))
  } catch (err) {
    console.warn('Failed to save local RSVPs:', err)
  }
}

export async function submitRsvp(rsvpData) {
  const attendance = rsvpData.attendance || 'joyfully-accept'
  const normalizedGuestCount = attendance === 'regretfully-decline'
    ? 0
    : Math.max(1, parseInt(rsvpData.guest_count, 10) || 1)

  const phoneValue = (rsvpData.phone || rsvpData.mobile || '').trim() || null
  const emailValue = (rsvpData.email || '').trim() || null
  const eventsAttending = Array.isArray(rsvpData.events_attending) ? rsvpData.events_attending : []

  // Local item retains full details including selected events
  const localItem = {
    id: `rsvp-${Date.now()}`,
    guest_name: (rsvpData.guest_name || '').trim(),
    email: emailValue,
    phone: phoneValue,
    mobile: phoneValue,
    attendance,
    guest_count: normalizedGuestCount,
    events_attending: eventsAttending,
    message: (rsvpData.message || '').trim() || null,
    created_at: new Date().toISOString()
  }

  if (!isSupabaseConfigured || !supabase) {
    const current = getLocalDemoRsvps()
    current.unshift(localItem)
    saveLocalDemoRsvps(current)
    return { success: true, data: localItem, item: localItem, isDemo: true, error: null }
  }

  try {
    // Store selected ceremonies inside message note cleanly if Supabase table has core columns
    const ceremonySummary = eventsAttending.length > 0
      ? `[Events: ${eventsAttending.map((e) => String(e).split(' (')[0]).join(', ')}]`
      : ''
    const combinedMessage = [ceremonySummary, localItem.message].filter(Boolean).join(' ') || null

    const dbPayload = {
      guest_name: localItem.guest_name,
      email: emailValue,
      phone: phoneValue,
      attendance,
      guest_count: normalizedGuestCount,
      message: combinedMessage
    }

    const { data, error } = await supabase
      .from('groom_rsvps')
      .insert([dbPayload])
      .select('id, guest_name')
      .single()

    if (error) {
      console.error('Supabase RSVP insert error:', error.message)
      return { success: false, data: null, error: 'Could not record RSVP. Please try again shortly.' }
    }

    return { success: true, data, item: { ...localItem, id: data?.id || localItem.id }, isDemo: false, error: null }
  } catch (err) {
    return { success: false, data: null, error: 'Network error submitting RSVP. Please try again.' }
  }
}

export async function getRsvps() {
  if (!isSupabaseConfigured || !supabase) {
    return { data: getLocalDemoRsvps(), isDemo: true, error: null }
  }

  try {
    const { data, error } = await supabase
      .from('groom_rsvps')
      .select('*')
      .order('created_at', { ascending: false })

    if (error) {
      return { data: getLocalDemoRsvps(), isDemo: true, error: error.message }
    }

    return { data: data || [], isDemo: false, error: null }
  } catch (err) {
    return { data: getLocalDemoRsvps(), isDemo: true, error: err.message }
  }
}

export function exportRsvpsToCsv(rsvps) {
  if (!rsvps || !rsvps.length) return

  const headers = ['Guest Name', 'Attendance', 'Guest Count', 'Email', 'Mobile / Phone', 'Events Attending', 'Message', 'Submitted At']
  const rows = rsvps.map((r) => [
    `"${(r.guest_name || '').replace(/"/g, '""')}"`,
    r.attendance === 'regretfully-decline' || r.attendance === 'declined' ? 'Declined' : 'Accepted',
    r.guest_count ?? 1,
    `"${(r.email || '').replace(/"/g, '""')}"`,
    `"${(r.phone || r.mobile || '').replace(/"/g, '""')}"`,
    `"${(r.events_attending || []).join(', ').replace(/"/g, '""')}"`,
    `"${(r.message || '').replace(/"/g, '""')}"`,
    `"${new Date(r.created_at).toLocaleString()}"`
  ])

  const csvContent = [headers.join(','), ...rows.map((row) => row.join(','))].join('\n')
  const blob = new Blob([csvContent], { type: 'text/csv;charset=utf-8;' })
  const url = URL.createObjectURL(blob)
  const link = document.createElement('a')
  link.href = url
  link.setAttribute('download', `Wedding_RSVPs_Jigar_Henal_${new Date().toISOString().slice(0, 10)}.csv`)
  document.body.appendChild(link)
  link.click()
  document.body.removeChild(link)
  URL.revokeObjectURL(url)
}

export const rsvpService = {
  submitRsvp,
  async getRsvps() {
    const res = await getRsvps()
    return res.data
  },
  exportToCsv: exportRsvpsToCsv
}
