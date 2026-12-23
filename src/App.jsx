import React, { useState } from 'react'
import { productLens, profile, projectHref, projectPath, projects, skills } from './data/data'
import { Arrow } from './components/icons'
import { BootScreen, HeaderIsland } from './components/islands'
import { homeLink } from './utils/links'

function Eyebrow({ number, children, dark = false }) {
  return <div className={'eyebrow' + (dark ? ' eyebrow-dark' : '')}><span>{number}</span><i aria-hidden="true" />{children}</div>
}

function Hero() {
  return <section id="identity" className="hero-section">
    <div className="shell hero-grid">
      <div className="hero-copy">
        <Eyebrow number="01" dark>Product & development</Eyebrow>
        <h1>Harshal<br />Harad<span className="hero-period">.</span></h1>
        <p className="hero-tagline">Building with users in mind.</p>
        <p className="hero-description">{profile.introduction}</p>
        <div className="hero-actions flex flex-wrap items-center gap-3">
          <a className="button button-primary" href="#projects">View My Work <Arrow direction="right" /></a>
          <a className="button button-outline" href="#contact">Let’s Connect <Arrow /></a>
        </div>
      </div>
      <figure className="hero-figure">
        <div className="hero-image">
          <picture>
            <img src="/images/hero-960.webp" srcSet="/images/hero-640.webp 640w, /images/hero-960.webp 960w, /images/hero-1200.webp 1200w" sizes="(max-width: 760px) 100vw, 46vw" width="1200" height="1600" alt="Harshal Harad outdoors, wearing a burgundy shirt" fetchPriority="high" />
          </picture>
        </div>
        <figcaption><span>Portrait / Harshal Harad</span><span>01</span></figcaption>
      </figure>
    </div>
    <div className="shell hero-bottom">
      <span>Aspiring Product Manager · Full-Stack Developer</span>
      <a href="#about">Explore portfolio <Arrow direction="down" /></a>
    </div>
  </section>
}

function About() {
  return <section id="about" className="about-section paper-section">
    <div className="shell about-grid" data-reveal>
      <div className="about-copy">
        <Eyebrow number="02">About</Eyebrow>
        <h2>A builder with a <em>product lens.</em></h2>
        {profile.about.map((paragraph) => <p key={paragraph}>{paragraph}</p>)}
      </div>
      <figure className="archive-figure">
        <div className="archive-stage">
          <div className="archive-main"><img src="/images/portrait-800.webp" srcSet="/images/portrait-480.webp 480w, /images/portrait-800.webp 800w" sizes="(max-width: 760px) 65vw, 30vw" width="800" height="1067" alt="Harshal Harad in a white shirt" loading="lazy" /></div>
          <div className="archive-inset"><img src="/images/archive-700.webp" srcSet="/images/archive-360.webp 360w, /images/archive-700.webp 700w" sizes="(max-width: 760px) 35vw, 17vw" width="700" height="933" alt="Harshal Harad seated, wearing a burgundy shirt" loading="lazy" /></div>
        </div>
        <figcaption><span>Personal archive</span><span>02 / 02</span></figcaption>
      </figure>
    </div>
  </section>
}

function Product() {
  return <section id="product" className="product-section">
    <div className="shell product-grid" data-reveal>
      <div>
        <Eyebrow number="03">Product management</Eyebrow>
        <h2>A developing <em>product lens.</em></h2>
        <p className="section-intro">I’m exploring how user needs, clear priorities and technical feasibility come together. These are the questions I’m learning to ask as I build.</p>
      </div>
      <div className="lens-list">
        {productLens.map((step, i) => <details className="lens-item" name="product-lens" open={i === 0} key={step.title}>
          <summary>
            <span className="lens-number">{String(i + 1).padStart(2, '0')}</span>
            <span>{step.title}</span>
            <span className="lens-toggle" aria-hidden="true" />
          </summary>
          <div><p>{step.description}</p></div>
        </details>)}
      </div>
    </div>
  </section>
}

const layers = [
  { label: 'Interface', tools: 'React.js · HTML5 · CSS3 · Tailwind CSS' },
  { label: 'Application', tools: 'Node.js · Express.js · JavaScript' },
  { label: 'Data', tools: 'MongoDB · Mongoose' },
]

