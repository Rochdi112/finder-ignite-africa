# Finder Ignite Africa

Corporate website for Finder, presenting fire safety and detection products,
solutions and industry references across Africa.

Built with TanStack Start, React and TypeScript, server-rendered through Vite.

## Pages

| Route | Content |
| --- | --- |
| `/` | Home |
| `/products` | Product catalogue |
| `/solutions` | Solutions by need |
| `/industries` | Sector references |
| `/projects` | Project portfolio |
| `/about` | Company |
| `/contact` | Contact form |
| `/sitemap.xml` | Generated sitemap |

## Stack

- **Framework** — TanStack Start (file-based routing, SSR)
- **UI** — React, TypeScript, Tailwind CSS, Radix UI primitives
- **Forms** — React Hook Form with resolver validation
- **Build and runtime** — Vite, Bun
- **Quality** — ESLint, Prettier

## Layout

```
src/
├── routes/        one file per page, plus __root.tsx and the sitemap
├── components/    shared UI
├── hooks/         custom React hooks
├── lib/           helpers
├── assets/        images and static files
├── router.tsx     router setup
└── server.ts      server entry
```

## Running it

```bash
bun install
bun run dev          # development server
bun run build        # production build
bun run preview      # serve the build
bun run lint         # ESLint
bun run format       # Prettier
```

## Author

Sabir Rochdi — Casablanca, Morocco
[linkedin.com/in/sabir-rochdi](https://www.linkedin.com/in/sabir-rochdi/)
