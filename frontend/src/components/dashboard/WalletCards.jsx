import React from 'react';
import { LineChart, Line, ResponsiveContainer } from 'recharts';
import { Plus, ArrowRightLeft, ArrowDownToLine, Wallet } from 'lucide-react';
import { motion } from 'framer-motion';

export default function WalletCards({ balance, currency, selectedWallet, setSelectedWallet }) {
  const data = [
    { name: 'INR', value: currency === 'INR' ? balance : balance * 83.5, color: '#fcd535', trend: '+5.2%', data: [10, 15, 12, 20, 18, 25, 30] },
    { name: 'USD', value: currency === 'USD' ? balance : balance / 83.5, color: '#3b82f6', trend: '+1.9%', data: [20, 19, 21, 23, 22, 25, 24] },
    { name: 'EUR', value: currency === 'EUR' ? balance : balance / 90.1, color: '#8b5cf6', trend: '-0.5%', data: [30, 28, 27, 26, 25, 23, 22] },
  ];

  return (
    <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
      {data.map((item, idx) => (
        <motion.div 
           whileHover={{ y: -5 }}
           onClick={() => setSelectedWallet(item.name)}
           key={idx} 
           className={`bg-card/80 backdrop-blur-xl border-2 rounded-3xl p-6 shadow-xl relative overflow-hidden transition-all cursor-pointer ${selectedWallet === item.name ? 'border-brand shadow-[0_0_30px_rgba(252,213,53,0.15)] scale-[1.02]' : 'border-border/60 hover:border-brand/40 hover:scale-[1.01]'}`}
        >
          <div className="flex justify-between items-start mb-4">
             <div className="p-2.5 bg-dark rounded-xl border border-border text-primary shadow-inner">
               <Wallet size={20} />
             </div>
             {idx === 0 && <span className="text-[10px] uppercase font-bold bg-brand/10 text-brand px-2.5 py-1 rounded-full border border-brand/20 tracking-widest shadow-inner">Active</span>}
          </div>
          
          <h4 className="text-secondary text-sm font-bold tracking-widest mb-1">{item.name} WALLET</h4>
          <div className="flex items-baseline gap-2 mb-4">
             <div className="text-3xl font-black text-primary tracking-tight">
               {item.name === 'USD' ? '$' : item.name === 'EUR' ? '€' : '₹'}
               {item.value.toLocaleString(undefined, {minimumFractionDigits: 2, maximumFractionDigits:2})}
             </div>
             <span className={`text-xs font-bold px-1.5 py-0.5 rounded ${item.trend.startsWith('+') ? 'bg-success/10 text-success' : 'bg-danger/10 text-danger'}`}>
               {item.trend}
             </span>
          </div>

          <div className="h-14 w-full mb-6">
             <ResponsiveContainer width="100%" height="100%">
               <LineChart data={item.data.map(d => ({val: d}))}>
                 <Line type="monotone" dataKey="val" stroke={item.color} strokeWidth={2.5} dot={false} />
               </LineChart>
             </ResponsiveContainer>
          </div>
          
          <div className="grid grid-cols-3 gap-3 relative z-10" onClick={(e) => e.stopPropagation()}>
             <button className="flex flex-col items-center justify-center gap-1.5 p-3 bg-dark hover:bg-hover border border-border rounded-xl text-xs font-black text-secondary hover:text-primary transition-all hover:border-brand/50 active:scale-95 shadow-sm">
               <Plus size={16} /> Add
             </button>
             <button className="flex flex-col items-center justify-center gap-1.5 p-3 bg-dark hover:bg-hover border border-border rounded-xl text-xs font-black text-secondary hover:text-primary transition-all hover:border-brand/50 active:scale-95 shadow-sm">
               <ArrowDownToLine size={16} /> Withdraw
             </button>
             <button className="flex flex-col items-center justify-center gap-1.5 p-3 bg-dark hover:bg-hover border border-border rounded-xl text-xs font-black text-secondary hover:text-primary transition-all hover:border-brand/50 active:scale-95 shadow-sm">
               <ArrowRightLeft size={16} /> Convert
             </button>
          </div>
          
          <div className="absolute -bottom-10 -right-10 w-36 h-36 blur-[50px] opacity-20 rounded-full pointer-events-none" style={{ backgroundColor: item.color }}></div>
        </motion.div>
      ))}
    </div>
  );
}
