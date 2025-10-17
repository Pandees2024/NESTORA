
import React from 'react';
import { BarChart, Bar, XAxis, YAxis, Tooltip, ResponsiveContainer, CartesianGrid, LineChart, Line } from 'recharts';

const ticketData = [
  { name: 'Jan', open: 40, closed: 24 },
  { name: 'Feb', open: 30, closed: 13 },
  { name: 'Mar', open: 20, closed: 58 },
  { name: 'Apr', open: 27, closed: 39 },
  { name: 'May', open: 18, closed: 48 },
  { name: 'Jun', open: 23, closed: 38 },
];

const revenueData = [
  { name: 'Jan', revenue: 40000 },
  { name: 'Feb', revenue: 38000 },
  { name: 'Mar', revenue: 45000 },
  { name: 'Apr', revenue: 42000 },
  { name: 'May', revenue: 51000 },
  { name: 'Jun', revenue: 55000 },
]

const StatCard: React.FC<{ title: string; value: string; change: string; isPositive: boolean; icon: React.ReactNode; }> = ({ title, value, change, isPositive, icon }) => (
    <div className="bg-white p-4 rounded-lg flex items-center">
        <div className={`p-3 rounded-full mr-4 ${isPositive ? 'bg-emerald-100 text-emerald-600' : 'bg-red-100 text-red-600'}`}>{icon}</div>
        <div>
            <p className="text-sm text-slate-500">{title}</p>
            <p className="text-2xl font-bold text-slate-800">{value}</p>
            <p className={`text-xs font-medium ${isPositive ? 'text-emerald-500' : 'text-red-500'}`}>{change}</p>
        </div>
    </div>
);

const DashboardPreview: React.FC = () => {
  return (
    <section className="bg-white py-20 sm:py-28">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-3xl mx-auto">
          <h2 className="text-3xl sm:text-4xl font-extrabold text-slate-900">
            An Intuitive Dashboard at Your Fingertips
          </h2>
          <p className="mt-4 text-lg text-slate-600">
            Visualize key metrics, track progress, and make data-driven decisions with our clean and powerful admin dashboard.
          </p>
        </div>
        <div className="mt-12 p-4 md:p-8 rounded-2xl shadow-2xl bg-slate-100 border border-slate-200">
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
            {/* Main content area */}
            <div className="lg:col-span-2 space-y-6">
                {/* Stat cards */}
                <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                    <StatCard title="Total Residents" value="1,240" change="+12 this month" isPositive={true} icon={<svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a5.002 5.002 0 019.288 0M15 7a3 3 0 11-6 0 3 3 0 016 0zm6 3a2 2 0 11-4 0 2 2 0 014 0zM7 10a2 2 0 11-4 0 2 2 0 014 0z" /></svg>} />
                    <StatCard title="Open Tickets" value="32" change="-5 from yesterday" isPositive={false} icon={<svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 5v2m0 4v2m0 4v2M5 5a2 2 0 00-2 2v3a2 2 0 002 2h3m10 0h3a2 2 0 002-2v-3a2 2 0 00-2-2h-3m-3-3a3 3 0 10-6 0 3 3 0 006 0z" /></svg>} />
                    <StatCard title="Revenue (MTD)" value="₹4.5L" change="+5.2%" isPositive={true} icon={<svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8c-1.657 0-3 .895-3 2s1.343 2 3 2 3 .895 3 2-1.343 2-3 2m0-8c1.11 0 2.08.402 2.599 1M12 8V7m0 1v.01" /></svg>} />
                    <StatCard title="Visitors Today" value="89" change="+15 from yesterday" isPositive={true} icon={<svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" /></svg>} />
                </div>
              {/* Ticket chart */}
              <div className="bg-white p-4 rounded-lg h-64">
                 <h3 className="text-lg font-semibold text-slate-800 mb-2">Ticket Status</h3>
                 <ResponsiveContainer width="100%" height="100%">
                    <BarChart data={ticketData} margin={{ top: 20, right: 0, left: -20, bottom: -10 }}>
                        <CartesianGrid strokeDasharray="3 3" vertical={false} />
                        <XAxis dataKey="name" fontSize={12} tickLine={false} axisLine={false} />
                        <YAxis fontSize={12} tickLine={false} axisLine={false} />
                        <Tooltip contentStyle={{backgroundColor: '#fff', border: '1px solid #ddd', borderRadius: '5px'}}/>
                        <Bar dataKey="open" stackId="a" fill="#38bdf8" radius={[4, 4, 0, 0]} />
                        <Bar dataKey="closed" stackId="a" fill="#34d399" radius={[4, 4, 0, 0]}/>
                    </BarChart>
                 </ResponsiveContainer>
              </div>
               <div className="bg-white p-4 rounded-lg h-64">
                 <h3 className="text-lg font-semibold text-slate-800 mb-2">Collections Overview</h3>
                 <ResponsiveContainer width="100%" height="100%">
                     <LineChart data={revenueData} margin={{ top: 20, right: 10, left: -10, bottom: -10 }}>
                        <CartesianGrid strokeDasharray="3 3" vertical={false} />
                        <XAxis dataKey="name" fontSize={12} tickLine={false} axisLine={false} />
                        <YAxis fontSize={12} tickLine={false} axisLine={false} />
                        <Tooltip />
                        <Line type="monotone" dataKey="revenue" stroke="#0284c7" strokeWidth={2} dot={{ r: 4, fill: '#0284c7' }} />
                    </LineChart>
                 </ResponsiveContainer>
              </div>
            </div>
            {/* Sidebar / Recent Activity */}
            <div className="bg-white p-4 rounded-lg">
                <h3 className="text-lg font-semibold text-slate-800 mb-4">Recent Activity</h3>
                <ul className="space-y-4">
                    <li className="flex items-start">
                        <div className="w-8 h-8 rounded-full bg-blue-100 flex items-center justify-center mr-3 flex-shrink-0"><p className="text-blue-600 text-sm font-bold">A-101</p></div>
                        <div>
                            <p className="text-sm text-slate-700">Complaint <span className="font-bold text-primary">#1342</span> (Leakage) closed.</p>
                            <p className="text-xs text-slate-400">2 minutes ago</p>
                        </div>
                    </li>
                    <li className="flex items-start">
                        <div className="w-8 h-8 rounded-full bg-green-100 flex items-center justify-center mr-3 flex-shrink-0"><p className="text-green-600 text-sm font-bold">B-204</p></div>
                        <div>
                            <p className="text-sm text-slate-700">Visitor 'Rahul Verma' approved.</p>
                            <p className="text-xs text-slate-400">15 minutes ago</p>
                        </div>
                    </li>
                    <li className="flex items-start">
                        <div className="w-8 h-8 rounded-full bg-yellow-100 flex items-center justify-center mr-3 flex-shrink-0"><p className="text-yellow-600 text-sm font-bold">C-502</p></div>
                        <div>
                            <p className="text-sm text-slate-700">Maintenance payment of ₹5,500 received.</p>
                            <p className="text-xs text-slate-400">1 hour ago</p>
                        </div>
                    </li>
                    <li className="flex items-start">
                        <div className="w-8 h-8 rounded-full bg-purple-100 flex items-center justify-center mr-3 flex-shrink-0"><p className="text-purple-600 text-sm font-bold">Admin</p></div>
                        <div>
                            <p className="text-sm text-slate-700">New notice published: 'Monthly Meeting'.</p>
                            <p className="text-xs text-slate-400">3 hours ago</p>
                        </div>
                    </li>
                </ul>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default DashboardPreview;
