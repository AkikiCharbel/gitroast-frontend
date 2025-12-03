import { render, screen } from '@testing-library/react';
import { describe, it, expect, vi } from 'vitest';
import { Card, CardHeader, CardTitle, CardDescription, CardContent, CardFooter } from './card';

describe('Card', () => {
  describe('Card component', () => {
    it('should render correctly', () => {
      render(<Card>Card content</Card>);
      expect(screen.getByText('Card content')).toBeInTheDocument();
    });

    it('should apply default classes', () => {
      render(<Card data-testid="card">Content</Card>);
      const card = screen.getByTestId('card');
      expect(card).toHaveClass('rounded-xl');
      expect(card).toHaveClass('border');
      expect(card).toHaveClass('bg-surface');
    });

    it('should merge custom className', () => {
      render(
        <Card className="custom-class" data-testid="card">
          Content
        </Card>,
      );
      expect(screen.getByTestId('card')).toHaveClass('custom-class');
    });

    it('should forward ref correctly', () => {
      const ref = vi.fn();
      render(<Card ref={ref}>Content</Card>);
      expect(ref).toHaveBeenCalled();
    });
  });

  describe('CardHeader component', () => {
    it('should render correctly', () => {
      render(<CardHeader>Header content</CardHeader>);
      expect(screen.getByText('Header content')).toBeInTheDocument();
    });

    it('should apply default classes', () => {
      render(<CardHeader data-testid="header">Content</CardHeader>);
      const header = screen.getByTestId('header');
      expect(header).toHaveClass('flex');
      expect(header).toHaveClass('flex-col');
      expect(header).toHaveClass('p-6');
    });

    it('should merge custom className', () => {
      render(
        <CardHeader className="custom-class" data-testid="header">
          Content
        </CardHeader>,
      );
      expect(screen.getByTestId('header')).toHaveClass('custom-class');
    });
  });

  describe('CardTitle component', () => {
    it('should render as h3', () => {
      render(<CardTitle>Title</CardTitle>);
      expect(screen.getByRole('heading', { level: 3 })).toBeInTheDocument();
    });

    it('should apply font styling', () => {
      render(<CardTitle data-testid="title">Title</CardTitle>);
      const title = screen.getByTestId('title');
      expect(title).toHaveClass('font-semibold');
      expect(title).toHaveClass('text-xl');
    });

    it('should merge custom className', () => {
      render(
        <CardTitle className="custom-class" data-testid="title">
          Title
        </CardTitle>,
      );
      expect(screen.getByTestId('title')).toHaveClass('custom-class');
    });
  });

  describe('CardDescription component', () => {
    it('should render correctly', () => {
      render(<CardDescription>Description text</CardDescription>);
      expect(screen.getByText('Description text')).toBeInTheDocument();
    });

    it('should apply muted text styling', () => {
      render(<CardDescription data-testid="desc">Description</CardDescription>);
      expect(screen.getByTestId('desc')).toHaveClass('text-text-muted');
    });

    it('should merge custom className', () => {
      render(
        <CardDescription className="custom-class" data-testid="desc">
          Description
        </CardDescription>,
      );
      expect(screen.getByTestId('desc')).toHaveClass('custom-class');
    });
  });

  describe('CardContent component', () => {
    it('should render correctly', () => {
      render(<CardContent>Content</CardContent>);
      expect(screen.getByText('Content')).toBeInTheDocument();
    });

    it('should apply padding classes', () => {
      render(<CardContent data-testid="content">Content</CardContent>);
      const content = screen.getByTestId('content');
      expect(content).toHaveClass('p-6');
      expect(content).toHaveClass('pt-0');
    });

    it('should merge custom className', () => {
      render(
        <CardContent className="custom-class" data-testid="content">
          Content
        </CardContent>,
      );
      expect(screen.getByTestId('content')).toHaveClass('custom-class');
    });
  });

  describe('CardFooter component', () => {
    it('should render correctly', () => {
      render(<CardFooter>Footer</CardFooter>);
      expect(screen.getByText('Footer')).toBeInTheDocument();
    });

    it('should apply flex classes', () => {
      render(<CardFooter data-testid="footer">Footer</CardFooter>);
      const footer = screen.getByTestId('footer');
      expect(footer).toHaveClass('flex');
      expect(footer).toHaveClass('items-center');
    });

    it('should merge custom className', () => {
      render(
        <CardFooter className="custom-class" data-testid="footer">
          Footer
        </CardFooter>,
      );
      expect(screen.getByTestId('footer')).toHaveClass('custom-class');
    });
  });

  describe('Composed Card', () => {
    it('should render complete card structure', () => {
      render(
        <Card>
          <CardHeader>
            <CardTitle>Test Title</CardTitle>
            <CardDescription>Test Description</CardDescription>
          </CardHeader>
          <CardContent>Test Content</CardContent>
          <CardFooter>Test Footer</CardFooter>
        </Card>,
      );

      expect(screen.getByText('Test Title')).toBeInTheDocument();
      expect(screen.getByText('Test Description')).toBeInTheDocument();
      expect(screen.getByText('Test Content')).toBeInTheDocument();
      expect(screen.getByText('Test Footer')).toBeInTheDocument();
    });
  });
});
