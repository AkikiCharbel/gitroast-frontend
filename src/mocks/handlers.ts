import { http, HttpResponse } from 'msw';
import { API_BASE_URL } from '@/lib/constants';

/**
 * Mock analysis data
 */
const mockAnalysis = {
  id: '550e8400-e29b-41d4-a716-446655440000',
  username: 'testuser',
  status: 'completed',
  overall_score: 73,
  score_level: 'good',
  score_label: 'Good',
  category_scores: {
    profile: 85,
    projects: 72,
    consistency: 68,
    technical: 78,
    community: 65,
  },
  first_impression: 'A recruiter would see: experienced developer with solid fundamentals.',
  deal_breakers: [
    {
      issue: 'No profile README',
      why_it_matters: 'Recruiters look for this first',
      fix: 'Create a username/username repository with README.md',
    },
    {
      issue: 'Top projects have no descriptions',
      why_it_matters: 'Impossible to understand at a glance',
      fix: 'Add clear descriptions to your top 5 repositories',
    },
    {
      issue: '45-day gap in contributions',
      why_it_matters: 'Raises questions about consistency',
      fix: 'Maintain regular commit activity',
    },
  ],
  is_paid: false,
  created_at: '2024-01-15T10:30:00Z',
};

/**
 * MSW handlers for API mocking
 */
export const handlers = [
  // Health check
  http.get(`${API_BASE_URL}/health`, () => {
    return HttpResponse.json({
      status: 'healthy',
      timestamp: new Date().toISOString(),
      services: {
        database: 'connected',
        redis: 'connected',
        github: 'available',
        ai: 'available',
      },
    });
  }),

  // Create analysis
  http.post(`${API_BASE_URL}/analyze`, async ({ request }) => {
    const body = await request.json() as { username: string };
    return HttpResponse.json({
      data: {
        id: mockAnalysis.id,
        username: body.username,
        status: 'pending',
        created_at: new Date().toISOString(),
      },
    }, { status: 202 });
  }),

  // Get analysis status
  http.get(`${API_BASE_URL}/analysis/:uuid/status`, () => {
    return HttpResponse.json({
      data: {
        id: mockAnalysis.id,
        status: 'completed',
        progress: 100,
        redirect: `/api/analysis/${mockAnalysis.id}`,
      },
    });
  }),

  // Get analysis (free tier)
  http.get(`${API_BASE_URL}/analysis/:uuid`, () => {
    return HttpResponse.json({
      data: mockAnalysis,
      meta: {
        free_tier: true,
        full_report_available: true,
      },
    });
  }),

  // Get full analysis (paid tier)
  http.get(`${API_BASE_URL}/analysis/:uuid/full`, ({ params }) => {
    const analysis = { ...mockAnalysis, is_paid: true };
    if (!analysis.is_paid) {
      return HttpResponse.json(
        { message: 'Payment required for full report' },
        { status: 402 },
      );
    }
    return HttpResponse.json({
      data: {
        ...analysis,
        summary: 'Your profile shows an experienced developer...',
        categories: {
          profile: {
            score: 85,
            issues: ['No custom status'],
            recommendations: ['Add a status message'],
            details: 'Your profile is mostly complete...',
          },
          projects: {
            score: 72,
            issues: ['Missing descriptions'],
            recommendations: ['Add descriptions to repos'],
            details: 'Your projects need better documentation...',
          },
          consistency: {
            score: 68,
            issues: ['Contribution gaps'],
            recommendations: ['Commit more regularly'],
            details: 'Your contribution pattern shows gaps...',
          },
          technical: {
            score: 78,
            issues: ['Limited language diversity'],
            recommendations: ['Explore new technologies'],
            details: 'Strong technical foundation...',
          },
          community: {
            score: 65,
            issues: ['Low community engagement'],
            recommendations: ['Participate in discussions'],
            details: 'Room for improvement in community involvement...',
          },
        },
        top_projects_analysis: [],
        improvement_checklist: [
          {
            priority: 'high',
            task: 'Create profile README',
            time_estimate: '30 minutes',
            impact: 'Significantly improves first impression',
          },
        ],
        strengths: ['Consistent contributor', 'Clean code'],
        recruiter_perspective: 'In an internal meeting, a recruiter would say...',
      },
    });
  }),

  // Create Paddle checkout session
  http.post(`${API_BASE_URL}/checkout/create`, () => {
    return HttpResponse.json({
      data: {
        checkout_url: 'https://checkout.paddle.com/test',
        transaction_id: 'txn_test_123',
      },
    });
  }),
];
