
import React from 'react';
import type { NavLink, Feature, PricingPlan, Testimonial, FAQItem } from './types';

export const NAV_LINKS: NavLink[] = [
  { name: 'Features', href: '#features' },
  { name: 'Pricing', href: '#pricing' },
  { name: 'Testimonials', href: '#testimonials' },
  { name: 'FAQ', href: '#faq' },
];

export const FEATURES: Feature[] = [
  {
    icon: (
      <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className="w-8 h-8 text-primary">
        <path strokeLinecap="round" strokeLinejoin="round" d="M9.879 7.519c1.171-1.025 3.071-1.025 4.242 0 1.172 1.025 1.172 2.687 0 3.712-.203.179-.43.326-.67.442-.745.361-1.45.999-1.45 1.827v.75M21 12a9 9 0 11-18 0 9 9 0 0118 0zm-9 5.25h.008v.008H12v-.008z" />
      </svg>
    ),
    title: 'Smart Helpdesk',
    description: 'Centralize resident complaints and maintenance requests. Assign tasks to staff and track them to completion seamlessly.',
  },
  {
    icon: (
       <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className="w-8 h-8 text-primary">
        <path strokeLinecap="round" strokeLinejoin="round" d="M15 19.128a9.38 9.38 0 002.625.372 9.337 9.337 0 004.121-.952 4.125 4.125 0 00-7.533-2.493M15 19.128v-.003c0-1.113-.285-2.16-.786-3.07M15 19.128v.106A12.318 12.318 0 018.624 21c-2.331 0-4.512-.645-6.374-1.766l-.001-.109a6.375 6.375 0 0111.964-4.663M12 3.375c-3.418 0-6.162 2.683-6.162 6.002s2.744 6.002 6.162 6.002 6.162-2.683 6.162-6.002S15.418 3.375 12 3.375z" />
      </svg>
    ),
    title: 'Visitor Management',
    description: 'Enhance security with pre-approved visitor entries. Residents get instant notifications for guest arrivals.',
  },
  {
    icon: (
       <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className="w-8 h-8 text-primary">
        <path strokeLinecap="round" strokeLinejoin="round" d="M2.25 8.25h19.5M2.25 9h19.5m-16.5 5.25h6m-6 2.25h6m-6 2.25h6M3 12l6 6m0 0l6-6m-6 6V6" />
      </svg>
    ),
    title: 'Automated Billing',
    description: 'Generate and dispatch maintenance bills automatically. Integrate with payment gateways for hassle-free online payments.',
  },
  {
    icon: (
       <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className="w-8 h-8 text-primary">
        <path strokeLinecap="round" strokeLinejoin="round" d="M12 20.25c4.97 0 9-3.694 9-8.25s-4.03-8.25-9-8.25S3 7.444 3 12c0 2.104.859 4.023 2.273 5.48.432.447.74 1.04.586 1.641a4.483 4.483 0 01-.923 1.785A5.969 5.969 0 006 21c1.282 0 2.47-.402 3.445-1.087.81.22 1.668.337 2.555.337z" />
      </svg>
    ),
    title: 'Communication Hub',
    description: 'Keep residents informed with digital notice boards, polls, and forums. Foster a connected community.',
  },
  {
    icon: (
       <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className="w-8 h-8 text-primary">
        <path strokeLinecap="round" strokeLinejoin="round" d="M6.75 3v2.25M17.25 3v2.25M3 18.75V7.5a2.25 2.25 0 012.25-2.25h13.5A2.25 2.25 0 0121 7.5v11.25m-18 0A2.25 2.25 0 005.25 21h13.5A2.25 2.25 0 0021 18.75m-18 0h18M-4.5 12.75h22.5" />
      </svg>
    ),
    title: 'Facility Booking',
    description: 'Allow residents to book amenities like clubhouses, pools, and sports courts online with a transparent calendar.',
  },
  {
    icon: (
      <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className="w-8 h-8 text-primary">
        <path strokeLinecap="round" strokeLinejoin="round" d="M15.75 6a3.75 3.75 0 11-7.5 0 3.75 3.75 0 017.5 0zM4.501 20.118a7.5 7.5 0 0114.998 0A17.933 17.933 0 0112 21.75c-2.676 0-5.216-.584-7.499-1.632z" />
      </svg>
    ),
    title: 'Staff & Asset Tracking',
    description: 'Manage staff attendance and productivity. Keep a digital record of all society assets and their maintenance schedules.',
  },
];


export const PRICING_PLANS: PricingPlan[] = [
  {
    name: 'Essential',
    price: '₹15',
    period: 'per unit / month',
    features: [
      'Helpdesk Management',
      'Visitor Management',
      'Digital Noticeboard',
      'Up to 100 Units',
      'Basic Reporting',
      'Email Support',
    ],
    isPopular: false,
  },
  {
    name: 'Growth',
    price: '₹25',
    period: 'per unit / month',
    features: [
      'Everything in Essential',
      'Automated Billing',
      'Payment Gateway Integration',
      'Facility Booking',
      'Advanced Reporting',
      'Priority Phone & Email Support',
    ],
    isPopular: true,
  },
  {
    name: 'Enterprise',
    price: 'Custom',
    period: 'for large communities',
    features: [
      'Everything in Growth',
      'Staff & Asset Management',
      'Custom Integrations',
      'Dedicated Account Manager',
      'On-site Training',
      '24/7 Premium Support',
    ],
    isPopular: false,
  },
];

export const TESTIMONIALS: Testimonial[] = [
  {
    quote: 'Nestora has revolutionized how we manage our society. Complaint resolution is 3x faster, and our residents have never been happier!',
    author: 'Rajesh Kumar',
    role: 'Secretary, Sunshine Apartments',
    avatarUrl: 'https://picsum.photos/100/100?random=1',
  },
  {
    quote: 'The automated billing feature saved our treasurer countless hours. The platform is intuitive and the support team is incredibly responsive.',
    author: 'Priya Sharma',
    role: 'Treasurer, Green Valley Villas',
    avatarUrl: 'https://picsum.photos/100/100?random=2',
  },
  {
    quote: 'Visitor management is so much smoother now. Our security is enhanced, and residents feel safer. A must-have for any modern community.',
    author: 'Amit Singh',
    role: 'President, Prestige Towers',
    avatarUrl: 'https://picsum.photos/100/100?random=3',
  },
];

export const FAQ_ITEMS: FAQItem[] = [
  {
    question: 'What is Nestora?',
    answer: 'Nestora is a comprehensive cloud-based facility management platform designed for apartment complexes and villa communities. It streamlines operations like helpdesk, visitor management, billing, and communication to create a better living experience for residents and an efficient workflow for management.',
  },
  {
    question: 'How does the pricing work?',
    answer: 'Our pricing is based on the number of units (apartments/villas) in your community and the plan you choose. We offer flexible monthly subscriptions. For large communities, we provide custom enterprise pricing. Contact us for a detailed quote!',
  },
  {
    question: 'Is my data secure?',
    answer: 'Absolutely. We use industry-standard encryption and security protocols to protect your data. Our platform is hosted on secure cloud infrastructure with regular backups and security audits to ensure your community\'s information is always safe.',
  },
  {
    question: 'Can we integrate Nestora with our existing accounting software?',
    answer: 'Yes, our Enterprise plan supports custom integrations with popular accounting software and other third-party services. Please get in touch with our sales team to discuss your specific integration requirements.',
  },
];
