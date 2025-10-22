
import React from 'react';
import { ShareIcon, AnalyzeIcon, ExecuteIcon } from './icons';

const Process: React.FC = () => {
    const steps = [
        { icon: <ShareIcon className="h-10 w-10 text-amber-400" />, title: "Share & Discuss", description: "We start with a confidential consultation to understand your situation, goals, and concerns." },
        { icon: <AnalyzeIcon className="h-10 w-10 text-amber-400" />, title: "Analyze & Strategize", description: "Our team conducts a thorough analysis and develops a tailored legal strategy to meet your objectives." },
        { icon: <ExecuteIcon className="h-10 w-10 text-amber-400" />, title: "Execute & Resolve", description: "We implement the strategy with precision, advocating for your best interests to achieve a successful resolution." },
    ];

  return (
    <section className="py-24 bg-gray-900/50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-4xl font-bold text-white">Our Process</h2>
          <p className="mt-4 text-lg text-gray-400">A clear path from consultation to resolution.</p>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 text-center">
            {steps.map((step, index) => (
                <div key={index} className="p-8">
                    <div className="flex items-center justify-center h-20 w-20 rounded-full bg-gray-800 border-2 border-amber-400/50 mx-auto mb-6">
                        {step.icon}
                    </div>
                    <h3 className="text-2xl font-bold text-white mb-3">{step.title}</h3>
                    <p className="text-gray-300">{step.description}</p>
                </div>
            ))}
        </div>
      </div>
    </section>
  );
};

export default Process;
