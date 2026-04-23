import React, { useState, useEffect, useContext } from 'react';
import { Bell, Search, Sun, Moon, Settings, LogOut, User, Menu } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import { AuthContext } from '../../context/AuthContext';

export default function Header({ onMenuClick }) {
  const { user, logout } = useContext(AuthContext);
  const [time, setTime] = useState(new Date());
  const [isDarkMode, setIsDarkMode] = useState(true);
  const [profileOpen, setProfileOpen] = useState(false);
  const [notificationsOpen, setNotificationsOpen] = useState(false);
  const [unreadCount, setUnreadCount] = useState(2); // Track active notifications

  useEffect(() => {
    const timer = setInterval(() => setTime(new Date()), 1000);
    return () => clearInterval(timer);
  }, []);

  return (
    <div className="h-24 bg-dark/80 backdrop-blur-xl border-b border-border flex justify-between items-center px-6 lg:px-10 sticky top-0 z-40 transition-colors">
      <div className="flex items-center gap-4 lg:gap-8">
        <button 
          onClick={onMenuClick}
          aria-label="Open sidebar menu"
          className="lg:hidden p-2 hover:bg-hover rounded-xl text-secondary transition-colors"
        >
          <Menu size={24} />
        </button>
        <h2 className="text-2xl lg:text-3xl font-extrabold text-primary tracking-tight">Overview</h2>
        <div className="relative hidden xl:block group">
          <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-secondary group-focus-within:text-brand transition-colors" size={18} />
          <input 
            type="text" 
            placeholder="Search transactions, users, currencies..." 
            className="pl-12 pr-6 py-2.5 bg-card/50 backdrop-blur-sm border border-border rounded-full text-sm w-80 focus:border-brand focus:ring-1 focus:ring-brand outline-none transition-all placeholder:text-secondary text-primary shadow-inner"
          />
        </div>
      </div>
      
      <div className="flex items-center gap-6">
        <div className="hidden md:flex flex-col items-end">
          <span className="text-sm font-semibold text-primary">
            {time.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
          </span>
          <span className="text-xs text-secondary font-medium">
            {time.toLocaleDateString([], { weekday: 'short', month: 'short', day: 'numeric' })}
          </span>
        </div>
        
        <div className="h-10 w-px bg-border hidden md:block mx-1"></div>
        <button 
          onClick={() => setIsDarkMode(!isDarkMode)}
          className="p-2.5 rounded-full hover:bg-hover transition-colors text-secondary hover:text-primary"
        >
          {isDarkMode ? <Sun size={20} /> : <Moon size={20} />}
        </button>

        {/* Notifications */}
        <div className="relative">
          <button 
             onClick={() => { setNotificationsOpen(!notificationsOpen); setProfileOpen(false); }}
             aria-label={`${unreadCount} new notifications`}
             aria-expanded={notificationsOpen}
             aria-haspopup="true"
             className={`w-10 h-10 rounded-full border flex items-center justify-center transition-colors relative ${notificationsOpen ? 'bg-card border-brand/50 text-brand' : 'border-border bg-dark text-secondary hover:text-primary hover:border-brand/30'}`}
          >
            <Bell size={18} className={unreadCount > 0 && !notificationsOpen ? 'animate-pulse' : ''} />
            {unreadCount > 0 && (
               <span className="absolute top-0 right-0 w-3 h-3 bg-danger rounded-full border-2 border-dark text-[8px] font-black text-white flex items-center justify-center" aria-hidden="true"></span>
            )}
          </button>
          
          <AnimatePresence>
             {notificationsOpen && (
                <motion.div 
                   initial={{ opacity: 0, y: 10, scale: 0.95 }}
                   animate={{ opacity: 1, y: 0, scale: 1 }}
                   exit={{ opacity: 0, y: 10, scale: 0.95 }}
                   role="menu"
                   aria-label="Notification center"
                   className="absolute right-0 mt-3 w-80 bg-card border border-border shadow-2xl rounded-2xl overflow-hidden z-50 text-left"
                >
                   <div className="p-4 border-b border-border/50 flex items-center justify-between">
                     <h3 className="font-bold text-primary">Notifications {unreadCount > 0 && <span className="ml-1 bg-brand text-dark px-1.5 py-0.5 rounded text-xs">{unreadCount}</span>}</h3>
                     {unreadCount > 0 && (
                        <button 
                           onClick={() => setUnreadCount(0)} 
                           aria-label="Mark all as read"
                           className="text-xs text-brand font-bold hover:underline focus:outline-none focus:ring-1 focus:ring-brand rounded px-1"
                        >
                           Mark all read
                        </button>
                     )}
                   </div>
                   <div className="p-2 flex flex-col gap-1 max-h-64 overflow-y-auto" role="list">
                      {unreadCount > 0 ? (
                         <>
                            <div className="p-3 bg-dark/50 rounded-xl hover:bg-hover transition-colors cursor-pointer border border-border/50" role="listitem" tabIndex="0">
                               <p className="text-sm text-primary font-medium">Auto-Conversion Executed 🚀</p>
                               <p className="text-xs text-secondary mt-1">10,000 INR was converted to USD.</p>
                               <p className="text-[10px] text-secondary/60 mt-2">Just now</p>
                            </div>
                            <div className="p-3 bg-transparent rounded-xl hover:bg-hover transition-colors cursor-pointer border border-transparent" role="listitem" tabIndex="0">
                               <p className="text-sm text-primary font-medium">Security Alert</p>
                               <p className="text-xs text-secondary mt-1">New login detected on Windows PC.</p>
                               <p className="text-[10px] text-secondary/60 mt-2">2h ago</p>
                            </div>
                         </>
                      ) : (
                         <div className="p-6 text-center text-secondary text-sm">
                            <Bell className="mx-auto opacity-20 mb-2" size={24} aria-hidden="true" />
                            No new alerts
                         </div>
                      )}
                   </div>
                </motion.div>
             )}
          </AnimatePresence>
        </div>

        {/* Profile */}
        <div className="relative">
          <button 
             onClick={() => { setProfileOpen(!profileOpen); setNotificationsOpen(false); }}
             aria-label="User Profile menu"
             aria-expanded={profileOpen}
             aria-haspopup="true"
             className={`flex items-center gap-3 pl-2 pr-5 py-1.5 rounded-full transition-colors border ${profileOpen ? 'bg-card border-brand/50' : 'bg-transparent border-transparent hover:bg-hover hover:border-border'}`}
          >
            <div className={`w-10 h-10 rounded-full bg-gradient-to-tr from-brand to-orange-400 flex items-center justify-center text-dark font-bold shadow-lg text-lg ring-2 transition-all ${profileOpen ? 'ring-brand' : 'ring-transparent'}`}>
              {user?.username?.charAt(0).toUpperCase() || 'U'}
            </div>
            <div className="flex flex-col items-start hidden sm:flex text-left">
               <span className="font-semibold text-primary text-sm leading-tight">{user?.username || 'User'}</span>
               <span className="text-xs text-success font-medium">Verified</span>
            </div>
          </button>

          <AnimatePresence>
             {profileOpen && (
                <motion.div 
                   initial={{ opacity: 0, y: 10, scale: 0.95 }}
                   animate={{ opacity: 1, y: 0, scale: 1 }}
                   exit={{ opacity: 0, y: 10, scale: 0.95 }}
                   role="menu"
                   aria-label="Profile options"
                   className="absolute right-0 mt-3 w-60 bg-card border border-border shadow-2xl rounded-2xl p-2 z-50 flex flex-col gap-1"
                >
                   <div className="p-3 mb-2 border-b border-border/50">
                      <p className="font-bold text-primary">{user?.username || 'User Account'}</p>
                      <p className="text-xs text-secondary">{user?.email || 'user@forexpay.com'}</p>
                   </div>
                   
                   <button role="menuitem" className="flex items-center gap-3 p-3 w-full text-left text-sm text-secondary hover:text-primary hover:bg-hover rounded-xl transition-colors font-medium focus:outline-none focus:ring-1 focus:ring-brand/30">
                      <User size={16} aria-hidden="true" /> My Profile
                   </button>
                   <button role="menuitem" className="flex items-center gap-3 p-3 w-full text-left text-sm text-secondary hover:text-primary hover:bg-hover rounded-xl transition-colors font-medium focus:outline-none focus:ring-1 focus:ring-brand/30">
                      <Settings size={16} aria-hidden="true" /> Account Settings
                   </button>
                   <button role="menuitem" onClick={logout} className="flex items-center gap-3 p-3 w-full text-left text-sm text-danger hover:bg-danger/10 hover:text-danger rounded-xl transition-colors font-medium mt-1 focus:outline-none focus:ring-1 focus:ring-danger/30">
                      <LogOut size={16} aria-hidden="true" /> Sign Out
                   </button>
                </motion.div>
             )}
          </AnimatePresence>
        </div>
      </div>
    </div>
  );
}
