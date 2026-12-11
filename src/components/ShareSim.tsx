import { useState } from 'react';
import { SITE_URL } from '../seo';

/** Teacher sharing: Google Classroom share link and an iframe embed code. */
export const ShareSim = ({ slug, path, title }: { slug: string; path: string; title: string }) => {
  const [showEmbed, setShowEmbed] = useState(false);
  const [copied, setCopied] = useState(false);
  const pageUrl = SITE_URL + path;
  const embedCode = `<iframe src="${SITE_URL}/embed/simulations/${slug}" width="834" height="504" style="border:0;max-width:100%" title="${title} (GammaPhysics)" allowfullscreen></iframe>`;

  const copy = async () => {
    try {
      await navigator.clipboard.writeText(embedCode);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      setShowEmbed(true); // clipboard blocked: let them copy by hand
    }
  };

  return (
    <section className="p-4 mt-8 border border-gray-200 rounded-xl dark:border-gray-700" aria-label="Share this simulation">
      <h2 className="mb-3 font-semibold">For teachers</h2>
      <div className="flex flex-wrap gap-3">
        <a
          href={`https://classroom.google.com/share?url=${encodeURIComponent(pageUrl)}`}
          target="_blank"
          rel="noopener noreferrer"
          className="px-4 py-2 text-sm font-medium text-white bg-green-700 rounded-lg hover:bg-green-800"
        >
          Share to Google Classroom
        </a>
        <button type="button" onClick={copy} className="px-4 py-2 text-sm font-medium border border-gray-300 rounded-lg hover:bg-gray-50 dark:border-gray-600 dark:hover:bg-gray-800">
          {copied ? 'Embed code copied' : 'Copy embed code'}
        </button>
        <button type="button" onClick={() => setShowEmbed((s) => !s)} className="px-2 py-2 text-sm text-blue-600 underline dark:text-blue-400">
          {showEmbed ? 'Hide code' : 'Show code'}
        </button>
      </div>
      {showEmbed && (
        <textarea
          readOnly
          value={embedCode}
          onFocus={(e) => e.currentTarget.select()}
          className="w-full p-2 mt-3 font-mono text-xs border border-gray-300 rounded dark:bg-gray-900 dark:border-gray-600"
          rows={3}
          aria-label="Embed code"
        />
      )}
      <p className="mt-3 text-xs text-gray-500 dark:text-gray-400">
        Free to use in your classroom. The simulation collects no student data.
      </p>
    </section>
  );
};
