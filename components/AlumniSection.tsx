import React, { useState } from 'react';
import { ChevronLeft, ChevronRight, Quote } from 'lucide-react';
import { ALUMNI_DATA } from '../constants';
import { Alumni } from '../types';

const AlumniSection: React.FC = () => {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [selectedAlumni, setSelectedAlumni] = useState<Alumni | null>(null);

  const next = () => setCurrentIndex((prev) => (prev + 1) % ALUMNI_DATA.length);
  const prev = () => setCurrentIndex((prev) => (prev - 1 + ALUMNI_DATA.length) % ALUMNI_DATA.length);
  
  const currentAlumni = ALUMNI_DATA[currentIndex];

  return (
    <div className="bg-white border border-gray-200 shadow-sm p-6 h-full flex flex-col">
      <h3 className="text-xl font-serif font-bold text-maroon-900 mb-6 border-b border-gray-200 pb-2">
        Distinguished Alumni
      </h3>

      <div className="flex-1 flex flex-col items-center justify-center relative">
        <button onClick={prev} className="absolute left-0 top-1/2 -translate-y-1/2 text-gray-400 hover:text-maroon-800 z-10">
          <ChevronLeft size={32} />
        </button>

        <div className="text-center group cursor-pointer" onClick={() => setSelectedAlumni(currentAlumni)}>
          <div className="w-32 h-32 mx-auto overflow-hidden rounded-full border-4 border-maroon-50 mb-4 shadow-md group-hover:border-maroon-200 transition-colors">
            <img 
              src={currentAlumni.imageUrl} 
              alt={currentAlumni.name} 
              className="w-full h-full object-cover"
            />
          </div>
          <h4 className="text-lg font-bold text-gray-800 group-hover:text-maroon-800 transition-colors">{currentAlumni.name}</h4>
          <p className="text-sm text-gray-500 italic">{currentAlumni.designation}</p>
          <p className="text-xs text-maroon-600 mt-2 font-semibold">Click to read testimonial</p>
        </div>

        <button onClick={next} className="absolute right-0 top-1/2 -translate-y-1/2 text-gray-400 hover:text-maroon-800 z-10">
          <ChevronRight size={32} />
        </button>
      </div>

      {/* Modal for Testimonial */}
      {selectedAlumni && (
        <div className="fixed inset-0 bg-black/50 z-[60] flex items-center justify-center p-4">
          <div className="bg-white rounded-lg shadow-2xl max-w-md w-full p-6 relative animate-fadeIn">
            <button 
              onClick={() => setSelectedAlumni(null)}
              className="absolute top-4 right-4 text-gray-400 hover:text-gray-800"
            >
              ✕
            </button>
            <div className="text-center mb-6">
               <img 
                src={selectedAlumni.imageUrl} 
                alt={selectedAlumni.name}
                className="w-20 h-20 rounded-full mx-auto mb-2 object-cover border-2 border-maroon-800"
               />
               <h3 className="font-serif font-bold text-xl text-maroon-900">{selectedAlumni.name}</h3>
               <p className="text-sm text-gray-500">{selectedAlumni.designation}</p>
            </div>
            <div className="relative bg-maroon-50 p-6 rounded-lg">
               <Quote className="absolute top-2 left-2 text-maroon-200 w-8 h-8" />
               <p className="text-gray-700 italic relative z-10 text-center">"{selectedAlumni.testimonial}"</p>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default AlumniSection;