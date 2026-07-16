import { render, screen } from '@testing-library/react';
import LandingPage from './LandingPage';
import { describe, it, expect } from 'vitest';

describe('LandingPage', () => {
  it('renders correctly and composes child components', () => {
    render(<LandingPage />);
    
    // Check Header
    expect(screen.getByText("JD.")).toBeInTheDocument();
    
    // Check navigation links
    expect(screen.getByRole('link', { name: "Bio" })).toHaveAttribute('href', '#bio');
    expect(screen.getByRole('link', { name: "Projects" })).toHaveAttribute('href', '#projects');
    expect(screen.getByRole('link', { name: "Contact" })).toHaveAttribute('href', '#contact');

    // Check Footer
    expect(screen.getByText(/Jhon Doe. All rights reserved./i)).toBeInTheDocument();
    
    // Check if child components are rendered by querying for their specific text
    expect(screen.getByText("Hi, I'm Jhon Doe.")).toBeInTheDocument(); // Bio
    expect(screen.getByText("Selected Projects")).toBeInTheDocument(); // Projects
    expect(screen.getByText("Get in Touch")).toBeInTheDocument(); // Contact
    expect(screen.getByText("Subscribe to my Newsletter")).toBeInTheDocument(); // Footer
  });
});
