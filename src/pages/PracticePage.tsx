import { Link, useParams } from 'react-router-dom';

const TOPIC_LINKS: Record<string, { title: string; notes: string }> = {
  classical: { title: 'Classical Mechanics', notes: '/classical-mechanics' },
  waves: { title: 'Waves & Oscillations', notes: '/content/waves-and-oscillations' },
  em: { title: 'Electromagnetism', notes: '/content/electromagnetism' },
  quantum: { title: 'Quantum Physics', notes: '/content/quantum-physics' },
  light: { title: 'Light', notes: '/content/light' },
};

/** Placeholder until the practice bank ships; kept out of search (noindex). */
export const PracticePage = () => {
  const { topic = '' } = useParams();
  const info = TOPIC_LINKS[topic];

  return (
    <div className="max-w-2xl px-4 py-12 mx-auto text-center">
      <h1 className="mb-4 text-3xl font-bold">
        {info ? `${info.title} Practice Problems` : 'Practice Problems'}
      </h1>
      <p className="mb-8 text-lg text-gray-600 dark:text-gray-300">
        Exam-style practice problems with worked solutions are being written now. In the meantime, review the notes or
        try an interactive simulation.
      </p>
      <div className="flex flex-wrap justify-center gap-4">
        {info && (
          <Link to={info.notes} className="px-6 py-3 font-medium text-white bg-blue-600 rounded-lg hover:bg-blue-700">
            Study the {info.title} notes
          </Link>
        )}
        <Link
          to="/simulations"
          className="px-6 py-3 font-medium text-blue-700 border border-blue-600 rounded-lg hover:bg-blue-50 dark:text-blue-300 dark:hover:bg-gray-800"
        >
          Try a simulation
        </Link>
      </div>
    </div>
  );
};

export default PracticePage;
