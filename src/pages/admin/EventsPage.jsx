import { useState } from 'react'
import { Plus, Edit2, Trash2, ArrowUp, ArrowDown, X, Calendar, AlertCircle } from 'lucide-react'
import { useEvents } from '../../hooks/useEvents'

export default function EventsPage() {
  const { events, loading, addEvent, editEvent, removeEvent } = useEvents(false)
  const [editingEvent, setEditingEvent] = useState(null)
  const [isModalOpen, setIsModalOpen] = useState(false)
  const [saving, setSaving] = useState(false)
  const [errorMsg, setErrorMsg] = useState(null)

  const defaultForm = {
    title: '',
    description: '',
    event_date: '2026-12-13',
    start_time: '11:00 AM',
    end_time: '',
    venue_name: 'ઓલ ગુજરાત રીસર્જન્ટ ટ્રસ્ટ (Naroda)',
    venue_address: 'ડી-૫૯, ડાયમંડ પાર્ક, જી.આઈ.ડી.સી., નેશનલ હાઈવે - ૮, નરોડા, અમદાવાદ - ૩૮૨૩૩૦',
    directions_url: 'https://maps.google.com/?q=23.0805,72.6582',
    icon_name: 'Heart',
    display_order: events.length + 1,
    is_active: true
  }

  const [formData, setFormData] = useState(defaultForm)

  const openNewModal = () => {
    setErrorMsg(null)
    setEditingEvent(null)
    setFormData({ ...defaultForm, display_order: events.length + 1 })
    setIsModalOpen(true)
  }

  const openEditModal = (event) => {
    setErrorMsg(null)
    setEditingEvent(event)
    setFormData({
      title: event.title || '',
      description: event.description || '',
      event_date: event.event_date || '2026-12-13',
      start_time: event.start_time || '',
      end_time: event.end_time || '',
      venue_name: event.venue_name || '',
      venue_address: event.venue_address || '',
      directions_url: event.directions_url || event.map_url || '',
      icon_name: event.icon_name || 'Heart',
      display_order: event.display_order ?? 1,
      is_active: event.is_active ?? true
    })
    setIsModalOpen(true)
  }

  const closeModal = () => {
    setIsModalOpen(false)
    setEditingEvent(null)
    setErrorMsg(null)
  }

  const handleSubmit = async (e) => {
    e.preventDefault()
    setSaving(true)
    setErrorMsg(null)

    const payload = {
      title: formData.title.trim(),
      description: (formData.description || '').trim(),
      event_date: formData.event_date,
      start_time: formData.start_time.trim(),
      end_time: formData.end_time && formData.end_time.trim() ? formData.end_time.trim() : null,
      venue_name: (formData.venue_name || '').trim(),
      venue_address: (formData.venue_address || '').trim(),
      directions_url: (formData.directions_url || '').trim(),
      icon_name: formData.icon_name || 'Heart',
      display_order: Number(formData.display_order) || 1,
      is_active: Boolean(formData.is_active)
    }

    const res = editingEvent
      ? await editEvent(editingEvent.id, payload)
      : await addEvent(payload)

    setSaving(false)

    if (res?.error) {
      setErrorMsg(res.error)
      return
    }

    closeModal()
  }

  const handleDelete = async (id, title) => {
    if (window.confirm(`Are you sure you want to delete "${title}"?`)) {
      await removeEvent(id)
    }
  }

  const handleToggleActive = async (event) => {
    await editEvent(event.id, { is_active: !event.is_active })
  }

  const handleMoveOrder = async (index, direction) => {
    const targetIdx = direction === 'up' ? index - 1 : index + 1
    if (targetIdx < 0 || targetIdx >= events.length) return

    const currentEvent = events[index]
    const targetEvent = events[targetIdx]

    await editEvent(currentEvent.id, { display_order: targetEvent.display_order })
    await editEvent(targetEvent.id, { display_order: currentEvent.display_order })
  }

  return (
    <div>
      <div className="admin-page-header">
        <div>
          <h1 className="admin-page-title">Ceremony Events Manager</h1>
          <p className="admin-page-subtitle">
            Configure ceremony functions (Mandap Muhurat, Raas-Garba, Jaan Prasthan, Hasta Melap, Bhojan), dates, and venues.
          </p>
        </div>

        <button type="button" onClick={openNewModal} className="btn-primary">
          <Plus size={16} /> Add New Event
        </button>
      </div>

      <div className="admin-card">
        {loading ? (
          <p style={{ padding: 20, color: 'var(--muted-text)' }}>Loading ceremony events...</p>
        ) : events.length === 0 ? (
          <div style={{ textAlign: 'center', padding: '40px 20px' }}>
            <p style={{ color: 'var(--muted-text)', marginBottom: 16 }}>No ceremony events configured.</p>
            <button type="button" onClick={openNewModal} className="btn-gold">
              <Plus size={16} /> Add First Event
            </button>
          </div>
        ) : (
          <div className="admin-table-container">
            <table className="admin-table">
              <thead>
                <tr>
                  <th>Order</th>
                  <th>Status</th>
                  <th>Event Title</th>
                  <th>Date &amp; Timing</th>
                  <th>Venue</th>
                  <th style={{ textAlign: 'right' }}>Actions</th>
                </tr>
              </thead>
              <tbody>
                {events.map((event, idx) => (
                  <tr key={event.id}>
                    <td>
                      <div style={{ display: 'flex', alignItems: 'center', gap: 4 }}>
                        <button
                          type="button"
                          disabled={idx === 0}
                          onClick={() => handleMoveOrder(idx, 'up')}
                          style={{ padding: 4, opacity: idx === 0 ? 0.3 : 1 }}
                          title="Move Up"
                        >
                          <ArrowUp size={14} />
                        </button>
                        <span style={{ fontWeight: 600, minWidth: 18, textAlign: 'center' }}>{event.display_order}</span>
                        <button
                          type="button"
                          disabled={idx === events.length - 1}
                          onClick={() => handleMoveOrder(idx, 'down')}
                          style={{ padding: 4, opacity: idx === events.length - 1 ? 0.3 : 1 }}
                          title="Move Down"
                        >
                          <ArrowDown size={14} />
                        </button>
                      </div>
                    </td>
                    <td>
                      <button
                        type="button"
                        onClick={() => handleToggleActive(event)}
                        className={event.is_active ? 'badge-accept' : 'badge-decline'}
                        style={{ cursor: 'pointer', border: 'none' }}
                      >
                        {event.is_active ? 'Active' : 'Hidden'}
                      </button>
                    </td>
                    <td>
                      <strong>{event.title}</strong>
                      <div style={{ fontSize: '0.78rem', color: 'var(--muted-text)', maxWidth: 280, textOverflow: 'ellipsis', overflow: 'hidden', whiteSpace: 'nowrap' }}>
                        {event.description}
                      </div>
                    </td>
                    <td>
                      <div style={{ display: 'flex', alignItems: 'center', gap: 4 }}>
                        <Calendar size={13} color="#8B3A4B" /> {event.event_date}
                      </div>
                      <div style={{ fontSize: '0.78rem', color: 'var(--muted-text)' }}>
                        {event.start_time}{event.end_time ? ` – ${event.end_time}` : ''}
                      </div>
                    </td>
                    <td>
                      <div style={{ fontSize: '0.82rem' }}>{event.venue_name || '—'}</div>
                    </td>
                    <td style={{ textAlign: 'right' }}>
                      <button
                        type="button"
                        onClick={() => openEditModal(event)}
                        style={{ padding: 6, marginRight: 8, color: '#8B3A4B' }}
                        title="Edit event"
                      >
                        <Edit2 size={16} />
                      </button>
                      <button
                        type="button"
                        onClick={() => handleDelete(event.id, event.title)}
                        style={{ padding: 6, color: 'var(--error)' }}
                        title="Delete event"
                      >
                        <Trash2 size={16} />
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>

      {isModalOpen && (
        <div className="admin-modal-backdrop">
          <div className="admin-card" style={{ width: '100%', maxWidth: 640, maxHeight: '90vh', overflowY: 'auto' }}>
            <div className="admin-card-header">
              <h2 className="admin-card-title">{editingEvent ? 'Edit Ceremony Event' : 'Add New Ceremony Event'}</h2>
              <button type="button" onClick={closeModal} style={{ padding: 4 }}>
                <X size={20} />
              </button>
            </div>

            {errorMsg && (
              <div className="admin-alert-error" style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
                <AlertCircle size={18} /> Failed to save event: {errorMsg}
              </div>
            )}

            <form onSubmit={handleSubmit}>
              <div className="admin-form-grid">
                <div className="admin-form-full">
                  <label className="admin-label">Event Title *</label>
                  <input
                    className="admin-input"
                    value={formData.title}
                    onChange={(e) => setFormData({ ...formData, title: e.target.value })}
                    placeholder="e.g., જાન પ્રસ્થાન (Jaan Prasthan)"
                    required
                  />
                </div>

                <div className="admin-form-full">
                  <label className="admin-label">Event Description</label>
                  <textarea
                    rows="2"
                    className="admin-textarea"
                    value={formData.description || ''}
                    onChange={(e) => setFormData({ ...formData, description: e.target.value })}
                  />
                </div>

                <div>
                  <label className="admin-label">Date (YYYY-MM-DD) *</label>
                  <input
                    type="date"
                    className="admin-input"
                    value={formData.event_date}
                    onChange={(e) => setFormData({ ...formData, event_date: e.target.value })}
                    required
                  />
                </div>

                <div>
                  <label className="admin-label">Start Time *</label>
                  <input
                    className="admin-input"
                    value={formData.start_time}
                    onChange={(e) => setFormData({ ...formData, start_time: e.target.value })}
                    required
                  />
                </div>

                <div>
                  <label className="admin-label">End Time (Optional)</label>
                  <input
                    className="admin-input"
                    value={formData.end_time || ''}
                    onChange={(e) => setFormData({ ...formData, end_time: e.target.value })}
                    placeholder="Leave blank if no end time"
                  />
                </div>

                <div>
                  <label className="admin-label">Icon Name</label>
                  <select
                    className="admin-select"
                    value={formData.icon_name || 'Heart'}
                    onChange={(e) => setFormData({ ...formData, icon_name: e.target.value })}
                  >
                    <option value="Heart">Heart</option>
                    <option value="Sparkles">Sparkles</option>
                    <option value="Sun">Sun / Daytime</option>
                    <option value="Music">Music / Sangeet</option>
                    <option value="Utensils">Utensils / Feast</option>
                  </select>
                </div>

                <div className="admin-form-full">
                  <label className="admin-label">Venue Name</label>
                  <input
                    className="admin-input"
                    value={formData.venue_name || ''}
                    onChange={(e) => setFormData({ ...formData, venue_name: e.target.value })}
                  />
                </div>

                <div className="admin-form-full">
                  <label className="admin-label">Venue Address</label>
                  <input
                    className="admin-input"
                    value={formData.venue_address || ''}
                    onChange={(e) => setFormData({ ...formData, venue_address: e.target.value })}
                  />
                </div>

                <div className="admin-form-full">
                  <label className="admin-label">Google Maps Directions Link</label>
                  <input
                    className="admin-input"
                    value={formData.directions_url || ''}
                    onChange={(e) => setFormData({ ...formData, directions_url: e.target.value })}
                  />
                </div>

                <div>
                  <label className="admin-label">Display Order</label>
                  <input
                    type="number"
                    className="admin-input"
                    value={formData.display_order}
                    onChange={(e) => setFormData({ ...formData, display_order: parseInt(e.target.value, 10) || 1 })}
                  />
                </div>

                <div style={{ display: 'flex', alignItems: 'center', gap: 8, marginTop: 24 }}>
                  <input
                    id="is_active_check"
                    type="checkbox"
                    checked={formData.is_active}
                    onChange={(e) => setFormData({ ...formData, is_active: e.target.checked })}
                  />
                  <label htmlFor="is_active_check" style={{ fontSize: '0.85rem', fontWeight: 600 }}>
                    Active (Show on public invitation)
                  </label>
                </div>
              </div>

              <div style={{ display: 'flex', justifyContent: 'flex-end', gap: 12, marginTop: 24 }}>
                <button type="button" onClick={closeModal} className="btn-outline">
                  Cancel
                </button>
                <button type="submit" disabled={saving} className="btn-primary">
                  {saving ? 'Saving...' : editingEvent ? 'Save Changes' : 'Create Event'}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  )
}
