/**
 * Smoothly scrolls to a section by DOM id without mutating window.location.hash
 * (avoids conflicting with React Router's createHashRouter).
 */
export function scrollToSection(id) {
  if (!id) return
  const targetId = id.replace(/^#/, '')
  const el = document.getElementById(targetId)
  if (el) {
    el.scrollIntoView({ behavior: 'smooth', block: 'start' })
  }
}
