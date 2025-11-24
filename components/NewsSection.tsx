import React from 'react';
import { NEWS_ITEMS } from '../constants';
import NewsCard from './NewsCard';

const NewsSection: React.FC = () => {
  return (
    <section className="py-12 bg-white">
      <div className="container mx-auto px-4">
        <div className="text-center mb-10">
          <h2 className="text-2xl md:text-3xl font-serif font-bold text-maroon-900 inline-block border-b-2 border-maroon-100 pb-2">
            News & Events
          </h2>
          <p className="text-gray-500 mt-3 max-w-2xl mx-auto">
            Stay updated with the latest happenings, workshops, and celebrations at our campus.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {NEWS_ITEMS.map((item) => (
            <NewsCard key={item.id} item={item} />
          ))}
        </div>
      </div>
    </section>
  );
};

export default NewsSection;