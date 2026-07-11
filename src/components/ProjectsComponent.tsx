import React from 'react';

type Project = {
  id: string;
  title: string;
  description: string;
  tags: string[];
  link?: string;
};

const projectsData: Project[] = [
  {
    id: '1',
    title: 'E-Commerce Storefront',
    description: 'A modern e-commerce platform built with Next.js, Stripe, and Tailwind CSS. Features include a full shopping cart experience, user authentication, and a headless CMS integration.',
    tags: ['React', 'Next.js', 'Tailwind', 'Stripe']
  },
  {
    id: '2',
    title: 'SaaS Dashboard',
    description: 'An interactive analytics dashboard for a SaaS product. Visualizes complex data using charts and interactive tables with real-time updates via WebSockets.',
    tags: ['React', 'TypeScript', 'Chart.js', 'Tailwind']
  },
  {
    id: '3',
    title: 'Marketing Landing Page',
    description: 'A high-converting, accessible landing page designed for a tech startup. Optimized for performance and SEO with a clean, minimalist aesthetic.',
    tags: ['HTML', 'Tailwind', 'Framer Motion']
  }
];

const ProjectsComponent: React.FC = () => {
  return (
    <section id="projects" className="py-20 bg-gray-50">
      <div className="max-w-4xl mx-auto px-6">
        <h2 className="text-3xl md:text-4xl font-bold tracking-tight text-gray-900 mb-12">
          Selected Projects
        </h2>
        
        <div className="grid gap-8 md:gap-12">
          {projectsData.map((project) => (
            <div 
              key={project.id} 
              className="bg-white p-8 rounded-2xl shadow-sm border border-gray-100 hover:shadow-md transition-shadow"
            >
              <h3 className="text-2xl font-semibold text-gray-900 mb-3">
                {project.title}
              </h3>
              <p className="text-gray-600 mb-6 leading-relaxed">
                {project.description}
              </p>
              <div className="flex flex-wrap gap-2">
                {project.tags.map((tag) => (
                  <span 
                    key={tag} 
                    className="px-3 py-1 bg-gray-100 text-gray-700 text-sm font-medium rounded-full"
                  >
                    {tag}
                  </span>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default ProjectsComponent;
