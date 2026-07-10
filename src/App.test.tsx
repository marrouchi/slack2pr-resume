import { render, screen } from '@testing-library/react';
import App from './App';
import { describe, it, expect } from 'vitest';

describe('App Component', () => {
  it('renders the layout with sections', () => {
    render(<App />);
    
    // Check if the footer is present
    expect(screen.getByText(/Jhon Doe. All rights reserved./i)).toBeInTheDocument();
    
    // Check if all major sections are included
    // About
    expect(screen.getByText(/Hi, I'm Jhon Doe./i)).toBeInTheDocument();
    
    // Skills
    expect(screen.getByText(/Skills & Technologies/i)).toBeInTheDocument();
    
    // Projects
    expect(screen.getByText(/Selected Projects/i)).toBeInTheDocument();
    
    // Contact
    expect(screen.getByText(/Let's build something together./i)).toBeInTheDocument();
  });
});
