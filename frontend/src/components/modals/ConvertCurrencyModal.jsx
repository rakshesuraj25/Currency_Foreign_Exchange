import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { X, ArrowRight } from 'lucide-react';
import api from '../../api/axiosConfig';
import toast from 'react-hot-toast';
import { useWallet } from '../../context/WalletContext';

export default function ConvertCurrencyModal({ onClose, currentCurrency = 'USD' }) {
  const { wallet, refreshData, rates } = useWallet();
  const [fromCurrency, setFromCurrency] = useState(currentCurrency);
  const [toCurrency, setToCurrency] = useState(currentCurrency === 'EUR' ? 'USD' : 'EUR');
  const [amount, setAmount] = useState('');
  const [loading, setLoading] = useState(false);
  const [liveRateData, setLiveRateData] = useState(null);
  const [rateLoading, setRateLoading] = useState(false);
  const [rateError, setRateError] = useState(false);

  useEffect(() => {
    let intervalId;
    const fetchRate = async () => {
      setRateLoading(true);
      setRateError(false);
      try {
        const response = await fetch(`/api/rates?base=${fromCurrency}&target=${toCurrency}`);
        if (!response.ok) throw new Error('Network response was not ok');
        const data = await response.json();
        setLiveRateData(data);
      } catch (error) {
        console.error("Failed to fetch live rate:", error);
        setRateError(true);
      } finally {
        setRateLoading(false);
      }
    };

    fetchRate();
    intervalId = setInterval(fetchRate, 60000); // 60s auto-refresh

    return () => clearInterval(intervalId);
  }, [fromCurrency, toCurrency]);

  const fallbackRate = (rates && rates[toCurrency] && rates[fromCurrency]) ? (rates[toCurrency] / rates[fromCurrency]) : 0;
  const currentRate = liveRateData ? liveRateData.rate : fallbackRate;
  const preview = amount && currentRate ? (parseFloat(amount) * currentRate).toFixed(2) : null;

  const handleSubmit = async (e) => {
    e.preventDefault();
    const parsedAmount = parseFloat(amount);
    if (isNaN(parsedAmount) || parsedAmount <= 0) {
      return toast.error('Please enter a valid positive amount');
    }
    if (wallet && parsedAmount > wallet.balance && fromCurrency === currentCurrency) {
       // Note: This check only works for the 'active' currency. In a real app we'd check the balance of the specific 'fromCurrency' wallet.
      return toast.error(`Insufficient balance in ${fromCurrency}`);
    }
    if (fromCurrency === toCurrency) {
      return toast.error("Cannot convert to the same currency");
    }
    setLoading(true);
    try {
      await api.post(`/wallet/convert?from=${fromCurrency}&to=${toCurrency}&amount=${parsedAmount}`);
      toast.success('Funds successfully rebalanced.');
      refreshData();
      onClose();
    } catch (error) {
      toast.error(error.response?.data?.message || 'Exchange failed');
    } finally {
      setLoading(false);
    }
  };

  const currencies = ['USD', 'EUR', 'GBP', 'INR', 'JPY', 'CAD', 'AUD'];

  return (
    <div className="modal-overlay">
      <motion.div 
        className="modal-content !max-w-md max-md:mt-auto max-md:rounded-b-none max-md:w-full"
        initial={{ opacity: 0, scale: 0.9 }}
        animate={{ opacity: 1, scale: 1 }}
        exit={{ opacity: 0, scale: 0.9 }}
      >
        <div className="flex justify-between items-center mb-8">
          <div>
            <h3 className="text-xl font-black text-primary">Exchange Assets</h3>
            <p className="text-xs text-secondary font-medium">Real-time market rates applied</p>
          </div>
          <button onClick={onClose} className="p-2 hover:bg-hover rounded-full text-secondary transition-colors">
            <X size={20} />
          </button>
        </div>

        <form onSubmit={handleSubmit} className="space-y-6">
          <div className="grid grid-cols-[1fr_auto_1fr] items-end gap-3 transition-all">
            <div className="space-y-2">
              <label className="text-[10px] text-secondary font-black uppercase tracking-widest pl-1">From</label>
              <select 
                className="w-full bg-dark border border-border rounded-xl p-3 text-sm font-bold text-primary focus:border-brand outline-none transition-colors"
                value={fromCurrency}
                onChange={(e) => setFromCurrency(e.target.value)}
              >
                {currencies.map(c => <option key={c} value={c}>{c}</option>)}
              </select>
            </div>
            
            <div className="pb-3 px-1 text-brand">
               <ArrowRight size={18} strokeWidth={3} />
            </div>

            <div className="space-y-2">
              <label className="text-[10px] text-secondary font-black uppercase tracking-widest pl-1">To</label>
              <select 
                className="w-full bg-dark border border-border rounded-xl p-3 text-sm font-bold text-primary focus:border-brand outline-none transition-colors"
                value={toCurrency} 
                onChange={(e) => setToCurrency(e.target.value)}
              >
                {currencies.filter(c => c !== fromCurrency).map(c => (
                  <option key={c} value={c}>{c}</option>
                ))}
              </select>
            </div>
          </div>

          {/* New Hero Rate Display */}
          <div className="bg-brand/5 border border-brand/20 rounded-2xl p-6 relative overflow-hidden group">
            <div className="absolute top-0 right-0 p-3">
              {rateLoading ? (
                 <div className="flex items-center gap-1.5 bg-brand/10 px-2 py-1 rounded text-[8px] font-black text-brand uppercase tracking-widest">
                   <div className="w-3 h-3 border-2 border-brand border-t-transparent rounded-full animate-spin" />
                   Fetching...
                 </div>
              ) : rateError ? (
                 <div className="flex items-center gap-1.5 bg-amber-500/20 px-2 py-1 rounded text-[8px] font-black text-amber-500 uppercase tracking-widest" title="Rate unavailable - using cached">
                   <div className="w-1.5 h-1.5 bg-amber-500 rounded-full" />
                   Cached Rate
                 </div>
              ) : (
                 <div className="flex items-center gap-1.5 bg-success/20 px-2 py-1 rounded text-[8px] font-black text-success uppercase tracking-widest">
                   <div className="w-1.5 h-1.5 bg-success rounded-full animate-pulse" />
                   Live Market
                 </div>
              )}
            </div>
            <p className="text-[10px] text-secondary font-bold uppercase tracking-widest mb-2">Market Exchange Rate</p>
            <div className="flex flex-col gap-1">
              <div className="flex items-baseline gap-3">
                 <span className="text-4xl font-black text-primary tracking-tighter">
                  {currentRate > 0 ? currentRate.toFixed(6) : '---'}
                 </span>
                 <span className="text-sm font-bold text-secondary">{toCurrency} per 1 {fromCurrency}</span>
              </div>
              {currentRate > 0 && (
                <p className="text-xs text-secondary/60 font-medium tracking-wide">
                  Inverse: 1 {toCurrency} = {(1/currentRate).toFixed(6)} {fromCurrency}
                </p>
              )}
            </div>
          </div>

          <div className="space-y-2">
            <label className="text-[10px] text-secondary font-black uppercase tracking-widest pl-1">Amount to Convert</label>
            <div className="relative">
                <input 
                    type="number" 
                    min="1" 
                    step="any"
                    value={amount} 
                    onChange={(e) => setAmount(e.target.value)} 
                    placeholder="0.00" 
                    className="w-full bg-dark border border-border rounded-xl p-4 text-lg font-black text-primary focus:border-brand outline-none transition-all placeholder:text-secondary/30"
                    required 
                />
                <span className="absolute right-4 top-1/2 -translate-y-1/2 text-sm font-black text-secondary">{fromCurrency}</span>
            </div>
            {preview !== null && (
              <motion.div 
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                className="flex items-center justify-between p-5 bg-success/10 border border-success/20 rounded-2xl mt-4 shadow-lg shadow-success/5"
              >
                <div className="space-y-1">
                   <span className="text-[10px] font-black text-success uppercase tracking-widest block">Receivable Value</span>
                   <span className="text-xs text-secondary font-medium italic">Including zero conversion fees</span>
                </div>
                <span className="text-2xl font-black text-success">≈ {preview} {toCurrency}</span>
              </motion.div>
            )}
          </div>

          <button type="submit" className="btn-primary" disabled={loading} style={{ marginTop: '8px' }}>
            {loading ? 'Converting...' : 'Convert'}
          </button>
        </form>
      </motion.div>
    </div>
  );
}
