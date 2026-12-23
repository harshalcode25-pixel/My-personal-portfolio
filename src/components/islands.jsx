import React, { useEffect, useState } from 'react'
import { navigation, profile } from '../data/data'
import { Arrow, MenuIcon } from './icons'
import { homeLink } from '../utils/links'
import { useActiveSection, useSectionReveals } from '../hooks/motion'
import { prepareBoot } from '../utils/behavior'

export function BootScreen() {
  const [progress, setProgress] = useState(0.15)
  const [ready, setReady] = useState(false)
  useEffect(() => prepareBoot(setProgress, () => setReady(true)), [])
  return <div className={'boot-screen' + (ready ? ' boot-ready' : '')} aria-hidden="true">
    <div className="boot-inner"><span>{profile.name}</span><div className="boot-track"><i style={{ transform: 'scaleX(' + progress + ')' }} /></div><small>Preparing portfolio</small></div>
  </div>
}

export function HeaderIsland({ route }) {
  const [open, setOpen] = useState(false)
  const active = useActiveSection(route === '/')
  useSectionReveals(route)
  useEffect(() => {
    if (!open) return
    const onKey = (event) => { if (event.key === 'Escape') setOpen(false) }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [open])
  const current = route === '/' ? active : 'projects'
  return <header className="site-header">
    <div className="shell header-row flex items-center justify-between">
      <a className="site-name" href={homeLink(route, 'identity')} onClick={() => setOpen(false)}>{profile.name}</a>
      <nav id="site-navigation" className={'site-nav' + (open ? ' nav-open' : '')} aria-label="Main navigation">
        {navigation.map(({ id, label }) => <a key={id} href={homeLink(route, id)} aria-current={current === id ? 'location' : undefined} onClick={() => setOpen(false)}>{label}</a>)}
        <a className="mobile-connect" href={homeLink(route, 'contact')} onClick={() => setOpen(false)}>Let’s Connect <Arrow direction="right" /></a>
      </nav>
      <a className="header-connect" href={homeLink(route, 'contact')}>Let’s Connect <Arrow /></a>
      <button className="menu-button" type="button" aria-label={open ? 'Close menu' : 'Open menu'} aria-expanded={open} aria-controls="site-navigation" onClick={() => setOpen(!open)}><MenuIcon open={open} /></button>
    </div>
  </header>
}
