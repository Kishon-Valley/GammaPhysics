# GammaPhysics

An interactive physics education platform featuring comprehensive notes, simulations, and definitions for university-level physics students.

## Deployment to Vercel

### Prerequisites

- A Vercel account (sign up at [vercel.com](https://vercel.com))
- EmailJS account for the contact form functionality

### Environment Variables

Set up the following environment variables in your Vercel project settings:

- `VITE_EMAILJS_SERVICE_ID`: Your EmailJS service ID
- `VITE_EMAILJS_TEMPLATE_ID`: Your EmailJS template ID
- `VITE_EMAILJS_PUBLIC_KEY`: Your EmailJS public key

### Deployment Steps

1. **Connect your repository to Vercel**
   - Go to [vercel.com](https://vercel.com) and sign in
   - Click "Add New" → "Project"
   - Connect to your Git provider and select the GammaPhysics repository
   - Vercel will automatically detect that this is a Vite project

2. **Configure project settings**
   - Framework Preset: Vite
   - Build Command: `npm run build`
   - Output Directory: `dist`
   - Install Command: `npm install`

3. **Set environment variables**
   - Add the environment variables listed above in the Vercel project settings

4. **Deploy**
   - Click "Deploy"
   - Vercel will build and deploy your application

### Continuous Deployment

Once set up, Vercel will automatically deploy changes when you push to your repository.

## Local Development

```bash
# Install dependencies
npm install

# Start development server
npm run dev

# Build for production
npm run build

# Preview production build
npm run preview
```

## Project Structure

- `/src` - Source code
  - `/components` - React components
  - `/pages` - Page components
  - `/data` - Physics content and definitions
  - `/simulations` - Interactive physics simulations
- `/public` - Static assets and content
- `/api` - Serverless functions for Vercel

## Search engines (prerendering)

`npm run build` does three things:

1. `vite build`: the normal browser bundle, split per page.
2. `vite build --ssr src/entry-server.tsx`: a build-time renderer.
3. `node scripts/prerender.mjs`: renders every page (including all notes in `public/content`) to static HTML in `dist/`, with its own title, description and canonical link, then writes `sitemap.xml`, `robots.txt` and `app-shell.html` (the fallback for unknown URLs).

Page titles and descriptions live in `src/seo.ts`; notes pages take theirs from the markdown heading and first paragraph. Pages under `/practice` and `/topic` are `noindex` until they have real content.

When you add a page, add it to `SEEDS` in `scripts/prerender.mjs` (or link to it from a prerendered page) and give it an entry in `src/seo.ts`.

Visitor analytics: enable **Web Analytics** in the Vercel project settings; the script is already in `index.html`.
