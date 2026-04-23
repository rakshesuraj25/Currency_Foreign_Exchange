import React from 'react';
import { ArrowUpRight, ArrowDownRight, RefreshCw, Layers, ArrowRight } from 'lucide-react';
import { motion } from 'framer-motion';
import { useNavigate } from 'react-router-dom';

export default function TransactionsMiniView({ transactions = [] }) {
  const navigate = useNavigate();
  const recent = transactions.slice(0, 4);

  const getIcon = (type) => {
    if (!type) return null;
    if (type.includes('ADD') || type.includes('CREDIT')) return <div className="p-2.5 bg-success/10 text-success border border-success/20 rounded-xl shadow-inner"><ArrowDownRight size={18} /></div>;
    if (type.includes('CONVERT')) return <div className="p-2.5 bg-blue-500/10 text-blue-400 border border-blue-500/20 rounded-xl shadow-inner"><RefreshCw size={18} /></div>;
    return <div className="p-2.5 bg-danger/10 text-danger border border-danger/20 rounded-xl shadow-inner"><ArrowUpRight size={18} /></div>;
  };

  const isCredit = (type) => type && (type.includes('ADD') || type.includes('CREDIT'));

  const formatDate = (timestamp) => {
    if (!timestamp) return 'Unknown';
    if (Array.isArray(timestamp)) {
      const [year, month, day] = timestamp;
      return `${year}-${month.toString().padStart(2, '0')}-${day.toString().padStart(2, '0')}`;
    }
    const d = new Date(timestamp);
    return isNaN(d.getTime()) ? 'Invalid' : d.toLocaleDateString(undefined, {month: 'short', day: 'numeric'});
  };

  return (
    <div className="bg-card/80 backdrop-blur-xl border border-border rounded-3xl shadow-lg flex flex-col h-full">
      <div className="p-6 border-b border-border/50 flex items-center justify-between">
        <h3 className="text-xl font-bold text-primary tracking-tight">Recent Ledger</h3>
        <button 
           onClick={() => navigate('/transactions')} 
           className="text-xs font-bold text-brand flex items-center gap-1 hover:gap-2 transition-all p-1.5 px-3 rounded-lg hover:bg-brand/10 border border-transparent hover:border-brand/30"
        >
           View All <ArrowRight size={14} />
        </button>
      </div>
      
      <div className="flex flex-col flex-1 pb-2">
        {recent.length === 0 ? (
           <div className="p-8 text-center text-secondary text-sm flex-1 flex items-center justify-center">No recent actions logged.</div>
        ) : (
          recent.map((tx, idx) => (
            <motion.div 
               initial={{ opacity: 0, x: -10 }}
               animate={{ opacity: 1, x: 0 }}
               transition={{ delay: idx * 0.1 }}
               key={idx} 
               className="flex items-center justify-between p-4 px-6 hover:bg-hover transition-colors border-b border-border/40 last:border-0"
            >
              <div className="flex items-center gap-4">
                {getIcon(tx.type)}
                <div>
                  <p className="font-bold text-primary text-sm capitalize leading-none tracking-tight mb-1">
                     {tx.type ? tx.type.replace(/_/g, ' ').toLowerCase() : 'Unknown'}
                  </p>
                  <p className="text-xs text-secondary font-medium tracking-wide">{formatDate(tx.createdAt)}</p>
                </div>
              </div>
              <div className={`font-black tracking-tight text-right ${isCredit(tx.type) ? 'text-success' : 'text-primary'}`}>
                {isCredit(tx.type) ? '+' : '-'}{parseFloat(tx.amount || 0).toLocaleString(undefined, {minimumFractionDigits: 2})}
                <span className="text-[10px] uppercase font-bold text-secondary ml-1 bg-dark px-1.5 py-0.5 rounded border border-border">{tx.currency}</span>
              </div>
            </motion.div>
          ))
        )}
      </div>
    </div>
  );
}
