import { defineConfig, fontProviders } from 'astro/config';
import tailwindcss from '@tailwindcss/vite';

// https://astro.build/config
export default defineConfig({
  build: {
    // Single-page site: inlining the CSS removes the only render-blocking request.
    inlineStylesheets: 'always'
  },
  fonts: [
    {
      name: 'Bebas Neue',
      cssVariable: '--font-bebas',
      provider: fontProviders.google(),
      weights: [400],
      styles: ['normal'],
      subsets: ['latin'],
      fallbacks: ['sans-serif']
    }
  ],
  vite: {
    plugins: [tailwindcss()]
  }
});
