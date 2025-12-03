import { render, screen } from '@testing-library/react';
import { describe, it, expect } from 'vitest';
import { LoadingSpinner, PageLoader } from './LoadingSpinner';

describe('LoadingSpinner', () => {
  it('should render correctly', () => {
    const { container } = render(<LoadingSpinner />);
    expect(container.querySelector('.animate-spin')).toBeInTheDocument();
  });

  it('should render with text', () => {
    render(<LoadingSpinner text="Loading data..." />);
    expect(screen.getByText('Loading data...')).toBeInTheDocument();
  });

  it('should not render text when not provided', () => {
    render(<LoadingSpinner />);
    expect(screen.queryByRole('paragraph')).not.toBeInTheDocument();
  });

  it('should apply small size classes', () => {
    const { container } = render(<LoadingSpinner size="sm" />);
    expect(container.querySelector('.h-4')).toBeInTheDocument();
    expect(container.querySelector('.w-4')).toBeInTheDocument();
  });

  it('should apply medium size classes', () => {
    const { container } = render(<LoadingSpinner size="md" />);
    expect(container.querySelector('.h-6')).toBeInTheDocument();
    expect(container.querySelector('.w-6')).toBeInTheDocument();
  });

  it('should apply large size classes', () => {
    const { container } = render(<LoadingSpinner size="lg" />);
    expect(container.querySelector('.h-8')).toBeInTheDocument();
    expect(container.querySelector('.w-8')).toBeInTheDocument();
  });

  it('should apply extra large size classes', () => {
    const { container } = render(<LoadingSpinner size="xl" />);
    expect(container.querySelector('.h-12')).toBeInTheDocument();
    expect(container.querySelector('.w-12')).toBeInTheDocument();
  });

  it('should use medium size by default', () => {
    const { container } = render(<LoadingSpinner />);
    expect(container.querySelector('.h-6')).toBeInTheDocument();
    expect(container.querySelector('.w-6')).toBeInTheDocument();
  });

  it('should merge custom className', () => {
    const { container } = render(<LoadingSpinner className="custom-class" />);
    expect(container.querySelector('.custom-class')).toBeInTheDocument();
  });

  it('should apply primary text color to spinner', () => {
    const { container } = render(<LoadingSpinner />);
    expect(container.querySelector('.text-primary')).toBeInTheDocument();
  });

  it('should center content with flex', () => {
    const { container } = render(<LoadingSpinner />);
    expect(container.querySelector('.flex')).toBeInTheDocument();
    expect(container.querySelector('.items-center')).toBeInTheDocument();
    expect(container.querySelector('.justify-center')).toBeInTheDocument();
  });
});

describe('PageLoader', () => {
  it('should render correctly', () => {
    const { container } = render(<PageLoader />);
    expect(container.querySelector('.animate-spin')).toBeInTheDocument();
  });

  it('should display loading text', () => {
    render(<PageLoader />);
    expect(screen.getByText('Loading...')).toBeInTheDocument();
  });

  it('should use extra large spinner size', () => {
    const { container } = render(<PageLoader />);
    expect(container.querySelector('.h-12')).toBeInTheDocument();
    expect(container.querySelector('.w-12')).toBeInTheDocument();
  });

  it('should have minimum height', () => {
    const { container } = render(<PageLoader />);
    expect(container.querySelector('.min-h-\\[60vh\\]')).toBeInTheDocument();
  });

  it('should center content', () => {
    const { container } = render(<PageLoader />);
    expect(container.querySelector('.items-center')).toBeInTheDocument();
    expect(container.querySelector('.justify-center')).toBeInTheDocument();
  });
});
