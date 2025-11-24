import React, { useState } from 'react';
import { ChevronLeft, ChevronRight } from 'lucide-react';
import { NewsItem } from '../types';

interface NewsCardProps {
  item: NewsItem;
}

const NewsCard: React.FC<NewsCardProps> = ({ item }) => {
  const [imgIndex, setImgIndex] = useState(0);

  const next = (e: React.MouseEvent) => {
    e.stopPropagation();
    setImgIndex((prev) => (prev + 1) % item.images.length);
  };

  const prev = (e: React.MouseEvent) => {
    e.stopPropagation();
    setImgIndex((prev) => (prev - 1 + item.images.length) % item.images.length);
  };

  return (
    <div className="bg-white rounded-lg shadow-md border border-gray-200 overflow-hidden hover:shadow-xl transition-shadow duration-300 flex flex-col h-full group">
      {/* Mini Carousel */}
      <div className="relative h-48 bg-gray-200 overflow-hidden">
        <img 
          src={item.images[imgIndex]} 
          alt={item.title} 
          className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
        />
        
        {item.images.length > 1 && (
          <>
            <button 
              onClick={prev}
              className="absolute left-2 top-1/2 -translate-y-1/2 bg-black/40 text-white p-1 rounded-full hover:bg-maroon-900 transition-colors opacity-0 group-hover:opacity-100"
            >
              <ChevronLeft size={16} />
            </button>
            <button 
              onClick={next}
              className="absolute right-2 top-1/2 -translate-y-1/2 bg-black/40 text-white p-1 rounded-full hover:bg-maroon-900 transition-colors opacity-0 group-hover:opacity-100"
            >
              <ChevronRight size={16} />
            </button>
             {/* Dots */}
            <div className="absolute bottom-2 left-1/2 -translate-x-1/2 flex gap-1">
                {item.images.map((_, i) => (
                <div 
                    key={i} 
                    className={`h-1.5 rounded-full transition-all ${i === imgIndex ? 'bg-white w-4' : 'bg-white/50 w-1.5'}`} 
                />
                ))}
            </div>
          </>
        )}
        
        <div className="absolute top-2 right-2 bg-white/90 backdrop-blur-sm px-2 py-1 rounded text-xs font-bold text-maroon-900 shadow-sm">
          {item.date}
        </div>
      </div>

      {/* Content */}
      <div className="p-4 flex flex-col flex-grow">
        <h4 className="text-lg font-serif font-bold text-gray-800 mb-2 group-hover:text-maroon-800 transition-colors">
          {item.title}
        </h4>
        <p className="text-sm text-gray-600 mb-4 flex-grow line-clamp-3">
          {item.summary}
        </p>
        <button className="text-xs font-bold text-maroon-800 uppercase tracking-wider hover:underline text-left">
          Read Report &rarr;
        </button>
      </div>
    </div>
  );
};

export default NewsCard;