
import React from 'react';
import { ScalesIcon, HandshakeIcon, GavelIcon } from './icons';

const CoreValues: React.FC = () => {
    const values = [
        {
            icon: <ScalesIcon className="h-10 w-10 text-amber-400" />,
            title: "Integrity & Ethics",
            description: "We uphold the highest standards of professional ethics, ensuring transparency and honesty in all our dealings."
        },
        {
            icon: <HandshakeIcon className="h-10 w-10 text-amber-400" />,
            title: "Client-Centered",
            description: "Your goals are our priority. We listen, understand, and dedicate ourselves to achieving the best possible outcome for you."
        },
        {
            icon: <GavelIcon className="h-10 w-10 text-amber-400" />,
            title: "Legal Solutions",
            description: "We deliver strategic and forward-thinking legal advice to navigate complexities with clarity and confidence."
        }
    ]

  return (
    <section id="services" className="py-24">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
            <h2 className="text-4xl font-bold text-white">Our Core Values</h2>
            <p className="mt-4 text-lg text-gray-400">The principles that guide our practice.</p>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {values.map((value, index) => (
             <div key={index} className="bg-gray-800/50 p-8 rounded-lg shadow-lg text-center border border-gray-700 hover:border-amber-400 transition-all duration-300 transform hover:-translate-y-2">
                <div className="flex items-center justify-center h-16 w-16 rounded-full bg-gray-700 mx-auto mb-6">
                    {value.icon}
                </div>
                <h3 className="text-2xl font-bold text-white mb-3">{value.title}</h3>
                <p className="text-gray-300">{value.description}</p>
             </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default CoreValues;
