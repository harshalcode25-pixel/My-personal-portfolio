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
  { id: 'development', label: 'Development' },
  { id: 'projects', label: 'Work' },
]

export const skills = [
  { label: 'Language', items: ['JavaScript'] },
  { label: 'Frontend', items: ['React.js', 'Tailwind CSS'] },
  { label: 'Backend', items: ['Node.js', 'Express.js'] },
  { label: 'Database', items: ['MongoDB'] },
  { label: 'State management', items: ['Redux Toolkit'] },
  { label: 'Tools & deployment', items: ['Git', 'GitHub', 'Vercel', 'Render'] },
]

export const projects = [
  {
    slug: 'e-commerce', title: 'E-Commerce Website', type: 'Full-stack exploration',
    summary: 'A responsive storefront for browsing products, managing a cart and placing an order.',
    problem: 'Make it easier for shoppers to discover products, narrow their choices and manage an order.',
    features: ['Product listing and search', 'Category-based filtering', 'Cart and quantity controls', 'Order placement workflow', 'Responsive layout'],
    technologies: ['React.js', 'Tailwind CSS', 'JavaScript', 'Node.js', 'Express.js', 'MongoDB', 'Redux'],
    image: '/images/e-commerce.webp',
    imageAlt: 'E-commerce storefront with a product carousel and search navigation',
    gallery: [
      { src: '/images/e-commerce.webp', alt: 'E-commerce storefront with a product carousel and search navigation' },
      { src: '/images/e-commerce-showcase.webp', alt: 'Product catalog grid showing luxury watches with pricing', caption: 'Product catalog grid' },
      { src: '/images/e-commerce-detail.webp', alt: 'Product detail page for Rolex Submariner Date with Add to Cart button', caption: 'Product detail page' },
      { src: '/images/e-commerce-cart.webp', alt: 'Shopping cart page with item quantity controls and checkout button', caption: 'Shopping cart & checkout' },
      { src: '/images/e-commerce-products.webp', alt: 'Products management table with Create, Edit and Delete controls', caption: 'Product management table' },
    ],
    repository: 'https://github.com/harshalcode25-pixel/E-Commers-Website',
    live: 'https://e-commers-website-rust.vercel.app/',
    liveNote: 'The supplied live URL displayed a differently named storefront when checked. The preview is from the project repository.',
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
