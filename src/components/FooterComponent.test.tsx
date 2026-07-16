import { render, screen, fireEvent } from '@testing-library/react';
import FooterComponent from './FooterComponent';
import { describe, it, expect } from 'vitest';

describe('FooterComponent', () => {
  it('renders correctly', () => {
    render(<FooterComponent />);
    
    // Check heading and description
    expect(screen.getByText("Subscribe to my Newsletter")).toBeInTheDocument();
    expect(screen.getByText(/Get the latest updates/i)).toBeInTheDocument();
    
    // Check form elements
    expect(screen.getByPlaceholderText("Enter your email")).toBeInTheDocument();
    expect(screen.getByRole('button', { name: "Subscribe" })).toBeInTheDocument();
    
    // Check copyright text
    expect(screen.getByText(/Jhon Doe. All rights reserved./i)).toBeInTheDocument();
  });

  it('shows success message upon form submission', () => {
    render(<FooterComponent />);
    
    const emailInput = screen.getByPlaceholderText("Enter your email");
    const subscribeButton = screen.getByRole('button', { name: "Subscribe" });

    // Ensure success message is not present initially
    expect(screen.queryByText("Thanks for subscribing!")).not.toBeInTheDocument();

    // Type email and submit
    fireEvent.change(emailInput, { target: { value: 'test@example.com' } });
    fireEvent.click(subscribeButton);

    // Form should disappear and success message should appear
    expect(screen.getByText("Thanks for subscribing!")).toBeInTheDocument();
    expect(screen.getByText("We've added your email to our list.")).toBeInTheDocument();
    expect(screen.queryByPlaceholderText("Enter your email")).not.toBeInTheDocument();
  });

  it('does not submit if email is empty', () => {
    render(<FooterComponent />);
    
    const subscribeButton = screen.getByRole('button', { name: "Subscribe" });
    fireEvent.click(subscribeButton);

    // Since HTML required validation doesn't prevent default in jsdom testing without extra setup,
    // we test the fallback logic we implemented: if (email.trim()) { ... }
    expect(screen.queryByText("Thanks for subscribing!")).not.toBeInTheDocument();
    expect(screen.getByPlaceholderText("Enter your email")).toBeInTheDocument();
  });
});
