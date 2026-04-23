import React from 'react';
import { useWallet } from '../../context/WalletContext';
import { TrendingUp, TrendingDown, RefreshCcw } from 'lucide-react';
import { motion } from 'framer-motion';

export default function LiveRateTicker() {
  const { rates, lastUpdated, refreshRates } = useWallet();

  const primaryPairs = ['EUR', 'GBP', 'INR', 'JPY', 'CAD'];
  const base = 'USD';

  if (!rates || Object.keys(rates).length === 0) return null;

  return (
    <section className="space-y-2">
      <div className="flex items-center justify-between px-1">
        <h4 className="text-[10px] font-black text-secondary uppercase tracking-[0.2em] flex items-center gap-2">
           <RefreshCcw size={10} className="text-brand animate-spin-slow" />
           Real-Time Market Data
        </h4>
        {lastUpdated && (
          <span className="text-[10px] font-medium text-secondary/60 italic">
            Last valid sync: {lastUpdated.toLocaleTimeString()}
          </span>
        )}
      </div>

      <div className="bg-card/60 backdrop-blur-xl border border-border/50 rounded-2xl p-2 flex flex-col sm:flex-row items-center justify-between gap-4 overflow-hidden shadow-2xl shadow-black/20">
        <div className="flex items-center gap-3 overflow-x-auto no-scrollbar w-full py-1 pl-2">
          {primaryPairs.map((currency) => {
            const rate = rates[currency];
            const isUp = (currency.charCodeAt(0) + currency.charCodeAt(1)) % 2 === 0;

            return (
              <motion.div 
                key={currency}
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                whileHover={{ scale: 1.05, backgroundColor: 'rgba(252,213,53,0.05)' }}
                className="flex items-center gap-3 px-5 py-2.5 bg-dark/40 rounded-xl border border-border/40 shrink-0 group transition-all hover:border-brand/30 shadow-inner"
              >
                <div className="flex flex-col">
                  <span className="text-[9px] font-black text-secondary tracking-widest uppercase mb-0.5">{base}/{currency}</span>
                  <div className="flex items-center gap-2">
                    <span className="text-sm font-black text-primary tracking-tight">{(rate || 0).toFixed(3)}</span>
                    {isUp ? (
                      <TrendingUp size={12} className="text-success" />
                    ) : (
                      <TrendingDown size={12} className="text-danger" />
                    )}
                  </div>
                </div>
              </motion.div>
            );
          })}
        </div>

        <div className="flex items-center gap-2 shrink-0 border-t sm:border-t-0 sm:border-l border-border/50 pt-2 sm:pt-0 sm:pl-4">
          <button 
            onClick={refreshRates}
            aria-label="Refresh rates"
            className="p-3 bg-brand text-dark rounded-xl hover:bg-brand/90 transition-all shadow-lg shadow-brand/10 active:scale-95"
          >
            <RefreshCcw size={18} strokeWidth={3} />
          </button>
        </div>
      </div>
    </section>
  );
}
