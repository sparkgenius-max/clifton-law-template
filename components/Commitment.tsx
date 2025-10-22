import React from 'react';

const Commitment: React.FC = () => {
  return (
    <section className="py-24 bg-gray-900/50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
          <div className="flex justify-center">
            <img 
              src="https://framerusercontent.com/images/0YczDvjwpwN80wyyW0HHaSg0VA.jpg" 
              alt="Lawyer meeting a client"
              className="rounded-lg shadow-2xl object-cover"
            />
          </div>
          <div className="text-center lg:text-left">
            <h2 className="text-4xl font-bold text-white leading-tight">We are committed to delivering straightforward solutions.</h2>
            <p className="mt-6 text-lg text-gray-300">
              Legal matters can be complex. Our mission is to simplify the process, providing clear, concise, and actionable advice to guide you every step of the way. We focus on results, not jargon.
            </p>
            <div className="mt-10">
              <a href="#appointment" className="bg-amber-500 text-gray-900 hover:bg-amber-400 font-semibold py-4 px-10 rounded-md shadow-lg transition-all duration-300 transform hover:scale-105 inline-block">
                Book an Appointment
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Commitment;