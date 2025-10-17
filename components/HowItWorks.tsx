
import React from 'react';

const HowItWorks: React.FC = () => {
  const steps = [
    {
      number: 1,
      title: 'Request a Demo',
      description: 'Schedule a personalized demo with our experts to see Nestora in action and discuss your community\'s needs.',
      icon: <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className="w-10 h-10"><path strokeLinecap="round" strokeLinejoin="round" d="M10.5 6a7.5 7.5 0 100 15 7.5 7.5 0 000-15z" /><path strokeLinecap="round" strokeLinejoin="round" d="M21 21l-5.2-5.2" /></svg>
    },
    {
      number: 2,
      title: 'Easy Onboarding',
      description: 'Our dedicated support team will help you set up your society, import resident data, and configure the platform.',
      icon: <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className="w-10 h-10"><path strokeLinecap="round" strokeLinejoin="round" d="M12 10.5v6m3-3H9m4.06-7.19l-2.12-2.12a1.5 1.5 0 00-1.061-.44H4.5A2.25 2.25 0 002.25 6v12a2.25 2.25 0 002.25 2.25h15A2.25 2.25 0 0021.75 18V9a2.25 2.25 0 00-2.25-2.25h-5.379a1.5 1.5 0 01-1.06-.44z" /></svg>
    },
    {
      number: 3,
      title: 'Go Live & Thrive',
      description: 'Launch Nestora in your community. Enjoy streamlined operations, happy residents, and a more connected society.',
      icon: <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className="w-10 h-10"><path strokeLinecap="round" strokeLinejoin="round" d="M15.59 14.37a6 6 0 01-5.84 7.38v-4.8m5.84-2.58a14.98 14.98 0 006.16-12.12A14.98 14.98 0 009.63 2.25c-2.65 0-5.093 1.056-6.895 2.784m12.75 6.116v4.8m5.84 2.58a14.985 14.985 0 01-12.12 6.16M9.63 2.25a14.985 14.985 0 016.16 12.12m3.84-5.84a14.985 14.985 0 01-6.16 12.12M3.105 4.88a14.985 14.985 0 0112.12-6.16m-5.84 5.84a6 6 0 017.38 5.84" /></svg>
    },
  ];

  return (
    <section className="py-20 sm:py-28">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-3xl mx-auto">
          <h2 className="text-3xl sm:text-4xl font-extrabold text-slate-900">
            Get Started in 3 Simple Steps
          </h2>
          <p className="mt-4 text-lg text-slate-600">
            Transforming your community management is easier than you think.
          </p>
        </div>
        <div className="mt-16 relative">
          <div className="absolute top-1/2 left-0 w-full h-0.5 bg-slate-200 hidden md:block" aria-hidden="true"></div>
          <div className="relative grid md:grid-cols-3 gap-12">
            {steps.map((step) => (
              <div key={step.number} className="text-center bg-slate-50 p-8 rounded-lg">
                <div className="flex items-center justify-center h-20 w-20 rounded-full bg-white shadow-lg mx-auto mb-6 text-primary border-4 border-slate-200">
                  {step.icon}
                </div>
                <h3 className="text-2xl font-bold text-slate-800 mb-2">{step.title}</h3>
                <p className="text-slate-600">{step.description}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default HowItWorks;
