import React, { useState } from 'react';
import { AreaChart, Area, Tooltip, ResponsiveContainer } from 'recharts';
import { TrendingUp, Plus, ArrowRightLeft, Send } from 'lucide-react';
import { motion } from 'framer-motion';

export default function BalanceOverview({ balance, currency, onAdd, onConvert, onTransfer }) {
  const [timeFilter, setTimeFilter] = useState('7D');

  const generateChartData = (currentBalance, filter) => {
    const data = [];
    let running = currentBalance * 0.8;
    const points = filter === '7D' ? 7 : filter === '1M' ? 30 : 90;
    
    for (let i = 0; i < points; i++) {
      if (i === points - 1) running = currentBalance;
      else running += (currentBalance * (Math.random() * 0.08 - 0.02));
      
      data.push({
        name: `Day ${i+1}`,
        value: Math.max(0, running),
      });
    }
    return data;
  };

  const data = generateChartData(parseFloat(balance) || 10000, timeFilter);

  return (
    <div className="bg-card/80 backdrop-blur-xl border border-border p-8 rounded-3xl shadow-2xl relative overflow-hidden group">
      {/* Glow Effect */}
      <div className="absolute -top-32 -right-32 w-64 h-64 bg-brand/10 blur-[100px] rounded-full group-hover:bg-brand/20 transition-all duration-700"></div>

      <div className="flex flex-col xl:flex-row xl:justify-between xl:items-end mb-8 gap-8 relative z-10">
        <div>
          <p className="text-secondary text-sm font-medium mb-2 flex items-center gap-2 uppercase tracking-widest leading-none">
            Total Balance
            <span className="bg-brand/10 text-brand text-[8px] px-1.5 py-0.5 rounded flex items-center gap-1 font-black border border-brand/20">
               <div className="w-1 h-1 bg-brand rounded-full animate-pulse" />
               Live
            </span>
          </p>
          <div className="flex items-baseline gap-3">
            <h2 className="text-5xl lg:text-6xl font-black text-primary tracking-tight">
              {parseFloat(balance).toLocaleString(undefined, { minimumFractionDigits: 2, maximumFractionDigits: 2 })}
            </h2>
            <span className="text-2xl text-secondary font-bold">{currency}</span>
          </div>
          <div className="flex items-center gap-4 mt-3">
            <p className="text-success text-sm font-medium flex items-center gap-1.5 bg-success/10 w-max px-3 py-1 rounded-full border border-success/20">
              <TrendingUp size={16} /> +12.5% {timeFilter === '7D' ? 'this week' : 'this period'}
            </p>
            <div className="flex bg-dark/50 rounded-lg p-1 border border-border">
              {['7D', '1M', '3M'].map(f => (
                <button 
                  key={f}
                  onClick={() => setTimeFilter(f)}
                  className={`px-3 py-1 text-xs font-bold rounded-md transition-colors ${timeFilter === f ? 'bg-brand text-dark' : 'text-secondary hover:text-primary'}`}
                >
                  {f}
                </button>
              ))}
            </div>
          </div>
        </div>
        
        <div className="flex flex-col sm:flex-row items-stretch gap-4 w-full xl:w-auto">
          <motion.button 
            whileHover={{ scale: 1.02 }}
            whileTap={{ scale: 0.98 }}
            onClick={onAdd} 
            className="flex-1 flex items-center justify-center gap-3 bg-gradient-to-br from-brand to-yellow-500 text-dark font-black px-8 py-5 rounded-2xl transition-all shadow-[0_8px_30px_rgba(252,213,53,0.3)] hover:shadow-[0_8px_40px_rgba(252,213,53,0.5)] border-t border-white/20"
          >
            <div className="p-1.5 bg-dark/10 rounded-lg"><Plus size={22} strokeWidth={3} /></div>
            <span className="text-lg tracking-tight">Add Money</span>
          </motion.button>

          <div className="flex gap-4 flex-1 sm:flex-none">
            <motion.button 
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
              onClick={onConvert} 
              className="flex-1 sm:flex-none flex items-center justify-center gap-3 bg-dark/40 hover:bg-hover text-primary font-bold px-7 py-5 rounded-2xl transition-all border border-border/60 active:scale-95 backdrop-blur-md group/btn"
            >
              <ArrowRightLeft size={20} className="text-brand group-hover/btn:rotate-180 transition-transform duration-500" />
              <span className="tracking-tight">Convert</span>
            </motion.button>
            <motion.button 
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
              onClick={onTransfer} 
              className="flex-1 sm:flex-none flex items-center justify-center gap-3 bg-dark/40 hover:bg-hover text-primary font-bold px-7 py-5 rounded-2xl transition-all border border-border/60 active:scale-95 backdrop-blur-md group/btn"
            >
              <Send size={20} className="text-brand group-hover/btn:translate-x-1 group-hover/btn:-translate-y-1 transition-transform" />
              <span className="tracking-tight">Transfer</span>
            </motion.button>
          </div>
        </div>
      </div>

      <div className="h-[220px] w-full mt-2 relative z-10 -mx-2">
        <ResponsiveContainer width="100%" height="100%">
          <AreaChart data={data}>
            <defs>
              <linearGradient id="colorValue" x1="0" y1="0" x2="0" y2="1">
                <stop offset="5%" stopColor="#fcd535" stopOpacity={0.4}/>
                <stop offset="95%" stopColor="#fcd535" stopOpacity={0}/>
              </linearGradient>
            </defs>
            <Tooltip 
              contentStyle={{ background: '#181a20', border: '1px solid #2b3139', borderRadius: '12px', boxShadow: '0 10px 25px rgba(0,0,0,0.5)' }}
              itemStyle={{ color: '#eaecef', fontWeight: 'bold' }}
              formatter={(value) => [`${value.toFixed(2)} ${currency}`, 'Balance']}
              labelStyle={{ color: '#848e9c' }}
            />
            <Area 
              type="monotone" 
              dataKey="value" 
              stroke="#fcd535" 
              strokeWidth={4}
              fillOpacity={1} 
              fill="url(#colorValue)" 
            />
          </AreaChart>
        </ResponsiveContainer>
      </div>
    </div>
  );
}
