import React from 'react';

export default function SkeletonLoader() {
  return (
    <div className="w-full flex flex-col gap-8 animate-pulse p-4">
      <div className="h-40 bg-card/60 border border-border/50 rounded-3xl w-full"></div>
      
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
         <div className="h-32 bg-card/60 border border-border/50 rounded-3xl"></div>
         <div className="h-32 bg-card/60 border border-border/50 rounded-3xl"></div>
         <div className="h-32 bg-card/60 border border-border/50 rounded-3xl"></div>
      </div>
      
      <div className="h-64 bg-card/60 border border-border/50 rounded-3xl w-full"></div>
    </div>
  );
}
