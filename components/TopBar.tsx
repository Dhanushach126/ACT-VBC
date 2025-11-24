import React from 'react';
import { MapPin, Phone, Clock, Facebook, Instagram, Twitter, Linkedin } from 'lucide-react';

const TopBar: React.FC = () => {
  return (
    <div className="bg-gray-100 border-b border-gray-200 text-xs md:text-sm text-gray-600 py-2">
      <div className="container mx-auto px-4 flex flex-col md:flex-row justify-between items-center gap-2">
        <div className="flex flex-col md:flex-row gap-4 items-center">
          <div className="flex items-center gap-1">
            <MapPin size={14} className="text-maroon-800" />
            <span>Kunjibettu, Udupi, Karnataka - 576102</span>
          </div>
          <div className="flex items-center gap-1">
            <Phone size={14} className="text-maroon-800" />
            <span>+91 820 252 0373</span>
          </div>
          <div className="flex items-center gap-1">
            <Clock size={14} className="text-maroon-800" />
            <span>Mon - Sat: 9:00 AM - 5:00 PM</span>
          </div>
        </div>
        
        <div className="flex gap-4">
          <a href="#" className="hover:text-maroon-800 transition-colors"><Facebook size={16} /></a>
          <a href="#" className="hover:text-maroon-800 transition-colors"><Instagram size={16} /></a>
          <a href="#" className="hover:text-maroon-800 transition-colors"><Twitter size={16} /></a>
          <a href="#" className="hover:text-maroon-800 transition-colors"><Linkedin size={16} /></a>
        </div>
      </div>
    </div>
  );
};

export default TopBar;