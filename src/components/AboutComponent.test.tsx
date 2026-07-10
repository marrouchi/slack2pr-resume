import { render, screen } from '@testing-library/react';
import AboutComponent from './AboutComponent';
import { describe, it, expect } from 'vitest';

describe('AboutComponent', () => {
  it('renders correctly', () => {
    render(<AboutComponent />);
    
    // Check main headings
    expect(screen.getByRole('heading', { name: /Hi, I'm Jhon Doe\./i })).toBeInTheDocument();
    expect(screen.getByRole('heading', { name: /Web Developer & Freelancer/i })).toBeInTheDocument();
    
    // Check bio text
    expect(screen.getByText(/I'm a passionate developer specializing in building minimalist/i)).toBeInTheDocument();
    
    // Check links/buttons
    expect(screen.getByRole('link', { name: /Get in touch/i })).toHaveAttribute('href', '#contact');
    expect(screen.getByRole('link', { name: /View my work/i })).toHaveAttribute('href', '#projects');
  });
});
