
import React from 'react';
import { PRICING_PLANS } from '../constants';
import type { PricingPlan } from '../types';

const CheckIcon: React.FC = () => (
  <svg className="w-5 h-5 text-emerald-500" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 20 20" fill="currentColor">
    <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" />
  </svg>
);


const PricingCard: React.FC<{ plan: PricingPlan }> = ({ plan }) => {
  const cardClasses = `border rounded-xl p-8 flex flex-col h-full ${plan.isPopular ? 'bg-slate-800 text-white border-primary-700' : 'bg-white'}`;
  const buttonClasses = `w-full mt-auto py-3 px-6 text-lg font-semibold rounded-lg transition-colors duration-300 ${plan.isPopular ? 'bg-primary hover:bg-primary-600 text-white' : 'bg-primary/10 text-primary hover:bg-primary/20'}`;

  return (
    <div className={`transform transition-transform duration-300 hover:scale-105 ${plan.isPopular ? 'scale-105 shadow-2xl z-10' : 'shadow-lg'}`}>
        <div className={cardClasses}>
        {plan.isPopular && (
            <div className="absolute top-0 -translate-y-1/2 left-1/2 -translate-x-1/2">
                <span className="inline-flex items-center px-4 py-1 rounded-full text-sm font-semibold tracking-wider text-white bg-primary">MOST POPULAR</span>
            </div>
        )}
        <h3 className={`text-2xl font-bold text-center ${plan.isPopular ? 'text-white' : 'text-slate-800'}`}>{plan.name}</h3>
        <div className={`mt-4 text-center ${plan.isPopular ? 'text-slate-300' : 'text-slate-500'}`}>
            <span className={`text-5xl font-extrabold ${plan.isPopular ? 'text-white' : 'text-slate-900'}`}>{plan.price}</span>
            <span className="text-base font-medium">{plan.period}</span>
        </div>
        <ul className={`mt-8 space-y-4 ${plan.isPopular ? 'text-slate-300' : 'text-slate-600'}`}>
            {plan.features.map((feature, index) => (
            <li key={index} className="flex items-start">
                <CheckIcon />
                <span className="ml-3">{feature}</span>
            </li>
            ))}
        </ul>
        <button className={buttonClasses}>Choose Plan</button>
        </div>
    </div>
  );
};

const Pricing: React.FC = () => {
  return (
    <section id="pricing" className="py-20 sm:py-28 bg-white">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-3xl mx-auto">
          <h2 className="text-3xl sm:text-4xl font-extrabold text-slate-900">
            Transparent Pricing for Every Community
          </h2>
          <p className="mt-4 text-lg text-slate-600">
            Choose a plan that fits your community's size and needs. No hidden fees, no long-term contracts.
          </p>
        </div>
        <div className="mt-16 grid lg:grid-cols-3 gap-8 xl:gap-12 items-center">
          {PRICING_PLANS.map((plan) => (
            <div key={plan.name} className="relative">
              <PricingCard plan={plan} />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Pricing;
