import { render, screen, waitFor } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { describe, it, expect, vi } from 'vitest';
import { BrowserRouter } from 'react-router-dom';
import { QueryClient, QueryClientProvider } from '@tanstack/react-query';
import { LandingPage } from './LandingPage';

// Create a fresh QueryClient for each test
function createTestQueryClient(): QueryClient {
  return new QueryClient({
    defaultOptions: {
      queries: { retry: false },
      mutations: { retry: false },
    },
  });
}

// Wrapper to provide all necessary context providers
function renderWithProviders(component: React.ReactElement): ReturnType<typeof render> {
  const queryClient = createTestQueryClient();
  return render(
    <QueryClientProvider client={queryClient}>
      <BrowserRouter>{component}</BrowserRouter>
    </QueryClientProvider>,
  );
}

describe('LandingPage Integration', () => {
  it('should render the landing page with all sections', () => {
    renderWithProviders(<LandingPage />);

    // Hero section - use getAllByText for elements that appear multiple times
    const profileTexts = screen.getAllByText(/Get Your GitHub Profile/i);
    expect(profileTexts.length).toBeGreaterThan(0);

    const roastedTexts = screen.getAllByText(/Roasted by AI/i);
    expect(roastedTexts.length).toBeGreaterThan(0);

    // Trust badges
    expect(screen.getByText('Free instant score')).toBeInTheDocument();
    expect(screen.getByText('30-second analysis')).toBeInTheDocument();
    expect(screen.getByText('AI-powered insights')).toBeInTheDocument();
  });

  it('should render the username form', () => {
    renderWithProviders(<LandingPage />);

    expect(screen.getByPlaceholderText('torvalds')).toBeInTheDocument();
    expect(screen.getByRole('button', { name: /roast me/i })).toBeInTheDocument();
  });

  it('should show github.com/ prefix in the form', () => {
    renderWithProviders(<LandingPage />);
    expect(screen.getByText('github.com/')).toBeInTheDocument();
  });

  it('should render AI-Powered GitHub Analysis badge', () => {
    renderWithProviders(<LandingPage />);
    expect(screen.getByText('AI-Powered GitHub Analysis')).toBeInTheDocument();
  });

  it('should render the subheadline', () => {
    renderWithProviders(<LandingPage />);
    expect(
      screen.getByText(/Find out how recruiters actually see your GitHub profile/i),
    ).toBeInTheDocument();
  });
});

describe('UsernameForm Integration', () => {
  it('should validate empty username', async () => {
    const user = userEvent.setup();
    renderWithProviders(<LandingPage />);

    const submitButton = screen.getByRole('button', { name: /roast me/i });
    await user.click(submitButton);

    await waitFor(() => {
      expect(screen.getByText('Username is required')).toBeInTheDocument();
    });
  });

  it('should validate invalid username format', async () => {
    const user = userEvent.setup();
    renderWithProviders(<LandingPage />);

    const input = screen.getByPlaceholderText('torvalds');
    await user.type(input, '-invalid');

    const submitButton = screen.getByRole('button', { name: /roast me/i });
    await user.click(submitButton);

    await waitFor(() => {
      expect(screen.getByText('Invalid GitHub username format')).toBeInTheDocument();
    });
  });

  it('should accept valid username', async () => {
    const user = userEvent.setup();
    renderWithProviders(<LandingPage />);

    const input = screen.getByPlaceholderText('torvalds');
    await user.type(input, 'octocat');

    // Should not show validation error for valid username
    expect(screen.queryByText('Username is required')).not.toBeInTheDocument();
    expect(screen.queryByText('Invalid GitHub username format')).not.toBeInTheDocument();
  });

  it('should allow typing in the username input', async () => {
    const user = userEvent.setup();
    renderWithProviders(<LandingPage />);

    const input = screen.getByPlaceholderText('torvalds');
    await user.type(input, 'testuser');

    expect(input).toHaveValue('testuser');
  });

  it('should validate username with hyphen', async () => {
    const user = userEvent.setup();
    renderWithProviders(<LandingPage />);

    const input = screen.getByPlaceholderText('torvalds');
    await user.type(input, 'test-user');

    const submitButton = screen.getByRole('button', { name: /roast me/i });
    await user.click(submitButton);

    // Valid username with hyphen should not show format error
    await waitFor(
      () => {
        expect(screen.queryByText('Invalid GitHub username format')).not.toBeInTheDocument();
      },
      { timeout: 1000 },
    );
  });

  it('should reject username starting with hyphen', async () => {
    const user = userEvent.setup();
    renderWithProviders(<LandingPage />);

    const input = screen.getByPlaceholderText('torvalds');
    await user.type(input, '-startwithhyphen');

    const submitButton = screen.getByRole('button', { name: /roast me/i });
    await user.click(submitButton);

    await waitFor(() => {
      expect(screen.getByText('Invalid GitHub username format')).toBeInTheDocument();
    });
  });

  it('should reject username with consecutive hyphens', async () => {
    const user = userEvent.setup();
    renderWithProviders(<LandingPage />);

    const input = screen.getByPlaceholderText('torvalds');
    await user.type(input, 'double--hyphen');

    const submitButton = screen.getByRole('button', { name: /roast me/i });
    await user.click(submitButton);

    await waitFor(() => {
      expect(screen.getByText('Invalid GitHub username format')).toBeInTheDocument();
    });
  });

  it('should accept username with numbers', async () => {
    const user = userEvent.setup();
    renderWithProviders(<LandingPage />);

    const input = screen.getByPlaceholderText('torvalds');
    await user.type(input, 'user123');

    expect(input).toHaveValue('user123');
  });

  it('should have input with autocomplete off', () => {
    renderWithProviders(<LandingPage />);
    const input = screen.getByPlaceholderText('torvalds');
    expect(input).toHaveAttribute('autocomplete', 'off');
  });

  it('should have input with spellcheck off', () => {
    renderWithProviders(<LandingPage />);
    const input = screen.getByPlaceholderText('torvalds');
    expect(input).toHaveAttribute('spellcheck', 'false');
  });
});
