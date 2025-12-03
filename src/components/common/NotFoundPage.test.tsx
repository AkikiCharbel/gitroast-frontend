import { render, screen } from '@testing-library/react';
import { describe, it, expect } from 'vitest';
import { BrowserRouter } from 'react-router-dom';
import { NotFoundPage } from './NotFoundPage';

// Wrapper to provide router context
function renderWithRouter(component: React.ReactElement): ReturnType<typeof render> {
  return render(<BrowserRouter>{component}</BrowserRouter>);
}

describe('NotFoundPage', () => {
  it('should render 404 heading', () => {
    renderWithRouter(<NotFoundPage />);
    expect(screen.getByText('404')).toBeInTheDocument();
  });

  it('should render Page Not Found text', () => {
    renderWithRouter(<NotFoundPage />);
    expect(screen.getByText('Page Not Found')).toBeInTheDocument();
  });

  it('should render description text', () => {
    renderWithRouter(<NotFoundPage />);
    expect(
      screen.getByText(/the page you're looking for doesn't exist/i),
    ).toBeInTheDocument();
  });

  it('should render Back to Home link', () => {
    renderWithRouter(<NotFoundPage />);
    const homeLink = screen.getByRole('link', { name: /back to home/i });
    expect(homeLink).toBeInTheDocument();
    expect(homeLink).toHaveAttribute('href', '/');
  });

  it('should render Analyze a Profile link', () => {
    renderWithRouter(<NotFoundPage />);
    const analyzeLink = screen.getByRole('link', { name: /analyze a profile/i });
    expect(analyzeLink).toBeInTheDocument();
    expect(analyzeLink).toHaveAttribute('href', '/');
  });

  it('should render two navigation buttons', () => {
    renderWithRouter(<NotFoundPage />);
    const links = screen.getAllByRole('link');
    expect(links).toHaveLength(2);
  });

  it('should apply gradient text to 404', () => {
    renderWithRouter(<NotFoundPage />);
    const heading = screen.getByText('404');
    expect(heading).toHaveClass('text-gradient');
  });

  it('should apply large font size to 404', () => {
    renderWithRouter(<NotFoundPage />);
    const heading = screen.getByText('404');
    expect(heading).toHaveClass('text-8xl');
  });

  it('should center content', () => {
    const { container } = renderWithRouter(<NotFoundPage />);
    expect(container.querySelector('.text-center')).toBeInTheDocument();
    expect(container.querySelector('.items-center')).toBeInTheDocument();
    expect(container.querySelector('.justify-center')).toBeInTheDocument();
  });

  it('should have minimum viewport height', () => {
    const { container } = renderWithRouter(<NotFoundPage />);
    expect(container.querySelector('.min-h-\\[60vh\\]')).toBeInTheDocument();
  });
});
