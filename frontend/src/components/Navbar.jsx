import React, { useContext } from 'react';
import { AuthContext } from '../context/AuthContext';
import { Wallet, LogOut } from 'lucide-react';

export default function Navbar() {
  const { user, logout } = useContext(AuthContext);

  return (
    <nav className="navbar">
      <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
        <Wallet color="var(--accent-gold)" />
        <span style={{ fontSize: '20px', fontWeight: 'bold' }}>ForexPay</span>
      </div>
      
      <div style={{ display: 'flex', alignItems: 'center', gap: '20px' }}>
        <span>Welcome, {user?.username}</span>
        <button 
          onClick={logout} 
          style={{ 
            background: 'transparent',
            color: 'var(--danger)',
            display: 'flex',
            alignItems: 'center',
            gap: '8px',
            fontSize: '14px',
            fontWeight: '500'
          }}
        >
          <LogOut size={18} />
          Logout
        </button>
      </div>
    </nav>
  );
}
