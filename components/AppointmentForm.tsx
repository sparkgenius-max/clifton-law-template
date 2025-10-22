import React from 'react';

const AppointmentForm: React.FC = () => {
  return (
    <section id="appointment" className="py-24">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-4xl font-bold text-white">Schedule a Consultation</h2>
          <p className="mt-4 text-lg text-gray-400">Take the first step towards resolving your legal matters.</p>
        </div>
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
            <form className="space-y-6">
                <div>
                    <label htmlFor="name" className="block text-sm font-medium text-gray-300">Full Name</label>
                    <input type="text" id="name" name="name" className="mt-1 block w-full bg-gray-700 border-gray-600 rounded-md shadow-sm py-3 px-4 text-white focus:outline-none focus:ring-amber-500 focus:border-amber-500" />
                </div>
                <div>
                    <label htmlFor="email" className="block text-sm font-medium text-gray-300">Email Address</label>
                    <input type="email" id="email" name="email" className="mt-1 block w-full bg-gray-700 border-gray-600 rounded-md shadow-sm py-3 px-4 text-white focus:outline-none focus:ring-amber-500 focus:border-amber-500" />
                </div>
                <div>
                    <label htmlFor="date" className="block text-sm font-medium text-gray-300">Preferred Date</label>
                    <input type="date" id="date" name="date" className="mt-1 block w-full bg-gray-700 border-gray-600 rounded-md shadow-sm py-3 px-4 text-white focus:outline-none focus:ring-amber-500 focus:border-amber-500" />
                </div>
                <div>
                    <label htmlFor="message" className="block text-sm font-medium text-gray-300">Message</label>
                    <textarea id="message" name="message" rows={4} className="mt-1 block w-full bg-gray-700 border-gray-600 rounded-md shadow-sm py-3 px-4 text-white focus:outline-none focus:ring-amber-500 focus:border-amber-500"></textarea>
                </div>
                <div>
                    <button type="submit" className="w-full bg-amber-500 text-gray-900 hover:bg-amber-400 font-semibold py-3 px-6 rounded-md shadow-md transition-all duration-300 transform hover:scale-105">
                        Submit Request
                    </button>
                </div>
            </form>
            <div className="hidden lg:flex justify-center">
                <img src="https://framerusercontent.com/images/aGCx5FMi3PVDM61orsuLiWio0k.jpg" alt="Professional at a desk" className="rounded-lg shadow-2xl object-cover"/>
            </div>
        </div>
      </div>
    </section>
  );
};

export default AppointmentForm;