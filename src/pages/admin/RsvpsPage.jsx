import { useState, useEffect } from 'react'
import { Search, Download } from 'lucide-react'
import { getRsvps, exportRsvpsToCsv } from '../../services/rsvpService'

export default function RsvpsPage() {
  const [rsvps, setRsvps] = useState([])
  const [loading, setLoading] = useState(true)
  const [searchTerm, setSearchTerm] = useState('')
  const [attendanceFilter, setAttendanceFilter] = useState('all')

  useEffect(() => {
    getRsvps().then((res) => {
      setRsvps(res.data || [])
      setLoading(false)
    })
  }, [])

  const filteredRsvps = rsvps.filter((r) => {
    const matchesSearch =
      (r.guest_name || '').toLowerCase().includes(searchTerm.toLowerCase()) ||
      (r.email || '').toLowerCase().includes(searchTerm.toLowerCase()) ||
      (r.phone || r.mobile || '').includes(searchTerm)

    if (!matchesSearch) return false

    const isDeclined = r.attendance === 'regretfully-decline' || r.attendance === 'declined'
    if (attendanceFilter === 'accepted') return !isDeclined
    if (attendanceFilter === 'declined') return isDeclined
    return true
  })

  const totalAcceptedCount = rsvps
    .filter((r) => r.attendance !== 'regretfully-decline' && r.attendance !== 'declined')
    .reduce((sum, r) => sum + (parseInt(r.guest_count, 10) || 1), 0)

  const handleExport = () => {
    exportRsvpsToCsv(filteredRsvps)
  }

  return (
    <div>
      <div className="admin-page-header">
        <div>
          <h1 className="admin-page-title">Guest RSVP Management</h1>
          <p className="admin-page-subtitle">
            Search guest responses, filter by attendance, and export guest records to CSV.
          </p>
        </div>

        <button
          type="button"
          onClick={handleExport}
          disabled={filteredRsvps.length === 0}
          className="btn-gold"
        >
          <Download size={16} /> Export to CSV
        </button>
      </div>

      <div className="admin-card" style={{ padding: 20 }}>
        <div style={{ display: 'flex', gap: 16, flexWrap: 'wrap', alignItems: 'center' }}>
          <div style={{ position: 'relative', flexGrow: 1, minWidth: 240 }}>
            <Search size={16} color="#C9A55D" style={{ position: 'absolute', left: 12, top: 12 }} />
            <input
              type="text"
              className="admin-input"
              style={{ paddingLeft: 36 }}
              placeholder="Search by guest name, email, or mobile..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
            />
          </div>

          <div style={{ minWidth: 180 }}>
            <select
              className="admin-select"
              value={attendanceFilter}
              onChange={(e) => setAttendanceFilter(e.target.value)}
            >
              <option value="all">All Responses ({rsvps.length})</option>
              <option value="accepted">Accepted Only</option>
              <option value="declined">Declined Only</option>
            </select>
          </div>

          <div style={{ fontSize: '0.85rem', color: 'var(--muted-text)', paddingLeft: 8 }}>
            Showing <strong>{filteredRsvps.length}</strong> of {rsvps.length} records · <strong>{totalAcceptedCount}</strong> guests expected
          </div>
        </div>
      </div>

      <div className="admin-card">
        {loading ? (
          <p style={{ padding: 20, color: 'var(--muted-text)' }}>Loading RSVP records...</p>
        ) : filteredRsvps.length === 0 ? (
          <div style={{ textAlign: 'center', padding: '40px 20px', color: 'var(--muted-text)' }}>
            No RSVP records match the selected filter or search term.
          </div>
        ) : (
          <div className="admin-table-container">
            <table className="admin-table">
              <thead>
                <tr>
                  <th>Guest Name</th>
                  <th>Attendance</th>
                  <th>Guests</th>
                  <th>Contact Info</th>
                  <th>Events</th>
                  <th>Submitted At</th>
                  <th>Note</th>
                </tr>
              </thead>
              <tbody>
                {filteredRsvps.map((r) => {
                  const isAccepted = r.attendance !== 'regretfully-decline' && r.attendance !== 'declined'
                  return (
                    <tr key={r.id}>
                      <td><strong>{r.guest_name}</strong></td>
                      <td>
                        <span className={isAccepted ? 'badge-accept' : 'badge-decline'}>
                          {isAccepted ? 'Accepted' : 'Declined'}
                        </span>
                      </td>
                      <td>{r.guest_count ?? 1}</td>
                      <td>
                        {r.email && <div><a href={`mailto:${r.email}`} style={{ textDecoration: 'underline' }}>{r.email}</a></div>}
                        {(r.phone || r.mobile) && <div style={{ color: 'var(--muted-text)', fontSize: '0.8rem' }}>{r.phone || r.mobile}</div>}
                        {!r.email && !r.phone && !r.mobile && '—'}
                      </td>
                      <td>
                        {(r.events_attending || []).length > 0 ? (
                          <div style={{ display: 'flex', flexWrap: 'wrap', gap: 4 }}>
                            {r.events_attending.map((evt, idx) => (
                              <span key={idx} className="badge-accept" style={{ backgroundColor: '#FFF9F5', color: '#8B3A4B', border: '1px solid #FAC9CC' }}>
                                {String(evt).split(' (')[0]}
                              </span>
                            ))}
                          </div>
                        ) : '—'}
                      </td>
                      <td>{new Date(r.created_at).toLocaleDateString()}</td>
                      <td style={{ maxWidth: 260 }}>{r.message || '—'}</td>
                    </tr>
                  )
                })}
              </tbody>
            </table>
          </div>
        )}
      </div>
    </div>
  )
}
