// Build-time renderer used by scripts/prerender.mjs. Not shipped to browsers.
import { StrictMode } from 'react';
import { renderToPipeableStream } from 'react-dom/server';
import { StaticRouter } from 'react-router-dom/server';
import { Writable } from 'node:stream';
import App from './App';
import { PreloadContext, PreloadData } from './contexts/PreloadContext';

export { getPageMeta, fullTitle, canonicalUrl, SITE_URL } from './seo';
export { markdownPathFor } from './utils/contentPaths';

/** Renders a route to HTML, waiting for lazily loaded pages to resolve. */
export function render(url: string, preload: PreloadData = {}): Promise<string> {
  return new Promise((resolve, reject) => {
    let html = '';
    let failed: unknown = null;
    const sink = new Writable({
      write(chunk, _enc, cb) {
        html += chunk.toString();
        cb();
      },
      final(cb) {
        if (failed) reject(failed);
        else resolve(html);
        cb();
      },
    });
    const { pipe, abort } = renderToPipeableStream(
      <StrictMode>
        <PreloadContext.Provider value={preload}>
          <StaticRouter location={url}>
            <App />
          </StaticRouter>
        </PreloadContext.Provider>
      </StrictMode>,
      {
        onAllReady() {
          pipe(sink);
        },
        onShellError(err) {
          reject(err);
        },
        onError(err) {
          failed = err;
        },
      }
    );
    setTimeout(() => abort(new Error(`Prerender timed out: ${url}`)), 20000);
  });
}
