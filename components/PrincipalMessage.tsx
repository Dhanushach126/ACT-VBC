import React from 'react';

const PrincipalMessage: React.FC = () => {
  return (
    <section className="py-12 bg-white">
      <div className="container mx-auto px-4">
        <h2 className="text-2xl md:text-3xl font-serif font-bold text-maroon-900 mb-8 border-b-2 border-maroon-100 pb-2 inline-block">
          Principal's Message
        </h2>
        
        <div className="flex flex-col md:flex-row gap-8 items-start">
          <div className="w-full md:w-1/4 flex flex-col items-center">
            <div className="p-2 border border-gray-200 shadow-lg bg-white rotate-1 hover:rotate-0 transition-transform duration-300">
               <img 
                 src="https://picsum.photos/seed/principal/300/350" 
                 alt="Principal" 
                 className="w-full h-auto object-cover grayscale hover:grayscale-0 transition-all duration-500"
               />
            </div>
            <p className="mt-4 font-bold text-maroon-900">Prof. (Dr.) Raghunath</p>
            <p className="text-sm text-gray-500">Principal</p>
          </div>
          
          <div className="w-full md:w-3/4 space-y-4 text-gray-700 leading-relaxed">
            <p>
              <span className="text-4xl float-left mr-2 mt-[-10px] text-maroon-200 font-serif">"</span>
              Welcome to Vaikunta Baliga College of Law. Education is not merely the acquisition of knowledge, but the training of the mind to think. 
              Here, we strive to mold the legal minds of tomorrow with a perfect blend of theoretical knowledge and practical exposure.
            </p>
            <p>
              Our institution stands on the pillars of discipline, integrity, and academic excellence. We are committed to fostering an environment 
              where students can explore the depths of jurisprudence and emerge as socially responsible guardians of the law.
            </p>
            <p>
              I invite you to explore our campus, our culture, and join us in our mission to uphold justice.
            </p>
            <div className="flex justify-end mt-4">
              <span className="h-1 w-20 bg-maroon-800 rounded-full"></span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default PrincipalMessage;