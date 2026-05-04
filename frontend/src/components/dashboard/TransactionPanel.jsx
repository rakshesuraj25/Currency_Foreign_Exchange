import React, { useState } from 'react';
import { Search, ArrowUpRight, ArrowDownRight, RefreshCw, Layers, ChevronDown } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

export default function TransactionPanel({ transactions = [] }) {
  const [searchTerm, setSearchTerm] = useState('');
  const [activeTab, setActiveTab] = useState('ALL');
  const [currencyFilter, setCurrencyFilter] = useState('ALL');
  const [expandedRow, setExpandedRow] = useState(null);
  
  const [fromDate, setFromDate] = useState('');
  const [toDate, setToDate] = useState('');
  const [minAmount, setMinAmount] = useState('');
  const [maxAmount, setMaxAmount] = useState('');

  const toggleRow = (idx) => {
    setExpandedRow(prev => prev === idx ? null : idx);
  };

  const formatDate = (timestamp) => {
    if (!timestamp) return 'Unknown Date';
    if (Array.isArray(timestamp)) {
      const [year, month, day, hour=0, minute=0, second=0] = timestamp;
      return new Date(year, month - 1, day, hour, minute, second).toLocaleString(undefined, {
        month: 'short', day: 'numeric', hour: '2-digit', minute: '2-digit'
      });
    }
    const d = new Date(timestamp);
    return isNaN(d.getTime()) ? 'Invalid Date' : d.toLocaleString(undefined, {
      month: 'short', day: 'numeric', hour: '2-digit', minute: '2-digit'
    });
  };

  const isCredit = (type) => type && (type.includes('ADD') || type.includes('CREDIT') || type.includes('DEPOSIT'));
  const isConvert = (type) => type && type.includes('CONVERT');
  const isDebit = (type) => type && (type.includes('WITHDRAW') || type.includes('TRANSFER') && !isCredit(type));

  const getIcon = (type) => {
    if (isCredit(type)) return <div className="p-2 bg-success/10 text-success border border-success/20 rounded-xl shadow-inner shrink-0"><ArrowDownRight size={18} /></div>;
    if (isConvert(type)) return <div className="p-2 bg-blue-500/10 text-blue-400 border border-blue-500/20 rounded-xl shadow-inner shrink-0"><RefreshCw size={18} /></div>;
    return <div className="p-2 bg-danger/10 text-danger border border-danger/20 rounded-xl shadow-inner shrink-0"><ArrowUpRight size={18} /></div>;
  };

  const filtered = transactions.filter(tx => {
    // Currency Layer
    if (currencyFilter !== 'ALL' && tx.currency !== currencyFilter) return false;

    // Categorization Layer
    let matchesTab = true;
    if (activeTab === 'CREDIT') matchesTab = isCredit(tx.type);
    if (activeTab === 'DEBIT') matchesTab = isDebit(tx.type) && !isConvert(tx.type);
    if (activeTab === 'CONVERT') matchesTab = isConvert(tx.type);
    if (!matchesTab) return false;

    // Amount Range Layer
    const amountVal = parseFloat(tx.amount) || 0;
    if (minAmount !== '' && amountVal < parseFloat(minAmount)) return false;
    if (maxAmount !== '' && amountVal > parseFloat(maxAmount)) return false;

    // Date Range Layer
    if (tx.createdAt) {
      let txDate;
      if (Array.isArray(tx.createdAt)) {
        const [y, m, d] = tx.createdAt;
        txDate = new Date(y, m - 1, d);
      } else {
        txDate = new Date(tx.createdAt);
      }

      if (fromDate !== '') {
        const fDate = new Date(fromDate);
        if (txDate < fDate) return false;
      }
      if (toDate !== '') {
        const tDate = new Date(toDate);
        tDate.setHours(23, 59, 59, 999);
        if (txDate > tDate) return false;
      }
    }

    // Text Engine Layer
    if (!searchTerm) return true;
    return (
       (tx.type && tx.type.toLowerCase().includes(searchTerm.toLowerCase())) || 
       (tx.counterpart && tx.counterpart.toLowerCase().includes(searchTerm.toLowerCase())) ||
       (tx.amount && tx.amount.toString().includes(searchTerm))
    );
  });

  const formatCSVDate = (timestamp) => {
    if (!timestamp) return 'N/A';
    if (Array.isArray(timestamp)) {
      const [year, month, day] = timestamp;
      return `${year}-${month}-${day}`;
    }
    return new Date(timestamp).toLocaleDateString();
  };

  const handleExport = () => {
    const headers = ['Type', 'Amount', 'Currency', 'Date', 'Counterpart'];
    const rows = filtered.map(tx => [
      tx.type || 'Unknown',
      tx.amount || 0,
      tx.currency || 'N/A',
      formatCSVDate(tx.createdAt),
      tx.counterpart || 'Internal'
    ]);
    
    const csvContent = [headers, ...rows]
      .map(e => e.join(","))
      .join("\n");
      
    const blob = new Blob([csvContent], { type: 'text/csv;charset=utf-8;' });
    const link = document.createElement("a");
    const url = URL.createObjectURL(blob);
    link.setAttribute("href", url);
    link.setAttribute("download", "ForexPay_Transactions.csv");
    link.style.visibility = 'hidden';
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    toast.success('Ledger exported to CSV successfully.');
  };

  return (
    <div className="bg-card/90 backdrop-blur-xl border border-border rounded-3xl shadow-2xl overflow-hidden flex flex-col group relative">
      <div className="p-6 md:p-8 border-b border-border flex flex-col xl:flex-row xl:items-center justify-between gap-6 relative z-10 bg-card">
        <div className="flex items-center justify-between gap-4 w-full xl:w-auto">
          <h3 className="text-2xl font-bold text-primary flex items-center gap-3 tracking-tight">
            <Layers size={26} className="text-brand" aria-hidden="true" />
            General Ledger
          </h3>
          <button 
            onClick={handleExport}
            aria-label="Export transactions to CSV"
            className="xl:hidden p-2.5 bg-dark border border-border rounded-xl text-secondary hover:text-brand transition-colors"
          >
            <ArrowUpRight size={20} />
          </button>
        </div>
        
        <div className="flex flex-col sm:flex-row items-center gap-4 w-full xl:w-auto">
          {/* Categorization Tabs */}
          <div className="flex items-center p-1.5 bg-dark border border-border rounded-xl w-full sm:w-auto shadow-inner" role="tablist" aria-label="Transaction Type Filter">
             {['ALL', 'CREDIT', 'DEBIT', 'CONVERT'].map(tab => (
               <button 
                  key={tab}
                  role="tab"
                  aria-selected={activeTab === tab}
                  onClick={() => setActiveTab(tab)}
                  className={`flex-1 sm:flex-none px-4 py-2 text-xs font-black tracking-widest rounded-lg transition-all ${activeTab === tab ? 'bg-brand text-dark shadow-sm' : 'text-secondary hover:text-primary hover:bg-hover'}`}
               >
                  {tab}
               </button>
             ))}
          </div>

          <select 
             value={currencyFilter} 
             onChange={e=>setCurrencyFilter(e.target.value)}
             aria-label="Filter by Currency"
             className="bg-dark border border-border rounded-xl px-4 py-2 text-sm font-bold text-primary outline-none focus:border-brand w-full sm:w-auto cursor-pointer"
          >
             <option value="ALL">All Bases</option>
             <option value="INR">INR only</option>
             <option value="USD">USD only</option>
             <option value="EUR">EUR only</option>
          </select>

          <div className="relative group/search w-full sm:w-auto">
            <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-secondary group-focus-within/search:text-brand transition-colors" size={18} aria-hidden="true" />
            <input 
              type="text" 
              placeholder="Search ID, value..." 
              aria-label="Search transactions"
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="pl-11 pr-5 py-2 bg-dark border border-border rounded-xl text-sm w-full sm:w-48 focus:border-brand transition-colors outline-none shadow-inner text-primary"
            />
          </div>

          <button 
            onClick={handleExport}
            aria-label="Export transactions to CSV"
            className="hidden xl:flex items-center gap-2 px-5 py-2 bg-dark border border-border rounded-xl text-sm font-bold text-secondary hover:text-brand transition-colors whitespace-nowrap"
          >
             Export <ArrowUpRight size={16} />
          </button>
        </div>
      </div>
      
      {/* Secondary Filter Row */}
      <div className="px-6 md:px-8 py-3 bg-dark/40 border-b border-border flex flex-wrap gap-4 items-center">
         <div className="flex items-center gap-2">
            <label className="text-xs font-bold text-secondary tracking-widest uppercase">Date Range:</label>
            <input type="date" value={fromDate} onChange={e => setFromDate(e.target.value)} className="bg-dark border border-border rounded-lg px-2 py-1 text-xs text-primary outline-none focus:border-brand" />
            <span className="text-secondary">-</span>
            <input type="date" value={toDate} onChange={e => setToDate(e.target.value)} className="bg-dark border border-border rounded-lg px-2 py-1 text-xs text-primary outline-none focus:border-brand" />
         </div>
         <div className="flex items-center gap-2">
            <label className="text-xs font-bold text-secondary tracking-widest uppercase">Amount:</label>
            <input type="number" placeholder="Min" value={minAmount} onChange={e => setMinAmount(e.target.value)} className="bg-dark border border-border rounded-lg px-2 py-1 text-xs w-24 text-primary outline-none focus:border-brand placeholder:text-secondary/50" />
            <span className="text-secondary">-</span>
            <input type="number" placeholder="Max" value={maxAmount} onChange={e => setMaxAmount(e.target.value)} className="bg-dark border border-border rounded-lg px-2 py-1 text-xs w-24 text-primary outline-none focus:border-brand placeholder:text-secondary/50" />
         </div>
      </div>

      <div className="relative bg-card">
        <div className="max-h-[550px] overflow-y-auto custom-scrollbar w-full relative">
          <table className="w-full text-left border-collapse min-w-[900px]">
            <thead className="sticky top-0 z-20 bg-card/95 backdrop-blur-xl shadow-sm after:content-[''] after:absolute after:bottom-0 after:left-0 after:right-0 after:border-b after:border-border/80">
              <tr className="text-xs uppercase tracking-widest text-secondary font-bold">
                <th className="px-8 py-5">Transaction Trace</th>
                <th className="px-8 py-5">Value Timeline</th>
                <th className="px-8 py-5">Global Status</th>
                <th className="px-8 py-5 text-right w-48">Computed Amount</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-border/20">
              {filtered.length === 0 ? (
                <tr>
                  <td colSpan="4" className="px-8 py-20 text-center text-secondary font-medium bg-dark/30">
                    <div className="flex flex-col items-center justify-center gap-3">
                      <Search size={32} className="opacity-20" />
                      No ledger bounds match your current filtering matrix.
                    </div>
                  </td>
                </tr>
              ) : (
                filtered.map((tx, idx) => (
                  <React.Fragment key={idx}>
                     <motion.tr 
                       onClick={() => toggleRow(idx)}
                       initial={{ opacity: 0, y: 5 }}
                       animate={{ opacity: 1, y: 0 }}
                       transition={{ delay: Math.min(idx * 0.05, 0.4) }}
                       className={`hover:bg-hover transition-colors group/row cursor-pointer ${expandedRow === idx ? 'bg-dark/40 shadow-inner' : ''}`}
                     >
                       <td className="px-8 py-5">
                         <div className="flex items-center gap-5">
                           {getIcon(tx.type)}
                           <div>
                             <p className="font-bold text-primary capitalize text-sm tracking-wide group-hover/row:text-brand transition-colors flex items-center gap-2">
                               {tx.type ? tx.type.replace(/_/g, ' ').toLowerCase() : 'Unknown Action'}
                             </p>
                             {tx.counterpart && (
                               <p className="text-[10px] uppercase font-bold text-secondary mt-1 flex items-center gap-1.5 tracking-widest">
                                 Counterpart: <span className="text-primary bg-dark px-2 py-0.5 rounded border border-border font-mono">{tx.counterpart}</span>
                               </p>
                             )}
                           </div>
                         </div>
                       </td>
                       <td className="px-8 py-5 text-sm font-medium text-secondary tracking-tight">
                         {formatDate(tx.createdAt)}
                       </td>
                       <td className="px-8 py-5">
                         <span className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full text-[10px] uppercase tracking-widest font-bold bg-success/10 text-success border border-success/20 shadow-inner">
                           <span className="w-1.5 h-1.5 rounded-full bg-success animate-pulse"></span> Settled
                         </span>
                       </td>
                       <td className={`px-8 py-5 text-right font-black tabular-nums tracking-tighter text-lg flex items-center justify-end gap-3 ${isCredit(tx.type) ? 'text-success' : 'text-primary'}`}>
                         <div className="flex flex-col items-end leading-tight">
                            <span>{isCredit(tx.type) ? '+' : '-'}{parseFloat(tx.amount || 0).toLocaleString(undefined, {minimumFractionDigits: 2})}</span>
                            <span className="text-[10px] font-bold uppercase text-secondary bg-dark px-1.5 py-0.5 border border-border/50 rounded mt-0.5">{tx.currency}</span>
                         </div>
                         <ChevronDown size={18} className={`text-secondary transition-transform duration-300 ${expandedRow === idx ? 'rotate-180 text-brand' : 'group-hover/row:-translate-y-1'}`} />
                       </td>
                     </motion.tr>

                     <AnimatePresence>
                        {expandedRow === idx && (
                           <tr>
                              <td colSpan="4" className="p-0 border-b border-border/40 bg-[#0d0f14] overflow-hidden relative shadow-inner">
                                 <motion.div
                                    initial={{ height: 0, opacity: 0 }}
                                    animate={{ height: 'auto', opacity: 1 }}
                                    exit={{ height: 0, opacity: 0 }}
                                    transition={{ duration: 0.3, ease: 'easeInOut' }}
                                 >
                                    <div className="px-8 py-6 grid grid-cols-1 md:grid-cols-4 gap-6 relative">
                                        <div className="absolute left-0 top-0 bottom-0 w-1 bg-brand"></div>
                                        
                                        <div className="flex flex-col gap-2">
                                           <span className="text-[10px] uppercase font-bold text-secondary tracking-widest">Execution ID Trace</span>
                                           <span className="font-mono text-sm text-primary font-black bg-dark px-3 py-2 rounded-lg border border-border shadow-inner w-fit">TX-{Math.random().toString(36).substring(2,8).toUpperCase()}-{tx.id || 99}</span>
                                        </div>
                                        
                                        <div className="flex flex-col gap-2">
                                           <span className="text-[10px] uppercase font-bold text-secondary tracking-widest">Market Routing</span>
                                           <div className="flex items-center gap-2 text-primary font-bold text-sm bg-dark px-3 py-2 rounded-lg border border-border w-fit shadow-inner">
                                              <span className="uppercase text-xs tracking-widest">{tx.type}</span>
                                              <span className="text-secondary opacity-50 px-1">»</span>
                                              <span className="uppercase text-xs tracking-widest">{tx.currency}</span>
                                           </div>
                                        </div>
                                        
                                        <div className="flex flex-col gap-2">
                                           <span className="text-[10px] uppercase font-bold text-secondary tracking-widest">Fee Topology Analysis</span>
                                           <div className="flex justify-between items-center bg-dark px-4 py-2 rounded-lg border border-border text-sm shadow-inner w-full md:w-fit gap-6 border-l-2 border-l-success">
                                              <span className="font-bold text-secondary">Interchange Fee</span>
                                              <span className="font-black text-success uppercase text-xs tracking-widest">Waived</span>
                                           </div>
                                        </div>

                                        <div className="flex flex-col items-end gap-2 justify-center">
                                           <span className="text-[10px] uppercase font-bold text-secondary tracking-widest underline decoration-dashed underline-offset-4 hover:text-brand cursor-pointer transition-colors">Export TXN Matrix (PDF)</span>
                                           <span className="text-[10px] uppercase font-bold text-secondary tracking-widest underline decoration-dashed underline-offset-4 hover:text-brand cursor-pointer transition-colors">Raise Support Ticket</span>
                                        </div>
                                    </div>
                                 </motion.div>
                              </td>
                           </tr>
                        )}
                     </AnimatePresence>
                  </React.Fragment>
                ))
              )}
            </tbody>
          </table>
        </div>
        <div className="absolute bottom-0 left-0 right-0 h-10 bg-gradient-to-t from-dark to-transparent pointer-events-none"></div>
      </div>
    </div>
  );
}
