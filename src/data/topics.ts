// Topics with a learning-path page at /topic/<id> (public/content/topics/<id>.md):
// a study plan that orders the notes, rather than a second contents list.
// Other /topic/:id pages are the older thin pages and stay out of search.
export const LEARNING_PATH_IDS = ['mechanics', 'waves', 'quantum'];

// Home page "Popular Topics" cards. `href` is the topic's notes hub (full
// contents); `pathHref` is its learning path.
export const topics = [
  {
    id: 'mechanics',
    title: 'Classical Mechanics',
    description: 'Learn about motion, forces, and energy in physical systems.',
    href: '/classical-mechanics',
    pathHref: '/topic/mechanics',
    image: 'https://images.unsplash.com/photo-1454789476662-53eb23ba5907?auto=format&fit=crop&q=80&w=800',
    simulationAvailable: true
  },
  {
    id: 'waves',
    title: 'Waves & Oscillations',
    description: 'Explore wave phenomena, sound, and light behavior.',
    href: '/content/waves-and-oscillations',
    pathHref: '/topic/waves',
    image: 'https://images.unsplash.com/photo-1462331940025-496dfbfc7564?auto=format&fit=crop&q=80&w=800',
    simulationAvailable: true
  },
  {
    id: 'quantum',
    title: 'Quantum Physics',
    description: 'Discover the fascinating world of quantum mechanics.',
    href: '/content/quantum-physics',
    pathHref: '/topic/quantum',
    image: 'https://images.unsplash.com/photo-1635070041078-e363dbe005cb?auto=format&fit=crop&q=80&w=800',
    simulationAvailable: false
  }
];
