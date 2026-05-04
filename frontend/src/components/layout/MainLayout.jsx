import React, { useState } from 'react';
import { Outlet, useLocation } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { Plus, ArrowRightLeft, Send } from 'lucide-react';

import Sidebar from './Sidebar';
import Header from './Header';
import AddMoneyModal from '../modals/AddMoneyModal';
import ConvertCurrencyModal from '../modals/ConvertCurrencyModal';
import TransferMoneyModal from '../modals/TransferMoneyModal';

export default function MainLayout() {
  const location = useLocation();
  const [activeModal, setActiveModal] = useState(null);
  const [isFabOpen, setIsFabOpen] = useState(false);
  const [isSidebarOpen, setIsSidebarOpen] = useState(false);

  return (
    <div className="min-h-screen bg-dark text-primary flex">
      {/* Desktop Sidebar */}
      <div className="hidden lg:block w-[240px] flex-shrink-0">
        <Sidebar />
      </div>

      {/* Mobile Sidebar Overlay */}
      <AnimatePresence>
        {isSidebarOpen && (
          <>
            <motion.div 
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setIsSidebarOpen(false)}
              className="fixed inset-0 bg-black/60 backdrop-blur-sm z-[60] lg:hidden"
            />
            <motion.div 
              initial={{ x: -280 }}
              animate={{ x: 0 }}
              exit={{ x: -280 }}
              transition={{ type: 'spring', damping: 25, stiffness: 200 }}
              className="fixed left-0 top-0 h-full w-72 z-[70] lg:hidden"
            >
              <Sidebar onClose={() => setIsSidebarOpen(false)} isMobile />
            </motion.div>
          </>
        )}
      </AnimatePresence>

      <div className="flex-1 flex flex-col w-full min-h-screen lg:w-[calc(100%-240px)] lg:ml-[240px]">
        <Header onMenuClick={() => setIsSidebarOpen(true)} />
        <main className="flex-1 overflow-x-hidden bg-dark p-6 lg:p-10 pb-24 relative">
          <AnimatePresence mode="wait">
             <motion.div
                key={location.pathname}
                initial={{ opacity: 0, y: 15 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -15 }}
                transition={{ duration: 0.3, ease: 'easeOut' }}
                className="max-w-[1400px] mx-auto space-y-10"
             >
                <Outlet />
             </motion.div>
          </AnimatePresence>
        </main>
      </div>

      {/* Global Floating Action Button */}
      <div className="fixed bottom-8 right-8 z-40 flex flex-col items-end gap-3" role="region" aria-label="Quick Actions">
        <AnimatePresence>
           {isFabOpen && (
              <motion.div 
                 initial={{ opacity: 0, y: 20, scale: 0.8 }}
                 animate={{ opacity: 1, y: 0, scale: 1 }}
                 exit={{ opacity: 0, y: 20, scale: 0.8 }}
                 className="flex flex-col gap-3 mb-2"
                 role="menu"
              >
                  <button 
                    onClick={() => { setActiveModal('add'); setIsFabOpen(false); }} 
                    className="flex items-center justify-end gap-3 group"
                    aria-label="Add Money"
                    role="menuitem"
                  >
                     <span className="bg-card text-primary px-3 py-1.5 rounded-lg text-sm font-bold shadow-lg opacity-0 group-hover:opacity-100 transition-opacity">Add Money</span>
                     <div className="w-12 h-12 bg-card border border-border rounded-full flex items-center justify-center text-primary shadow-lg hover:text-brand hover:border-brand/50 transition-colors"><Plus size={20} /></div>
                  </button>
                  <button 
                    onClick={() => { setActiveModal('convert'); setIsFabOpen(false); }} 
                    className="flex items-center justify-end gap-3 group"
                    aria-label="Convert Currency"
                    role="menuitem"
                  >
                     <span className="bg-card text-primary px-3 py-1.5 rounded-lg text-sm font-bold shadow-lg opacity-0 group-hover:opacity-100 transition-opacity">Convert</span>
                     <div className="w-12 h-12 bg-card border border-border rounded-full flex items-center justify-center text-primary shadow-lg hover:text-brand hover:border-brand/50 transition-colors"><ArrowRightLeft size={20} /></div>
                  </button>
                  <button 
                    onClick={() => { setActiveModal('transfer'); setIsFabOpen(false); }} 
                    className="flex items-center justify-end gap-3 group"
                    aria-label="Transfer Money"
                    role="menuitem"
                  >
                     <span className="bg-card text-primary px-3 py-1.5 rounded-lg text-sm font-bold shadow-lg opacity-0 group-hover:opacity-100 transition-opacity">Transfer</span>
                     <div className="w-12 h-12 bg-card border border-border rounded-full flex items-center justify-center text-primary shadow-lg hover:text-brand hover:border-brand/50 transition-colors"><Send size={20} /></div>
                  </button>
              </motion.div>
           )}
        </AnimatePresence>
        <button 
           onClick={() => setIsFabOpen(!isFabOpen)}
           aria-label="Open Quick Actions menu"
           aria-expanded={isFabOpen}
           aria-haspopup="true"
           className="w-16 h-16 bg-brand text-dark rounded-full flex items-center justify-center shadow-xl shadow-brand/20 hover:scale-105 active:scale-95 transition-transform"
        >
           <motion.div animate={{ rotate: isFabOpen ? 45 : 0 }} className="flex items-center justify-center whitespace-nowrap">
              <Plus size={32} strokeWidth={3} />
           </motion.div>
        </button>
      </div>

      <AnimatePresence>
        {activeModal === 'add' && <AddMoneyModal onClose={() => setActiveModal(null)} />}
        {activeModal === 'convert' && <ConvertCurrencyModal onClose={() => setActiveModal(null)} currentCurrency="USD" />}
        {activeModal === 'transfer' && <TransferMoneyModal onClose={() => setActiveModal(null)} />}
      </AnimatePresence>
    </div>
  );
}
