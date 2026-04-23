import React from 'react';
import { PieChart, Pie, Cell, ResponsiveContainer, Tooltip as RechartsTooltip } from 'recharts';
import { Wallet, ArrowRight, Activity } from 'lucide-react';

export default function WalletDistribution({ balance, currency }) {
  // Mock data for currency distribution relative to main wallet
  const data = [
    { name: currency, value: parseFloat(balance) || 10000, color: '#fcd535' },
    { name: currency === 'INR' ? 'USD' : 'INR', value: (parseFloat(balance) || 10000) * 0.45, color: '#3b82f6' },
    { name: currency === 'EUR' ? 'GBP' : 'EUR', value: (parseFloat(balance) || 10000) * 0.15, color: '#8b5cf6' },
  ];

  return (
    <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 mt-8">
      {/* Wallet Cards */}
      <div className="lg:col-span-2 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
        {data.map((item, idx) => (
          <div key={idx} className="bg-card border border-border rounded-3xl p-5 shadow-lg relative overflow-hidden group hover:border-brand/30 transition-colors">
            <div className="flex justify-between items-start mb-4">
              <div className="p-2 bg-dark rounded-xl border border-border shadow-inner text-secondary group-hover:text-primary transition-colors">
                <Wallet size={20} />
              </div>
              <span className="text-[10px] font-bold bg-dark px-2 py-1 rounded-full border border-border text-secondary">
                {idx === 0 ? 'PRIMARY' : 'ACTIVE'}
              </span>
            </div>
            
            <h4 className="text-secondary text-xs font-bold mb-1 tracking-wider">{item.name} WALLET</h4>
            <div className="text-2xl font-black text-primary tracking-tight mb-3">
              {item.name === 'USD' ? '$' : item.name === 'EUR' ? '€' : '₹'}
              {item.value.toLocaleString(undefined, {minimumFractionDigits: 2, maximumFractionDigits:2})}
            </div>
            
            <div className="flex gap-2 mt-auto pt-3 border-t border-border/50">
               <button className="flex-1 py-1.5 bg-dark border border-border rounded-lg text-xs font-bold text-secondary hover:text-primary hover:border-brand/50 transition-colors flex items-center justify-center gap-1">
                 Exchange <ArrowRight size={12} />
               </button>
            </div>
            
            {/* Background Accent */}
            <div className="absolute -bottom-10 -right-10 w-32 h-32 blur-[40px] opacity-20 rounded-full" style={{ backgroundColor: item.color }}></div>
          </div>
        ))}
        
        {/* Real-time Ticker Card */}
        <div className="bg-gradient-to-br from-card to-dark border border-border rounded-3xl p-5 shadow-lg flex flex-col justify-center items-center text-center lg:col-span-3">
            <div className="flex items-center gap-2 mb-2 text-brand">
              <Activity size={18} className="animate-pulse" />
              <span className="text-xs font-bold tracking-widest uppercase">Live Markets</span>
            </div>
            <div className="flex gap-8 overflow-hidden w-full blur-edges">
              <div className="flex gap-8 whitespace-nowrap animate-marquee">
                <span className="text-sm"><span className="font-bold text-secondary">USD/INR</span> <span className="text-success ml-1">83.42 (+0.12%)</span></span>
                <span className="text-sm"><span className="font-bold text-secondary">EUR/INR</span> <span className="text-danger ml-1">90.15 (-0.05%)</span></span>
                <span className="text-sm"><span className="font-bold text-secondary">GBP/INR</span> <span className="text-success ml-1">105.78 (+0.23%)</span></span>
                <span className="text-sm"><span className="font-bold text-secondary">USD/INR</span> <span className="text-success ml-1">83.42 (+0.12%)</span></span>
                <span className="text-sm"><span className="font-bold text-secondary">EUR/INR</span> <span className="text-danger ml-1">90.15 (-0.05%)</span></span>
              </div>
            </div>
        </div>
      </div>

      {/* Distribution Pie Chart */}
      <div className="bg-card border border-border p-6 rounded-3xl shadow-xl flex flex-col relative overflow-hidden">
        <h3 className="font-bold text-primary tracking-tight mb-4 flex items-center gap-2">
          Currency Distribution
        </h3>
        
        <div className="flex-1 min-h-[200px] relative">
          <ResponsiveContainer width="100%" height="100%">
            <PieChart>
              <Pie
                data={data}
                cx="50%"
                cy="50%"
                innerRadius={60}
                outerRadius={80}
                paddingAngle={5}
                dataKey="value"
                stroke="none"
              >
                {data.map((entry, index) => (
                  <Cell key={`cell-${index}`} fill={entry.color} />
                ))}
              </Pie>
              <RechartsTooltip 
                 contentStyle={{ background: '#181a20', border: '1px solid #2b3139', borderRadius: '12px' }}
                 itemStyle={{ color: '#eaecef', fontWeight: 'bold' }}
              />
            </PieChart>
          </ResponsiveContainer>
          <div className="absolute inset-0 flex flex-col items-center justify-center pointer-events-none">
            <span className="text-2xl font-black text-primary">3</span>
            <span className="text-[10px] uppercase font-bold text-secondary tracking-widest">Assets</span>
          </div>
        </div>
        
        <div className="mt-4 grid grid-cols-1 gap-2">
          {data.map((item, idx) => (
             <div key={idx} className="flex items-center justify-between text-sm">
                <div className="flex items-center gap-2">
                   <span className="w-2.5 h-2.5 rounded-full" style={{ backgroundColor: item.color }}></span>
                   <span className="font-bold text-primary">{item.name}</span>
                </div>
                <span className="text-secondary font-medium tracking-tight">{(item.value / data.reduce((a,b)=>a+b.value, 0) * 100).toFixed(1)}%</span>
             </div>
          ))}
        </div>
      </div>
    </div>
  );
}
