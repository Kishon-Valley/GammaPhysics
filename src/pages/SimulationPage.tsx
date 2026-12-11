import { lazy, Suspense, useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { ShareSim } from '../components/ShareSim';

export const SIMULATIONS = [
  {
    slug: 'free-fall',
    path: '/free-fall',
    title: 'Free Fall with Air Resistance',
    blurb: 'Change gravity, mass, height and drag, and watch live position, velocity and energy graphs.',
  },
  {
    slug: 'oscillations',
    path: '/simulations/oscillations',
    title: 'Simple Harmonic Motion & Oscillations',
    blurb: 'Explore amplitude, frequency and damping in an oscillating system.',
  },
  {
    slug: 'newtonian-mechanics',
    path: '/simulations/newtonian-mechanics',
    title: "Newton's Laws: Forces & Motion",
    blurb: 'Apply forces, change mass and friction, and see how objects respond.',
  },
  {
    slug: 'conservation-laws',
    path: '/simulations/conservation-laws',
    title: 'Conservation of Energy & Momentum',
    blurb: 'Watch energy and momentum transfer in collisions.',
  },
] as const;

export const SCENES = {
  oscillations: lazy(() =>
    import('../simulations/Oscillations/OscillationsSimulation').then((m) => ({ default: m.OscillationsSimulation }))
  ),
  'newtonian-mechanics': lazy(() =>
    import('../simulations/NewtonianMechanics/EnhancedNewtonianSimulation').then((m) => ({
      default: m.EnhancedNewtonianSimulation,
    }))
  ),
  'conservation-laws': lazy(() =>
    import('../simulations/ConservationLaws/ConservationLawsSimulation').then((m) => ({
      default: m.ConservationLawsSimulation,
    }))
  ),
};

type SceneSlug = keyof typeof SCENES;

/** Page wrapper for a 3D simulation. The simulation itself only renders in the browser, after mount. */
export const SimulationPage = ({ slug }: { slug: SceneSlug }) => {
  const sim = SIMULATIONS.find((s) => s.slug === slug)!;
  const Scene = SCENES[slug];
  const [mounted, setMounted] = useState(false);
  useEffect(() => setMounted(true), []);

  return (
    <div>
      <Link to="/simulations" className="text-sm text-blue-600 hover:underline dark:text-blue-400">
        ← All simulations
      </Link>
      <h1 className="mt-2 mb-2 text-3xl font-bold">{sim.title}</h1>
      <p className="mb-6 text-gray-600 dark:text-gray-300">{sim.blurb}</p>
      {mounted ? (
        <Suspense fallback={<p className="py-24 text-center text-gray-500">Loading simulation…</p>}>
          <Scene />
        </Suspense>
      ) : (
        <p className="py-24 text-center text-gray-500">Loading simulation…</p>
      )}
      <ShareSim slug={sim.slug} path={sim.path} title={sim.title} />
    </div>
  );
};

export default SimulationPage;
