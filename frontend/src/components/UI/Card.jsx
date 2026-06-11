import React from 'react';
import { cn } from '../../utils';

export function Card({ children, className, onClick, ...props }) {
  return (
    <div
      className={cn(
        "bg-glass border border-slate-200/50 dark:border-slate-800/40 rounded-2xl p-6 transition-all duration-300 relative overflow-hidden",
        onClick && "cursor-pointer hover:-translate-y-1 hover:border-indigo-500/40 dark:hover:border-purple-500/40 hover:shadow-md bg-glass-hover",
        className
      )}
      onClick={onClick}
      {...props}
    >
      {children}
    </div>
  );
}
