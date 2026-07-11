import { render, screen } from '@testing-library/react';
import ContactComponent from './ContactComponent';
import { describe, it, expect } from 'vitest';

describe('ContactComponent', () => {
  it('renders correctly and displays the form elements', () => {
    render(<ContactComponent />);
    
    expect(screen.getByText("Get in Touch")).toBeInTheDocument();
    
    // Check form inputs
    expect(screen.getByLabelText(/name/i)).toBeInTheDocument();
    expect(screen.getByLabelText(/email/i)).toBeInTheDocument();
    expect(screen.getByLabelText(/message/i)).toBeInTheDocument();
    
    // Check submit button
    expect(screen.getByRole('button', { name: /send message/i })).toBeInTheDocument();
  });
});
