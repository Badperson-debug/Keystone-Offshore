# Keystone Offshore Inc — Corporate Website

## Overview

This is a corporate website for **Keystone Offshore Inc**, a fictional deepwater ocean-infrastructure company. The site serves as a multi-page marketing and investor relations platform featuring pages for company information (Who We Are), services (What We Do), Sustainability, Investors, Newsroom, Careers, and a Contact form. The contact form is the only interactive backend feature, storing inquiries in a PostgreSQL database.

## User Preferences

Preferred communication style: Simple, everyday language.

## System Architecture

### Frontend
- **Framework**: React 18 with TypeScript
- **Routing**: Wouter (lightweight client-side router)
- **Styling**: Tailwind CSS with CSS variables for theming, using the shadcn/ui component library (new-york style)
- **State Management**: TanStack React Query for server state; local React state for UI
- **Forms**: React Hook Form with Zod validation (via `@hookform/resolvers`)
- **Animations**: Framer Motion for page transitions and scroll animations
- **3D Graphics**: React Three Fiber + Three.js + Drei for the hero section ocean/platform visualization
- **Build Tool**: Vite with React plugin
- **Path Aliases**: `@/` maps to `client/src/`, `@shared/` maps to `shared/`

### Backend
- **Runtime**: Node.js with Express
- **Language**: TypeScript, executed via `tsx`
- **API**: Single REST endpoint (`POST /api/contact`) for contact form submissions
- **Validation**: Zod schemas (shared between client and server via `shared/schema.ts`)
- **Build**: esbuild for server bundling, Vite for client bundling (orchestrated by `script/build.ts`)

### Data Storage
- **Database**: PostgreSQL (required via `DATABASE_URL` environment variable)
- **ORM**: Drizzle ORM with `drizzle-kit` for schema management
- **Schema Location**: `shared/schema.ts` — contains `contactInquiries` and `users` tables
- **Migration Strategy**: Push-based (`drizzle-kit push` via `npm run db:push`)

### Project Structure
```
client/           → React frontend (Vite-based SPA)
  src/
    components/   → Reusable UI components (Navigation, Footer, HeroScene)
    components/ui/→ shadcn/ui primitives
    pages/        → Route-level page components
    hooks/        → Custom React hooks
    lib/          → Utilities, constants, query client config
server/           → Express backend
  index.ts        → App entry point, middleware setup
  routes.ts       → API route registration
  storage.ts      → Database access layer (repository pattern)
  db.ts           → Drizzle + pg Pool setup
  vite.ts         → Vite dev server middleware integration
  static.ts       → Production static file serving
shared/           → Code shared between client and server
  schema.ts       → Drizzle table definitions + Zod validation schemas
script/           → Build scripts
migrations/       → Drizzle migration output directory
```

### Development vs Production
- **Development**: `npm run dev` runs the Express server with Vite middleware for HMR. The Vite dev server handles client assets and injects HMR websocket.
- **Production**: `npm run build` builds the client with Vite and bundles the server with esbuild into `dist/`. `npm start` serves the built output.

### Key Design Patterns
- **Shared Schema**: Drizzle table definitions and Zod validation schemas live in `shared/schema.ts`, ensuring type safety and validation consistency between frontend and backend.
- **Storage Interface**: `server/storage.ts` uses a repository pattern with an `IStorage` interface, making it straightforward to swap implementations.
- **API Client**: `client/src/lib/queryClient.ts` provides a centralized `apiRequest` helper and configurable query functions for TanStack Query.

## External Dependencies

### Required Services
- **PostgreSQL Database**: Required. Connection via `DATABASE_URL` environment variable. Used for storing contact form submissions. Tables are managed via Drizzle ORM.

### Key NPM Packages
- **UI**: shadcn/ui components (Radix UI primitives), Tailwind CSS, Framer Motion, Lucide icons
- **3D**: `@react-three/fiber`, `@react-three/drei`, `three`
- **Data**: `drizzle-orm`, `drizzle-zod`, `pg`, `@tanstack/react-query`
- **Server**: `express`, `connect-pg-simple`, `express-session`
- **Validation**: `zod`, `zod-validation-error`, `@hookform/resolvers`
- **Fonts**: Google Fonts (Inter, Plus Jakarta Sans, Space Grotesk) loaded via CDN in `index.html`

### Replit-Specific
- `@replit/vite-plugin-runtime-error-modal` — Runtime error overlay in development
- `@replit/vite-plugin-cartographer` and `@replit/vite-plugin-dev-banner` — Dev-only Replit integrations (conditionally loaded)