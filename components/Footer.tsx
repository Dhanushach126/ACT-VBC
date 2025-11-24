import React from 'react';

const Footer: React.FC = () => {
  return (
    <footer className="bg-maroon-950 text-white pt-12 pb-6">
      <div className="container mx-auto px-4">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8 mb-8">
          <div>
            <h4 className="text-lg font-serif font-bold mb-4">Contact Us</h4>
            <p className="text-sm text-gray-300 mb-2">Vaikunta Baliga College of Law</p>
            <p className="text-sm text-gray-300 mb-2">Kunjibettu, Udupi</p>
            <p className="text-sm text-gray-300 mb-2">Karnataka - 576102</p>
            <p className="text-sm text-gray-300">vbclaw@gmail.com</p>
          </div>
          
          <div>
            <h4 className="text-lg font-serif font-bold mb-4">Quick Links</h4>
            <ul className="text-sm text-gray-300 space-y-2">
              <li><a href="#" className="hover:text-white">Admissions</a></li>
              <li><a href="#" className="hover:text-white">Student Portal</a></li>
              <li><a href="#" className="hover:text-white">Faculty</a></li>
              <li><a href="#" className="hover:text-white">Gallery</a></li>
            </ul>
          </div>

          <div>
             <h4 className="text-lg font-serif font-bold mb-4">Library</h4>
             <ul className="text-sm text-gray-300 space-y-2">
              <li><a href="#" className="hover:text-white">Online Catalog</a></li>
              <li><a href="#" className="hover:text-white">E-Resources</a></li>
              <li><a href="#" className="hover:text-white">New Arrivals</a></li>
            </ul>
          </div>

          <div>
             <h4 className="text-lg font-serif font-bold mb-4">Locate Us</h4>
             <div className="w-full h-32 bg-maroon-900 rounded flex items-center justify-center text-gray-400 text-xs">
                Google Maps Integration
             </div>
          </div>
        </div>
        
        <div className="border-t border-maroon-900 pt-6 text-center text-xs text-gray-400">
          <p>© {new Date().getFullYear()} Vaikunta Baliga College of Law. All Rights Reserved.</p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;