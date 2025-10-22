import React from 'react';

const Hero: React.FC = () => {
  return (
    <section id="hero" className="py-24 sm:py-32">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
          <div className="text-center lg:text-left">
            <h1 className="text-4xl sm:text-5xl lg:text-6xl font-extrabold text-white leading-tight">
              Trusted legal expertise, tailored for your needs
            </h1>
            <p className="mt-6 text-lg text-gray-300 max-w-xl mx-auto lg:mx-0">
              At Clifton Law, we combine deep legal knowledge with a client-first approach to navigate complex challenges and achieve your desired outcomes.
            </p>
            <div className="mt-10">
              <a href="#appointment" className="bg-amber-500 text-gray-900 hover:bg-amber-400 font-semibold py-4 px-10 rounded-md shadow-lg transition-all duration-300 transform hover:scale-105 inline-block">
                Book an Appointment
              </a>
            </div>
          </div>
          <div className="relative flex justify-center">
            <div className="relative w-full max-w-sm">
                <img
                    src="https://images.unsplash.com/photo-1624797432677-6f803a98acb3?ixlib=rb-4.1.0&q=85&fm=jpg&crop=entropy&cs=srgb&dl=danny-ocean-ehUYU820lcA-unsplash.jpg&w=1920"
                    alt="Portrait of a lawyer"
                    className="rounded-lg shadow-2xl object-cover w-full h-auto aspect-[4/5]"
                />
                <div className="absolute -bottom-6 -right-6 bg-white bg-opacity-90 backdrop-blur-sm text-gray-800 p-4 rounded-lg shadow-lg text-center">
                    <p className="text-3xl font-bold font-serif text-amber-600">150+</p>
                    <p className="text-sm font-semibold">Successful Cases</p>
                </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Hero;