function Development() {
  return <>
    <section id="development" className="development-section dark-section">
      <div className="shell development-grid" data-reveal>
        <div>
          <Eyebrow number="04" dark>Full-stack development</Eyebrow>
          <h2>From interface <em>to data.</em></h2>
          <p className="section-intro">My development focus is the MERN stack. I’m strengthening the fundamentals of interfaces, APIs, state management and document-based data.</p>
          <a className="inline-link" href="#skills">Explore the toolkit <Arrow direction="down" /></a>
        </div>
        <div className="layer-diagram" aria-label="Full-stack technology layers">
          <div className="diagram-title">Development layers</div>
          {layers.map((layer, i) => <div className="layer-row" key={layer.label}>
            <span className="layer-index">{String(i + 1).padStart(2, '0')}</span>
            <div><strong>{layer.label}</strong><p>{layer.tools}</p></div>
          </div>)}
        </div>
      </div>
    </section>
    <section id="skills" className="skills-section paper-section">
      <div className="shell" data-reveal>
        <Eyebrow number="05">Skills & technology</Eyebrow>
        <div className="section-heading"><h2>Technical <em>toolkit.</em></h2><p>Technologies I’ve been learning and using through practical projects.</p></div>
        <div className="skills-grid">
          {skills.map((group) => <div className="skill-group" key={group.label}>
            <h3>{group.label}</h3><p>{group.items.join(' · ')}</p>
          </div>)}
        </div>
      </div>
    </section>
  </>
}

function PreviewImage({ project, eager = false }) {
  const [failed, setFailed] = useState(false)
  const wide = project.slug === 'e-commerce'
  return <div className={'project-image' + (wide ? ' project-image-wide' : '')}>
    {project.image && !failed
      ? <img src={project.image} alt={project.imageAlt} width={wide ? 1100 : 900} height={wide ? 580 : 650} loading={eager ? 'eager' : 'lazy'} onError={() => setFailed(true)} />
      : <span className="preview-empty">Project preview unavailable</span>}
  </div>
}

function Projects() {
  const featured = projects[0]
  return <section id="projects" className="projects-section dark-section">
    <div className="shell">
      <div data-reveal>
        <Eyebrow number="06" dark>Projects</Eyebrow>
        <div className="section-heading"><h2>Selected <em>work.</em></h2><p>Practical builds that explore the connection between an idea and a working interface.</p></div>
      </div>
      <article className="featured-project" data-reveal>
        <PreviewImage project={featured} />
        <div className="featured-copy">
          <span className="project-type">Featured / {featured.type}</span>
          <h3>{featured.title}</h3>
          <p>{featured.summary}</p>
          <div className="project-tags">{featured.technologies.slice(0, 3).map((tech) => <span key={tech}>{tech}</span>)}</div>
          <a className="case-link" href={projectHref(featured)}>Read case study <Arrow direction="right" /></a>
        </div>
      </article>
      <div className="project-grid">
        {projects.slice(1).map((project) => <article className="project-card" key={project.slug} data-reveal>
          <PreviewImage project={project} />
          <div className="project-card-copy">
            <span className="project-type">{project.type}</span>
            <h3>{project.title}</h3>
            <p>{project.summary}</p>
            <a className="case-link" href={projectHref(project)}>Read case study <Arrow direction="right" /></a>
          </div>
        </article>)}
      </div>
    </div>
  </section>
}

function Background() {
  const optional = [
    ['Experience', profile.experience],
    ['Certifications', profile.certifications],
    ['Achievements', profile.achievements],
  ].filter(([, items]) => items.length)
  return <section id="background" className="background-section paper-section">
    <div className="shell background-grid" data-reveal>
      <div><Eyebrow number="07">Background</Eyebrow><h2>Education & <em>direction.</em></h2></div>
      <div className="background-detail">
        <span className="detail-label">Education / {profile.education.status}</span>
        <h3>{profile.education.degree}</h3>
        <p>Completed in {profile.education.year}.</p>
        <div className="background-next"><span className="detail-label">Current direction</span><p>Aspiring Product Manager and full-stack developer fresher.</p></div>
        {optional.map(([label, items]) => <div className="background-next" key={label}>
          <span className="detail-label">{label}</span>
          {items.map((item) => <p key={item.title}><strong>{item.title}</strong>{item.detail ? ' · ' + item.detail : ''}</p>)}
        </div>)}
        {profile.resume && <a className="button button-ink resume-link" href={profile.resume} download>Download resume <Arrow direction="down" /></a>}
      </div>
    </div>
  </section>
}

