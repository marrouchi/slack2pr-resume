import { render, screen } from '@testing-library/react';
import { describe, it, expect } from 'vitest';
import TechStack from './TechStack';

describe('TechStack component', () => {
  it('renders the tech stack section title', () => {
    render(<TechStack />);
    expect(screen.getByRole('heading', { name: 'Tech Stack' })).toBeTruthy();
  });

  it('renders skill categories', () => {
    render(<TechStack />);
    expect(screen.getByText('Frontend')).toBeTruthy();
    expect(screen.getByText('Backend')).toBeTruthy();
    expect(screen.getByText('Database & Tools')).toBeTruthy();
  });

  it('renders specific skills', () => {
    render(<TechStack />);
    expect(screen.getByText('React')).toBeTruthy();
    expect(screen.getByText('Node.js')).toBeTruthy();
    expect(screen.getByText('PostgreSQL')).toBeTruthy();
  });
});
