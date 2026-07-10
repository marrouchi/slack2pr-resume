import React from 'react';

const AboutComponent: React.FC = () => {
  return (
    <div className="flex flex-col gap-6 items-start">
      <div className="flex flex-col gap-2">
        <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold tracking-tight text-slate-900">
          Hi, I'm Jhon Doe.
        </h1>
        <h2 className="text-xl md:text-2xl font-medium text-slate-600">
          Web Developer & Freelancer
        </h2>
      </div>
      
      <p className="text-base md:text-lg text-slate-600 max-w-2xl leading-relaxed">
        I'm a passionate developer specializing in building minimalist, professional, 
        and high-performing web applications. I partner with businesses and individuals 
        to transform their ideas into reality, focusing on clean code, intuitive 
        user experiences, and modern web technologies.
      </p>

      <div className="mt-4 flex gap-4">
        <a 
          href="#contact" 
          className="inline-flex items-center justify-center px-6 py-3 border border-transparent text-sm font-medium rounded-md text-white bg-slate-900 hover:bg-slate-800 transition-colors"
        >
          Get in touch
        </a>
        <a 
          href="#projects" 
          className="inline-flex items-center justify-center px-6 py-3 border border-slate-300 text-sm font-medium rounded-md text-slate-700 bg-transparent hover:bg-slate-100 transition-colors"
        >
          View my work
        </a>
      </div>
    </div>
  );
};

export default AboutComponent;
