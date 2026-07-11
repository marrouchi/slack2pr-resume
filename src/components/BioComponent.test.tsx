import { render, screen } from '@testing-library/react';
import BioComponent from './BioComponent';
import { describe, it, expect } from 'vitest';

describe('BioComponent', () => {
  it('renders correctly and displays the introduction', () => {
    render(<BioComponent />);
    
    expect(screen.getByText("Hi, I'm Jhon Doe.")).toBeInTheDocument();
    expect(screen.getByText("Freelance Web Developer")).toBeInTheDocument();
    
    // Check for call to action buttons
    const viewWorkLink = screen.getByRole('link', { name: /view my work/i });
    expect(viewWorkLink).toBeInTheDocument();
    expect(viewWorkLink).toHaveAttribute('href', '#projects');

    const getInTouchLink = screen.getByRole('link', { name: /get in touch/i });
    expect(getInTouchLink).toBeInTheDocument();
    expect(getInTouchLink).toHaveAttribute('href', '#contact');
  });
});
