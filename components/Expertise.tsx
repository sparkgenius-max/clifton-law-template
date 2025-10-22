
import React from 'react';
import { BriefcaseIcon, UsersIcon, BuildingIcon, DocumentTextIcon, GavelIcon, ScalesIcon } from './icons';

const Expertise: React.FC = () => {
    const expertiseAreas = [
        { icon: <BriefcaseIcon className="h-8 w-8 text-amber-400" />, name: "Employment" },
        { icon: <UsersIcon className="h-8 w-8 text-amber-400" />, name: "Family Law" },
        { icon: <DocumentTextIcon className="h-8 w-8 text-amber-400" />, name: "Intellectual Property" },
        { icon: <ScalesIcon className="h-8 w-8 text-amber-400" />, name: "Tax Law" },
        { icon: <BuildingIcon className="h-8 w-8 text-amber-400" />, name: "Corporate" },
        { icon: <GavelIcon className="h-8 w-8 text-amber-400" />, name: "Litigation" },
    ];

  return (
    <section id="expertise" className="py-24">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-4xl font-bold text-white">Our Expertise</h2>
          <p className="mt-4 text-lg text-gray-400">Comprehensive capabilities to handle diverse legal matters.</p>
        </div>
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-8">
          {expertiseAreas.map((area, index) => (
            <div key={index} className="flex flex-col items-center justify-center p-6 bg-gray-800/50 rounded-lg border border-transparent hover:border-amber-400/50 transition-colors duration-300">
              {area.icon}
              <span className="mt-4 text-lg font-semibold text-white text-center">{area.name}</span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Expertise;
