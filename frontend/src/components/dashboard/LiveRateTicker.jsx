import React, { useState, useEffect } from 'react';
import { TrendingUp, TrendingDown, RefreshCcw } from 'lucide-react';

const BASELINE_RATES = { USD: 0.01198, EUR: 0.01105, GBP: 0.00947, JPY: 1.812, AED: 0.044, SGD: 0.016 };
const TARGET_CURRENCIES = ['USD', 'EUR', 'GBP', 'JPY', 'AED', 'SGD'];

export default function LiveRateTicker() {
  const [ratesData, setRatesData] = useState({});
  const [lastUpdated, setLastUpdated] = useState(null);
  const [loading, setLoading] = useState(true);

  const fetchRates = async () => {
    setLoading(true);
    try {
      const promises = TARGET_CURRENCIES.map(target => 
        fetch(`/api/rates?base=INR&target=${target}`).then(res => res.json())
      );
      const results = await Promise.all(promises);
      
      const newRates = {};
      results.forEach(data => {
        if (!data.error) {
          newRates[data.target] = data.rate;
        }
      });
      setRatesData(newRates);
      setLastUpdated(new Date());
    } catch (error) {
      console.error("Error fetching ticker rates:", error);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchRates();
    const interval = setInterval(fetchRates, 60000);
    return () => clearInterval(interval);
  }, []);

  if (Object.keys(ratesData).length === 0 && !loading) return null;

  return (
    <section className="space-y-2 overflow-hidden">
      <div className="flex items-center justify-between px-1">
        <h4 className="text-[10px] font-black text-secondary uppercase tracking-[0.2em] flex items-center gap-2">
           <RefreshCcw size={10} className={`text-brand ${loading ? 'animate-spin' : ''}`} />
           Real-Time Market Data
        </h4>
        {lastUpdated && (
          <span className="text-[10px] font-medium text-secondary/60 italic">
            Last sync: {lastUpdated.toLocaleTimeString()}
          </span>
        )}
      </div>

      <div className="bg-card/80 backdrop-blur-xl border border-border/50 rounded-2xl p-3 relative overflow-hidden shadow-2xl shadow-black/20">
        <div className="flex items-center gap-6 animate-[marquee_20s_linear_infinite] whitespace-nowrap w-max hover:[animation-play-state:paused]">
          {TARGET_CURRENCIES.map((currency) => {
            const rate = ratesData[currency] || 0;
            const baseline = BASELINE_RATES[currency] || 0;
            const isUp = rate >= baseline;

            return (
              <div 
                key={currency}
                className="flex items-center gap-3 px-5 py-2.5 bg-dark/60 rounded-xl border border-border/40 shrink-0 group transition-all hover:border-brand/30 shadow-inner"
              >
                <div className="flex flex-col">
                  <span className="text-[9px] font-black text-secondary tracking-widest uppercase mb-0.5">INR/{currency}</span>
                  <div className="flex items-center gap-2">
                    <span className="text-sm font-black text-primary tracking-tight">{(rate || 0).toFixed(6)}</span>
                    {rate > 0 && (
                        isUp ? (
                          <TrendingUp size={12} className="text-success" />
                        ) : (
                          <TrendingDown size={12} className="text-danger" />
                        )
                    )}
                  </div>
                </div>
              </div>
            );
          })}
          {/* Duplicate for seamless scrolling */}
          {TARGET_CURRENCIES.map((currency) => {
            const rate = ratesData[currency] || 0;
            const baseline = BASELINE_RATES[currency] || 0;
            const isUp = rate >= baseline;

            return (
              <div 
                key={currency + '-dup'}
                className="flex items-center gap-3 px-5 py-2.5 bg-dark/60 rounded-xl border border-border/40 shrink-0 group transition-all hover:border-brand/30 shadow-inner"
              >
                <div className="flex flex-col">
                  <span className="text-[9px] font-black text-secondary tracking-widest uppercase mb-0.5">INR/{currency}</span>
                  <div className="flex items-center gap-2">
                    <span className="text-sm font-black text-primary tracking-tight">{(rate || 0).toFixed(6)}</span>
                    {rate > 0 && (
                        isUp ? (
                          <TrendingUp size={12} className="text-success" />
                        ) : (
                          <TrendingDown size={12} className="text-danger" />
                        )
                    )}
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
