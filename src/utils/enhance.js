import { observeReveals, prepareBoot, sectionIds, trackActiveSection } from './behavior'

export function enhancePortfolio() {
  const cleanups = []
  const button = document.querySelector('.menu-button')
  const nav = document.getElementById('site-navigation')
  const setMenu = (open) => {
    nav.classList.toggle('nav-open', open)
    button.setAttribute('aria-expanded', String(open))
    button.setAttribute('aria-label', open ? 'Close menu' : 'Open menu')
    button.querySelector('path')?.setAttribute('d', open ? 'M5 5l10 10M15 5 5 15' : 'M3 7h14M3 13h14')
  }
  const toggleMenu = () => setMenu(button.getAttribute('aria-expanded') !== 'true')
  const closeOnLink = (event) => { if (event.target.closest('a')) setMenu(false) }
  const closeOnEscape = (event) => { if (event.key === 'Escape') setMenu(false) }
  button.addEventListener('click', toggleMenu)
  nav.addEventListener('click', closeOnLink)
  window.addEventListener('keydown', closeOnEscape)
  cleanups.push(() => {
    button.removeEventListener('click', toggleMenu)
    nav.removeEventListener('click', closeOnLink)
    window.removeEventListener('keydown', closeOnEscape)
  })
  if (window.location.pathname === '/') {
    cleanups.push(trackActiveSection(sectionIds, (current) => {
      for (const link of nav.querySelectorAll('a')) {
        if (link.getAttribute('href') === '#' + current) link.setAttribute('aria-current', 'location')
        else link.removeAttribute('aria-current')
      }
    }))
  }
  const boot = document.querySelector('.boot-screen')
  if (boot) {
    cleanups.push(prepareBoot(
      (progress) => { boot.querySelector('.boot-track i').style.transform = 'scaleX(' + progress + ')' },
      () => boot.classList.add('boot-ready'),
    ))
  }
  cleanups.push(observeReveals())
  document.querySelectorAll('.project-image img').forEach((image) => {
    const fallback = () => {
      const label = document.createElement('span')
      label.className = 'preview-empty'
      label.textContent = 'Project preview unavailable'
      image.replaceWith(label)
    }
    if (image.complete && !image.naturalWidth) fallback()
    else {
      image.addEventListener('error', fallback, { once: true })
      cleanups.push(() => image.removeEventListener('error', fallback))
    }
  })
  return () => cleanups.forEach((cleanup) => cleanup?.())
}
