
import React from 'react';

const PracticeAreas: React.FC = () => {
    const areas = [
        "Corporate Law",
        "Commercial Litigation",
        "Property Law",
        "Asset Protection"
    ];

  return (
    <section className="py-24 bg-gray-900/50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
            <h2 className="text-4xl font-bold text-white">Practice Areas</h2>
            <p className="mt-4 text-lg text-gray-400">Specialized knowledge across key legal domains.</p>
        </div>
        <div className="max-w-4xl mx-auto grid grid-cols-1 md:grid-cols-2 gap-x-12 gap-y-8">
            {areas.map((area, index) => (
                <div key={index} className="flex items-start space-x-4">
                    <div className="flex-shrink-0">
                        <span className="text-3xl font-serif font-bold text-amber-400">0{index + 1}</span>
                    </div>
                    <div>
                        <h3 className="text-2xl font-semibold text-white">{area}</h3>
                        <p className="mt-2 text-gray-300">Providing expert counsel and representation in {area.toLowerCase()} to safeguard your interests and promote growth.</p>
                    </div>
                </div>
            ))}
        </div>
      </div>
    </section>
  );
};

export default PracticeAreas;
