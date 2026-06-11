import React from 'react';
import { cn } from '../../utils';

export function Badge({ children, className, variant = 'info', ...props }) {
  const variants = {
    info: "bg-indigo-500/10 text-indigo-600 dark:text-indigo-400 border border-indigo-500/20",
    success: "bg-emerald-500/10 text-emerald-600 dark:text-emerald-400 border border-emerald-500/20",
    warning: "bg-amber-500/10 text-amber-600 dark:text-amber-400 border border-amber-500/20",
    danger: "bg-rose-500/10 text-rose-600 dark:text-rose-400 border border-rose-500/20",
    slate: "bg-slate-500/10 text-slate-600 dark:text-slate-400 border border-slate-500/20"
  };

  return (
    <span
      className={cn(
        "inline-flex items-center px-2 py-0.5 rounded-md text-xs font-semibold select-none",
        variants[variant],
        className
      )}
      {...props}
    >
      {children}
    </span>
  );
}
