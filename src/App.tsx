import React from 'react';
import './index.css';
import AboutComponent from './components/AboutComponent';
import SkillsComponent from './components/SkillsComponent';
import ProjectsComponent from './components/ProjectsComponent';
import ContactComponent from './components/ContactComponent';

const App: React.FC = () => {
  return (
    <div className="min-h-screen bg-slate-50 flex flex-col font-sans text-slate-900 selection:bg-blue-100 selection:text-blue-900">
      {/* Header/Nav Shell could go here if needed, but for a minimalist single-page resume, 
          we'll keep it focused on the content blocks. */}
      
      <main className="w-full max-w-4xl mx-auto px-6 py-16 md:py-24 lg:py-32 flex flex-col gap-20 md:gap-32">
        {/* Component shells - to be replaced by actual components as they are built */}
        
        {/* About Section */}
        <section id="about" className="scroll-mt-16 w-full">
          <AboutComponent />
        </section>

        {/* Skills Section */}
        <section id="skills" className="scroll-mt-16 w-full">
          <SkillsComponent />
        </section>

        {/* Projects Section */}
        <section id="projects" className="scroll-mt-16 w-full">
          <ProjectsComponent />
        </section>

        {/* Contact Section */}
        <section id="contact" className="scroll-mt-16 w-full">
          <ContactComponent />
        </section>
      </main>

      <footer className="w-full text-center py-8 text-sm text-slate-500 mt-auto">
        <p>© {new Date().getFullYear()} Jhon Doe. All rights reserved.</p>
      </footer>
    </div>
  );
};

export default App;
