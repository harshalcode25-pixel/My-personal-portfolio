import { profile, projects, projectPath, skills } from '../data/data.js'

export function normalizeSiteUrl(value) {
  if (!value) return ''
  const url = new URL(value)
  if (!['http:', 'https:'].includes(url.protocol) || url.search || url.hash) throw new Error('SITE_URL must be an absolute HTTP or HTTPS URL without a query or fragment.')
  return url.href.replace(/\/+$/, '')
}

const escape = (value) => String(value).replace(/&/g, '&amp;').replace(/"/g, '&quot;').replace(/</g, '&lt;').replace(/>/g, '&gt;')
const absolute = (siteUrl, path) => siteUrl ? siteUrl + path : path

export function headMarkup(route, siteUrl) {
  const project = projects.find((item) => projectPath(item) === route)
  const missing = route !== '/' && !project
  const title = project ? project.title + ' | Harshal Harad' : missing ? 'Page not found | Harshal Harad' : 'Harshal Harad | Product & Development Portfolio'
  const description = project ? project.summary : missing ? 'This portfolio page could not be found.' : 'Explore Harshal Harad’s product thinking, full-stack development projects, technical toolkit and Information Technology background.'
  const pageUrl = absolute(siteUrl, route)
  const personId = absolute(siteUrl, '/#person')
  const websiteId = absolute(siteUrl, '/#website')
  const person = {
    '@type': 'Person', '@id': personId, name: profile.name,
    jobTitle: 'Aspiring Product Manager and Full-Stack Developer',
    description: profile.introduction,
    sameAs: profile.social.map((link) => link.url),
    knowsAbout: skills.flatMap((group) => group.items),
  }
  const works = projects.map((item) => ({
    '@type': 'SoftwareSourceCode', '@id': absolute(siteUrl, projectPath(item) + '#project'),
    name: item.title, description: item.summary, url: absolute(siteUrl, projectPath(item)),
    codeRepository: item.repository, programmingLanguage: 'JavaScript', keywords: item.technologies.join(', '),
    author: { '@id': personId },
  }))
  const graph = [
    { '@type': 'WebSite', '@id': websiteId, name: 'Harshal Harad Portfolio', url: absolute(siteUrl, '/'), publisher: { '@id': personId } },
    person,
    ...(project ? works.filter((item) => item.name === project.title) : works),
  ]
  const json = JSON.stringify({ '@context': 'https://schema.org', '@graph': graph }).replace(/</g, '\\u003c')
  const tags = [
    '<title>' + escape(title) + '</title>',
    '<meta name="description" content="' + escape(description) + '" />',
    '<meta property="og:type" content="website" />',
    '<meta property="og:title" content="' + escape(title) + '" />',
    '<meta property="og:description" content="' + escape(description) + '" />',
    '<meta name="twitter:card" content="' + (siteUrl ? 'summary_large_image' : 'summary') + '" />',
    '<meta name="twitter:title" content="' + escape(title) + '" />',
    '<meta name="twitter:description" content="' + escape(description) + '" />',
    '<script type="application/ld+json">' + json + '</script>',
  ]
  if (siteUrl && !missing) {
    const image = absolute(siteUrl, project ? project.image : '/images/hero-960.webp')
    tags.push('<link rel="canonical" href="' + escape(pageUrl) + '" />',
      '<meta property="og:url" content="' + escape(pageUrl) + '" />',
      '<meta property="og:image" content="' + escape(image) + '" />',
      '<meta property="og:image:alt" content="' + escape(project?.imageAlt || 'Portrait of Harshal Harad') + '" />',
      '<meta name="twitter:image" content="' + escape(image) + '" />')
  }
  if (missing) tags.push('<meta name="robots" content="noindex" />')
  if (route === '/') tags.push('<link rel="preload" as="image" href="/images/hero-960.webp" imagesrcset="/images/hero-640.webp 640w, /images/hero-960.webp 960w, /images/hero-1200.webp 1200w" imagesizes="(max-width: 760px) 100vw, 46vw" />')
  return tags.join('\n    ')
}

export function replaceHead(html, route, siteUrl) {
  return html.replace(/<!-- SEO_START -->[\s\S]*?<!-- SEO_END -->/, '<!-- SEO_START -->\n    ' + headMarkup(route, siteUrl) + '\n    <!-- SEO_END -->')
}

export function siteFiles(siteUrl) {
  const paths = ['/', ...projects.map(projectPath)]
  const sitemap = '<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n' +
    (siteUrl ? paths.map((path) => '  <url><loc>' + escape(absolute(siteUrl, path)) + '</loc></url>').join('\n') : '  <!-- Set SITE_URL at build time to populate this sitemap. -->') + '\n</urlset>\n'
  const robots = 'User-agent: *\nAllow: /\n' + (siteUrl ? 'Sitemap: ' + absolute(siteUrl, '/sitemap.xml') + '\n' : '')
  const llms = '# Harshal Harad\n\n> Aspiring Product Manager and full-stack developer. Information Technology graduate.\n\n' +
    '## Portfolio\n\n- [Home](' + absolute(siteUrl, '/') + ')\n- [Structured profile](' + absolute(siteUrl, '/profile.md') + ')\n' +
    projects.map((item) => '- [' + item.title + '](' + absolute(siteUrl, projectPath(item)) + ')').join('\n') + '\n'
  const markdown = '# ' + profile.name + '\n\n' + profile.introduction + '\n\n## Focus\n\n' + profile.focus +
    '\n\n## Education\n\n' + profile.education.degree + ', completed ' + profile.education.year + '.\n\n## Skills\n\n' +
    skills.map((group) => '- **' + group.label + '**: ' + group.items.join(', ')).join('\n') + '\n\n## Projects\n\n' +
    projects.map((item) => '### ' + item.title + '\n\n' + item.summary + '\n\n- Case study: ' + absolute(siteUrl, projectPath(item)) + '\n- Repository: ' + item.repository).join('\n\n') +
    '\n\n## Links\n\n' + profile.social.map((link) => '- [' + link.label + '](' + link.url + ')').join('\n') + '\n'
  return { 'robots.txt': robots, 'sitemap.xml': sitemap, 'llms.txt': llms, 'profile.md': markdown }
}
