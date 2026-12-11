import { lazy, Suspense, useEffect, useState } from 'react';
import { useParams } from 'react-router-dom';
import { SCENES, SIMULATIONS } from './SimulationPage';
import { SITE_URL } from '../seo';

const FreeFallAnimation = lazy(() => import('../components/FreeFallAnimation'));

/** A simulation on its own, for <iframe> embedding. Rendered only in the browser. */
export const EmbedPage = () => {
  const { slug = '' } = useParams();
  const sim = SIMULATIONS.find((s) => s.slug === slug);
  const Scene = slug === 'free-fall' ? FreeFallAnimation : SCENES[slug as keyof typeof SCENES];
  const [mounted, setMounted] = useState(false);
  useEffect(() => setMounted(true), []);

  if (!sim || !Scene) {
    return <p className="p-6 text-center">This simulation could not be found.</p>;
  }

  return (
    <div className="p-2">
      {mounted ? (
        <Suspense fallback={<p className="py-24 text-center text-gray-500">Loading simulation…</p>}>
          <Scene />
        </Suspense>
      ) : (
        <p className="py-24 text-center text-gray-500">Loading simulation…</p>
      )}
      <p className="mt-2 text-xs text-right text-gray-500">
        <a href={SITE_URL + sim.path} target="_blank" rel="noopener noreferrer" className="underline">
          {sim.title} · GammaPhysics
        </a>
      </p>
    </div>
  );
};

export default EmbedPage;
