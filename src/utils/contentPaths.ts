/**
 * Maps a notes URL to its markdown file. Shared by MarkdownContentPage and
 * the build-time prerenderer. (Light "applications" pages have no sectionId,
 * so they resolve to the historical `light/undefined/` folder holding their files.)
 */
export function markdownPathFor(pathType: string, sectionId?: string, subsectionId?: string): string | null {
  switch (pathType) {
    case 'mechanics':
    case 'classical-mechanics':
      // A section overview (e.g. /classical-mechanics/kinematics) is <section>.md next to its folder.
      if (!subsectionId) return `/content/classical-mechanics/${sectionId}.md`;
      return `/content/classical-mechanics/${sectionId}/${subsectionId}.md`;
    case 'waves':
    case 'waves-and-oscillations':
      return `/content/waves-and-oscillations/${sectionId}/waves-${subsectionId}.md`;
    case 'electromagnetism':
      return `/content/electromagnetism/${sectionId}/${subsectionId}.md`;
    case 'quantum-physics':
      return `/content/quantum-physics/${sectionId}/${subsectionId}.md`;
    case 'thermodynamics':
      return `/content/thermodynamics/${sectionId}/${subsectionId}.md`;
    case 'modern-physics':
      return `/content/modern-physics/${sectionId}/${subsectionId}.md`;
    case 'light':
      return `/content/light/${sectionId}/light-${subsectionId}.md`;
    case 'topic':
      // Topic learning paths, e.g. /topic/mechanics (see LEARNING_PATH_IDS in data/topics.ts).
      return `/content/topics/${sectionId}.md`;
    default:
      return null;
  }
}
