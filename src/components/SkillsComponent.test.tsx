import { render, screen } from '@testing-library/react';
import SkillsComponent from './SkillsComponent';
import { describe, it, expect } from 'vitest';

describe('SkillsComponent', () => {
  it('renders correctly and lists skill categories', () => {
    render(<SkillsComponent />);
    
    // Check headings
    expect(screen.getByText(/Expertise/i)).toBeInTheDocument();
    expect(screen.getByRole('heading', { name: /Skills & Technologies/i })).toBeInTheDocument();
    
    // Check categories
    expect(screen.getByRole('heading', { name: /Frontend/i })).toBeInTheDocument();
    expect(screen.getByRole('heading', { name: /Backend/i })).toBeInTheDocument();
    expect(screen.getByRole('heading', { name: /Tools & Workflow/i })).toBeInTheDocument();
    
    // Check a few specific skills
    expect(screen.getByText('React')).toBeInTheDocument();
    expect(screen.getByText('TypeScript')).toBeInTheDocument();
    expect(screen.getByText('Node.js')).toBeInTheDocument();
    expect(screen.getByText('Docker')).toBeInTheDocument();
  });
});
