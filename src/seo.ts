// Page titles, descriptions and indexing rules, shared by the browser app
// (RouteMeta) and the build-time prerenderer (scripts/prerender.mjs).
import { findCourse } from './data/apCourses';
import { LEARNING_PATH_IDS } from './data/topics';

export const SITE_URL = 'https://www.gammaphysics.app';
export const SITE_NAME = 'GammaPhysics';
const DEFAULT_DESCRIPTION =
  'Free interactive physics: clear notes, simulations and definitions for high school, AP Physics and intro college physics.';

export interface PageMeta {
  title: string;
  description: string;
  noindex?: boolean;
}

const STATIC_META: Record<string, PageMeta> = {
  '/ap-physics-pass': {
    title: 'AP Physics Exam Pass: Extra AP Physics 1 & 2 Practice',
    description: 'Extra AP-style practice questions for every AP Physics 1 and 2 unit, each with a worked explanation and checked by a person. One-time payment, no subscription.',
  },
  '/terms': { title: 'Terms of Use', description: 'Terms of use for GammaPhysics and the AP Physics Exam Pass.' },
  '/privacy': { title: 'Privacy Policy', description: 'What GammaPhysics collects, why, and how to ask us to delete it.' },
  '/teachers': {
    title: 'AP Physics Teachers: Free Simulations, Practice & Printables',
    description: 'Free AP Physics 1 and 2 classroom resources: embeddable simulations, unit study guides, checked practice questions and printable sheets. No student accounts or data.',
  },
  '/changelog': {
    title: 'Corrections Log',
    description: 'Mistakes found and fixed in GammaPhysics practice questions and notes, newest first.',
    // Thin until corrections are logged.
    noindex: true,
  },
  '/pass': { title: 'Your AP Physics Exam Pass', description: DEFAULT_DESCRIPTION },
  '/pass/restore': { title: 'Sign in to your AP Physics Exam Pass', description: DEFAULT_DESCRIPTION },
  '/': {
    title: 'GammaPhysics: Free Interactive Physics Notes & Simulations',
    description: DEFAULT_DESCRIPTION,
  },
  '/concepts': {
    title: 'Physics Concepts: Mechanics, Waves, Electromagnetism, Light & Quantum',
    description:
      'Browse physics by topic: classical mechanics, waves and oscillations, electromagnetism, light and quantum physics, with notes, definitions and simulations.',
  },
  '/definitions': {
    title: 'Physics Definitions & Formulas Glossary (276 Terms)',
    description:
      'A searchable glossary of 276 physics terms with short definitions and key formulas, from acceleration to quantum field theory.',
  },
  '/simulations': {
    title: 'Free Interactive Physics Simulations',
    description:
      'Interactive physics simulations you can run in your browser: free fall with air resistance, oscillations, Newtonian mechanics and conservation laws.',
  },
  '/free-fall': {
    title: 'Free Fall Simulation with Air Resistance',
    description:
      'Interactive free fall simulation: change gravity, mass, height and air resistance, and watch live position, velocity, acceleration and energy graphs.',
  },
  '/simulations/oscillations': {
    title: 'Simple Harmonic Motion & Oscillations Simulation',
    description:
      'Interactive oscillations simulation: explore simple harmonic motion, damping, amplitude and frequency with live graphs.',
  },
  '/simulations/newtonian-mechanics': {
    title: "Newton's Laws Simulation: Forces & Motion",
    description:
      "Interactive Newtonian mechanics simulation: apply forces, change mass and friction, and see Newton's laws of motion in action.",
  },
  '/simulations/conservation-laws': {
    title: 'Conservation of Energy & Momentum Simulation',
    description:
      'Interactive simulation of conservation of energy and momentum: collisions, kinetic and potential energy, and momentum transfer.',
  },
  '/classical-mechanics': {
    title: 'Classical Mechanics Notes: Kinematics, Dynamics, Energy & More',
    description:
      'Classical mechanics notes: kinematics, Newton’s laws, work and energy, momentum, rotation, oscillations and gravitation.',
  },
  '/content/waves-and-oscillations': {
    title: 'Waves & Oscillations Notes',
    description: 'Notes on wave fundamentals, wave propagation, superposition, interference, sound and electromagnetic waves.',
  },
  '/content/electromagnetism': {
    title: 'Electromagnetism Notes: Fields, Circuits, Magnetism & Induction',
    description: 'Electromagnetism notes: electric fields, current and circuits, magnetostatics, induction and Maxwell’s equations.',
  },
  '/content/quantum-physics': {
    title: 'Quantum Physics Notes',
    description: 'Introductory quantum physics notes: wave–particle duality, the photoelectric effect, atomic models and more.',
  },
  '/content/light': {
    title: 'Light & Optics Notes: Geometrical, Physical & Quantum Optics',
    description: 'Notes on the nature of light, geometrical and physical optics, light–matter interaction and applications.',
  },
  '/donate': {
    title: 'Support GammaPhysics',
    description: 'Help keep GammaPhysics free for students everywhere.',
  },
  '/contact': {
    title: 'Contact GammaPhysics',
    description: 'Questions, corrections or suggestions? Get in touch with the GammaPhysics team.',
  },
};

