import React, { useState } from 'react';
import { Menu, X, BookOpen } from 'lucide-react';
import { NAV_LINKS } from '../constants';

const Navbar: React.FC = () => {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <header className="bg-white shadow-md sticky top-0 z-50">
      <div className="container mx-auto px-4 py-4">
        <div className="flex justify-between items-center">
          {/* Logo Section */}
          <div className="flex items-center gap-3">
            <div className="w-12 h-12 md:w-16 md:h-16 bg-maroon-800 rounded-full flex items-center justify-center text-white shrink-0">
               <BookOpen size={28} />
            </div>
            <div className="flex flex-col">
              <h1 className="text-lg md:text-2xl font-serif font-bold text-maroon-900 leading-tight">
                Vaikunta Baliga College of Law
              </h1>
              <span className="text-xs md:text-sm text-gray-500 font-semibold tracking-wider">ESTD. 1957 | UDUPI</span>
            </div>
          </div>

          {/* Desktop Nav */}
          <nav className="hidden lg:flex gap-6">
            {NAV_LINKS.map((link) => (
              <a 
                key={link.name} 
                href={link.href} 
                className="text-sm font-bold text-gray-700 hover:text-maroon-800 border-b-2 border-transparent hover:border-maroon-800 transition-all duration-300"
              >
                {link.name}
              </a>
            ))}
          </nav>

          {/* Mobile Menu Button */}
          <button 
            className="lg:hidden text-maroon-900"
            onClick={() => setIsOpen(!isOpen)}
          >
            {isOpen ? <X size={28} /> : <Menu size={28} />}
          </button>
        </div>

        {/* Mobile Nav */}
        {isOpen && (
          <nav className="lg:hidden mt-4 pb-4 flex flex-col gap-2 animate-fadeIn">
            {NAV_LINKS.map((link) => (
              <a 
                key={link.name} 
                href={link.href} 
                className="block py-2 px-4 text-sm font-semibold text-gray-700 hover:bg-maroon-50 hover:text-maroon-800 rounded"
                onClick={() => setIsOpen(false)}
              >
                {link.name}
              </a>
            ))}
          </nav>
        )}
      </div>
    </header>
  );
};

export default Navbar;