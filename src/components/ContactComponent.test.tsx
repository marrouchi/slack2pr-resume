import { render, screen } from '@testing-library/react';
import ContactComponent from './ContactComponent';
import { describe, it, expect } from 'vitest';

describe('ContactComponent', () => {
  it('renders correctly and includes contact links', () => {
    render(<ContactComponent />);
    
    // Check main headings and text
    expect(screen.getByRole('heading', { name: /Let's build something together\./i })).toBeInTheDocument();
    expect(screen.getByText(/I'm currently available for freelance projects/i)).toBeInTheDocument();
    
    // Check contact links
    const emailLink = screen.getByRole('link', { name: /hello@jhondoe\.com/i });
    expect(emailLink).toBeInTheDocument();
    expect(emailLink).toHaveAttribute('href', 'mailto:hello@jhondoe.com');
    
    const linkedinLink = screen.getByRole('link', { name: /LinkedIn/i });
    expect(linkedinLink).toBeInTheDocument();
    expect(linkedinLink).toHaveAttribute('href', 'https://linkedin.com/in/jhondoe');
    
    const githubLink = screen.getByRole('link', { name: /GitHub/i });
    expect(githubLink).toBeInTheDocument();
    expect(githubLink).toHaveAttribute('href', 'https://github.com/jhondoe');
  });
});
