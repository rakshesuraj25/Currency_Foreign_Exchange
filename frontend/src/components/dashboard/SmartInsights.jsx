import React from 'react';
import { Sparkles, Target, TrendingDown } from 'lucide-react';

export default function SmartInsights({ transactions }) {
  return (
    <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 mt-8">
      {/* AI Insights */}
      <div className="lg:col-span-2 bg-gradient-to-br from-card to-dark border border-border p-8 rounded-3xl shadow-xl relative overflow-hidden group">
        <div className="absolute -bottom-10 -right-10 w-48 h-48 bg-purple-500/10 blur-[60px] rounded-full group-hover:bg-purple-500/20 transition-all duration-700"></div>
        <div className="flex flex-col h-full justify-between relative z-10">
          <div>
            <div className="flex items-center gap-3 mb-6">
              <div className="p-3 bg-purple-500/20 text-purple-400 rounded-2xl shadow-inner border border-purple-500/10">
                <Sparkles size={24} />
              </div>
              <h3 className="font-bold text-xl text-primary tracking-tight">AI Market Insights</h3>
            </div>
            <p className="text-secondary text-base mb-6 leading-relaxed">
              Based on global trends, converting <span className="text-primary font-bold bg-dark/80 px-2 py-1 rounded-md border border-border">INR</span> to <span className="text-primary font-bold bg-dark/80 px-2 py-1 rounded-md border border-border">USD</span> right now could save you <span className="text-success font-bold bg-success/10 px-2 py-1 rounded-md border border-success/20">1.2%</span> due to favorable macroeconomic shifts detected in the last 4 hours.
            </p>
          </div>
          <button className="self-start text-purple-400 text-sm font-bold hover:text-purple-300 transition-colors flex items-center gap-2 bg-purple-500/10 px-4 py-2 rounded-lg border border-purple-500/20">
            View full analysis &rarr;
          </button>
        </div>
      </div>

      {/* Goal Tracker */}
      <div className="bg-card border border-border p-8 rounded-3xl shadow-xl relative overflow-hidden">
         <div className="absolute -top-10 -left-10 w-40 h-40 bg-success/10 blur-[50px] rounded-full"></div>
        <div className="flex items-center justify-between mb-8 relative z-10">
          <div className="flex items-center gap-3">
            <div className="p-3 bg-success/20 text-success rounded-2xl shadow-inner border border-success/10">
              <Target size={24} />
            </div>
            <h3 className="font-bold text-xl text-primary tracking-tight">Goal Tracker</h3>
          </div>
        </div>
        
        <div className="mt-4 relative z-10">
          <div className="mb-4">
             <p className="text-xs text-secondary font-medium">Due: Dec 31, 2025</p>
             <p className="text-sm text-primary font-bold mt-1">Vacation Fund: Saving for a trip to Japan.</p>
          </div>
          <div className="flex justify-between text-sm mb-3">
            <span className="text-secondary font-medium">Save ₹50,000</span>
            <span className="text-primary font-bold text-lg">64%</span>
          </div>
          <div className="w-full h-3 bg-dark/80 rounded-full overflow-hidden shadow-inner border border-border">
            <div className="h-full bg-success rounded-full shadow-[0_0_15px_rgba(14,203,129,0.5)]" style={{ width: '64%' }}></div>
          </div>
          <div className="mt-8 flex items-center justify-between bg-dark/30 p-3 rounded-xl border border-border">
            <p className="text-xs text-secondary font-medium flex items-center gap-2">
              <span className="p-1.5 bg-success/10 rounded-lg"><TrendingDown size={14} className="text-success" /></span>
              +₹4,000 this week
            </p>
            <span className="text-[10px] uppercase tracking-wider font-bold text-secondary bg-hover px-2 py-1 rounded">On Track</span>
          </div>
        </div>
      </div>
    </div>
  );
}
