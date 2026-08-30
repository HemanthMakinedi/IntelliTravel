import React from 'react';
import { Wallet, Car, Building, Utensils, Compass, AlertCircle, CheckCircle } from 'lucide-react';
import type { BudgetBreakdown } from '../../types/travel';

interface BudgetVisualizerProps {
  budget: BudgetBreakdown;
  travelers?: number;
  durationDays?: number;
}

export const BudgetVisualizer: React.FC<BudgetVisualizerProps> = ({ budget }) => {
  const percentUsed = Math.min(100, Math.round((budget.estimated_total / budget.user_budget) * 100));
  const isOverBudget = budget.estimated_total > budget.user_budget;
  const isNearBudget = !isOverBudget && percentUsed >= 85;

  const items = [
    { label: 'Transportation', amount: budget.transportation, icon: Car, color: 'bg-blue-500' },
    { label: 'Accommodation', amount: budget.accommodation, icon: Building, color: 'bg-purple-500' },
    { label: 'Food & Dining', amount: budget.food, icon: Utensils, color: 'bg-emerald-500' },
    { label: 'Activities & Sights', amount: budget.activities, icon: Compass, color: 'bg-amber-500' },
    { label: 'Emergency & Misc', amount: budget.miscellaneous, icon: Wallet, color: 'bg-slate-500' },
  ];

  return (
    <div className="bg-white dark:bg-slate-900 border border-slate-200/80 dark:border-slate-800 rounded-3xl p-6 sm:p-8 shadow-xl mb-8">
      
      {/* Header */}
      <div className="flex flex-wrap items-center justify-between gap-4 mb-6">
        <div>
          <h2 className="text-2xl font-extrabold text-slate-900 dark:text-white tracking-tight flex items-center gap-2.5">
            <Wallet className="w-6 h-6 text-emerald-600 dark:text-emerald-400" />
            <span>Budget Visualization & Allocation</span>
          </h2>
          <p className="text-xs sm:text-sm text-slate-500 dark:text-slate-400 mt-1">
            Financial allocation calculated by the Budget Planner Agent.
          </p>
        </div>

        {/* Status Pill */}
        <div className={`px-4 py-1.5 rounded-full text-xs font-extrabold flex items-center gap-1.5 ${
          isOverBudget
            ? 'bg-rose-100 dark:bg-rose-950 text-rose-700 dark:text-rose-300 border border-rose-200 dark:border-rose-800'
            : isNearBudget
            ? 'bg-amber-100 dark:bg-amber-950 text-amber-700 dark:text-amber-300 border border-amber-200 dark:border-amber-800'
            : 'bg-emerald-100 dark:bg-emerald-950 text-emerald-700 dark:text-emerald-300 border border-emerald-200 dark:border-emerald-800'
        }`}>
          {isOverBudget ? <AlertCircle className="w-4 h-4" /> : <CheckCircle className="w-4 h-4" />}
          <span>
            {isOverBudget ? 'Over Budget' : isNearBudget ? 'Near Budget Limit' : 'Under Budget'}
          </span>
        </div>
      </div>

      {/* Main Budget Card */}
      <div className="p-6 rounded-2xl bg-slate-50 dark:bg-slate-800/40 border border-slate-200/80 dark:border-slate-700/60 mb-6">
        <div className="flex flex-wrap items-end justify-between gap-4 mb-3">
          <div>
            <span className="text-[11px] font-bold uppercase tracking-wider text-slate-400 dark:text-slate-500">
              Estimated Total Spend
            </span>
            <div className="text-3xl font-black text-slate-900 dark:text-white">
              {budget.currency} {budget.estimated_total.toLocaleString()}
            </div>
          </div>

          <div className="text-right">
            <span className="text-[11px] font-bold uppercase tracking-wider text-slate-400 dark:text-slate-500">
              Target Budget
            </span>
            <div className="text-xl font-bold text-slate-700 dark:text-slate-300">
              {budget.currency} {budget.user_budget.toLocaleString()}
            </div>
          </div>
        </div>

        {/* Progress Bar */}
        <div className="w-full h-3 rounded-full bg-slate-200 dark:bg-slate-700 overflow-hidden mb-3">
          <div
            className={`h-full rounded-full transition-all duration-1000 ${
              isOverBudget ? 'bg-rose-500' : 'bg-gradient-to-r from-emerald-500 to-indigo-600'
            }`}
            style={{ width: `${percentUsed}%` }}
          />
        </div>

        <div className="flex items-center justify-between text-xs text-slate-600 dark:text-slate-400">
          <span>{percentUsed}% of budget allocated</span>
          <span className="font-bold">
            {isOverBudget
              ? `Deficit: ${budget.currency} ${Math.abs(budget.remaining_budget).toLocaleString()}`
              : `Surplus: ${budget.currency} ${budget.remaining_budget.toLocaleString()}`}
          </span>
        </div>
      </div>

      {/* Metrics Grid */}
      <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 mb-6">
        <div className="p-3.5 rounded-2xl bg-slate-50/70 dark:bg-slate-800/30 border border-slate-200/60 dark:border-slate-800">
          <span className="text-[10px] font-bold uppercase tracking-wider text-slate-400 block">Daily Average</span>
          <span className="text-base font-bold text-slate-900 dark:text-white">
            {budget.currency} {budget.per_day_estimate.toLocaleString()}
          </span>
        </div>

        <div className="p-3.5 rounded-2xl bg-slate-50/70 dark:bg-slate-800/30 border border-slate-200/60 dark:border-slate-800">
          <span className="text-[10px] font-bold uppercase tracking-wider text-slate-400 block">Per Person</span>
          <span className="text-base font-bold text-slate-900 dark:text-white">
            {budget.currency} {budget.per_person_estimate.toLocaleString()}
          </span>
        </div>

        <div className="p-3.5 rounded-2xl bg-slate-50/70 dark:bg-slate-800/30 border border-slate-200/60 dark:border-slate-800">
          <span className="text-[10px] font-bold uppercase tracking-wider text-slate-400 block">Stay Allocation</span>
          <span className="text-base font-bold text-purple-600 dark:text-purple-400">
            {budget.currency} {budget.accommodation.toLocaleString()}
          </span>
        </div>

        <div className="p-3.5 rounded-2xl bg-slate-50/70 dark:bg-slate-800/30 border border-slate-200/60 dark:border-slate-800">
          <span className="text-[10px] font-bold uppercase tracking-wider text-slate-400 block">Transit Allocation</span>
          <span className="text-base font-bold text-blue-600 dark:text-blue-400">
            {budget.currency} {budget.transportation.toLocaleString()}
          </span>
        </div>
      </div>

      {/* Itemized Categories Bar Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-5 gap-3">
        {items.map((item, idx) => {
          const Icon = item.icon;
          const share = budget.estimated_total > 0 ? Math.round((item.amount / budget.estimated_total) * 100) : 0;
          return (
            <div
              key={idx}
              className="p-3.5 rounded-2xl bg-slate-50 dark:bg-slate-800/20 border border-slate-200 dark:border-slate-800 flex flex-col justify-between"
            >
              <div className="flex items-center justify-between mb-2">
                <div className={`w-7 h-7 rounded-lg ${item.color} text-white flex items-center justify-center`}>
                  <Icon className="w-3.5 h-3.5" />
                </div>
                <span className="text-[10px] font-bold text-slate-400">{share}%</span>
              </div>
              <div>
                <span className="text-[11px] font-semibold text-slate-600 dark:text-slate-400 block">{item.label}</span>
                <span className="text-sm font-extrabold text-slate-900 dark:text-white">
                  {budget.currency} {item.amount.toLocaleString()}
                </span>
              </div>
            </div>
          );
        })}
      </div>

      <div className="mt-4 text-[11px] text-slate-400 italic text-center">
        {budget.disclaimer || 'All figures are AI-generated estimates for planning purposes.'}
      </div>

    </div>
  );
};
