import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { X } from 'lucide-react';
import api from '../../api/axiosConfig';
import toast from 'react-hot-toast';
import { useWallet } from '../../context/WalletContext';

export default function AddMoneyModal({ onClose }) {
  const { refreshData } = useWallet();
  const [amount, setAmount] = useState('');
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    const parsedAmount = parseFloat(amount);
    if (isNaN(parsedAmount) || parsedAmount <= 0) {
      return toast.error('Please enter a valid positive amount');
    }
    setLoading(true);
    try {
      await api.post(`/wallet/add?amount=${parsedAmount}`);
      toast.success('Funds added to your account vault.');
      refreshData();
      onClose();
    } catch (error) {
      toast.error(error.response?.data?.message || 'Ledger update failed');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="modal-overlay">
      <motion.div 
        className="modal-content"
        initial={{ opacity: 0, y: 50, scale: 0.9 }}
        animate={{ opacity: 1, y: 0, scale: 1 }}
        exit={{ opacity: 0, y: 50, scale: 0.9 }}
      >
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '24px' }}>
          <h3 style={{ fontSize: '20px' }}>Add Money</h3>
          <button onClick={onClose} style={{ background: 'transparent', color: 'var(--text-secondary)' }}>
            <X size={24} />
          </button>
        </div>

        <form onSubmit={handleSubmit} style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
          <div style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
            <label style={{ fontSize: '14px', color: 'var(--text-secondary)' }}>Amount</label>
            <input 
              type="number" 
              min="1" 
              step="any"
              value={amount} 
              onChange={(e) => setAmount(e.target.value)} 
              placeholder="e.g. 100" 
              required 
            />
          </div>
          <button type="submit" className="btn-primary" disabled={loading} style={{ marginTop: '8px' }}>
            {loading ? 'Processing...' : 'Add to Wallet'}
          </button>
        </form>
      </motion.div>
    </div>
  );
}
