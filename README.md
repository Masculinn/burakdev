# burakdev

![A snapshot of my personal app](/public/assets/pwa/burakdev-desktop-screenshot.png)

My personal web app for blogging and portfolio. Built at the top of latest traditional Typescript, React, Next.js, Node.js, shadcn/ui, TailwindCSS and Supabase on the backend with a pendulum.

### Latest Specs:

- **Type Safety**: [Typescript](https://www.typescriptlang.org/)
- **Framework**: [Next.js(pages router)](https://nextjs.org/)
- **UI Framework**: [React](https://react.dev/)
- **Scripting**: [Node.JS](https://nodejs.org/)
- **Design System**: [Shadcn](https://ui.shadcn.com/)
- **Styling/CSS**: [TailwindCSS](https://tailwindcss.com/)
- **Rendering Strategy**: [Static Generation(SSG)](https://nextjs.org/docs/basic-features/data-fetching/get-static-props)
- **Database**: [Supabase/Postgres](https://supabase.com/)
- **Deployment/Hosting**: [Netlify](https://www.netlify.com/)
- **CI/CD**: [Netlify](https://www.netlify.com/)
- **Animation**: [Motion Provider](https://docs.motionprovider.dev/)
- **CDN**: [Imgix](https://imgix.com/)
- **Image processing**: [Sharp](https://sharp.pixelplumbing.com/)
- **Analytics**: [GA](https://analytics.google.com/)
- **Linter**: [Biome](https://biomejs.dev/)
- **Formatter**: [Prettier](https://prettier.io/)

### Interactive demos

The editor saves a standalone MDX block for each illustration.

```mdx
<Iframe src="https://justcodebase.netlify.app/demos/easing" width="100" height="420" title="Linear vs. ease-out" />
```

The static export includes a link and a reserved space. The first visible portion of that space triggers a single iframe request. The skeleton stays until the corresponding frame sends `justcodebase:ready` through the `DemoReady` component in justcodesessions. The frame stays mounted across scrolling. The caption links to the standalone demo even if the script fails.

Only the exact origin `https://justcodebase.netlify.app` embeds by default. Other valid HTTP(S) URLs render as links. To test locally, use `NEXT_PUBLIC_DEMO_ORIGIN=http://localhost:44283` in both the editor and blog, restart them and use local demo URLs in test content. Deploy the demo before publishing the post and rebuilding the blog.

Run `node --import tsx --test scripts/iframe.test.mjs` to check the static markup. After changing `iconsMap` in `src/lib/getIcon.ts`, run `npm run sync:tags` from the sibling editor-app to refresh the draft suggestions.

### Latest Articles

- [Is React(tanstack) Query Too Biased? Deep dive: Real Life Data Fetching Practices — Chapter 1](https://burakdev.com/blogs/is-react-tanstack-query-too-biased-deep-dive-real-life-data-fetching-practices-chapter-1)
- [TypeScript Discriminated Unions and Generics: Complete Guide with Examples](https://burakdev.com/blogs/blogs/typescript-discriminated-unions-and-generics-complete-guide-with-examples)

### License

---

- Feel free for the inspiration.
- Kindly please avoid directly copying it.
- Crediting the author is much appreciated.

---

_Copyright (c) 2025 Burak Bilen_
