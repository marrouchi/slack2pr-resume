import React from 'react';

const ContactComponent: React.FC = () => {
  return (
    <div className="flex flex-col gap-8 bg-slate-100 p-8 md:p-12 rounded-2xl">
      <div className="flex flex-col gap-4 max-w-2xl">
        <h2 className="text-3xl md:text-4xl font-bold tracking-tight text-slate-900">
          Let's build something together.
        </h2>
        <p className="text-base md:text-lg text-slate-600 leading-relaxed">
          I'm currently available for freelance projects and open to new opportunities. 
          Whether you have a specific project in mind or just want to say hi, my inbox is always open.
        </p>
      </div>

      <div className="flex flex-col sm:flex-row gap-4 mt-4">
        <a 
          href="mailto:hello@jhondoe.com" 
          className="inline-flex items-center justify-center px-6 py-3 border border-transparent text-sm font-medium rounded-md text-white bg-slate-900 hover:bg-slate-800 transition-colors"
        >
          hello@jhondoe.com
        </a>
        <a 
          href="https://linkedin.com/in/jhondoe" 
          target="_blank" 
          rel="noopener noreferrer"
          className="inline-flex items-center justify-center px-6 py-3 border border-slate-300 text-sm font-medium rounded-md text-slate-700 bg-white hover:bg-slate-50 transition-colors"
        >
          LinkedIn
        </a>
        <a 
          href="https://github.com/jhondoe" 
          target="_blank" 
          rel="noopener noreferrer"
          className="inline-flex items-center justify-center px-6 py-3 border border-slate-300 text-sm font-medium rounded-md text-slate-700 bg-white hover:bg-slate-50 transition-colors"
        >
          GitHub
        </a>
      </div>
    </div>
  );
};

export default ContactComponent;
