# LinkedIn Post Generator

## Overview

A French-language SaaS application for generating professional LinkedIn posts using AI. The platform helps users create engaging LinkedIn content in seconds, featuring a modern interface with authentication, multiple pricing tiers, and a content generation system.

## User Preferences

Preferred communication style: Simple, everyday language.

## System Architecture

### Frontend Architecture

**Framework & Build System**
- React 18 with TypeScript for type-safe component development
- Vite as the build tool and dev server for fast HMR and optimized production builds
- Wouter for lightweight client-side routing (replacing React Router)
- Custom Vite plugins for Replit integration (cartographer, dev-banner, runtime error overlay)

**State Management & Data Fetching**
- TanStack Query (React Query) v5 for server state management and caching
- Custom query client with configured defaults (no refetch on window focus, infinite stale time)
- Context API for authentication state via AuthContext
- Form state managed by React Hook Form with Zod validation

**UI Component System**
- Shadcn UI component library (New York style variant) with Radix UI primitives
- Tailwind CSS for utility-first styling with custom design tokens
- Design system follows modern SaaS aesthetics inspired by Linear, Notion, and Stripe
- LinkedIn brand colors (blue #221 83% 53%) used as primary accent
- Custom CSS variables for theming with light/dark mode support
- Inter font family for body text, with display font fallbacks

**Component Architecture**
- Feature-based component organization under `client/src/components/`
- Reusable UI primitives in `client/src/components/ui/`
- Page components in `client/src/pages/`
- Path aliases configured: `@/` for client src, `@shared/` for shared schema

### Backend Architecture

**Server Framework**
- Express.js with TypeScript for REST API
- ESM module system throughout the codebase
- Custom middleware for request logging with response time tracking
- Centralized error handling middleware

**Authentication & Session Management**
- Passport.js with Local Strategy for email/password authentication
- Express-session for session management with configurable store
- Scrypt-based password hashing with salting for security
- Session secret from environment variables
- In-memory session store (MemoryStore) for development
- Support for PostgreSQL session store via connect-pg-simple in production

**Storage Layer**
- Abstracted storage interface (`IStorage`) for data operations
- In-memory implementation (`MemStorage`) for development/testing
- Designed to be swapped with PostgreSQL implementation for production
- User management: getUser, getUserByEmail, createUser operations

**Route Protection**
- Custom `ProtectedRoute` component for client-side route guards
- Redirects unauthenticated users to `/auth`
- Loading states during authentication check
- Server-side authentication via Passport deserializeUser

### Data Schema & Validation

**Database Schema (Drizzle ORM)**
- PostgreSQL as the target database (via @neondatabase/serverless)
- Drizzle ORM for type-safe database operations
- Schema definition in `shared/schema.ts` for code sharing between client/server
- Users table with: id (UUID), email (unique), name, password (hashed), createdAt
- Migration files managed in `./migrations` directory

**Validation Layer**
- Zod schemas for runtime type validation
- Drizzle-Zod integration for automatic schema generation from database models
- Shared validation schemas between client and server
- Form validation via @hookform/resolvers/zod

### Build & Deployment

**Development Workflow**
- Concurrent dev server: Vite frontend + tsx-watched backend
- TypeScript compilation checking via `npm run check`
- Database schema push via `npm run db:push`

**Production Build**
- Frontend: Vite build outputting to `dist/public`
- Backend: esbuild bundling server code to `dist/index.js` with ESM format
- Platform-specific bundling (Node.js target, external packages)
- Single production command starts the Express server serving static assets

**Environment Configuration**
- DATABASE_URL required for PostgreSQL connection
- SESSION_SECRET required for session encryption
- Trust proxy enabled for deployment behind reverse proxies

## External Dependencies

### Third-Party Services
- **Neon Database**: Serverless PostgreSQL hosting (@neondatabase/serverless)
- **Google Fonts**: Inter font family delivery

### Core Libraries
- **Authentication**: passport, passport-local, express-session, connect-pg-simple
- **Database**: drizzle-orm, drizzle-kit, @neondatabase/serverless
- **Validation**: zod, drizzle-zod, @hookform/resolvers
- **UI Components**: @radix-ui/* (18+ component primitives), lucide-react icons
- **State Management**: @tanstack/react-query, react-hook-form
- **Styling**: tailwindcss, autoprefixer, class-variance-authority, clsx, tailwind-merge
- **Date Handling**: date-fns with French locale support
- **Carousel**: embla-carousel-react
- **Routing**: wouter
- **Icons**: react-icons (LinkedIn, X social icons)

### Development Tools
- **Build**: vite, @vitejs/plugin-react, esbuild, tsx
- **Replit Plugins**: @replit/vite-plugin-cartographer, @replit/vite-plugin-dev-banner, @replit/vite-plugin-runtime-error-modal
- **Type Safety**: TypeScript with strict mode enabled

### Design System References
The application follows design principles from:
- Linear: Clean typography and subtle animations
- Notion: Friendly color palette
- Stripe: Restrained elegance
- French tech SaaS aesthetic with professional yet approachable feel