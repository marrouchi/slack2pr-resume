import { render, screen } from '@testing-library/react';
import { describe, it, expect } from 'vitest';
import Hero from './Hero';

describe('Hero component', () => {
  it('renders the hero title and subtitle', () => {
    render(<Hero />);
    expect(screen.getByText('Jhon Doe')).toBeTruthy();
    expect(screen.getByText('Web Developer & Freelancer')).toBeTruthy();
  });

  it('renders call to action buttons', () => {
    render(<Hero />);
    expect(screen.getByText('Hire Me')).toBeTruthy();
    expect(screen.getByText('View Work')).toBeTruthy();
  });
});
