import React, { useState, useEffect } from 'react';
import { ArrowRightLeft } from 'lucide-react';
import { motion } from 'framer-motion';

export default function CurrencyConverterWidget() {
  const [fromCurrency, setFromCurrency] = useState('USD');
  const [toCurrency, setToCurrency] = useState('INR');
  const [amount, setAmount] = useState('100');
  const [convertedAmount, setConvertedAmount] = useState(null);
  const [loading, setLoading] = useState(false);
  const [rate, setRate] = useState(null);

  const currencies = ['INR', 'USD', 'EUR', 'GBP', 'JPY', 'AED', 'SGD', 'AUD'];

  useEffect(() => {
    if (!amount || isNaN(parseFloat(amount))) {
      setConvertedAmount('0.00');
      return;
    }

    const fetchConversion = async () => {
      setLoading(true);
      try {
        const response = await fetch(`/api/rates?base=${fromCurrency}&target=${toCurrency}`);
        if (!response.ok) throw new Error('Failed to fetch rate');
        const data = await response.json();
        setRate(data.rate);
        setConvertedAmount((parseFloat(amount) * data.rate).toFixed(2));
      } catch (err) {
        console.error(err);
        setConvertedAmount('Error');
      } finally {
        setLoading(false);
      }
    };

    const timer = setTimeout(() => {
      fetchConversion();
    }, 300); // 300ms debounce

    return () => clearTimeout(timer);
  }, [amount, fromCurrency, toCurrency]);

  const handleSwap = () => {
    setFromCurrency(toCurrency);
    setToCurrency(fromCurrency);
  };

  return (
    <div className="bg-card/80 backdrop-blur-xl border border-border p-6 rounded-3xl shadow-xl hover:border-brand/30 transition-colors">
      <h3 className="font-bold text-primary tracking-tight mb-4 flex items-center gap-2">
        <ArrowRightLeft className="text-brand" size={20} />
        Quick Converter
      </h3>
      
      <div className="flex flex-col gap-4">
        <div className="grid grid-cols-[1fr_auto_1fr] items-center gap-2">
           <div className="flex flex-col gap-1">
              <label className="text-[10px] uppercase font-bold tracking-widest text-secondary pl-1">From</label>
              <select 
                value={fromCurrency} 
                onChange={e => setFromCurrency(e.target.value)}
                className="bg-dark border border-border rounded-xl px-3 py-2 text-sm font-bold text-primary w-full"
              >
                {currencies.map(c => <option key={c} value={c}>{c}</option>)}
              </select>
           </div>
           
           <button 
             onClick={handleSwap}
             className="mt-5 p-2 bg-dark border border-border rounded-full hover:text-brand hover:border-brand/50 transition-colors group"
             title="Swap Currencies"
           >
              <ArrowRightLeft size={16} className="text-secondary group-hover:text-brand transition-colors" />
           </button>

           <div className="flex flex-col gap-1">
              <label className="text-[10px] uppercase font-bold tracking-widest text-secondary pl-1">To</label>
              <select 
                value={toCurrency} 
                onChange={e => setToCurrency(e.target.value)}
                className="bg-dark border border-border rounded-xl px-3 py-2 text-sm font-bold text-primary w-full"
              >
                {currencies.map(c => <option key={c} value={c}>{c}</option>)}
              </select>
           </div>
        </div>

        <div className="relative mt-2">
           <input 
              type="number"
              value={amount}
              onChange={e => setAmount(e.target.value)}
              className="w-full bg-dark border border-border rounded-xl p-4 text-xl font-black text-primary outline-none focus:border-brand transition-colors"
              placeholder="0.00"
           />
           <span className="absolute right-4 top-1/2 -translate-y-1/2 text-sm font-bold text-secondary">{fromCurrency}</span>
        </div>

        <div className="bg-brand/5 border border-brand/20 p-4 rounded-xl flex items-center justify-between mt-2">
           <div>
              <p className="text-[10px] uppercase font-bold tracking-widest text-brand mb-1">Converted Amount</p>
              {loading ? (
                 <div className="h-8 w-24 bg-brand/20 rounded animate-pulse"></div>
              ) : (
                 <p className="text-2xl font-black text-primary tracking-tighter">
                   {convertedAmount} <span className="text-sm text-secondary">{toCurrency}</span>
                 </p>
              )}
           </div>
           {rate && !loading && (
             <div className="text-right">
                <p className="text-[10px] uppercase font-bold text-secondary tracking-widest mb-1">Live Rate</p>
                <p className="text-xs font-mono text-primary">1 {fromCurrency} = {rate.toFixed(4)} {toCurrency}</p>
             </div>
           )}
        </div>
      </div>
    </div>
  );
}
