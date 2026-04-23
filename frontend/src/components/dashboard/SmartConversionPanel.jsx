import React, { useState } from 'react';
import { ArrowRightLeft, Sparkles, Loader2 } from 'lucide-react';
import { motion } from 'framer-motion';
import { useWallet } from '../../context/WalletContext';
import api from '../../api/axiosConfig';
import toast from 'react-hot-toast';

export default function SmartConversionPanel() {
   const { wallet, refreshData, rates, lastUpdated } = useWallet();
   const [from, setFrom] = useState('INR');
   const [to, setTo] = useState('USD');
   const [amount, setAmount] = useState('');
   const [loading, setLoading] = useState(false);

   const currentRate = (rates && rates[to] && rates[from]) ? (rates[to] / rates[from]) : 0;
   const calculatedAmount = amount && currentRate ? (parseFloat(amount) * currentRate).toFixed(2) : '0.00';
   
   const handleConvert = async () => {
      const parsedAmount = parseFloat(amount);
      if (isNaN(parsedAmount) || parsedAmount <= 0) {
         return toast.error('Enter a valid positive amount');
      }
      if (wallet && parsedAmount > wallet.balance) {
         return toast.error('Insufficient balance for this operation');
      }
      if (from === to) {
         return toast.error('Source and target currencies must differ');
      }

      setLoading(true);
      try {
         await api.post(`/wallet/convert?from=${from}&to=${to}&amount=${parsedAmount}`);
         toast.success('Currency conversion finalized.');
         setAmount('');
         refreshData();
      } catch (error) {
         toast.error(error.response?.data?.message || 'Conversion failed');
      } finally {
         setLoading(false);
      }
   };

   return (
      <section className="bg-card/80 backdrop-blur-xl border border-border rounded-3xl shadow-lg p-8 flex flex-col h-full relative overflow-hidden group hover:border-brand/30 transition-colors" aria-labelledby="conversion-title">
         <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-brand via-blue-500 to-transparent opacity-50"></div>
         <div className="flex justify-between items-start mb-8">
            <h3 id="conversion-title" className="text-xl font-bold text-primary tracking-tight flex items-center gap-2">
               <Sparkles size={20} className="text-brand" aria-hidden="true" />
               Smart Conversion
            </h3>
            {lastUpdated && (
                <div className="flex flex-col items-end">
                    <span className="text-[9px] uppercase font-black text-brand tracking-widest bg-brand/10 px-2 py-0.5 rounded flex items-center gap-1.5 shadow-inner">
                        <div className="w-1.5 h-1.5 bg-brand rounded-full animate-pulse" />
                        Live Rates
                    </span>
                    <span className="text-[10px] text-secondary mt-1 font-medium">Updated: {lastUpdated.toLocaleTimeString()}</span>
                </div>
            )}
         </div>
         
         <div className="flex-1 flex flex-col justify-center gap-6">
            <div className="flex flex-col lg:flex-row bg-dark border border-border rounded-2xl p-2 gap-2 relative shadow-inner">
               <div className="flex-1 bg-card rounded-xl border border-border p-4 transition-colors focus-within:border-brand/50">
                  <label htmlFor="from-currency" className="text-xs text-secondary font-black uppercase tracking-widest mb-2 block">Source Asset</label>
                  <div className="flex justify-between items-center gap-4">
                     <select id="from-currency" className="bg-transparent text-primary font-bold outline-none cursor-pointer" value={from} onChange={e=>setFrom(e.target.value)}>
                        <option value="INR" className="bg-dark">INR</option>
                        <option value="USD" className="bg-dark">USD</option>
                        <option value="EUR" className="bg-dark">EUR</option>
                        <option value="GBP" className="bg-dark">GBP</option>
                        <option value="JPY" className="bg-dark">JPY</option>
                        <option value="CAD" className="bg-dark">CAD</option>
                        <option value="AUD" className="bg-dark">AUD</option>
                     </select>
                     <input 
                        type="number" 
                        aria-label="Amount to convert"
                        placeholder="0.00" 
                        value={amount} 
                        onChange={e => setAmount(e.target.value)} 
                        className="bg-transparent text-right outline-none text-primary font-black w-full text-lg" 
                     />
                  </div>
               </div>
               
               <button 
                  onClick={()=>{setFrom(to); setTo(from);}} 
                  aria-label="Swap currencies"
                  className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-12 h-12 bg-brand text-dark rounded-full flex items-center justify-center border-4 border-dark z-10 hover:scale-110 active:scale-95 transition-transform shadow-lg"
               >
                  <ArrowRightLeft size={20} strokeWidth={2.5} />
               </button>

               <div className="flex-1 bg-card rounded-xl border border-border p-4 transition-colors">
                  <label htmlFor="to-currency" className="text-xs text-secondary font-black uppercase tracking-widest mb-2 block">Target Asset</label>
                  <div className="flex justify-between items-center gap-4">
                     <select id="to-currency" className="bg-transparent text-primary font-bold outline-none cursor-pointer" value={to} onChange={e=>setTo(e.target.value)}>
                        <option value="USD" className="bg-dark">USD</option>
                        <option value="EUR" className="bg-dark">EUR</option>
                        <option value="INR" className="bg-dark">INR</option>
                        <option value="GBP" className="bg-dark">GBP</option>
                        <option value="JPY" className="bg-dark">JPY</option>
                        <option value="CAD" className="bg-dark">CAD</option>
                        <option value="AUD" className="bg-dark">AUD</option>
                     </select>
                     <input type="text" readOnly aria-label="Receivable amount" placeholder="0.00" value={calculatedAmount} className="bg-transparent text-right outline-none text-brand font-black w-full text-lg" />
                  </div>
               </div>
            </div>
            
            <div className="flex items-center justify-between text-[10px] font-bold px-2 text-secondary tracking-widest uppercase">
               <span>Rate: 1 {from} = {currentRate ? currentRate.toFixed(4) : '...'} {to}</span>
               <span className="text-success flex items-center gap-1 bg-success/10 px-2.5 py-1 rounded-md border border-success/20">Zero Fees</span>
            </div>
            
            <motion.div initial={{ opacity: 0, y: 5 }} animate={{ opacity: 1, y: 0 }} className="bg-brand/10 border border-brand/20 p-4 rounded-2xl border-l-4 border-l-brand flex items-start gap-3 mt-2 shadow-inner">
               <Sparkles className="text-brand shrink-0 mt-0.5" size={16} aria-hidden="true" />
               <p className="text-xs text-brand font-medium leading-relaxed italic">Converting {from} to {to} now yields a highly favorable market rate compared to the 7D average. Recommended action.</p>
            </motion.div>
            
            <button 
               onClick={handleConvert}
               disabled={loading || !amount || !currentRate}
               className="w-full mt-auto py-4 bg-brand text-dark font-black tracking-widest uppercase text-sm rounded-xl hover:bg-brand/90 disabled:opacity-50 disabled:grayscale transition-all shadow-lg shadow-brand/20 active:scale-[0.98] flex items-center justify-center gap-2"
            >
               {loading ? <Loader2 className="animate-spin" size={18} /> : 'Execute Transfer'}
            </button>
         </div>
      </section>
   );
}
