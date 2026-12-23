export const sectionIds = ['identity', 'about', 'product', 'development', 'skills', 'projects', 'background', 'contact']

export function prepareBoot(onProgress, onReady) {
  let cancelled = false
  let finished = false
  const finish = () => {
    if (cancelled || finished) return
    finished = true
    onProgress(1)
    onReady()
  }
  const timeout = window.setTimeout(finish, 450)
  const image = document.querySelector('.hero-image img')
  const imageReady = (image?.decode() || Promise.resolve()).catch(() => {}).then(() => {
    if (!cancelled && !finished) onProgress(0.6)
  })
  Promise.all([imageReady, document.fonts?.ready]).then(finish)
  return () => { cancelled = true; window.clearTimeout(timeout) }
}

export function observeReveals() {
  if (window.matchMedia('(prefers-reduced-motion: reduce)').matches || !('IntersectionObserver' in window)) return
  const elements = [...document.querySelectorAll('[data-reveal]')]
  const observer = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add('revealed')
        observer.unobserve(entry.target)
      } else {
        entry.target.classList.add('reveal-ready')
      }
    })
  }, { threshold: 0.08 })
  elements.forEach((element) => observer.observe(element))
  return () => {
    observer.disconnect()
    elements.forEach((element) => element.classList.remove('reveal-ready', 'revealed'))
  }
}

export function trackActiveSection(ids, onChange) {
  let frame = 0
  let previous = ''
  const update = () => {
    let current = 'identity'
    const line = window.innerHeight * 0.35
    for (const id of ids) {
      if ((document.getElementById(id)?.getBoundingClientRect().top ?? Infinity) <= line) current = id
    }
    if (window.scrollY + window.innerHeight >= document.documentElement.scrollHeight - 2) current = 'contact'
    if (current !== previous) { previous = current; onChange(current) }
    frame = 0
  }
  const schedule = () => { if (!frame) frame = requestAnimationFrame(update) }
  update()
  window.addEventListener('scroll', schedule, { passive: true })
  window.addEventListener('resize', schedule)
  return () => {
    cancelAnimationFrame(frame)
    window.removeEventListener('scroll', schedule)
    window.removeEventListener('resize', schedule)
  }
}
