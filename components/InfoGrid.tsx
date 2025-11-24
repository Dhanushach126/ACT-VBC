import React from 'react';
import AlumniSection from './AlumniSection';
import { NOTIFICATIONS, UPCOMING_EVENTS } from '../constants';
import { Calendar, Bell, ChevronRight, ArrowRight } from 'lucide-react';

const InfoGrid: React.FC = () => {
  return (
    <section className="py-12 bg-gray-50">
      <div className="container mx-auto px-4">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          
          {/* Column 1: Alumni */}
          <div className="h-[450px]">
            <AlumniSection />
          </div>

          {/* Column 2: Notifications */}
          <div className="h-[450px] bg-white border border-gray-200 shadow-sm p-6 flex flex-col relative overflow-hidden">
             {/* Decorative header */}
            <div className="absolute top-0 left-0 w-full h-1 bg-maroon-800"></div>
            
            <h3 className="text-xl font-serif font-bold text-maroon-900 mb-4 flex items-center gap-2">
              <Bell size={20} /> Notifications & Circulars
            </h3>
            
            <div className="flex-1 overflow-y-auto scrollbar-thin pr-2 space-y-3">
              {NOTIFICATIONS.map((notif) => (
                <div key={notif.id} className="group border-b border-dashed border-gray-200 pb-2 last:border-0">
                  <a href={notif.link} className="block text-sm text-gray-700 font-medium group-hover:text-maroon-800 transition-colors">
                    <span className="inline-block w-2 h-2 bg-maroon-400 rounded-full mr-2 mb-0.5"></span>
                    {notif.title}
                  </a>
                  <span className="text-xs text-gray-400 ml-4">{notif.date}</span>
                </div>
              ))}
            </div>
            
            <button className="mt-4 text-sm font-bold text-maroon-800 flex items-center gap-1 hover:gap-2 transition-all">
              See More <ChevronRight size={16} />
            </button>
          </div>

          {/* Column 3: Upcoming Events */}
          <div className="h-[450px] bg-white border border-gray-200 shadow-sm p-6 flex flex-col relative">
             <div className="absolute top-0 left-0 w-full h-1 bg-maroon-800"></div>
             
             <h3 className="text-xl font-serif font-bold text-maroon-900 mb-4 flex items-center gap-2">
              <Calendar size={20} /> Upcoming Events
            </h3>

            <div className="flex-1 overflow-y-auto scrollbar-thin pr-2 space-y-4">
               {UPCOMING_EVENTS.map((event) => (
                 <div key={event.id} className="flex gap-3 items-start group">
                    <div className="bg-maroon-50 text-maroon-900 rounded p-2 text-center min-w-[60px] border border-maroon-100">
                       <span className="block text-xs font-bold uppercase">{event.date.split(' ')[0]}</span>
                       <span className="block text-xl font-bold">{event.date.split(' ')[1].replace(',', '')}</span>
                    </div>
                    <div>
                      <h4 className="text-sm font-bold text-gray-800 group-hover:text-maroon-800 transition-colors cursor-pointer">
                        {event.title}
                      </h4>
                      <p className="text-xs text-gray-500 mt-1 line-clamp-2">{event.description}</p>
                    </div>
                 </div>
               ))}
            </div>

            <button className="mt-4 text-sm font-bold text-maroon-800 flex items-center gap-1 hover:gap-2 transition-all">
              See More <ChevronRight size={16} />
            </button>
          </div>

        </div>
      </div>
    </section>
  );
};

export default InfoGrid;