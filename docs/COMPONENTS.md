# Component Documentation

## UI Components

### Button

A versatile button component with multiple variants and sizes.

```tsx
import { Button } from '@/components/ui/button';

// Default
<Button>Click me</Button>

// Variants
<Button variant="default">Primary</Button>
<Button variant="secondary">Secondary</Button>
<Button variant="outline">Outline</Button>
<Button variant="ghost">Ghost</Button>
<Button variant="destructive">Destructive</Button>
<Button variant="roast">Roast Me</Button>

// Sizes
<Button size="sm">Small</Button>
<Button size="default">Default</Button>
<Button size="lg">Large</Button>
<Button size="xl">Extra Large</Button>
<Button size="icon"><Icon /></Button>

// As child (for links)
<Button asChild>
  <a href="/link">Link Button</a>
</Button>
```

### Card

Container component for content sections.

```tsx
import { Card, CardHeader, CardTitle, CardDescription, CardContent, CardFooter } from '@/components/ui/card';

<Card>
  <CardHeader>
    <CardTitle>Card Title</CardTitle>
    <CardDescription>Card description text</CardDescription>
  </CardHeader>
  <CardContent>
    Main content goes here
  </CardContent>
  <CardFooter>
    Footer actions
  </CardFooter>
</Card>
```

### Input

Form input component with error state support.

```tsx
import { Input } from '@/components/ui/input';

<Input placeholder="Enter text" />
<Input type="email" />
<Input error={true} /> // Shows error styling
```

### Progress

Progress bar for showing completion status.

```tsx
import { Progress } from '@/components/ui/progress';

<Progress value={75} />
<Progress value={75} showScoreColor /> // Uses score color based on value
```

### Badge

Small label component for status indicators.

```tsx
import { Badge } from '@/components/ui/badge';

<Badge>Default</Badge>
<Badge variant="success">Success</Badge>
<Badge variant="warning">Warning</Badge>
<Badge variant="error">Error</Badge>
```

## Analysis Components

### ScoreCircle

Circular score display with animated progress.

```tsx
import { ScoreCircle } from '@/components/analysis/ScoreCircle';

<ScoreCircle score={75} />
<ScoreCircle score={75} size="sm" />
<ScoreCircle score={75} size="lg" />
<ScoreCircle score={75} showLabel={false} />
<ScoreCircle score={75} animated={false} />
```

### CategoryScores

Horizontal bar chart for category breakdown.

```tsx
import { CategoryScores } from '@/components/analysis/CategoryScores';

<CategoryScores
  scores={{
    profile: 85,
    projects: 72,
    consistency: 68,
    technical: 78,
    community: 65,
  }}
/>
```

### DealBreakerCard

Card showing a critical issue with fix suggestion.

```tsx
import { DealBreakerCard } from '@/components/analysis/DealBreakerCard';

<DealBreakerCard
  dealBreaker={{
    issue: "No profile README",
    why_it_matters: "Recruiters look for this first",
    fix: "Create a username/username repository"
  }}
  index={0}
/>
```

### ShareButton

Social sharing button with dialog.

```tsx
import { ShareButton } from '@/components/analysis/ShareButton';

<ShareButton
  score={75}
  username="torvalds"
  analysisId="550e8400-e29b-41d4-a716-446655440000"
/>
```

## Common Components

### LoadingSpinner

Loading indicator with optional text.

```tsx
import { LoadingSpinner, PageLoader } from '@/components/common/LoadingSpinner';

<LoadingSpinner />
<LoadingSpinner size="lg" text="Loading..." />
<PageLoader /> // Full page loader
```

### ErrorBoundary

Catches and displays React errors gracefully.

```tsx
import { ErrorBoundary } from '@/components/common/ErrorBoundary';

<ErrorBoundary>
  <ComponentThatMightError />
</ErrorBoundary>

// With custom fallback
<ErrorBoundary fallback={<CustomErrorUI />}>
  <ComponentThatMightError />
</ErrorBoundary>
```

### SEOHead

Updates document head for SEO.

```tsx
import { SEOHead } from '@/components/common/SEOHead';

<SEOHead title="Page Title" />
<SEOHead analysis={analysisData} /> // For analysis pages
```

## Layout Components

### PageLayout

Main layout wrapper with header and footer.

```tsx
// Used in App.tsx routing
<Route element={<PageLayout />}>
  <Route path="/" element={<LandingPage />} />
</Route>
```

### Header

Top navigation bar.

```tsx
import { Header } from '@/components/layout/Header';

<Header />
```

### Footer

Bottom footer with links.

```tsx
import { Footer } from '@/components/layout/Footer';

<Footer />
```

## Hooks

### useAnalysis

Fetch analysis results.

```tsx
import { useAnalysis } from '@/features/analysis/hooks';

const { data, isLoading, isError, error } = useAnalysis(uuid);
```

### useAnalysisStatus

Poll analysis status during processing.

```tsx
import { useAnalysisStatus } from '@/features/analysis/hooks';

const { data } = useAnalysisStatus(uuid);
// Automatically polls every 2 seconds until completed
```

### useCreateAnalysis

Create new analysis.

```tsx
import { useCreateAnalysis } from '@/features/analysis/hooks';

const mutation = useCreateAnalysis();
mutation.mutate({ username: 'torvalds' });
```

### useCheckout

Create checkout session.

```tsx
import { useCheckout } from '@/features/checkout/hooks';

const checkout = useCheckout();
checkout.mutate({ analysis_id: uuid });
// Automatically redirects to Stripe
```

### useToast

Show toast notifications.

```tsx
import { useToast } from '@/store/uiStore';

const { showSuccess, showError, showWarning, showInfo } = useToast();
showSuccess('Operation completed!');
showError('Something went wrong');
```
