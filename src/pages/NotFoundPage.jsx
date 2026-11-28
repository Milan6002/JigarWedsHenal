import { Link } from 'react-router-dom'

export default function NotFoundPage() {
  return (
    <div className="min-h-screen flex flex-col items-center justify-center p-6 text-center bg-[#FFF9F5] text-[#2B1F1D]">
      <p className="text-xs font-semibold uppercase tracking-[0.22em] text-[#C9A55D] mb-2">
        404 · PAGE NOT FOUND
      </p>
      <h1 className="font-serif-grand text-4xl sm:text-5xl font-bold text-[#8B3A4B]">
        A Royal Detour
      </h1>
      <p className="max-w-md my-5 text-sm text-[#2B1F1D]/75">
        The page or ceremony link you are looking for does not exist or may have been moved.
      </p>
      <Link to="/" className="btn-primary">
        Return to Wedding Invitation
      </Link>
    </div>
  )
}
