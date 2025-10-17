
import React, { useState } from 'react';
import { FAQ_ITEMS } from '../constants';
import type { FAQItem } from '../types';

interface AccordionItemProps {
  item: FAQItem;
  isOpen: boolean;
  onClick: () => void;
}

const AccordionItem: React.FC<AccordionItemProps> = ({ item, isOpen, onClick }) => (
  <div className="border-b border-slate-200">
    <h2>
      <button
        type="button"
        className="flex justify-between items-center w-full py-5 text-left font-semibold text-lg text-slate-800"
        onClick={onClick}
        aria-expanded={isOpen}
      >
        <span>{item.question}</span>
        <svg
          className={`w-4 h-4 shrink-0 fill-current text-primary transition-transform duration-200 ${isOpen ? 'transform rotate-180' : ''}`}
          viewBox="0 0 16 16"
        >
          <path d="M9.293 12.95l.707-.707L15.657 6.607a1 1 0 00-1.414-1.414L10 9.426 5.757 5.184a1 1 0 00-1.414 1.414L10 12.586l-.707.707a1 1 0 001.414 0z" />
        </svg>
      </button>
    </h2>
    <div
      className={`grid transition-all duration-300 ease-in-out ${isOpen ? 'grid-rows-[1fr] opacity-100' : 'grid-rows-[0fr] opacity-0'}`}
    >
        <div className="overflow-hidden">
            <p className="pb-5 pr-4 text-slate-600">{item.answer}</p>
        </div>
    </div>
  </div>
);

const FAQ: React.FC = () => {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  const handleClick = (index: number) => {
    setOpenIndex(openIndex === index ? null : index);
  };

  return (
    <section id="faq" className="bg-white py-20 sm:py-28">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-3xl mx-auto">
          <h2 className="text-3xl sm:text-4xl font-extrabold text-slate-900">
            Frequently Asked Questions
          </h2>
          <p className="mt-4 text-lg text-slate-600">
            Have questions? We've got answers. If you can't find what you're looking for, feel free to contact us.
          </p>
        </div>
        <div className="mt-12 max-w-3xl mx-auto">
          {FAQ_ITEMS.map((item, index) => (
            <AccordionItem
              key={index}
              item={item}
              isOpen={openIndex === index}
              onClick={() => handleClick(index)}
            />
          ))}
        </div>
      </div>
    </section>
  );
};

export default FAQ;
