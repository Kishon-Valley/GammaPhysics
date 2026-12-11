import { Link } from 'react-router-dom';
import { SIMULATIONS } from './SimulationPage';

export const SimulationsPage = () => {
  return (
    <div className="max-w-5xl mx-auto">
      <h1 className="mb-2 text-3xl font-bold">Interactive Physics Simulations</h1>
      <p className="mb-8 text-gray-600 dark:text-gray-300">
        Free simulations that run in your browser. Change the inputs and watch the physics respond.
      </p>

      <div className="grid gap-6 sm:grid-cols-2">
        {SIMULATIONS.map((sim) => (
          <Link
            key={sim.slug}
            to={sim.path}
            className="block p-6 transition-shadow bg-white border border-gray-200 rounded-xl hover:shadow-lg dark:bg-gray-800 dark:border-gray-700"
          >
            <h2 className="mb-2 text-xl font-semibold">{sim.title}</h2>
            <p className="text-gray-600 dark:text-gray-300">{sim.blurb}</p>
          </Link>
        ))}
      </div>

      <div className="p-6 mt-10 text-center rounded-xl bg-blue-50 dark:bg-gray-800">
        <h2 className="mb-2 text-xl font-semibold">More animations</h2>
        <p className="mb-4 text-gray-700 dark:text-gray-300">
          Wave types, Newton's laws and more in our animations collection.
        </p>
        <a
          href="https://animations.gammaphysics.app"
          target="_blank"
          rel="noopener noreferrer"
          className="inline-block px-6 py-3 font-medium text-white bg-blue-600 rounded-lg hover:bg-blue-700"
        >
          Open Physics Animations
        </a>
      </div>
    </div>
  );
};

export default SimulationsPage;
