import React from 'react';
import { Activity, ArrowRightLeft, PlusCircle } from 'lucide-react';

export default function QuickAnalytics({ transactions = [] }) {
  const totalTx = transactions.length;
  
  const totalConverted = transactions
    .filter(t => t.type && t.type.includes('CONVERT'))
    .reduce((acc, t) => acc + parseFloat(t.amount || 0), 0);
    
  const totalDeposits = transactions
    .filter(t => t.type && (t.type.includes('ADD') || t.type.includes('CREDIT')))
    .reduce((acc, t) => acc + parseFloat(t.amount || 0), 0);

  return (
    <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
      <div className="bg-card/80 backdrop-blur-xl border border-border p-6 rounded-3xl shadow-lg flex items-center gap-5 hover:border-brand/30 transition-colors group">
        <div className="w-14 h-14 rounded-2xl bg-brand/10 text-brand flex items-center justify-center group-hover:scale-110 transition-transform"><Activity size={24} /></div>
        <div>
          <p className="text-secondary text-sm font-medium tracking-tight">Total Operations</p>
          <p className="text-3xl font-black text-primary tabular-nums tracking-tighter">{totalTx}</p>
        </div>
      </div>

      <div className="bg-card/80 backdrop-blur-xl border border-border p-6 rounded-3xl shadow-lg flex items-center gap-5 hover:border-brand/30 transition-colors group">
        <div className="w-14 h-14 rounded-2xl bg-blue-500/10 text-blue-400 flex items-center justify-center group-hover:scale-110 transition-transform"><ArrowRightLeft size={24} /></div>
        <div>
          <p className="text-secondary text-sm font-medium tracking-tight">Conversion Volume</p>
          <p className="text-3xl font-black text-primary tabular-nums tracking-tighter">
            <span className="text-lg text-secondary mr-1 font-bold">~</span>
            {totalConverted.toLocaleString(undefined, {maximumFractionDigits: 0})}
          </p>
        </div>
      </div>

      <div className="bg-card/80 backdrop-blur-xl border border-border p-6 rounded-3xl shadow-lg flex items-center gap-5 hover:border-brand/30 transition-colors group">
        <div className="w-14 h-14 rounded-2xl bg-success/10 text-success flex items-center justify-center group-hover:scale-110 transition-transform"><PlusCircle size={24} /></div>
        <div>
          <p className="text-secondary text-sm font-medium tracking-tight">Capital Injected</p>
          <p className="text-3xl font-black text-primary tabular-nums tracking-tighter">
            <span className="text-lg text-success mr-1 font-bold">+</span>
            {totalDeposits.toLocaleString(undefined, {maximumFractionDigits: 0})}
          </p>
        </div>
      </div>
    </div>
  );
}
