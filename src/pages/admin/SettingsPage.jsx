import { useState, useEffect } from 'react'
import { Save, Check, RefreshCw } from 'lucide-react'
import { useWeddingContent } from '../../hooks/useWeddingContent'
import { isSupabaseConfigured } from '../../lib/supabaseClient'

export default function SettingsPage() {
  const { content, loading, saveContent } = useWeddingContent()
  const [isPublished, setIsPublished] = useState(true)
  const [enableMusic, setEnableMusic] = useState(true)
  const [musicUrl, setMusicUrl] = useState('/audio/wedding-melody.mp3')
  const [saving, setSaving] = useState(false)
  const [saved, setSaved] = useState(false)

  useEffect(() => {
    if (content) {
      setIsPublished(content.is_published ?? true)
      setEnableMusic(content.enable_music ?? true)
      setMusicUrl(content.music_url || '/audio/wedding-melody.mp3')
    }
  }, [content])

  const handleSave = async (e) => {
    e.preventDefault()
    setSaving(true)

    await saveContent({
      is_published: isPublished,
      enable_music: enableMusic,
      music_url: musicUrl.trim()
    })

    setSaving(false)
    setSaved(true)
    setTimeout(() => setSaved(false), 3000)
  }

  const handleResetDemoData = () => {
    if (window.confirm('Reset all local demo data back to Groom default values?')) {
      localStorage.removeItem('rp_wedding_content_demo')
      localStorage.removeItem('rp_events')
      localStorage.removeItem('rp_gallery')
      localStorage.removeItem('rp_rsvps')
      window.location.reload()
    }
  }

  if (loading) return <p style={{ padding: 40 }}>Loading settings...</p>

  return (
    <div>
      <div className="admin-page-header">
        <div>
          <h1 className="admin-page-title">Invitation Settings</h1>
          <p className="admin-page-subtitle">
            Configure site publication status, background music, and database connection.
          </p>
        </div>

        <button type="button" onClick={handleSave} disabled={saving} className="btn-primary">
          <Save size={16} /> Save Settings
        </button>
      </div>

      {saved && (
        <div className="admin-alert-success" style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
          <Check size={18} /> Settings saved successfully!
        </div>
      )}

      <div className="admin-card">
        <h2 className="admin-card-title">Invitation Visibility &amp; Publishing</h2>
        <p style={{ fontSize: '0.85rem', color: 'var(--muted-text)', margin: '8px 0 20px' }}>
          When unpublished (Draft Mode), visitors see a polite placeholder message instead of the wedding details.
        </p>

        <div style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
          <input
            id="publish_toggle"
            type="checkbox"
            style={{ width: 18, height: 18 }}
            checked={isPublished}
            onChange={(e) => setIsPublished(e.target.checked)}
          />
          <label htmlFor="publish_toggle" style={{ fontWeight: 600, fontSize: '0.92rem' }}>
            Publish Invitation publicly to all guests
          </label>
        </div>
      </div>

      <div className="admin-card">
        <h2 className="admin-card-title">Background Music</h2>
        <p style={{ fontSize: '0.85rem', color: 'var(--muted-text)', margin: '8px 0 20px' }}>
          Plays automatically after answering the incoming call screen and pauses when the tab is minimized.
        </p>

        <div style={{ display: 'flex', alignItems: 'center', gap: 12, marginBottom: 16 }}>
          <input
            id="music_toggle"
            type="checkbox"
            style={{ width: 18, height: 18 }}
            checked={enableMusic}
            onChange={(e) => setEnableMusic(e.target.checked)}
          />
          <label htmlFor="music_toggle" style={{ fontWeight: 600, fontSize: '0.92rem' }}>
            Enable background music player for guests
          </label>
        </div>

        <div>
          <label className="admin-label" htmlFor="music_url">Audio File / Stream URL (MP3)</label>
          <input
            id="music_url"
            className="admin-input"
            value={musicUrl}
            onChange={(e) => setMusicUrl(e.target.value)}
            placeholder="/audio/wedding-melody.mp3"
          />
        </div>
      </div>

      <div className="admin-card">
        <h2 className="admin-card-title">Database &amp; Backend Integration Status</h2>
        <div style={{ marginTop: 14 }}>
          {isSupabaseConfigured ? (
            <div className="admin-alert-success" style={{ margin: 0 }}>
              <strong>Connected to Supabase PostgreSQL:</strong> Live database and Row Level Security policies are active.
            </div>
          ) : (
            <div className="admin-alert-warning" style={{ margin: 0 }}>
              <strong>Currently in Local Demo Mode:</strong> Data is persisted in browser storage. To connect Supabase, add <code>VITE_SUPABASE_URL</code> and <code>VITE_SUPABASE_ANON_KEY</code> to <code>.env.local</code>.
            </div>
          )}
        </div>

        <div style={{ marginTop: 24, paddingTop: 20, borderTop: '1px solid var(--border-light)' }}>
          <button
            type="button"
            onClick={handleResetDemoData}
            className="btn-outline"
            style={{ color: 'var(--error)', borderColor: 'var(--error)', fontSize: '0.78rem' }}
          >
            <RefreshCw size={14} /> Reset Local Demo Cache
          </button>
        </div>
      </div>
    </div>
  )
}
