import { render, screen } from '@testing-library/react';
import { describe, it, expect } from 'vitest';
import { Badge } from './badge';

describe('Badge', () => {
  it('should render correctly', () => {
    render(<Badge>Badge text</Badge>);
    expect(screen.getByText('Badge text')).toBeInTheDocument();
  });

  it('should apply default variant classes', () => {
    render(<Badge data-testid="badge">Default</Badge>);
    const badge = screen.getByTestId('badge');
    expect(badge).toHaveClass('bg-primary');
  });

  it('should apply secondary variant classes', () => {
    render(
      <Badge variant="secondary" data-testid="badge">
        Secondary
      </Badge>,
    );
    const badge = screen.getByTestId('badge');
    expect(badge).toHaveClass('bg-surface');
  });

  it('should apply outline variant classes', () => {
    render(
      <Badge variant="outline" data-testid="badge">
        Outline
      </Badge>,
    );
    const badge = screen.getByTestId('badge');
    expect(badge).toHaveClass('border-border');
  });

  it('should apply success variant classes', () => {
    render(
      <Badge variant="success" data-testid="badge">
        Success
      </Badge>,
    );
    const badge = screen.getByTestId('badge');
    expect(badge).toHaveClass('bg-success/20');
    expect(badge).toHaveClass('text-success');
  });

  it('should apply warning variant classes', () => {
    render(
      <Badge variant="warning" data-testid="badge">
        Warning
      </Badge>,
    );
    const badge = screen.getByTestId('badge');
    expect(badge).toHaveClass('bg-warning/20');
    expect(badge).toHaveClass('text-warning');
  });

  it('should apply error variant classes', () => {
    render(
      <Badge variant="error" data-testid="badge">
        Error
      </Badge>,
    );
    const badge = screen.getByTestId('badge');
    expect(badge).toHaveClass('bg-error/20');
    expect(badge).toHaveClass('text-error');
  });

  it('should apply info variant classes', () => {
    render(
      <Badge variant="info" data-testid="badge">
        Info
      </Badge>,
    );
    const badge = screen.getByTestId('badge');
    expect(badge).toHaveClass('bg-info/20');
    expect(badge).toHaveClass('text-info');
  });

  it('should merge custom className', () => {
    render(
      <Badge className="custom-class" data-testid="badge">
        Badge
      </Badge>,
    );
    expect(screen.getByTestId('badge')).toHaveClass('custom-class');
  });

  it('should apply common badge classes', () => {
    render(<Badge data-testid="badge">Badge</Badge>);
    const badge = screen.getByTestId('badge');
    expect(badge).toHaveClass('inline-flex');
    expect(badge).toHaveClass('items-center');
    expect(badge).toHaveClass('rounded-md');
    expect(badge).toHaveClass('text-xs');
    expect(badge).toHaveClass('font-semibold');
  });

  it('should render children correctly', () => {
    render(
      <Badge>
        <span>Icon</span>
        Text
      </Badge>,
    );
    expect(screen.getByText('Icon')).toBeInTheDocument();
    expect(screen.getByText('Text')).toBeInTheDocument();
  });
});
