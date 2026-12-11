import { useEffect } from 'react';
import { Link } from 'react-router-dom';

export const NotFoundPage = () => {
  useEffect(() => {
    document.title = 'Page not found | GammaPhysics';
    let robots = document.head.querySelector<HTMLMetaElement>('meta[name="robots"]');
    if (!robots) {
      robots = document.createElement('meta');
      robots.name = 'robots';
      document.head.appendChild(robots);
    }
    robots.content = 'noindex';
  }, []);

  return (
    <div className="max-w-xl px-4 py-16 mx-auto text-center">
      <h1 className="mb-4 text-3xl font-bold">Page not found</h1>
      <p className="mb-8 text-gray-600 dark:text-gray-300">That page doesn't exist or has moved.</p>
      <div className="flex flex-wrap justify-center gap-4">
        <Link to="/concepts" className="px-6 py-3 font-medium text-white bg-blue-600 rounded-lg hover:bg-blue-700">
          Browse topics
        </Link>
        <Link to="/simulations" className="px-6 py-3 font-medium text-blue-700 border border-blue-600 rounded-lg hover:bg-blue-50 dark:text-blue-300 dark:hover:bg-gray-800">
          Try a simulation
        </Link>
      </div>
    </div>
  );
};

export default NotFoundPage;
