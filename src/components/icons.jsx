import React from 'react'

export function Arrow({ direction = 'up-right', className = '' }) {
  const path = direction === 'right' ? 'M3 10h14m-6-6 6 6-6 6' : direction === 'down' ? 'M10 3v14m-6-6 6 6 6-6' : 'M5 15 15 5M6 5h9v9'
  return <svg className={className} viewBox="0 0 20 20" width="20" height="20" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d={path} /></svg>
}

export function MenuIcon({ open }) {
  return <svg viewBox="0 0 20 20" width="22" height="22" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" aria-hidden="true"><path d={open ? 'M5 5l10 10M15 5 5 15' : 'M3 7h14M3 13h14'} /></svg>
}
