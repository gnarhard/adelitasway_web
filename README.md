# Adelitas Way Official Website

Static site built with [Astro](https://astro.build) and Tailwind CSS v4, hosted on Cloudflare Pages.

## Development

```sh
npm install
npm run dev      # http://localhost:4321
npm run build    # outputs to dist/
npm run preview  # serve dist/ locally
```

## Deploy

Cloudflare Pages build settings:

- Build command: `npm run build`
- Build output directory: `dist`

Cache headers live in `public/_headers`.

### todo
- mailchimp signup form
