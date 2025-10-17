
import React from 'react';
import { FEATURES } from '../constants';
import type { Feature } from '../types';

const FeatureCard: React.FC<{ feature: Feature }> = ({ feature }) => (
  <div className="bg-white p-6 rounded-lg shadow-md hover:shadow-xl transition-shadow duration-300 transform hover:-translate-y-1">
    <div className="flex items-center justify-center h-12 w-12 rounded-full bg-primary/10 mb-4">
      {feature.icon}
    </div>
    <h3 className="text-xl font-semibold text-slate-800 mb-2">{feature.title}</h3>
    <p className="text-slate-600 leading-relaxed">{feature.description}</p>
  </div>
);

const Features: React.FC = () => {
  return (
    <section id="features" className="py-20 sm:py-28">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-3xl mx-auto">
          <h2 className="text-3xl sm:text-4xl font-extrabold text-slate-900">
            Everything You Need to Manage Your Community
          </h2>
          <p className="mt-4 text-lg text-slate-600">
            From resident requests to financial management, Nestora provides a powerful suite of tools to make community management effortless.
          </p>
        </div>
        <div className="mt-16 grid gap-8 md:grid-cols-2 lg:grid-cols-3">
          {FEATURES.map((feature, index) => (
            <FeatureCard key={index} feature={feature} />
          ))}
        </div>
      </div>
    </section>
  );
};

export default Features;
