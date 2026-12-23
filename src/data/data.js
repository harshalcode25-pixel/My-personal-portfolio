export const profile = {
  name: 'Harshal Harad',
  focus: 'Aspiring Product Manager & Full-Stack Developer',
  introduction: 'I’m an aspiring Product Manager and early-career full-stack developer with a BSc in Information Technology. I’m interested in understanding users, framing problems and building practical web experiences.',
  about: [
    'I’m at the beginning of my software development journey. I enjoy learning through hands-on projects, from shaping an interface to understanding the data and logic behind it.',
    'I’m curious about the product decisions around a build. Who is it for? What problem matters most? How can a team communicate the solution clearly? Those questions guide what I want to learn next.',
  ],
  education: { degree: 'BSc in Information Technology', year: '2026', status: 'Completed' },
  email: '',
  resume: '',
  experience: [],
  certifications: [],
  achievements: [],
  social: [
    { label: 'LinkedIn', url: 'https://www.linkedin.com/in/harshal-harad-913698429/' },
    { label: 'GitHub', url: 'https://github.com/harshalcode25-pixel' },
    { label: 'Instagram', url: 'https://www.instagram.com/harshal_harad_25/' },
  ],
}

export const navigation = [
  { id: 'about', label: 'About' },
  { id: 'product', label: 'Product' },
  { id: 'development', label: 'Development' },
  { id: 'projects', label: 'Work' },
]

export const productLens = [
  { title: 'Understand the user', description: 'Start with the people using the product, their goals and the friction they encounter.' },
  { title: 'Frame the problem', description: 'Describe the need clearly and identify which part of the experience is worth addressing first.' },
  { title: 'Explore a solution', description: 'Connect a useful interface with a technically feasible approach, then make the idea tangible.' },
  { title: 'Learn and refine', description: 'Use feedback and further practice to question assumptions and improve the experience.' },
]

export const skills = [
  { label: 'Language', items: ['JavaScript'] },
  { label: 'Frontend', items: ['HTML5', 'CSS3', 'React.js', 'Tailwind CSS'] },
  { label: 'Backend', items: ['Node.js', 'Express.js'] },
  { label: 'Database', items: ['MongoDB', 'Mongoose'] },
  { label: 'State management', items: ['Redux', 'Context API'] },
  { label: 'Tools & deployment', items: ['Git', 'GitHub', 'Postman', 'Vercel', 'Render'] },
]

export const projects = [
  {
    slug: 'e-commerce', title: 'E-Commerce Website', type: 'Full-stack exploration',
    summary: 'A responsive storefront for browsing products, managing a cart and placing an order.',
    problem: 'Make it easier for shoppers to discover products, narrow their choices and manage an order.',
    contribution: 'I developed the shopping interface and explored its connection to the MERN application workflow.',
    features: ['Product listing and search', 'Category-based filtering', 'Cart and quantity controls', 'Order placement workflow', 'Responsive layout'],
    technologies: ['React.js', 'Tailwind CSS', 'JavaScript', 'Node.js', 'Express.js', 'MongoDB', 'Redux'],
    image: '/images/e-commerce.webp',
    imageAlt: 'E-commerce storefront with a product carousel and search navigation',
    repository: 'https://github.com/harshalcode25-pixel/E-Commers-Website',
    live: 'https://e-commers-website-tau.vercel.app/',
    liveNote: 'The supplied live URL displayed a differently named storefront when checked. The preview is from the project repository.',
  },
  {
    slug: 'calculator', title: 'Calculator Application', type: 'JavaScript experiment',
    summary: 'A browser calculator for basic mathematical operations with a responsive interface.',
    problem: 'Provide a simple browser interface for everyday calculations.',
    contribution: 'I created the calculator interface and the JavaScript logic for basic operations.',
    features: ['Basic mathematical operations', 'Interactive calculator controls'],
    technologies: ['HTML5', 'CSS3', 'JavaScript'],
    image: '/images/calculator.webp',
    imageAlt: 'Calculator application with a display and round operation buttons',
    repository: 'https://github.com/harshalcode25-pixel/Calculator-App-Project',
  },
  {
    slug: 'tic-tac-toe', title: 'Tic-Tac-Toe Game', type: 'JavaScript experiment',
    summary: 'An interactive browser game built to practice application logic and user interactions.',
    problem: 'Create a playable version of Tic-Tac-Toe in the browser.',
    contribution: 'I built the game interface and its interaction logic using web fundamentals.',
    features: ['Interactive game board', 'Game logic', 'Reset control'],
    technologies: ['HTML5', 'CSS3', 'JavaScript'],
    image: '/images/tic-tac-toe.webp',
    imageAlt: 'Tic-Tac-Toe game board with a reset control',
    repository: 'https://github.com/harshalcode25-pixel/Tic-Tac-Toe-Game-Project',
  },
]

export function projectPath(project) {
  return '/projects/' + project.slug + '/'
}

export function projectHref(project) {
  return typeof window !== 'undefined' && window.location.protocol === 'file:'
    ? '?project=' + encodeURIComponent(project.slug)
    : projectPath(project)
}
