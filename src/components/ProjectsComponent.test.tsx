import { render, screen } from '@testing-library/react';
import ProjectsComponent from './ProjectsComponent';
import { describe, it, expect } from 'vitest';

describe('ProjectsComponent', () => {
  it('renders correctly and displays the projects', () => {
    render(<ProjectsComponent />);
    
    expect(screen.getByText("Selected Projects")).toBeInTheDocument();
    
    // Test the specific projects present in the component's data
    expect(screen.getByText("E-Commerce Storefront")).toBeInTheDocument();
    expect(screen.getByText("SaaS Dashboard")).toBeInTheDocument();
    expect(screen.getByText("Marketing Landing Page")).toBeInTheDocument();
    
    // Test some tags are present
    expect(screen.getByText("Next.js")).toBeInTheDocument();
    expect(screen.getByText("Stripe")).toBeInTheDocument();
  });
});
