import React from 'react';

export default function SkeletonLoader() {
  return (
    <div className="w-full flex flex-col gap-8 p-4">
      <div className="h-40 bg-card border border-border/50 rounded-3xl w-full relative overflow-hidden">
         <div className="absolute inset-0 -translate-x-full bg-gradient-to-r from-transparent via-white/5 to-transparent animate-[shimmer_1.5s_infinite]"></div>
      </div>
      
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
         <div className="h-32 bg-card border border-border/50 rounded-3xl relative overflow-hidden">
            <div className="absolute inset-0 -translate-x-full bg-gradient-to-r from-transparent via-white/5 to-transparent animate-[shimmer_1.5s_infinite]"></div>
         </div>
         <div className="h-32 bg-card border border-border/50 rounded-3xl relative overflow-hidden">
            <div className="absolute inset-0 -translate-x-full bg-gradient-to-r from-transparent via-white/5 to-transparent animate-[shimmer_1.5s_infinite]"></div>
         </div>
         <div className="h-32 bg-card border border-border/50 rounded-3xl relative overflow-hidden">
            <div className="absolute inset-0 -translate-x-full bg-gradient-to-r from-transparent via-white/5 to-transparent animate-[shimmer_1.5s_infinite]"></div>
         </div>
      </div>
      
      <div className="h-64 bg-card border border-border/50 rounded-3xl w-full relative overflow-hidden">
         <div className="absolute inset-0 -translate-x-full bg-gradient-to-r from-transparent via-white/5 to-transparent animate-[shimmer_1.5s_infinite]"></div>
      </div>
    </div>
  );
}
