# Architecture Documentation

## Overview

GitRoast Frontend is a Single Page Application (SPA) built with React and TypeScript. The architecture follows enterprise patterns used by companies like Meta, Airbnb, and Google.

## Design Decisions

### Why SPA over SSR?

- **Simple navigation**: Only 4-5 core pages
- **Client-side state**: Analysis results persist across navigation
- **Fast interactions**: No page reloads during status polling
- **Time-to-market**: Faster development without SSR complexity

### State Management Strategy

#### TanStack Query (Server State)
- Handles all async API data
- Built-in caching with 5-minute stale time
- Automatic background refetching
- Polling for analysis status

#### Zustand (UI State)
- Toast notifications
- Modal state
- Global loading states
- Minimal boilerplate

### Component Architecture

#### Feature-Based Organization
```
features/
├── landing/
│   ├── components/
│   ├── hooks/
│   └── LandingPage.tsx
├── analysis/
│   ├── components/
│   ├── hooks/
│   └── AnalysisResultsPage.tsx
└── checkout/
    ├── hooks/
    └── CheckoutSuccessPage.tsx
```

Benefits:
- Self-contained features
- Easy to add/remove features
- Clear ownership and boundaries

#### Component Types

1. **UI Components** (`/components/ui/`)
   - Primitive, reusable components
   - Based on shadcn/ui patterns
   - Fully customizable via variants

2. **Layout Components** (`/components/layout/`)
   - Page structure components
   - Header, Footer, PageLayout

3. **Feature Components** (`/features/*/components/`)
   - Feature-specific components
   - Composed from UI components

### Data Flow

```
User Action
    ↓
React Component
    ↓
React Query Hook (useAnalysis, etc.)
    ↓
API Endpoint Function
    ↓
Axios Client
    ↓
Backend API
    ↓
Response cached in React Query
    ↓
Component re-renders with new data
```

### Error Handling Strategy

#### Global Errors
- Axios interceptors catch 4xx/5xx errors
- Toast notifications via Zustand store
- ErrorBoundary catches render errors

#### Local Errors
- Component-level error states from React Query
- Form validation errors via Zod
- Inline error messages

### Performance Optimizations

1. **Code Splitting**
   - Lazy loading for full report view
   - Vendor chunk separation

2. **Caching**
   - React Query staleTime: 5 minutes
   - Cache invalidation on mutation

3. **Bundle Optimization**
   - Tailwind CSS purging
   - Tree-shaking enabled

## Security Considerations

### Input Validation
- Client-side validation with Zod
- Sanitized inputs before API calls

### API Communication
- HTTPS only in production
- No sensitive data in URL params
- Error messages don't expose internals

### XSS Prevention
- React's built-in escaping
- No dangerouslySetInnerHTML usage
- Content Security Policy ready

## Testing Strategy

### Test Pyramid

```
        E2E Tests (Critical paths)
       /                        \
      /  Integration Tests       \
     /   (Feature flows)          \
    /                              \
   /     Unit Tests                 \
  /      (Utils, Components)         \
 /_______________________________________\
```

### What to Test

- **Unit**: Pure functions, isolated components
- **Integration**: Feature flows, hook behavior
- **E2E**: Critical user journeys

### MSW for Mocking

All API calls are mocked with MSW for:
- Predictable test data
- Offline development
- Fast test execution

## Future Considerations

### Potential Improvements

1. **SSR/SSG**: Next.js migration for better SEO
2. **Authentication**: User accounts and saved analyses
3. **Real-time**: WebSocket for analysis progress
4. **PWA**: Offline support and installability
5. **i18n**: Internationalization support

### Scalability

The current architecture supports:
- Multiple developers working on separate features
- Adding new analysis categories
- Expanding to new payment providers
- White-label customization
