
import React from 'react';

const Header: React.FC = () => {
  const navLinks = ['About', 'Services', 'Expertise', 'Team', 'Contact'];

  return (
    <header className="bg-transparent backdrop-blur-md sticky top-0 z-50 transition-all duration-300">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-20 border-b border-gray-700/50">
          <div className="flex-shrink-0">
            <a href="#" className="text-2xl font-bold font-serif text-white">Clifton Law</a>
          </div>
          <nav className="hidden md:flex md:space-x-8">
            {navLinks.map(link => (
              <a key={link} href={`#${link.toLowerCase()}`} className="text-gray-300 hover:text-amber-400 transition-colors duration-300">
                {link}
              </a>
            ))}
          </nav>
          <div className="flex items-center">
            <a href="#appointment" className="bg-amber-500 text-gray-900 hover:bg-amber-400 font-semibold py-2 px-6 rounded-md shadow-md transition-all duration-300 transform hover:scale-105">
              Get Free Consultation
            </a>
          </div>
        </div>
      </div>
    </header>
  );
};

export default Header;
