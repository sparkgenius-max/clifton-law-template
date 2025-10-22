
import React from 'react';

const Statistics: React.FC = () => {
    const stats = [
        { value: "1K+", label: "Happy Clients" },
        { value: "900+", label: "Cases Won" },
        { value: "700+", label: "Consultations" },
        { value: "220+", label: "Court Appearances" },
    ];

  return (
    <section className="py-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-8 text-center">
            {stats.map((stat, index) => (
                <div key={index}>
                    <p className="text-5xl font-extrabold font-serif text-amber-400">{stat.value}</p>
                    <p className="mt-2 text-lg font-medium text-gray-300">{stat.label}</p>
                </div>
            ))}
        </div>
      </div>
    </section>
  );
};

export default Statistics;