// Thin pages, or pages without real content yet. (Duplicate index pages are
// handled by CANONICAL_ALIASES; the notes under those paths stay indexable.)
const NOINDEX_PREFIXES = ['/practice', '/topic', '/embed', '/pass', '/print'];

/**
 * Notes well beyond high-school and AP level. They stay on the site, labelled
 * "University level", but are kept out of search so the site's index is led by
 * its AP-level pages.
 */
const UNIVERSITY_PREFIXES = [
  '/quantum-physics/mathematical-foundations-of-quantum-mechanics',
  '/quantum-physics/postulates-of-quantum-mechanics',
  '/quantum-physics/quantum-dynamics-and-formalism',
  '/quantum-physics/quantum-systems-in-1d-and-3d',
  '/quantum-physics/angular-momentum-and-spin',
  '/quantum-physics/approximation-methods',
  '/quantum-physics/identical-particles-and-manybody-systems',
  '/quantum-physics/introduction-to-quantum-information-optional',
  '/electromagnetism/maxwells-equations',
  '/electromagnetism/advanced-topics',
  '/electromagnetism/dc-circuits/network-theorems',
  '/electromagnetism/magnetostatics/magnetic-circuits',
  '/waves-and-oscillations/advanced-topics',
  '/classical-mechanics/non-inertial-frames',
  '/classical-mechanics/special-topics',
];

export function isUniversityLevel(pathname: string): boolean {
  return UNIVERSITY_PREFIXES.some((p) => pathname === p || pathname.startsWith(p + '/'));
}

/** Paths that are duplicates of a canonical page. */
export const CANONICAL_ALIASES: Record<string, string> = {
  '/content/classical-mechanics': '/classical-mechanics',
  '/waves-and-oscillations': '/content/waves-and-oscillations',
  '/electromagnetism': '/content/electromagnetism',
  '/quantum-physics': '/content/quantum-physics',
};

const GREEK: Record<string, string> = {
  alpha: "α", beta: "β", gamma: "γ", delta: "δ", Delta: "Δ", epsilon: "ε", varepsilon: "ε", theta: "θ",
  lambda: "λ", mu: "μ", nu: "ν", pi: "π", rho: "ρ", sigma: "σ", Sigma: "Σ", tau: "τ", phi: "φ",
  omega: "ω", Omega: "Ω", cdot: "·", times: "×", approx: "≈", propto: "∝", to: "→", rightarrow: "→",
};

/** Plain-text reading of simple inline maths, e.g. "\Delta U = Q + W" becomes ΔU = Q + W. */
function mathToText(tex: string): string {
  const text = tex
    .replace(/\\(?:text|mathrm|mathbf|vec)\{([^{}]*)\}/g, "$1")
    .replace(/\\frac\{([^{}]*)\}\{([^{}]*)\}/g, "$1/$2")
    .replace(/\\([A-Za-z]+)\s*/g, (m, name: string) => GREEK[name] ?? m)
    .replace(/\^\{?([0-9a-z+-]+)\}?/gi, "^$1")
    .replace(/_\{([^{}]*)\}/g, "$1")
    .replace(/_/g, "")
    .replace(/[{}]/g, "")
    .trim();
  // Anything still containing a command is too complex for a description.
  return /\\/.test(text) ? " " : text;
}

