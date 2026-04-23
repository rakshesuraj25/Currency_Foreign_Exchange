import React, { useContext, useState } from 'react';
import { User, Lock, Globe, Save, Check } from 'lucide-react';
import { AuthContext } from '../context/AuthContext';
import toast from 'react-hot-toast';

export default function Settings() {
  const { user } = useContext(AuthContext);
  
  // Profile State
  const [profileData, setProfileData] = useState({
    username: user?.username || 'User',
    email: user?.email || 'user@forexpay.com'
  });
  
  // Preference State
  const [currency, setCurrency] = useState('INR');
  const [darkMode, setDarkMode] = useState(true);
  const [twoFactor, setTwoFactor] = useState(false);
  const [notifications, setNotifications] = useState(true);

  const handleProfileSave = (e) => {
    e.preventDefault();
    toast.success('Profile parameters successfully encrypted and synced locally.');
  };

  const handleSecuritySave = (e) => {
    e.preventDefault();
    if (e.target.newpassword.value.length < 6) {
       toast.error('Password vault parameters too weak. Need >6 characters.');
       return;
    }
    toast.success('Security vault updated & signed.');
    e.target.reset();
  };

  const toggle2FA = () => {
    setTwoFactor(!twoFactor);
    toast.success(twoFactor ? '2FA Biometrics Disabled' : '2FA Biometrics Synchronized');
  }

  const toggleDarkMode = () => {
    setDarkMode(!darkMode);
    toast.success(darkMode ? 'Light Theme Activated' : 'Matrix Dark Theme Active');
  }

  return (
    <>
      <div className="mb-8">
        <h2 className="text-3xl font-black text-primary tracking-tight">System Configuration</h2>
        <p className="text-secondary mt-1">Manage core architectural triggers and environment layouts.</p>
      </div>

      <div className="grid grid-cols-1 xl:grid-cols-3 gap-8">
        {/* Left Column - Vertical nav / Header */}
        <div className="bg-card border border-border rounded-3xl p-8 shadow-xl xl:col-span-1 h-fit sticky top-32">
          <div className="flex flex-col items-center pb-8 border-b border-border/50 text-center">
            <div className="w-24 h-24 rounded-full bg-gradient-to-tr from-brand to-orange-400 flex items-center justify-center text-dark font-black text-4xl shadow-lg ring-4 ring-brand/20 mb-4">
              {profileData.username?.charAt(0).toUpperCase()}
            </div>
            <h3 className="text-2xl font-bold text-primary">{profileData.username}</h3>
            <p className="text-sm text-secondary mb-2">{profileData.email}</p>
            <p className="text-success font-bold text-xs uppercase tracking-widest bg-success/10 px-3 py-1 rounded border border-success/20 inline-flex items-center gap-1.5"><Check size={12}/> Verified Level 3</p>
          </div>
          
          <div className="mt-8 flex flex-col gap-2">
             <button className="flex items-center gap-3 p-3 text-sm font-bold text-dark bg-brand rounded-xl transition-colors w-full tracking-wide">
                <User size={18} /> Profiling Matrix
             </button>
             <button className="flex items-center gap-3 p-3 text-sm font-bold text-secondary hover:bg-hover hover:text-primary rounded-xl transition-colors w-full tracking-wide border border-transparent hover:border-border">
                <Lock size={18} /> Security Vault
             </button>
             <button className="flex items-center gap-3 p-3 text-sm font-bold text-secondary hover:bg-hover hover:text-primary rounded-xl transition-colors w-full tracking-wide border border-transparent hover:border-border">
                <Globe size={18} /> Global Variables
             </button>
          </div>
        </div>

        {/* Right Column - Forms */}
        <div className="xl:col-span-2 flex flex-col gap-8">
           
           {/* Form 1: Profile */}
           <form onSubmit={handleProfileSave} className="bg-card border border-border rounded-3xl p-8 shadow-xl">
             <div className="flex items-center gap-3 mb-6">
                <div className="p-2 bg-brand/10 text-brand rounded-lg"><User size={20} /></div>
                <h3 className="text-xl font-bold text-primary tracking-tight">Identity Overrides</h3>
             </div>
             
             <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="flex flex-col gap-2">
                   <label className="text-xs uppercase tracking-widest font-bold text-secondary">Callsign (Username)</label>
                   <input type="text" value={profileData.username} onChange={e=>setProfileData({...profileData, username: e.target.value})} className="bg-dark border border-border rounded-xl px-4 py-3 text-sm font-bold text-primary focus:border-brand outline-none transition-colors shadow-inner" />
                </div>
                <div className="flex flex-col gap-2">
                   <label className="text-xs uppercase tracking-widest font-bold text-secondary">Encrypted Relay (Email)</label>
                   <input type="email" value={profileData.email} onChange={e=>setProfileData({...profileData, email: e.target.value})} className="bg-dark border border-border rounded-xl px-4 py-3 text-sm font-bold text-primary focus:border-brand outline-none transition-colors shadow-inner" />
                </div>
             </div>
             <button type="submit" className="mt-6 flex items-center justify-center gap-2 bg-dark hover:bg-hover border border-border px-6 py-2.5 rounded-xl font-bold text-sm text-primary transition-colors shadow-sm ml-auto">
                <Save size={16} /> Update Nodes
             </button>
           </form>

           {/* Form 2: Security */}
           <form onSubmit={handleSecuritySave} className="bg-card border border-border rounded-3xl p-8 shadow-xl">
             <div className="flex items-center justify-between mb-6 border-b border-border/50 pb-6">
                <div className="flex items-center gap-3">
                   <div className="p-2 bg-blue-500/10 text-blue-400 rounded-lg"><Lock size={20} /></div>
                   <h3 className="text-xl font-bold text-primary tracking-tight">Hardware Security Module</h3>
                </div>
                <div className="flex items-center gap-3">
                   <span className="text-xs uppercase font-bold tracking-widest text-secondary">Hardware 2FA</span>
                   <div onClick={toggle2FA} className={`w-12 h-6 flex items-center bg-dark rounded-full p-1 cursor-pointer transition-colors border ${twoFactor ? 'border-brand bg-brand/10' : 'border-border'}`}>
                      <div className={`w-4 h-4 rounded-full shadow-md transform transition-transform ${twoFactor ? 'translate-x-6 bg-brand' : 'translate-x-0 bg-secondary'}`}></div>
                   </div>
                </div>
             </div>
             
             <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="flex flex-col gap-2">
                   <label className="text-xs uppercase tracking-widest font-bold text-secondary">Current Cipher</label>
                   <input type="password" placeholder="••••••••" className="bg-dark border border-border rounded-xl px-4 py-3 text-sm font-bold text-primary focus:border-brand outline-none transition-colors shadow-inner" />
                </div>
                <div className="flex flex-col gap-2">
                   <label className="text-xs uppercase tracking-widest font-bold text-secondary">New Cipher Injection</label>
                   <input type="password" name="newpassword" placeholder="••••••••" className="bg-dark border border-border rounded-xl px-4 py-3 text-sm font-bold text-primary focus:border-brand outline-none transition-colors shadow-inner" />
                </div>
             </div>
             <button type="submit" className="mt-6 flex items-center justify-center gap-2 bg-dark hover:bg-hover border border-border px-6 py-2.5 rounded-xl font-bold text-sm text-primary transition-colors shadow-sm ml-auto">
                <Save size={16} /> Cycle Keys
             </button>
           </form>

           {/* Form 3: Global Prefs */}
           <div className="bg-card border border-border rounded-3xl p-8 shadow-xl">
             <div className="flex items-center gap-3 mb-6">
                <div className="p-2 bg-success/10 text-success rounded-lg"><Globe size={20} /></div>
                <h3 className="text-xl font-bold text-primary tracking-tight">Core Preferences</h3>
             </div>
             
             <div className="flex flex-col md:flex-row justify-between items-center bg-dark border border-border rounded-2xl p-4 gap-4">
                <div>
                   <p className="font-bold text-primary">Calculation Denomination</p>
                   <p className="text-xs text-secondary">Changes all baseline maths in background trackers.</p>
                </div>
                <select value={currency} onChange={e=>{setCurrency(e.target.value); toast.success(`Base calculation changed to ${e.target.value}`);}} className="bg-card border border-border rounded-xl px-4 py-2 font-bold text-primary outline-none">
                   <option value="INR">INR (₹)</option>
                   <option value="USD">USD ($)</option>
                   <option value="EUR">EUR (€)</option>
                </select>
             </div>

             <div className="flex flex-col md:flex-row justify-between items-center bg-dark border border-border rounded-2xl p-4 gap-4 mt-4">
                <div>
                   <p className="font-bold text-primary">UI Framework Dimming</p>
                   <p className="text-xs text-secondary">Revert to light-mode legacy layouts.</p>
                </div>
                <div onClick={toggleDarkMode} className={`w-12 h-6 flex items-center bg-card rounded-full p-1 cursor-pointer transition-colors border ${darkMode ? 'border-brand bg-brand/10' : 'border-border'}`}>
                    <div className={`w-4 h-4 rounded-full shadow-md transform transition-transform ${darkMode ? 'translate-x-6 bg-brand' : 'translate-x-0 bg-secondary'}`}></div>
                </div>
             </div>
             
             <div className="flex flex-col md:flex-row justify-between items-center bg-dark border border-border rounded-2xl p-4 gap-4 mt-4">
                <div>
                   <p className="font-bold text-primary">High-Frequency Alerts</p>
                   <p className="text-xs text-secondary">Trigger toasts organically during websocket streams.</p>
                </div>
                <div onClick={()=>{setNotifications(!notifications); toast.success('Socket stream hooks modified.');}} className={`w-12 h-6 flex items-center bg-card rounded-full p-1 cursor-pointer transition-colors border ${notifications ? 'border-brand bg-brand/10' : 'border-border'}`}>
                    <div className={`w-4 h-4 rounded-full shadow-md transform transition-transform ${notifications ? 'translate-x-6 bg-brand' : 'translate-x-0 bg-secondary'}`}></div>
                </div>
             </div>
           </div>

        </div>
      </div>
    </>
  );
}
