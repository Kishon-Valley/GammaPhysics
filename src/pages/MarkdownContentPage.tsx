import { useEffect, useState } from 'react';
import { useLocation, useParams } from 'react-router-dom';
import ReactMarkdown from 'react-markdown';
import remarkMath from 'remark-math';
import remarkGfm from 'remark-gfm';
import rehypeKatex from 'rehype-katex';
import 'katex/dist/katex.min.css';
import { usePreload } from '../contexts/PreloadContext';
import { applyPageMeta } from '../components/RouteMeta';
import { getPageMeta, withPageHeading } from '../seo';
import { markdownPathFor } from '../utils/contentPaths';
import { ReviewStatus } from '../components/ReviewStatus';
import { NotFoundPage } from './NotFoundPage';

const MarkdownContentPage = ({ contentType = '' }) => {
  const { pathname } = useLocation();
  const preload = usePreload();
  const preloaded = preload.pathname === pathname ? preload.markdown ?? '' : '';
  const [content, setContent] = useState(preloaded);
  const [error, setError] = useState<string | null>(null);
  // No notes file at this URL: show the site's 404 page (which is noindex).
  const [missing, setMissing] = useState(false);
  const params = useParams();

  useEffect(() => {
    if (content) applyPageMeta(pathname, getPageMeta(pathname, content));
  }, [content, pathname]);

  useEffect(() => {
    if (preloaded) {
      setContent(preloaded);
      return;
    }
    const fetchContent = async () => {
      try {
        const { sectionId, subsectionId } = params;
        const pathType = contentType || pathname.split('/')[1];
        const contentPath = markdownPathFor(pathType, sectionId, subsectionId);

        if (!contentPath) {
          setError(`Unknown content type: ${pathType}\n\nCurrent URL: ${pathname}`);
          return;
        }

        const response = await fetch(contentPath);
        if (response.status === 404) {
          setMissing(true);
          return;
        }
        if (!response.ok) {
          throw new Error(`Failed to fetch content: ${response.status} ${response.statusText}\nPath: ${contentPath}`);
        }

        const text = await response.text();
        
        // A missing file comes back as the site's HTML shell (status 200), not a 404.
        if (text.trim().toLowerCase().startsWith('<!doctype html')) {
          setMissing(true);
          return;
        }

        setContent(text);
        setError(null);
      } catch (err) {
        console.error('Error fetching content:', err);
        setError(err instanceof Error ? err.message : 'Failed to load content');
      }
    };

    setContent('');
    setMissing(false);
    fetchContent();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [pathname, contentType, preloaded]);

  if (missing) return <NotFoundPage />;

  if (error) {
    return (
      <div className="p-4 text-red-600 bg-red-50 dark:bg-red-900 dark:text-red-100 rounded-lg">
        <h2 className="text-xl font-bold mb-2">Error Loading Content</h2>
        <pre className="whitespace-pre-wrap">{error}</pre>
      </div>
    );
  }

  if (!content) {
    return (
      <div className="p-4">
        <div className="animate-pulse">
          <div className="h-4 bg-gray-200 rounded w-3/4 mb-4"></div>
          <div className="h-4 bg-gray-200 rounded w-1/2 mb-4"></div>
          <div className="h-4 bg-gray-200 rounded w-5/6"></div>
        </div>
      </div>
    );
  }

  return (
    <div className="py-4 sm:p-8">
      <ReviewStatus pathname={pathname} />
      <div className="prose prose-lg dark:prose-invert max-w-none">
        <ReactMarkdown 
          remarkPlugins={[remarkGfm, remarkMath]}
          rehypePlugins={[rehypeKatex]}
        >
          {withPageHeading(pathname, content)}
        </ReactMarkdown>
      </div>
    </div>
  );
};

export default MarkdownContentPage;
