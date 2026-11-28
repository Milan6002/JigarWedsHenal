import { useState, useEffect } from 'react'
import { Save, Check, AlertCircle, Upload } from 'lucide-react'
import { useWeddingContent } from '../../hooks/useWeddingContent'
import { uploadCouplePhoto } from '../../services/weddingContentService'
import { assetUrl } from '../../lib/assets'

const DEFAULT_GROOM_PHOTO = '/images/palace/Romantic_Indian_Wedding_Couple.webp'
const DEFAULT_BRIDE_PHOTO = '/images/palace/Ornate-Pastel-Palace-Archway.webp'

export default function ContentEditorPage() {
  const { content, loading, saveContent } = useWeddingContent()
  const [form, setForm] = useState(null)
  const [saving, setSaving] = useState(false)
  const [saved, setSaved] = useState(false)
  const [uploadingGroom, setUploadingGroom] = useState(false)
  const [uploadingBride, setUploadingBride] = useState(false)
  const [errorMessage, setErrorMessage] = useState(null)
  const [infoMessage, setInfoMessage] = useState(null)

  useEffect(() => {
    if (content) {
      setForm({
        ...content,
        couple_photo_1_url: content.couple_photo_1_url || DEFAULT_GROOM_PHOTO,
        couple_photo_2_url: content.couple_photo_2_url || DEFAULT_BRIDE_PHOTO
      })
    }
  }, [content])

  if (loading || !form) {
    return <p style={{ padding: 40 }}>Loading wedding content editor...</p>
  }

  const handleChange = (e) => {
    const { name, value, type, checked } = e.target
    setForm((prev) => ({
      ...prev,
      [name]: type === 'checkbox' ? checked : value
    }))
    setSaved(false)
  }

  const handlePhotoUpload = async (e, partnerKey) => {
    const file = e.target.files?.[0]
    if (!file) return

    setErrorMessage(null)
    setInfoMessage(null)
    if (partnerKey === 'groom') setUploadingGroom(true)
    else setUploadingBride(true)

    const { publicUrl, error } = await uploadCouplePhoto(file, partnerKey)

    if (partnerKey === 'groom') setUploadingGroom(false)
    else setUploadingBride(false)

    if (error) {
      setErrorMessage(error)
    } else if (publicUrl) {
      const fieldName = partnerKey === 'groom' ? 'couple_photo_1_url' : 'couple_photo_2_url'
      setForm((prev) => ({ ...prev, [fieldName]: publicUrl }))
      setSaved(false)
    }
  }

  const handleSubmit = async (e) => {
    e.preventDefault()
    setSaving(true)
    setErrorMessage(null)
    setInfoMessage(null)

    const res = await saveContent(form)
    setSaving(false)

    if (res.error) {
      setErrorMessage(res.error)
    } else {
      setSaved(true)
      if (res.note) setInfoMessage(res.note)
      setTimeout(() => setSaved(false), 5000)
    }
  }

  return (
    <div>
      <div className="admin-page-header">
        <div>
          <h1 className="admin-page-title">Content &amp; Details Editor</h1>
          <p className="admin-page-subtitle">
            Update couple names, portrait photos, wedding schedule, story wording, venue details, and contact information.
          </p>
        </div>

        <button type="button" onClick={handleSubmit} disabled={saving} className="btn-primary">
          {saving ? 'Saving...' : <><Save size={16} /> Save Changes</>}
        </button>
      </div>

      {saved && (
        <div className="admin-alert-success" style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
          <Check size={18} /> Wedding content updated successfully!
        </div>
      )}

      {infoMessage && (
        <div className="admin-alert-warning" style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
          <AlertCircle size={18} /> {infoMessage}
        </div>
      )}

      {errorMessage && (
        <div className="admin-alert-error" style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
          <AlertCircle size={18} /> Error updating content: {errorMessage}
        </div>
      )}

      <form onSubmit={handleSubmit}>
        <div className="admin-card">
          <h2 className="admin-card-title">Couple Information (Groom Side)</h2>
          <div className="admin-form-grid" style={{ marginTop: 16 }}>
            <div>
              <label className="admin-label" htmlFor="couple_name_1">Groom Name *</label>
              <input
                id="couple_name_1"
                name="couple_name_1"
                className="admin-input"
                value={form.couple_name_1 || ''}
                onChange={handleChange}
                required
              />
            </div>

            <div>
              <label className="admin-label" htmlFor="couple_name_2">Bride Name *</label>
              <input
                id="couple_name_2"
                name="couple_name_2"
                className="admin-input"
                value={form.couple_name_2 || ''}
                onChange={handleChange}
                required
              />
            </div>

            <div>
              <label className="admin-label" htmlFor="initials">Couple Initials / Monogram *</label>
              <input
                id="initials"
                name="initials"
                className="admin-input"
                value={form.initials || ''}
                onChange={handleChange}
                placeholder="J & H"
                required
              />
            </div>

            <div>
              <label className="admin-label" htmlFor="family_line">Muhurat / Family Blessing Line</label>
              <input
                id="family_line"
                name="family_line"
                className="admin-input"
                value={form.family_line || ''}
                onChange={handleChange}
              />
            </div>
          </div>
        </div>

        <div className="admin-card">
          <h2 className="admin-card-title">Call Screen &amp; Couple Portraits</h2>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))', gap: 20, marginTop: 16 }}>
            <div style={{ border: '1px solid var(--border-light)', borderRadius: 12, padding: 16 }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: 14, marginBottom: 12 }}>
                <img
                  src={assetUrl(form.couple_photo_1_url || DEFAULT_GROOM_PHOTO)}
                  alt="Couple Avatar"
                  style={{ width: 72, height: 72, borderRadius: '50%', objectFit: 'cover', border: '2px solid #C9A55D' }}
                />
                <div>
                  <h4 style={{ fontWeight: 600, color: '#8B3A4B' }}>Incoming Call Portrait</h4>
                  <label className="btn-primary" style={{ marginTop: 8, padding: '6px 12px', fontSize: '0.75rem', cursor: 'pointer' }}>
                    <Upload size={13} />
                    {uploadingGroom ? 'Uploading...' : 'Upload Photo'}
                    <input
                      type="file"
                      accept="image/*"
                      onChange={(e) => handlePhotoUpload(e, 'groom')}
                      style={{ display: 'none' }}
                      disabled={uploadingGroom}
                    />
                  </label>
                </div>
              </div>
              <input
                name="couple_photo_1_url"
                className="admin-input"
                value={form.couple_photo_1_url || ''}
                onChange={handleChange}
                placeholder="https://..."
              />
            </div>

            <div style={{ border: '1px solid var(--border-light)', borderRadius: 12, padding: 16 }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: 14, marginBottom: 12 }}>
                <img
                  src={assetUrl(form.couple_photo_2_url || DEFAULT_BRIDE_PHOTO)}
                  alt="Secondary Portrait"
                  style={{ width: 72, height: 72, borderRadius: '50%', objectFit: 'cover', border: '2px solid #C9A55D' }}
                />
                <div>
                  <h4 style={{ fontWeight: 600, color: '#8B3A4B' }}>Palace Feature Photo</h4>
                  <label className="btn-primary" style={{ marginTop: 8, padding: '6px 12px', fontSize: '0.75rem', cursor: 'pointer' }}>
                    <Upload size={13} />
                    {uploadingBride ? 'Uploading...' : 'Upload Photo'}
                    <input
                      type="file"
                      accept="image/*"
                      onChange={(e) => handlePhotoUpload(e, 'bride')}
                      style={{ display: 'none' }}
                      disabled={uploadingBride}
                    />
                  </label>
                </div>
              </div>
              <input
                name="couple_photo_2_url"
                className="admin-input"
                value={form.couple_photo_2_url || ''}
                onChange={handleChange}
                placeholder="https://..."
              />
            </div>
          </div>
        </div>

        <div className="admin-card">
          <h2 className="admin-card-title">Wedding Date &amp; Story Copy</h2>
          <div className="admin-form-grid" style={{ marginTop: 16 }}>
            <div>
              <label className="admin-label" htmlFor="wedding_at">Wedding Ceremony Date &amp; Time *</label>
              <input
                id="wedding_at"
                name="wedding_at"
                type="datetime-local"
                className="admin-input"
                value={form.wedding_at ? form.wedding_at.substring(0, 16) : '2026-12-13T11:00'}
                onChange={handleChange}
                required
              />
            </div>

            <div>
              <label className="admin-label" htmlFor="timezone">Timezone</label>
              <select
                id="timezone"
                name="timezone"
                className="admin-select"
                value={form.timezone || 'Asia/Kolkata'}
                onChange={handleChange}
              >
                <option value="Asia/Kolkata">Asia/Kolkata (IST +5:30)</option>
                <option value="UTC">UTC (+0:00)</option>
                <option value="America/New_York">America/New_York (EST)</option>
                <option value="Europe/London">Europe/London (GMT/BST)</option>
              </select>
            </div>

            <div className="admin-form-full">
              <label className="admin-label" htmlFor="hero_title">Hero Invocations Line</label>
              <input id="hero_title" name="hero_title" className="admin-input" value={form.hero_title || ''} onChange={handleChange} />
            </div>

            <div className="admin-form-full">
              <label className="admin-label" htmlFor="hero_subtitle">Hero Invitation Line</label>
              <input id="hero_subtitle" name="hero_subtitle" className="admin-input" value={form.hero_subtitle || ''} onChange={handleChange} />
            </div>

            <div className="admin-form-full">
              <label className="admin-label" htmlFor="story_heading">Story Section Heading</label>
              <input id="story_heading" name="story_heading" className="admin-input" value={form.story_heading || ''} onChange={handleChange} />
            </div>

            <div className="admin-form-full">
              <label className="admin-label" htmlFor="story_text">Story Narrative Copy</label>
              <textarea id="story_text" name="story_text" rows="4" className="admin-textarea" value={form.story_text || ''} onChange={handleChange} />
            </div>

            <div>
              <label className="admin-label" htmlFor="venue_name">Venue Name *</label>
              <input id="venue_name" name="venue_name" className="admin-input" value={form.venue_name || ''} onChange={handleChange} required />
            </div>

            <div>
              <label className="admin-label" htmlFor="contact_phone">Host Contact Phone</label>
              <input id="contact_phone" name="contact_phone" className="admin-input" value={form.contact_phone || ''} onChange={handleChange} />
            </div>

            <div className="admin-form-full">
              <label className="admin-label" htmlFor="venue_address">Venue Address *</label>
              <input id="venue_address" name="venue_address" className="admin-input" value={form.venue_address || ''} onChange={handleChange} required />
            </div>

            <div className="admin-form-full">
              <label className="admin-label" htmlFor="footer_text">Footer Note</label>
              <input id="footer_text" name="footer_text" className="admin-input" value={form.footer_text || ''} onChange={handleChange} />
            </div>
          </div>
        </div>

        <div style={{ display: 'flex', justifyContent: 'flex-end', marginBottom: 40 }}>
          <button type="submit" disabled={saving} className="btn-primary" style={{ minWidth: 200 }}>
            {saving ? 'Saving...' : <><Save size={16} /> Save Changes</>}
          </button>
        </div>
      </form>
    </div>
  )
}
