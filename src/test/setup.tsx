import '@testing-library/jest-dom/vitest';
import { cleanup } from '@testing-library/react';
import { afterEach, beforeAll, afterAll, vi } from 'vitest';
import { server } from '@/mocks/server';
import type { ComponentProps, ReactNode } from 'react';

// Filter out framer-motion specific props
function filterMotionProps<T extends Record<string, unknown>>(props: T): Record<string, unknown> {
  const motionProps = [
    'initial', 'animate', 'exit', 'transition', 'variants', 'whileHover',
    'whileTap', 'whileFocus', 'whileDrag', 'whileInView', 'viewport',
    'drag', 'dragConstraints', 'dragElastic', 'dragMomentum', 'dragTransition',
    'onDrag', 'onDragStart', 'onDragEnd', 'layoutId', 'layout',
  ];
  const filtered: Record<string, unknown> = {};
  for (const [key, value] of Object.entries(props)) {
    if (!motionProps.includes(key)) {
      filtered[key] = value;
    }
  }
  return filtered;
}

// Create a mock for a given HTML element
function createMotionComponent<T extends keyof JSX.IntrinsicElements>(element: T) {
  return ({ children, ...props }: { children?: ReactNode } & Record<string, unknown>) => {
    const Element = element as string;
    return <Element {...filterMotionProps(props)}>{children}</Element>;
  };
}

// Mock framer-motion to avoid animation issues in tests
vi.mock('framer-motion', () => ({
  motion: {
    div: createMotionComponent('div'),
    h1: createMotionComponent('h1'),
    h2: createMotionComponent('h2'),
    h3: createMotionComponent('h3'),
    p: createMotionComponent('p'),
    span: createMotionComponent('span'),
    section: createMotionComponent('section'),
    button: createMotionComponent('button'),
    ul: createMotionComponent('ul'),
    li: createMotionComponent('li'),
    svg: createMotionComponent('svg'),
    circle: createMotionComponent('circle'),
    path: createMotionComponent('path'),
    a: createMotionComponent('a'),
  },
  AnimatePresence: ({ children }: { children: ReactNode }) => <>{children}</>,
}));

// Establish API mocking before all tests
beforeAll(() => {
  server.listen({ onUnhandledRequest: 'warn' });
});

// Clean up after each test
afterEach(() => {
  cleanup();
  server.resetHandlers();
});

// Clean up after all tests
afterAll(() => {
  server.close();
});
