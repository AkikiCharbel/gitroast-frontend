# GitRoast Frontend

AI-powered GitHub Profile Analyzer built with React, TypeScript, and Tailwind CSS.

## Tech Stack

- **Framework**: React 19 + TypeScript 5
- **Build Tool**: Vite 7
- **Styling**: Tailwind CSS 4 + shadcn/ui components
- **State Management**: TanStack Query v5 + Zustand
- **Forms**: React Hook Form + Zod
- **Routing**: React Router v6
- **HTTP Client**: Axios
- **Testing**: Vitest + React Testing Library + Playwright

## Getting Started

### Prerequisites

- Node.js 18+
- npm or yarn

### Installation

```bash
# Clone the repository
git clone <repository-url>
cd gitroast-frontend

# Install dependencies
npm install

# Copy environment variables
cp .env.example .env

# Start development server
npm run dev
```

### Environment Variables

Create a `.env` file in the root directory:

```env
VITE_API_BASE_URL=http://localhost:8000/api
VITE_APP_NAME=GitRoast
VITE_APP_URL=http://localhost:3000
```

## Available Scripts

```bash
# Development
npm run dev          # Start dev server on port 3000

# Build
npm run build        # Build for production
npm run preview      # Preview production build

# Testing
npm run test         # Run tests in watch mode
npm run test:run     # Run tests once
npm run test:coverage # Run tests with coverage

# E2E Testing
npm run test:e2e     # Run Playwright tests
npm run test:e2e:ui  # Run Playwright with UI

# Code Quality
npm run lint         # Run ESLint
npm run lint:fix     # Fix ESLint errors
npm run format       # Format with Prettier
npm run format:check # Check formatting
npm run type-check   # Run TypeScript type checking
```

## Project Structure

```
src/
├── api/                    # API client & endpoints
│   ├── client.ts           # Axios instance with interceptors
│   └── endpoints/          # API endpoint functions
│
├── components/
│   ├── ui/                 # Reusable UI components (shadcn/ui)
│   ├── layout/             # Layout components (Header, Footer)
│   ├── analysis/           # Analysis-specific components
│   └── common/             # Common components (Error, Loading)
│
├── features/               # Feature-based modules
│   ├── landing/            # Landing page feature
│   ├── analysis/           # Analysis feature
│   └── checkout/           # Checkout feature
│
├── hooks/                  # Global custom hooks
├── lib/                    # Utility functions
├── store/                  # Zustand stores
├── styles/                 # Global styles
├── types/                  # TypeScript types
├── test/                   # Test setup
└── mocks/                  # MSW mock handlers
```

## Architecture

### State Management

- **Server State**: TanStack Query for API data caching and synchronization
- **UI State**: Zustand for global UI state (toasts, modals)
- **Form State**: React Hook Form for form management

### API Integration

All API calls go through the configured Axios client with:
- Automatic error handling
- Request/response interceptors
- Type-safe endpoints

### Styling

Uses Tailwind CSS with custom theme configuration:
- Custom color palette (score colors, brand colors)
- Dark mode by default
- Custom animations
- Component variants via class-variance-authority

## Testing

### Unit Tests

```bash
npm run test
```

Tests are written with Vitest and React Testing Library. Located alongside the files they test with `.test.ts` or `.test.tsx` extension.

### E2E Tests

```bash
npm run test:e2e
```

End-to-end tests use Playwright and are located in the `e2e/` directory.

## Code Quality

### ESLint

Configured with enterprise-grade TypeScript rules, React hooks rules, and Prettier integration.

### Prettier

Configured with semicolons, single quotes, and Tailwind CSS class sorting.

### Pre-commit Hooks

Husky + lint-staged runs ESLint and Prettier on every commit.

## Documentation

- [Architecture](./docs/ARCHITECTURE.md) - Design decisions and patterns
- [Components](./docs/COMPONENTS.md) - Component API documentation
- [Blockers](./docs/BLOCKERS.md) - Known issues and missing features

## License

Proprietary - All rights reserved
