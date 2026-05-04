import React from 'react';
import { PieChart, Pie, Cell, BarChart, Bar, ResponsiveContainer, Tooltip as RechartsTooltip, XAxis, YAxis } from 'recharts';
import { Zap } from 'lucide-react';

export default function WalletAnalytics({ balance, currency }) {
  const pieData = [
    { name: 'INR', value: parseFloat(balance) || 10000, color: '#fcd535' },
    { name: 'USD', value: (parseFloat(balance) || 10000) * 0.45, color: '#3b82f6' },
    { name: 'EUR', value: (parseFloat(balance) || 10000) * 0.15, color: '#8b5cf6' },
  ];

  const barData = [
    { name: 'Jan', volume: 4000 },
    { name: 'Feb', volume: 3000 },
    { name: 'Mar', volume: 8000 },
    { name: 'Apr', volume: 5500 },
  ];

  return (
    <div className="bg-card/80 backdrop-blur-xl border border-border p-8 rounded-3xl shadow-xl flex flex-col h-full hover:border-brand/30 transition-colors relative">
      <h3 className="font-bold text-primary tracking-tight mb-6 flex items-center gap-2 text-xl">
        <Zap className="text-brand" size={20} />
        Wallet Analytics
      </h3>
      
      <div className="flex-1 grid grid-cols-2 gap-6">
         {/* Usage Bar Chart */}
         <div className="h-44 w-full flex flex-col">
            <span className="text-xs font-bold text-secondary tracking-widest uppercase mb-4">Transfer Volume (Q1)</span>
            <ResponsiveContainer width="100%" height="100%">
               <BarChart data={barData} margin={{ top: 0, right: 0, left: -20, bottom: 0 }}>
                  <XAxis dataKey="name" fontSize={10} tickLine={false} axisLine={false} stroke="#8b949e" />
                  <YAxis fontSize={10} tickLine={false} axisLine={false} stroke="#8b949e" tickFormatter={(value) => `₹${value}`} />
                  <RechartsTooltip 
                      cursor={{fill: '#2b3139'}} 
                      contentStyle={{ background: '#181a20', border: '1px solid #2b3139', borderRadius: '12px' }} 
                      formatter={(value) => [`₹${value.toLocaleString()}`, 'Volume']}
                      labelStyle={{ color: '#8b949e', marginBottom: '4px' }}
                  />
                  <Bar dataKey="volume" fill="#3b82f6" radius={[4, 4, 0, 0]} />
               </BarChart>
            </ResponsiveContainer>
         </div>

         {/* Distribution Pie Chart */}
         <div className="h-44 w-full relative flex flex-col">
            <span className="text-xs font-bold text-secondary tracking-widest uppercase mb-4">Asset Split</span>
            <ResponsiveContainer width="100%" height="100%">
               <PieChart>
                 <Pie
                   data={pieData}
                   cx="50%"
                   cy="50%"
                   innerRadius={30}
                   outerRadius={50}
                   paddingAngle={5}
                   dataKey="value"
                   stroke="none"
                 >
                   {pieData.map((entry, index) => (
                     <Cell key={`cell-${index}`} fill={entry.color} />
                   ))}
                 </Pie>
                 <RechartsTooltip 
                    contentStyle={{ background: '#181a20', border: '1px solid #2b3139', borderRadius: '12px' }}
                    itemStyle={{ color: '#eaecef', fontWeight: 'bold' }}
                 />
               </PieChart>
            </ResponsiveContainer>
         </div>
      </div>
      
      <div className="mt-8 flex items-center justify-between p-4 bg-dark border border-border rounded-2xl">
         <div>
            <p className="text-xs text-secondary font-bold tracking-widest uppercase mb-1">Most Used Currency</p>
            <p className="text-primary font-black">Indian Rupee (INR)</p>
         </div>
         <div className="w-10 h-10 rounded-full bg-brand/10 text-brand flex items-center justify-center font-black">
            ₹
         </div>
      </div>
    </div>
  );
}
