import React from 'react';
import { useWallet } from '../context/WalletContext';
import SkeletonLoader from '../components/layout/SkeletonLoader';
import TransactionPanel from '../components/dashboard/TransactionPanel';

export default function Transactions() {
  const { transactions, loading } = useWallet();

  if (loading && !transactions.length) {
    return <SkeletonLoader />;
  }

  return (
    <>
      <div className="mb-8">
        <h2 className="text-3xl font-black text-primary tracking-tight">Transaction History</h2>
        <p className="text-secondary mt-1">View, search, and filter all historical ledger actions across your wallets</p>
      </div>
      
      <TransactionPanel transactions={transactions} />
    </>
  );
}
