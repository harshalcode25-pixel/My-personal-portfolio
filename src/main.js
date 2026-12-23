import '@fontsource/space-grotesk/latin-400.css'
import '@fontsource/space-grotesk/latin-500.css'
import '@fontsource/space-grotesk/latin-600.css'
import '@fontsource/instrument-serif/latin-400-italic.css'
import '@fontsource/ibm-plex-mono/latin-500.css'
import './styles/styles.css'
import { enhancePortfolio } from './utils/enhance'

const root = document.getElementById('root')
const portable = window.location.protocol === 'file:'
if (portable || !document.getElementById('header-island')) {
  Promise.all([import('react'), import('react-dom/client'), import('./App'), import('./data/data')]).then(([React, ReactDOM, { default: App }, data]) => {
    const selected = portable ? new URLSearchParams(window.location.search).get('project') : null
    const project = selected ? data.projects.find((item) => item.slug === selected) : null
    const pathname = window.location.pathname
    const route = portable ? (project ? data.projectPath(project) : '/') : pathname === '/' ? '/' : pathname.replace(/\/?$/, '/')
    if (portable) root.replaceChildren()
    if (project) document.title = project.title + ' | Harshal Harad'
    ReactDOM.createRoot(root).render(React.createElement(React.StrictMode, null, React.createElement(App, { route })))
  })
} else {
  const cleanup = enhancePortfolio()
  if (import.meta.hot) import.meta.hot.dispose(cleanup)
}
