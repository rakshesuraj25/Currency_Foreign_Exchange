import React, { createContext, useContext, useState, useEffect, useCallback } from 'react';
import api from '../api/axiosConfig';
import toast from 'react-hot-toast';

const WalletContext = createContext();

export const useWallet = () => {
    const context = useContext(WalletContext);
    if (!context) {
        throw new Error('useWallet must be used within a WalletProvider');
    }
    return context;
};

export const WalletProvider = ({ children }) => {
    const [wallet, setWallet] = useState(null);
    const [transactions, setTransactions] = useState([]);
    const [rates, setRates] = useState({});
    const [lastUpdated, setLastUpdated] = useState(null);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState(null);

    const fetchRates = useCallback(async () => {
        try {
            const res = await api.get('/currency-exchange/rates/USD'); // Using USD as default base
            setRates(res.data);
            setLastUpdated(new Date());
        } catch (err) {
            console.error('Failed to fetch live rates', err);
        }
    }, []);

    const fetchWalletData = useCallback(async () => {
        setLoading(true);
        setError(null);
        try {
            const [walletRes, txRes] = await Promise.all([
                api.get('/wallet'),
                api.get('/wallet/transactions')
            ]);
            setWallet(walletRes.data);
            setTransactions(txRes.data);
        } catch (err) {
            const message = err.response?.data?.message || 'Failed to sync with central ledger';
            setError(message);
            toast.error(message);
        } finally {
            setLoading(false);
        }
    }, []);

    useEffect(() => {
        fetchWalletData();
        fetchRates();
        
        const ratesInterval = setInterval(fetchRates, 30000); // Poll rates every 30s
        return () => clearInterval(ratesInterval);
    }, [fetchWalletData, fetchRates]);

    const value = {
        wallet,
        transactions,
        rates,
        lastUpdated,
        loading,
        error,
        refreshData: fetchWalletData,
        refreshRates: fetchRates
    };

    return (
        <WalletContext.Provider value={value}>
            {children}
        </WalletContext.Provider>
    );
};
