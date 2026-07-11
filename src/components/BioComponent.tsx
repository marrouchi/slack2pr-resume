import React from 'react';

const BioComponent: React.FC = () => {
  return (
    <section id="bio" className="py-20 md:py-32">
      <div className="max-w-3xl mx-auto px-6">
        <h1 className="text-4xl md:text-6xl font-bold tracking-tight text-gray-900 mb-6">
          Hi, I'm Jhon Doe.
        </h1>
        <h2 className="text-2xl md:text-3xl font-light text-gray-600 mb-8">
          Freelance Web Developer
        </h2>
        <p className="text-lg text-gray-700 leading-relaxed mb-8">
          I specialize in building modern, performant, and minimalist web applications. 
          With a focus on clean code and elegant design, I help businesses and individuals 
          bring their digital ideas to life. My expertise lies in React, modern JavaScript, 
          and responsive web design.
        </p>
        <div className="flex gap-4">
          <a 
            href="#projects" 
            className="px-6 py-3 bg-gray-900 text-white font-medium rounded-lg hover:bg-gray-800 transition-colors"
          >
            View My Work
          </a>
          <a 
            href="#contact" 
            className="px-6 py-3 bg-gray-100 text-gray-900 font-medium rounded-lg hover:bg-gray-200 transition-colors"
          >
            Get In Touch
          </a>
        </div>
      </div>
    </section>
  );
};

export default BioComponent;
