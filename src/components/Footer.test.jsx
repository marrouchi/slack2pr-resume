import { render, screen } from '@testing-library/react';
import { describe, it, expect } from 'vitest';
import Footer from './Footer';

describe('Footer component', () => {
  it('renders the call to action', () => {
    render(<Footer />);
    expect(screen.getByText('Ready to start your next project?')).toBeTruthy();
    expect(screen.getByText('Say Hello')).toBeTruthy();
  });

  it('renders social links and copyright', () => {
    render(<Footer />);
    expect(screen.getByText('GitHub')).toBeTruthy();
    expect(screen.getByText('LinkedIn')).toBeTruthy();
    expect(screen.getByText('Twitter')).toBeTruthy();
    expect(screen.getByText(/Jhon Doe. All rights reserved/)).toBeTruthy();
  });
});
