import { createContext, useContext } from 'react';

// Markdown for the current notes page, supplied by the prerenderer at build
// time (and embedded in the HTML so the browser doesn't fetch it again).
export interface PreloadData {
  pathname?: string;
  markdown?: string;
}

declare global {
  interface Window {
    __GP_PRELOAD__?: PreloadData;
  }
}

export const PreloadContext = createContext<PreloadData>({});

export const usePreload = () => useContext(PreloadContext);
