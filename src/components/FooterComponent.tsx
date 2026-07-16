import React, { useState } from 'react';

const FooterComponent: React.FC = () => {
  const [isSubmitted, setIsSubmitted] = useState(false);
  const [email, setEmail] = useState('');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (email.trim()) {
      setIsSubmitted(true);
      // In a real app, you would handle the API submission here.
    }
  };

  return (
    <footer className="py-12 border-t border-gray-200">
      <div className="max-w-3xl mx-auto px-6 text-center">
        <h3 className="text-xl font-bold tracking-tight text-gray-900 mb-4">
          Subscribe to my Newsletter
        </h3>
        <p className="text-gray-600 mb-6">
          Get the latest updates on my projects and web development tips.
        </p>
        
        {isSubmitted ? (
          <div className="p-4 bg-green-50 text-green-700 rounded-lg inline-block">
            <p className="font-medium">Thanks for subscribing!</p>
            <p className="text-sm mt-1">We've added your email to our list.</p>
          </div>
        ) : (
          <form className="max-w-md mx-auto flex flex-col sm:flex-row gap-3" onSubmit={handleSubmit}>
            <input
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              required
              className="flex-1 px-4 py-3 rounded-lg border border-gray-300 focus:outline-none focus:ring-2 focus:ring-gray-900 focus:border-transparent transition-shadow"
              placeholder="Enter your email"
              aria-label="Email address"
            />
            <button
              type="submit"
              className="px-6 py-3 bg-gray-900 text-white font-medium rounded-lg hover:bg-gray-800 transition-colors"
            >
              Subscribe
            </button>
          </form>
        )}
        
        <div className="mt-12 text-sm text-gray-500">
          &copy; {new Date().getFullYear()} Jhon Doe. All rights reserved.
        </div>
      </div>
    </footer>
  );
};

export default FooterComponent;
