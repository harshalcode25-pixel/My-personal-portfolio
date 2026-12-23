export function homeLink(route, id) {
  if (route === '/') return '#' + id
  return (typeof window !== 'undefined' && window.location.protocol === 'file:' ? '?' : '/') + '#' + id
}
