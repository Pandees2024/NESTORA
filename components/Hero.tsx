
import React from 'react';

const Hero: React.FC = () => {
  return (
    <section className="bg-white">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8 py-20 md:py-32">
        <div className="grid md:grid-cols-2 gap-12 items-center">
          <div className="text-center md:text-left">
            <h1 className="text-4xl md:text-5xl lg:text-6xl font-extrabold text-slate-900 leading-tight">
              Smarter Living,
              <span className="block text-primary">Simplified Management.</span>
            </h1>
            <p className="mt-6 text-lg md:text-xl text-slate-600 max-w-xl mx-auto md:mx-0">
              Nestora is the all-in-one platform for modern communities, bringing seamless automation to facility management, billing, and resident communication.
            </p>
            <div className="mt-8 flex flex-col sm:flex-row gap-4 justify-center md:justify-start">
              <a
                href="#"
                className="inline-block px-8 py-3 text-lg font-semibold text-white bg-primary rounded-lg shadow-lg hover:bg-primary-700 transition-transform duration-200 hover:scale-105"
              >
                Get Started Free
              </a>
              <a
                href="#features"
                className="inline-block px-8 py-3 text-lg font-semibold text-slate-800 bg-slate-200 rounded-lg hover:bg-slate-300 transition-transform duration-200 hover:scale-105"
              >
                Explore Features
              </a>
            </div>
          </div>
          <div className="relative">
             <img 
                src="https://picsum.photos/id/1060/800/600" 
                alt="Modern apartment building"
                className="rounded-xl shadow-2xl"
             />
             <div className="absolute -top-8 -left-8 w-32 h-32 bg-sky-100 rounded-full -z-10"></div>
             <div className="absolute -bottom-8 -right-8 w-32 h-32 bg-teal-100 rounded-lg -z-10 transform rotate-12"></div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Hero;
