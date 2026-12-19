import { Link } from 'react-router-dom';
import fixesCsv from '../../content-review/fixes.csv?raw';
import { parseCsv } from '../utils/csv';

// Rows come from content-review/fixes.csv (date,item,what_changed), newest first.
// Add a row every time a confirmed error in a question or note is fixed.
const FIXES = parseCsv(fixesCsv)
  .filter((r) => r.date && r.item)
  .sort((a, b) => b.date.localeCompare(a.date));

/** /changelog: the public list of errors we have found and fixed. */
export const ChangelogPage = () => (
  <div className="max-w-3xl mx-auto">
    <h1 className="text-3xl font-bold">Corrections log</h1>
    <p className="mt-3 text-gray-700 dark:text-gray-300">
      Mistakes found and fixed in GammaPhysics questions and notes, newest first. Spotted one?{' '}
      <Link to="/contact?page=/changelog" className="text-blue-600 underline dark:text-blue-400">
        Report an error
      </Link>
      .
    </p>
    {FIXES.length === 0 ? (
      <p className="p-4 mt-6 rounded-lg bg-gray-50 dark:bg-gray-800">No corrections logged yet.</p>
    ) : (
      <table className="w-full mt-6 text-sm text-left border-collapse">
        <thead>
          <tr className="border-b border-gray-300 dark:border-gray-600">
            <th scope="col" className="py-2 pr-4">Date</th>
            <th scope="col" className="py-2 pr-4">Item</th>
            <th scope="col" className="py-2">What changed</th>
          </tr>
        </thead>
        <tbody>
          {FIXES.map((f, i) => (
            <tr key={i} className="align-top border-b border-gray-200 dark:border-gray-700">
              <td className="py-2 pr-4 whitespace-nowrap">{f.date}</td>
              <td className="py-2 pr-4">{f.item.startsWith('/') ? <Link to={f.item} className="text-blue-600 underline dark:text-blue-400">{f.item}</Link> : f.item}</td>
              <td className="py-2">{f.what_changed}</td>
            </tr>
          ))}
        </tbody>
      </table>
    )}
  </div>
);

export default ChangelogPage;