function stripMarkdown(md: string): string {
  return md
    .replace(/```[\s\S]*?```/g, ' ')
    .replace(/\$\$[\s\S]*?\$\$/g, ' ')
    .replace(/\$([^$\n]*)\$/g, (_m, tex: string) => mathToText(tex))
    .replace(/!\[[^\]]*\]\([^)]*\)/g, ' ')
    .replace(/\[([^\]]*)\]\([^)]*\)/g, '$1')
    .replace(/<[^>]+>/g, ' ')
    .replace(/[*_`>#|]/g, '')
    .replace(/\s+/g, ' ')
    .trim();
}

function truncate(text: string, max = 158): string {
  if (text.length <= max) return text;
  const cut = text.slice(0, max);
  return cut.slice(0, cut.lastIndexOf(' ')).replace(/[,;:.\s]+$/, '') + '…';
}

function titleFromSlug(slug: string): string {
  return slug
    .split('-')
    .map((w) => (w.length > 2 ? w[0].toUpperCase() + w.slice(1) : w))
    .join(' ');
}

/** Metadata for a notes page, derived from its markdown. */
const GENERIC_HEADINGS = /^(introduction|overview|summary|contents|table of contents|conclusion|key concepts)$/i;

function decodeEntities(s: string): string {
  return s
    .replace(/&larr;|&rarr;/g, '')
    .replace(/&amp;/g, '&')
    .replace(/&nbsp;/g, ' ')
    .replace(/&[a-z]+;/g, '');
}

// A heading as plain text, e.g. "Nature of Light : Electromagnetic Spectrum" → "Nature of Light: Electromagnetic Spectrum".
const cleanHeading = (h: string) => stripMarkdown(decodeEntities(h)).replace(/\s+:\s+/, ': ');
// Whether a heading names the page (not a generic section name, not too long, not ALL CAPS).
const usableHeading = (h?: string): h is string =>
  !!h && !GENERIC_HEADINGS.test(h) && h.length <= 90 && h !== h.toUpperCase();

/** A notes page's title: its H1, else its first heading if that names the page, else the URL. */
function titleFromMarkdown(pathname: string, markdown: string): string {
  const slugTitle = titleFromSlug((pathname.split('/').pop() ?? '').replace(/^(waves|light)-/, ''));
  const h1 = markdown.match(/^#\s+(.+)$/m)?.[1];
  const first = markdown.match(/^#{1,6}\s+(.+)$/m)?.[1];
  return [h1, first].map((h) => (h ? cleanHeading(h) : undefined)).find(usableHeading) ?? slugTitle;
}

/**
 * Many notes start at "##", so the page had no <h1>. Give it one that matches
 * the page title: promote the first heading when it is the title, otherwise
 * insert the title just above the first heading (below any "Back to" link).
 */
export function withPageHeading(pathname: string, markdown: string): string {
  if (/^#[ \t]+\S/m.test(markdown)) return markdown;
  const title = titleFromMarkdown(pathname, markdown);
  const first = markdown.match(/^#{2,6}\s+(.+)$/m);
  if (!first || first.index === undefined) return `# ${title}\n\n${markdown}`;
  if (cleanHeading(first[1]) === title) {
    return markdown.slice(0, first.index) + `# ${first[1]}` + markdown.slice(first.index + first[0].length);
  }
  return markdown.slice(0, first.index) + `# ${title}\n\n` + markdown.slice(first.index);
}

export function metaFromMarkdown(pathname: string, markdown: string): PageMeta {
  const title = titleFromMarkdown(pathname, markdown);

  // First real paragraph of prose: skip headings, images, maths blocks, tables, rules and short link lines.
  const paragraph = markdown
    .split(/\n\s*\n|\n(?=#)/)
    .map((p) => p.trim())
    .filter((p) => p && !/^(#|!|\$\$|\||---|\*\*\*)/.test(p))
    .map((p) => stripMarkdown(decodeEntities(p.split('\n').filter((l) => !l.trim().startsWith('#')).join(' '))))
    .find((p) => p.length >= 60 && !/^back to\b/i.test(p) && !/\s[,.;:)]|\(\s/.test(p));
  const description = truncate(paragraph ?? `${title}: clear physics notes with worked examples on GammaPhysics.`);
  return { title, description };
}

export function isNoindex(pathname: string): boolean {
  if (CANONICAL_ALIASES[pathname]) return true;
  // The learning paths are real pages; the other /topic/:id pages are thin.
  const topic = pathname.match(/^\/topic\/([^/]+)$/);
  if (topic && LEARNING_PATH_IDS.includes(topic[1])) return false;
  if (isUniversityLevel(pathname)) return true;
  return NOINDEX_PREFIXES.some((p) => pathname === p || pathname.startsWith(p + '/'));
}

export function canonicalUrl(pathname: string): string {
  const path = CANONICAL_ALIASES[pathname] ?? pathname;
  return SITE_URL + (path === '/' ? '/' : path.replace(/\/+$/, ''));
}

/** Metadata for any route. Notes pages pass their markdown for a precise title. */
export function getPageMeta(pathname: string, markdown?: string): PageMeta {
  const clean = pathname !== '/' ? pathname.replace(/\/+$/, '') : pathname;
  let meta: PageMeta;
  const [, first, second, extra] = clean.split('/');
  const course = !extra ? findCourse(first) : undefined;
  const unit = course && second ? course.units.find((u) => u.slug === second) : undefined;
  if (course && !second) meta = { title: `${course.title}: Free Study Guide by Unit`, description: course.description };
  else if (course && unit)
    meta = {
      // The exam weight lives in the description: in the title it pushed most units past 70 characters.
      title: `${course.shortTitle} Unit ${unit.number}: ${unit.title}`,
      description: truncate(`${course.shortTitle} Unit ${unit.number} study guide (${unit.weight} of the exam). ${unit.summary}`),
    };
  else if (first === 'practice' && second && extra) {
    // /practice/:course/:unit
    const pCourse = findCourse(second);
    const pUnit = pCourse?.units.find((u) => u.slug === extra);
    meta = pCourse && pUnit
      ? {
          title: `${pCourse.shortTitle} Unit ${pUnit.number} Practice: ${pUnit.title}`,
          description: truncate(`AP-style multiple-choice practice for ${pCourse.shortTitle} Unit ${pUnit.number}, ${pUnit.title}, with worked explanations.`),
        }
      : { title: 'Physics Practice Problems', description: DEFAULT_DESCRIPTION };
  } else if (STATIC_META[clean]) meta = STATIC_META[clean];
  // (Static entries win: a contents page may be prerendered with its markdown too.)
  else if (markdown) meta = metaFromMarkdown(clean, markdown);
  else if (STATIC_META[CANONICAL_ALIASES[clean]]) meta = STATIC_META[CANONICAL_ALIASES[clean]];
  else if (clean.startsWith('/practice')) meta = { title: 'Physics Practice Problems (Coming Soon)', description: DEFAULT_DESCRIPTION };
  else meta = { title: titleFromSlug(clean.split('/').pop() ?? SITE_NAME), description: DEFAULT_DESCRIPTION };
  return { ...meta, noindex: meta.noindex || isNoindex(clean) };
}

/** Longest title (with the " | GammaPhysics" suffix) before search results usually cut it off. */
const MAX_TITLE_WITH_SUFFIX = 65;

export function fullTitle(title: string): string {
  if (title.includes(SITE_NAME)) return title;
  const withSuffix = `${title} | ${SITE_NAME}`;
  // Long titles drop the brand rather than lose their meaningful end.
  return withSuffix.length <= MAX_TITLE_WITH_SUFFIX ? withSuffix : title;
}
