import React from 'react'

/**
 * Ornate Royal Palace "JH" Monogram Emblem
 */
export default function RoyalMonogram({ size = 40, className = '' }) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 64 64"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      aria-hidden="true"
    >
      <defs>
        <radialGradient id="jhBgGrad" cx="35%" cy="30%" r="75%">
          <stop offset="0%" stopColor="#A84A5E" />
          <stop offset="60%" stopColor="#8B3A4B" />
          <stop offset="100%" stopColor="#581C26" />
        </radialGradient>
        <linearGradient id="jhGoldGrad" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="#FBF5B7" />
          <stop offset="45%" stopColor="#E6CA85" />
          <stop offset="100%" stopColor="#B38728" />
        </linearGradient>
      </defs>

      {/* Outer scalloped gold halo */}
      <circle cx="32" cy="32" r="30" fill="url(#jhBgGrad)" stroke="url(#jhGoldGrad)" strokeWidth="2.2" />
      <circle cx="32" cy="32" r="25.5" stroke="url(#jhGoldGrad)" strokeWidth="0.9" strokeDasharray="2.5 2.5" opacity="0.85" />

      {/* Top royal crown/lotus diamond accent */}
      <path d="M32 6.5L34.4 10.2L32 12.2L29.6 10.2L32 6.5Z" fill="url(#jhGoldGrad)" />
      <circle cx="24.5" cy="11" r="1.1" fill="#E6CA85" />
      <circle cx="39.5" cy="11" r="1.1" fill="#E6CA85" />

      {/* Monogram JH */}
      <text
        x="32"
        y="40.5"
        textAnchor="middle"
        fill="url(#jhGoldGrad)"
        fontFamily="'Cormorant Garamond', Georgia, serif"
        fontWeight="700"
        fontSize="24"
        letterSpacing="1.5"
      >
        JH
      </text>

      {/* Bottom flourish */}
      <path d="M21 48.5C25.5 51 38.5 51 43 48.5" stroke="url(#jhGoldGrad)" strokeWidth="1.2" strokeLinecap="round" opacity="0.9" />
      <circle cx="32" cy="52.5" r="1.3" fill="#FBF5B7" />
    </svg>
  )
}
