import React from 'react';
import { TrendingUp, TrendingDown, Minus, ShieldCheck } from 'lucide-react';
import { clsx } from 'clsx';

interface MetricCardProps {
  title: string;
  value: string;
  change?: string;
  isPositive?: boolean;
  subtext?: string;
  sourceVerified?: boolean;
  icon?: React.ReactNode;
  badgeText?: string;
  onClick?: () => void;
}

export const MetricCard: React.FC<MetricCardProps> = ({
  title,
  value,
  change,
  isPositive = true,
  subtext,
  sourceVerified = false,
  icon,
  badgeText,
  onClick,
}) => {
  return (
    <div
      onClick={onClick}
      className={clsx(
        'glass-card p-5 rounded-2xl relative overflow-hidden group transition-all duration-200 border border-slate-800/80 bg-slate-900/60 hover:border-slate-700/80 hover:bg-slate-900/80',
        onClick && 'cursor-pointer hover:translate-y-[-2px]'
      )}
    >
      {/* Top subtle glow */}
      <div className="absolute top-0 left-0 right-0 h-[1px] bg-gradient-to-r from-transparent via-blue-500/20 to-transparent" />

      <div className="flex items-start justify-between">
        <div>
          <div className="flex items-center gap-1.5 mb-1.5">
            <span className="text-xs font-medium text-slate-400 uppercase tracking-wider">
              {title}
            </span>
            {sourceVerified && (
              <span
                title="Traced to underlying bank statement records"
                className="inline-flex items-center text-emerald-400 bg-emerald-500/10 rounded px-1.5 py-0.5 text-[10px] font-medium"
              >
                <ShieldCheck className="w-3 h-3 mr-0.5 inline" /> Reconciled
              </span>
            )}
          </div>
          <div className="text-2xl font-bold tracking-tight text-white font-mono">
            {value}
          </div>
        </div>
        {icon && (
          <div className="p-2.5 rounded-xl bg-slate-800/60 border border-slate-700/40 text-blue-400 group-hover:scale-105 transition-transform">
            {icon}
          </div>
        )}
      </div>

      <div className="mt-3 flex items-center justify-between text-xs">
        {change && (
          <div
            className={clsx(
              'flex items-center gap-1 font-semibold px-1.5 py-0.5 rounded-md',
              isPositive
                ? 'text-emerald-400 bg-emerald-500/10'
                : 'text-rose-400 bg-rose-500/10'
            )}
          >
            {isPositive ? (
              <TrendingUp className="w-3.5 h-3.5" />
            ) : (
              <TrendingDown className="w-3.5 h-3.5" />
            )}
            <span>{change}</span>
          </div>
        )}
        {badgeText && (
          <span className="text-[11px] font-medium text-slate-400 bg-slate-800 px-2 py-0.5 rounded-full">
            {badgeText}
          </span>
        )}
      </div>

      {subtext && (
        <div className="mt-2 text-[11px] text-slate-400 truncate">
          {subtext}
        </div>
      )}
    </div>
  );
};
