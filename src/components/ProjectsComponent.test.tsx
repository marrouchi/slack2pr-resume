import { render, screen } from '@testing-library/react';
import ProjectsComponent from './ProjectsComponent';
import { describe, it, expect } from 'vitest';

describe('ProjectsComponent', () => {
  it('renders correctly and lists projects', () => {
    render(<ProjectsComponent />);
    
    // Check headings
    expect(screen.getByText(/Portfolio/i)).toBeInTheDocument();
    expect(screen.getByRole('heading', { name: /Selected Projects/i })).toBeInTheDocument();
    
    // Check project titles
    expect(screen.getByRole('heading', { name: /E-commerce Platform Redesign/i })).toBeInTheDocument();
    expect(screen.getByRole('heading', { name: /Freelance Marketplace API/i })).toBeInTheDocument();
    expect(screen.getByRole('heading', { name: /Minimalist Task Management App/i })).toBeInTheDocument();
    
    // Check specific technologies rendered
    expect(screen.getAllByText('Next.js').length).toBeGreaterThan(0);
    expect(screen.getAllByText('PostgreSQL').length).toBeGreaterThan(0);
    
    // Check links
    const demoLinks = screen.getAllByRole('link', { name: /Live Demo/i });
    expect(demoLinks.length).toBe(2); // Two projects have links
    
    const githubLinks = screen.getAllByRole('link', { name: /Source Code/i });
    expect(githubLinks.length).toBe(2); // Two projects have github links
  });
});
