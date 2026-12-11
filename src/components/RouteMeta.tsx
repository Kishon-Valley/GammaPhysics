import { useEffect } from 'react';
import { useLocation } from 'react-router-dom';
import { canonicalUrl, fullTitle, getPageMeta, PageMeta } from '../seo';

function setMeta(selector: string, attr: 'name' | 'property', key: string, value: string) {
  let el = document.head.querySelector<HTMLMetaElement>(selector);
  if (!el) {
    el = document.createElement('meta');
    el.setAttribute(attr, key);
    document.head.appendChild(el);
  }
  el.content = value;
}

/** Applies a page's title, description and canonical link in the browser. */
export function applyPageMeta(pathname: string, meta: PageMeta) {
  const title = fullTitle(meta.title);
  document.title = title;
  setMeta('meta[name="description"]', 'name', 'description', meta.description);
  setMeta('meta[property="og:title"]', 'property', 'og:title', title);
  setMeta('meta[property="og:description"]', 'property', 'og:description', meta.description);
  setMeta('meta[property="og:url"]', 'property', 'og:url', canonicalUrl(pathname));
  setMeta('meta[name="robots"]', 'name', 'robots', meta.noindex ? 'noindex, follow' : 'index, follow');
  let link = document.head.querySelector<HTMLLinkElement>('link[rel="canonical"]');
  if (!link) {
    link = document.createElement('link');
    link.rel = 'canonical';
    document.head.appendChild(link);
  }
  link.href = canonicalUrl(pathname);
}

/** Keeps head tags in sync on client-side navigation. Notes pages refine this once their markdown loads. */
export function RouteMeta() {
  const { pathname } = useLocation();
  useEffect(() => {
    applyPageMeta(pathname, getPageMeta(pathname));
  }, [pathname]);
  return null;
}