function Contact() {
  return <section id="contact" className="contact-section dark-section">
    <div className="shell" data-reveal>
      <Eyebrow number="08" dark>Contact</Eyebrow>
      <h2>Let’s <em>connect.</em></h2>
      <p>I’m open to development opportunities, product conversations and collaboration.</p>
      <div className="contact-links flex flex-wrap gap-3">
        {profile.email && <a className="button button-primary" href={'mailto:' + profile.email}>Email me <Arrow /></a>}
        {profile.social.map((link, i) => <a key={link.label} className={'button ' + (i === 0 && !profile.email ? 'button-primary' : 'button-outline')} href={link.url} target="_blank" rel="noreferrer">{link.label} <Arrow /></a>)}
      </div>
    </div>
  </section>
}

function Home() {
  return <><Hero /><About /><Product /><Development /><Projects /><Background /><Contact /></>
}

function CaseStudy({ project }) {
  const index = projects.indexOf(project) + 1
  return <article className="case-page">
    <section className="case-hero dark-section">
      <div className="shell">
        <a className="back-link" href={homeLink(projectPath(project), 'projects')}><Arrow direction="right" /> Back to selected work</a>
        <Eyebrow number={String(index).padStart(2, '0')} dark>Project case study</Eyebrow>
        <h1>{project.title}</h1>
        <p className="case-summary">{project.summary}</p>
        <div className="project-tags">{project.technologies.map((tech) => <span key={tech}>{tech}</span>)}</div>
        <PreviewImage project={project} eager />
      </div>
    </section>
    <section className="case-body paper-section">
      <div className="shell case-body-grid">
        <div><Eyebrow number="01">Case study</Eyebrow><h2>Project <em>details.</em></h2></div>
        <div className="case-detail-list">
          <div><h3>The problem</h3><p>{project.problem}</p></div>
          <div><h3>My contribution</h3><p>{project.contribution}</p></div>
          <div><h3>Features</h3><ul>{project.features.map((feature) => <li key={feature}>{feature}</li>)}</ul></div>
          <div><h3>Technology</h3><p>{project.technologies.join(' · ')}</p></div>
          <div className="case-external">
            <a className="button button-ink" href={project.repository} target="_blank" rel="noreferrer">GitHub repository <Arrow /></a>
            {project.live && <a className="button button-light-outline" href={project.live} target="_blank" rel="noreferrer">Supplied live link <Arrow /></a>}
            {project.liveNote && <p className="case-note">{project.liveNote}</p>}
          </div>
        </div>
      </div>
    </section>
    <section className="next-project"><div className="shell">
      <span className="detail-label">Next case study</span>
      <a href={projectHref(projects[index % projects.length])}>{projects[index % projects.length].title} <Arrow direction="right" /></a>
    </div></section>
  </article>
}

function Footer({ route }) {
  return <footer className="site-footer"><div className="shell footer-row">
    <a className="footer-name" href={homeLink(route, 'identity')}>{profile.name}</a>
    <div className="footer-links">{profile.social.map((link) => <a key={link.label} href={link.url} target="_blank" rel="noreferrer">{link.label} <Arrow /></a>)}</div>
    <a className="back-top" href={homeLink(route, 'identity')}>Back to top ↑</a>
  </div></footer>
}

export default function App({ route = '/' }) {
  const project = projects.find((item) => projectPath(item) === route)
  const home = route === '/'
  return <>
    <a className="skip-link" href="#main-content">Skip to content</a>
    {home && <div id="boot-island"><BootScreen /></div>}
    <div id="header-island"><HeaderIsland route={route} /></div>
    <main id="main-content">
      {home ? <Home /> : project ? <CaseStudy project={project} /> : <section className="not-found paper-section"><div className="shell"><h1>Page not found.</h1><a className="inline-link" href="/">Return to portfolio <Arrow direction="right" /></a></div></section>}
    </main>
    <Footer route={route} />
  </>
}
