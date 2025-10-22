
import React from 'react';

const Footer: React.FC = () => {
  return (
    <footer id="contact" className="bg-[#08131d] text-gray-300">
      <div className="max-w-7xl mx-auto py-12 px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {/* Logo and Tagline */}
          <div className="md:col-span-1">
            <h3 className="text-3xl font-bold font-serif text-white">Clifton Law</h3>
            <p className="mt-2 text-gray-400">Your trusted partner in law.</p>
          </div>
          
          {/* Quick Links */}
          <div className="md:col-span-1">
            <h4 className="text-lg font-semibold text-white">Quick Links</h4>
            <ul className="mt-4 space-y-2">
              <li><a href="#about" className="hover:text-amber-400 transition-colors">About Us</a></li>
              <li><a href="#services" className="hover:text-amber-400 transition-colors">Services</a></li>
              <li><a href="#team" className="hover:text-amber-400 transition-colors">Our Team</a></li>
              <li><a href="#contact" className="hover:text-amber-400 transition-colors">Contact</a></li>
            </ul>
          </div>

          {/* Contact Info */}
          <div className="md:col-span-1">
            <h4 className="text-lg font-semibold text-white">Contact Info</h4>
            <ul className="mt-4 space-y-2 text-gray-400">
              <li>123 Legal Avenue, Suite 500</li>
              <li>New York, NY 10001</li>
              <li className="pt-2"><a href="tel:1234567890" className="hover:text-amber-400 transition-colors">(123) 456-7890</a></li>
              <li><a href="mailto:contact@cliftonlaw.com" className="hover:text-amber-400 transition-colors">contact@cliftonlaw.com</a></li>
            </ul>
          </div>
        </div>
        <div className="mt-8 border-t border-gray-700 pt-8 text-center text-gray-500">
          <p>&copy; {new Date().getFullYear()} Clifton Law. All Rights Reserved.</p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
