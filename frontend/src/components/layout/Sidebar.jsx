import React, { useState } from 'react';
import { NavLink } from 'react-router-dom';
import { 
  LayoutDashboard, 
  Wallet, 
  History, 
  Settings, 
  Zap,
  X,
  ChevronDown
} from 'lucide-react';

export default function Sidebar({ onClose, isMobile }) {
  const [isProCollapsed, setIsProCollapsed] = useState(() => {
    const saved = localStorage.getItem('isProCollapsed');
    return saved ? JSON.parse(saved) : false;
  });

  const toggleProBanner = () => {
    setIsProCollapsed(prev => {
      const next = !prev;
      localStorage.setItem('isProCollapsed', JSON.stringify(next));
      return next;
    });
  };
  const menuItems = [
    { path: '/dashboard', label: 'Dashboard', icon: LayoutDashboard },
    { path: '/wallets', label: 'My Wallets', icon: Wallet },
    { path: '/transactions', label: 'Transactions', icon: History },
    { path: '/settings', label: 'Settings', icon: Settings }
  ];

  const handleLinkClick = () => {
    if (onClose) onClose();
  };

  const sidebarClasses = isMobile 
    ? "h-full bg-card border-r border-border flex flex-col z-50 w-full shadow-2xl"
    : "h-full bg-card border-r border-border flex flex-col z-50 w-[240px] fixed left-0 top-0";

  return (
    <div className={sidebarClasses}>
      <div className="p-8 pb-10 flex items-center justify-between">
        <div className="flex items-center gap-3" aria-label="ForexPay Home" role="banner">
          <div className="w-10 h-10 bg-brand rounded-xl flex items-center justify-center text-dark shadow-lg shadow-brand/20">
            <Zap size={24} fill="currentColor" />
          </div>
          <h1 className="text-2xl font-black tracking-tighter text-primary">ForexPay</h1>
        </div>
        {isMobile && (
          <button 
            onClick={onClose}
            aria-label="Close sidebar"
            className="p-2 hover:bg-hover rounded-xl text-secondary transition-colors"
          >
            <X size={24} />
          </button>
        )}
      </div>

      <nav className="flex-1 px-4 space-y-2" role="navigation" aria-label="Main Navigation">
        {menuItems.map((item) => (
          <NavLink
            key={item.path}
            to={item.path}
            onClick={handleLinkClick}
            aria-label={`Navigate to ${item.label}`}
            className={({ isActive }) => `
              flex items-center gap-4 px-5 py-4 rounded-2xl font-bold transition-all duration-300 group
              ${isActive 
                ? 'bg-brand/10 text-brand shadow-lg shadow-brand/5 border border-brand/20' 
                : 'text-secondary hover:bg-hover hover:text-primary hover:translate-x-1 border border-transparent hover:border-border/30'}
            `}
          >
            <item.icon size={22} className="shrink-0" />
            <span className="tracking-tight">{item.label}</span>
          </NavLink>
        ))}
      </nav>

      <div className="p-6 mt-auto">
        <div className={`bg-dark/50 rounded-2xl border border-border/50 relative overflow-hidden group transition-all duration-300 ${isProCollapsed ? 'p-3 flex justify-center items-center cursor-pointer hover:bg-dark/80' : 'p-5'}`}
             onClick={isProCollapsed ? toggleProBanner : undefined}>
          
          <button 
            onClick={(e) => { e.stopPropagation(); toggleProBanner(); }}
            className={`absolute top-2 right-2 p-1 text-secondary hover:text-primary transition-colors z-20 ${isProCollapsed ? 'hidden' : ''}`}
            aria-label="Collapse Pro Banner"
          >
            <ChevronDown size={16} />
          </button>

          {isProCollapsed ? (
            <div className="text-brand p-2 bg-brand/10 rounded-xl" title="Expand Pro Plan">
              <Zap size={20} fill="currentColor" />
            </div>
          ) : (
            <div className="relative z-10 text-center">
              <p className="text-[10px] uppercase font-black text-brand tracking-widest mb-1">PRO PLAN</p>
              <p className="text-xs font-bold text-primary mb-3 leading-tight">Unlock Unlimited Global Rails</p>
              <button aria-label="Upgrade to Pro Plan" className="w-full py-2 bg-brand/10 hover:bg-brand text-brand hover:text-dark text-[10px] font-black uppercase tracking-widest rounded-lg border border-brand/20 transition-all">
                Upgrade Now
              </button>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
