import React from 'react';
import BioComponent from './BioComponent';
import ProjectsComponent from './ProjectsComponent';
import ContactComponent from './ContactComponent';

const LandingPage: React.FC = () => {
  return (
    <div className="min-h-screen bg-white font-sans text-gray-900 selection:bg-gray-200">
      <header className="py-6 px-6 max-w-5xl mx-auto flex justify-between items-center">
        <div className="font-bold text-xl tracking-tight">JD.</div>
        <nav className="space-x-6 text-sm font-medium text-gray-600">
          <a href="#bio" className="hover:text-gray-900 transition-colors">Bio</a>
          <a href="#projects" className="hover:text-gray-900 transition-colors">Projects</a>
          <a href="#contact" className="hover:text-gray-900 transition-colors">Contact</a>
        </nav>
      </header>

      <main>
        <BioComponent />
        <ProjectsComponent />
        <ContactComponent />
      </main>

      <footer className="py-8 text-center text-gray-500 text-sm border-t border-gray-100">
        <p>© {new Date().getFullYear()} Jhon Doe. All rights reserved.</p>
      </footer>
    </div>
  );
};

export default LandingPage;
