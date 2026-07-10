import { render, screen } from '@testing-library/react';
import { describe, it, expect } from 'vitest';
import App from './App';

describe('App component', () => {
  it('renders all main sections', () => {
    render(<App />);
    // Hero
    expect(screen.getByText('Jhon Doe')).toBeTruthy();
    // About Me
    expect(screen.getByRole('heading', { name: 'About Me' })).toBeTruthy();
    // Tech Stack
    expect(screen.getByRole('heading', { name: 'Tech Stack' })).toBeTruthy();
    // Footer
    expect(screen.getByText('Ready to start your next project?')).toBeTruthy();
  });
});
