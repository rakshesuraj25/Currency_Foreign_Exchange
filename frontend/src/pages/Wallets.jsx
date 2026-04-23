import React, { useState } from 'react';
import { useWallet } from '../context/WalletContext';
import SkeletonLoader from '../components/layout/SkeletonLoader';
import WalletCards from '../components/dashboard/WalletCards';
import SmartConversionPanel from '../components/dashboard/SmartConversionPanel';
import WalletAnalytics from '../components/dashboard/WalletAnalytics';
import TransactionPanel from '../components/dashboard/TransactionPanel';

export default function Wallets() {
  const { wallet, transactions, loading } = useWallet();
  const [selectedWallet, setSelectedWallet] = useState('INR');

  if (loading && !wallet) {
    return <SkeletonLoader />;
  }

  return (
    <>
      <div className="mb-8">
        <h2 className="text-3xl font-black text-primary tracking-tight">My Wallets</h2>
        <p className="text-secondary mt-1">Manage your multi-currency balances and market trades</p>
      </div>
      
      <WalletCards 
        balance={wallet?.balance || 0} 
        currency={wallet?.currency || 'USD'}
        selectedWallet={selectedWallet}
        setSelectedWallet={setSelectedWallet}
      />

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 my-8">
         <SmartConversionPanel />
         <WalletAnalytics balance={wallet?.balance || 0} currency={wallet?.currency || 'USD'} />
      </div>

      <div className="mt-8">
         <h3 className="text-2xl font-bold text-primary mb-4 tracking-tight">{selectedWallet} Activity Ledger</h3>
         <TransactionPanel transactions={transactions.filter(tx => tx.currency === selectedWallet)} />
      </div>
    </>
  );
}
