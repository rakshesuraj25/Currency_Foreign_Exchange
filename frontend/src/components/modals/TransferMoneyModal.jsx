import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { X } from 'lucide-react';
import api from '../../api/axiosConfig';
import toast from 'react-hot-toast';
import { useWallet } from '../../context/WalletContext';

export default function TransferMoneyModal({ onClose }) {
  const { wallet, refreshData } = useWallet();
  const [recipient, setRecipient] = useState('');
  const [amount, setAmount] = useState('');
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    const parsedAmount = parseFloat(amount);
    if (isNaN(parsedAmount) || parsedAmount <= 0) {
      return toast.error('Please enter a valid positive amount');
    }
    if (wallet && parsedAmount > wallet.balance) {
      return toast.error(`Insufficient balance. Available: ${wallet.balance.toFixed(2)} ${wallet.currency}`);
    }
    setLoading(true);
    try {
      await api.post(`/wallet/transfer?toUser=${recipient}&amount=${parsedAmount}`);
      toast.success('Transfer successful!');
      refreshData();
      onClose();
    } catch (error) {
      toast.error(error.response?.data?.message || 'Transfer failed');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="modal-overlay">
      <motion.div 
        className="modal-content"
        initial={{ opacity: 0, x: 50, scale: 0.9 }}
        animate={{ opacity: 1, x: 0, scale: 1 }}
        exit={{ opacity: 0, x: 50, scale: 0.9 }}
      >
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '24px' }}>
          <h3 style={{ fontSize: '20px' }}>Transfer Money</h3>
          <button onClick={onClose} style={{ background: 'transparent', color: 'var(--text-secondary)' }}>
            <X size={24} />
          </button>
        </div>

        <form onSubmit={handleSubmit} style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
          <div style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
            <label style={{ fontSize: '14px', color: 'var(--text-secondary)' }}>Recipient Username</label>
            <input 
              type="text" 
              value={recipient} 
              onChange={(e) => setRecipient(e.target.value)} 
              placeholder="Enter username" 
              required 
            />
          </div>
          
          <div style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
            <label style={{ fontSize: '14px', color: 'var(--text-secondary)' }}>Amount</label>
            <input 
              type="number" 
              min="1" 
              step="any"
              value={amount} 
              onChange={(e) => setAmount(e.target.value)} 
              placeholder="Amount" 
              required 
            />
          </div>

          <button type="submit" className="btn-primary" disabled={loading} style={{ marginTop: '8px' }}>
            {loading ? 'Sending...' : 'Send Money'}
          </button>
        </form>
      </motion.div>
    </div>
  );
}
