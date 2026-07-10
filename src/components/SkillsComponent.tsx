import React from 'react';

type SkillCategory = {
  title: string;
  skills: string[];
};

const skillCategories: SkillCategory[] = [
  {
    title: 'Frontend',
    skills: ['React', 'TypeScript', 'Next.js', 'Tailwind CSS', 'HTML5/CSS3']
  },
  {
    title: 'Backend',
    skills: ['Node.js', 'Express', 'PostgreSQL', 'REST APIs', 'GraphQL']
  },
  {
    title: 'Tools & Workflow',
    skills: ['Git', 'Docker', 'Webpack', 'Figma', 'Agile/Scrum']
  }
];

const SkillsComponent: React.FC = () => {
  return (
    <div className="flex flex-col gap-8">
      <div className="flex flex-col gap-2">
        <h3 className="text-sm font-semibold text-slate-400 uppercase tracking-wider">
          Expertise
        </h3>
        <h2 className="text-3xl md:text-4xl font-bold tracking-tight text-slate-900">
          Skills & Technologies
        </h2>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-8 md:gap-12 mt-4">
        {skillCategories.map((category, index) => (
          <div key={index} className="flex flex-col gap-4">
            <h4 className="text-lg font-semibold text-slate-800 border-b border-slate-200 pb-2">
              {category.title}
            </h4>
            <ul className="flex flex-col gap-2">
              {category.skills.map((skill, skillIndex) => (
                <li 
                  key={skillIndex} 
                  className="text-slate-600 flex items-center gap-2"
                >
                  <span className="w-1.5 h-1.5 rounded-full bg-slate-400"></span>
                  {skill}
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>
    </div>
  );
};

export default SkillsComponent;
