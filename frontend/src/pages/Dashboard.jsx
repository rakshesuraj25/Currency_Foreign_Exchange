import React, { useState } from 'react';
import { useWallet } from '../context/WalletContext';
import BalanceOverview from '../components/dashboard/BalanceOverview';
import SmartInsights from '../components/dashboard/SmartInsights';
import QuickAnalytics from '../components/dashboard/QuickAnalytics';
import LiveRateTicker from '../components/dashboard/LiveRateTicker';
import TransactionsMiniView from '../components/dashboard/TransactionsMiniView';
import CurrencyConverterWidget from '../components/dashboard/CurrencyConverterWidget';
import SkeletonLoader from '../components/layout/SkeletonLoader';

import AddMoneyModal from '../components/modals/AddMoneyModal';
import ConvertCurrencyModal from '../components/modals/ConvertCurrencyModal';
import TransferMoneyModal from '../components/modals/TransferMoneyModal';
import { AnimatePresence } from 'framer-motion';

export default function Dashboard() {
  const { wallet, transactions, loading, refreshData } = useWallet();
  const [activeModal, setActiveModal] = useState(null);

  const closeModal = () => {
     setActiveModal(null);
     refreshData();
  };

  if (loading && !wallet) {
    return <SkeletonLoader />;
  }

  return (
    <>
      <LiveRateTicker />
      
      <div className="mt-6">
        <BalanceOverview 
          balance={wallet?.balance || 0} 
          currency={wallet?.currency || 'USD'}
          onAdd={() => setActiveModal('add')}
          onConvert={() => setActiveModal('convert')}
          onTransfer={() => setActiveModal('transfer')}
        />
      </div>

      <div className="mt-8 grid grid-cols-1 lg:grid-cols-3 gap-8">
        <div className="lg:col-span-2">
          <QuickAnalytics transactions={transactions} />
        </div>
        <div className="lg:col-span-1">
          <CurrencyConverterWidget />
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
         <SmartInsights transactions={transactions} />
         <TransactionsMiniView transactions={transactions} />
      </div>

      <AnimatePresence>
        {activeModal === 'add' && <AddMoneyModal onClose={closeModal} />}
        {activeModal === 'convert' && <ConvertCurrencyModal onClose={closeModal} currentCurrency={wallet?.currency} />}
        {activeModal === 'transfer' && <TransferMoneyModal onClose={closeModal} />}
      </AnimatePresence>
    </>
  );
}
