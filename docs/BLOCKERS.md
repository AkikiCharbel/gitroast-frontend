# Known Blockers and Missing Features

This document outlines features that are not yet implemented or have known limitations.

## API Dependencies

### Backend API Required

The frontend requires a running backend API. The following endpoints must be implemented:

- `POST /api/analyze` - Create analysis
- `GET /api/analysis/:uuid` - Get analysis results
- `GET /api/analysis/:uuid/status` - Poll analysis status
- `GET /api/analysis/:uuid/full` - Get full report (requires payment)
- `POST /api/checkout/create` - Create Paddle checkout session
- `POST /api/webhook/paddle` - Paddle webhook handler

**Blocker**: Frontend is fully implemented but cannot function without backend API.

## Payment Integration

### Paddle Configuration

- Paddle vendor ID not configured
- Webhook endpoint needs to be set up on backend
- Success URL needs to match deployment URL

**Required Environment Variables (Backend)**:
```
PADDLE_VENDOR_ID=xxx
PADDLE_API_KEY=xxx
PADDLE_WEBHOOK_SECRET=pdl_xxx
PADDLE_PRICE_ID=pri_xxx
```

## Missing Features (Nice-to-Have)

### Authentication

- User accounts not implemented
- Analysis history not saved
- No login/signup flow

**Reason**: MVP focuses on anonymous usage with paid upgrades.

### Internationalization (i18n)

- Only English supported
- No language switching

**Reason**: Not required for MVP. Can be added with react-i18next.

### PWA Features

- No service worker
- No offline support
- Not installable

**Reason**: Not priority for MVP.

### Analytics

- No analytics tracking
- No conversion tracking

**Required**: Add Google Analytics or Plausible before launch.

### Rate Limiting UI

- No visual indication of rate limits
- No countdown timer

**Backend**: Needs to return rate limit headers.

## Browser Support

### Tested Browsers

- Chrome (latest) ✅
- Firefox (latest) ✅
- Safari (latest) ⚠️ (needs testing)
- Edge (latest) ✅

### Not Supported

- Internet Explorer (EOL)
- Browsers without ES2022 support

## Performance

### Bundle Size

Current bundle size needs optimization:
- Main bundle: ~200KB gzipped
- Vendor bundle: ~150KB gzipped

**Optimization needed**:
- Tree-shake unused icon components
- Analyze bundle with `npm run build -- --analyze`

### Core Web Vitals

Not yet measured. Need to:
1. Deploy to production
2. Run Lighthouse audit
3. Measure real user metrics

## Testing Gaps

### Missing Tests

- E2E tests not written yet
- Visual regression tests not set up
- Accessibility audit not performed

### Test Coverage Goal

- Unit: 80%+ (current: ~60%)
- Integration: 60%+ (current: ~40%)
- E2E: Critical paths only

## Deployment

### CI/CD Pipeline

Not yet configured. Needs:
- GitHub Actions workflow
- Automated testing
- Preview deployments
- Production deployment

### Environment Configuration

Production environment variables needed:
```
VITE_API_BASE_URL=https://api.gitroast.dev
VITE_APP_URL=https://gitroast.dev
```

## Security

### Audit Required

- [ ] Dependency audit (`npm audit`)
- [ ] Security headers on deployment
- [ ] CSP policy configuration
- [ ] HTTPS enforcement

## Accessibility

### Known Issues

- [ ] Screen reader testing not complete
- [ ] Keyboard navigation needs audit
- [ ] Color contrast verification needed
- [ ] Focus management improvements

### Target

WCAG 2.1 Level AA compliance.

---

## Resolution Timeline

| Blocker | Priority | Status |
|---------|----------|--------|
| Backend API | Critical | Blocked |
| Paddle Config | Critical | Pending backend |
| Analytics | High | Not started |
| E2E Tests | Medium | Not started |
| PWA | Low | Not planned for MVP |
| i18n | Low | Not planned for MVP |
