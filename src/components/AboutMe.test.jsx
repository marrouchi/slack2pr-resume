import { render, screen } from '@testing-library/react';
import { describe, it, expect } from 'vitest';
import AboutMe from './AboutMe';

describe('AboutMe component', () => {
  it('renders the about me section title', () => {
    render(<AboutMe />);
    expect(screen.getByRole('heading', { name: 'About Me' })).toBeTruthy();
  });

  it('renders experience stats', () => {
    render(<AboutMe />);
    expect(screen.getByText('Years Experience')).toBeTruthy();
    expect(screen.getByText('Projects Completed')).toBeTruthy();
    expect(screen.getByText('Happy Clients')).toBeTruthy();
  });
});
