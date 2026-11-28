import { NavLink, Outlet, useNavigate } from 'react-router-dom'
import { LayoutDashboard, FileText, CalendarDays, Image, Users, Settings, ExternalLink, LogOut } from 'lucide-react'
import { useAuth } from '../../hooks/useAuth'
import { useWeddingContent } from '../../hooks/useWeddingContent'

export default function AdminLayout({ children }) {
  const { user, signOut, isDemoAuth, isConfigured } = useAuth()
  const { content } = useWeddingContent()
  const navigate = useNavigate()

  const handleLogout = async () => {
    await signOut()
    navigate('/admin/login')
  }

  return (
    <div className="admin-layout-wrapper">
      <aside className="admin-sidebar">
        <div className="admin-sidebar-header">
          <h2 className="admin-sidebar-title">Jigar &amp; Henal</h2>
          <div style={{ display: 'flex', gap: 6, flexWrap: 'wrap', marginTop: 8 }}>
            <span
              className="admin-sidebar-badge"
              style={{ backgroundColor: content?.is_published !== false ? '#2E7D32' : '#E65100' }}
            >
              {content?.is_published !== false ? 'Published' : 'Draft Mode'}
            </span>
            {(!isConfigured || isDemoAuth) && (
              <span className="admin-sidebar-badge" style={{ backgroundColor: '#C9A55D', color: '#2B1F1D' }}>
                Local Demo Mode
              </span>
            )}
          </div>
        </div>

        <nav className="admin-nav-menu" aria-label="Admin Navigation">
          <NavLink
            to="/admin"
            end
            className={({ isActive }) => `admin-nav-item ${isActive ? 'active' : ''}`}
          >
            <LayoutDashboard size={18} />
            <span>Dashboard</span>
          </NavLink>

          <NavLink
            to="/admin/content"
            className={({ isActive }) => `admin-nav-item ${isActive ? 'active' : ''}`}
          >
            <FileText size={18} />
            <span>Content &amp; Details</span>
          </NavLink>

          <NavLink
            to="/admin/events"
            className={({ isActive }) => `admin-nav-item ${isActive ? 'active' : ''}`}
          >
            <CalendarDays size={18} />
            <span>Ceremony Events</span>
          </NavLink>

          <NavLink
            to="/admin/gallery"
            className={({ isActive }) => `admin-nav-item ${isActive ? 'active' : ''}`}
          >
            <Image size={18} />
            <span>Photo Gallery</span>
          </NavLink>

          <NavLink
            to="/admin/rsvps"
            className={({ isActive }) => `admin-nav-item ${isActive ? 'active' : ''}`}
          >
            <Users size={18} />
            <span>Guest RSVPs</span>
          </NavLink>

          <NavLink
            to="/admin/settings"
            className={({ isActive }) => `admin-nav-item ${isActive ? 'active' : ''}`}
          >
            <Settings size={18} />
            <span>Site Settings</span>
          </NavLink>

          <a
            href="#/"
            className="admin-nav-item"
            style={{ marginTop: 12, borderTop: '1px solid rgba(255,255,255,0.1)', paddingTop: 16 }}
          >
            <ExternalLink size={18} />
            <span>View Public Site</span>
          </a>
        </nav>

        <div className="admin-sidebar-footer">
          <p className="admin-user-email" title={user?.email || 'Administrator'}>
            Signed in as:<br />
            <strong>{user?.email || 'admin@jigarhenalwedding.com'}</strong>
          </p>

          <button type="button" onClick={handleLogout} className="admin-logout-btn">
            <LogOut size={16} />
            <span>Sign Out</span>
          </button>
        </div>
      </aside>

      <main className="admin-main-area">
        {children || <Outlet />}
      </main>
    </div>
  )
}
