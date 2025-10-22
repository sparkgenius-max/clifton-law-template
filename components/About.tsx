
import React from 'react';

const About: React.FC = () => {
  return (
    <section id="about" className="py-20 bg-gray-900/50">
      <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
        <h2 className="text-3xl font-bold text-amber-400">Our Commitment</h2>
        <p className="mt-4 text-xl text-gray-300 leading-relaxed">
          "Our commitment is to provide innovative and effective legal solutions tailored to each client. We believe in building lasting relationships based on trust, transparency, and exceptional results."
        </p>
      </div>
    </section>
  );
};

export default About;
