import { lazy, Suspense } from 'react'
import { createHashRouter } from 'react-router-dom'
import InvitationPage from '../pages/InvitationPage'
import NotFoundPage from '../pages/NotFoundPage'
import ProtectedRoute from './ProtectedRoute'

const AdminLoginPage = lazy(() => import('../pages/admin/AdminLoginPage'))
const AdminLayout = lazy(() => import('../components/layout/AdminLayout'))
const DashboardPage = lazy(() => import('../pages/admin/DashboardPage'))
const ContentEditorPage = lazy(() => import('../pages/admin/ContentEditorPage'))
const EventsPage = lazy(() => import('../pages/admin/EventsPage'))
const GalleryPage = lazy(() => import('../pages/admin/GalleryPage'))
const RsvpsPage = lazy(() => import('../pages/admin/RsvpsPage'))
const SettingsPage = lazy(() => import('../pages/admin/SettingsPage'))

function AdminFallback() {
  return (
    <div className="min-h-screen flex items-center justify-center bg-[#FFF9F5] text-[#8B3A4B] font-serif-grand text-xl">
      Loading Admin Portal...
    </div>
  )
}

export const router = createHashRouter([
  {
    path: '/',
    element: <InvitationPage />
  },
  {
    path: '/admin/login',
    element: (
      <Suspense fallback={<AdminFallback />}>
        <AdminLoginPage />
      </Suspense>
    )
  },
  {
    path: '/admin',
    element: (
      <ProtectedRoute>
        <Suspense fallback={<AdminFallback />}>
          <AdminLayout />
        </Suspense>
      </ProtectedRoute>
    ),
    children: [
      {
        index: true,
        element: <DashboardPage />
      },
      {
        path: 'content',
        element: <ContentEditorPage />
      },
      {
        path: 'events',
        element: <EventsPage />
      },
      {
        path: 'gallery',
        element: <GalleryPage />
      },
      {
        path: 'rsvps',
        element: <RsvpsPage />
      },
      {
        path: 'settings',
        element: <SettingsPage />
      }
    ]
  },
  {
    path: '*',
    element: <NotFoundPage />
  }
])
