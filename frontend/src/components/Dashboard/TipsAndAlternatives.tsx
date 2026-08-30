import React from 'react';
import { Info, RefreshCw, Building, Car, Lightbulb } from 'lucide-react';
import type { AccommodationGuidance, TransportationGuidance } from '../../types/travel';

interface TipsAndAlternativesProps {
  tips: string[];
  assumptions: string[];
  alternatives: string[];
  accommodation: AccommodationGuidance;
  transportation: TransportationGuidance;
  currency: string;
}

export const TipsAndAlternatives: React.FC<TipsAndAlternativesProps> = ({
  tips,
  assumptions,
  alternatives,
  accommodation,
  transportation,
  currency,
}) => {
  return (
    <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 mb-8">
      
      {/* Where to Stay & Getting Around */}
      <div className="bg-white dark:bg-slate-900 border border-slate-200/80 dark:border-slate-800 rounded-3xl p-6 sm:p-8 shadow-xl space-y-6">
        <h2 className="text-xl font-extrabold text-slate-900 dark:text-white tracking-tight flex items-center gap-2.5">
          <Building className="w-5 h-5 text-indigo-600 dark:text-indigo-400" />
          <span>Stay & Transit Guidance</span>
        </h2>

        {/* Stay Section */}
        <div className="p-4 rounded-2xl bg-indigo-50/50 dark:bg-indigo-950/20 border border-indigo-200/60 dark:border-indigo-800/40">
          <div className="flex items-center justify-between mb-2">
            <h3 className="text-xs font-bold text-indigo-900 dark:text-indigo-300 uppercase tracking-wider flex items-center gap-2">
              <Building className="w-4 h-4 text-indigo-500" />
              <span>Where to Stay ({accommodation.preference})</span>
            </h3>
            <span className="text-xs font-extrabold text-indigo-700 dark:text-indigo-300">
              Est. {currency} {accommodation.estimated_cost.toLocaleString()}
            </span>
          </div>

          <p className="text-xs text-slate-700 dark:text-slate-300 mb-2">
            <span className="font-semibold text-slate-900 dark:text-white">Recommended Neighborhoods:</span>{' '}
            {accommodation.recommended_areas.join(', ')}
          </p>

          <ul className="space-y-1 text-xs text-slate-600 dark:text-slate-400 list-disc list-inside">
            {accommodation.practical_tips.map((tip, idx) => (
              <li key={idx}>{tip}</li>
            ))}
          </ul>
        </div>

        {/* Transit Section */}
        <div className="p-4 rounded-2xl bg-purple-50/50 dark:bg-purple-950/20 border border-purple-200/60 dark:border-purple-800/40">
          <div className="flex items-center justify-between mb-2">
            <h3 className="text-xs font-bold text-purple-900 dark:text-purple-300 uppercase tracking-wider flex items-center gap-2">
              <Car className="w-4 h-4 text-purple-500" />
              <span>Getting Around ({transportation.preference})</span>
            </h3>
            <span className="text-xs font-extrabold text-purple-700 dark:text-purple-300">
              Est. {currency} {transportation.estimated_cost.toLocaleString()}
            </span>
          </div>

          <p className="text-xs text-slate-700 dark:text-slate-300 mb-2">
            <span className="font-semibold text-slate-900 dark:text-white">Transit Modes:</span>{' '}
            {transportation.recommended_modes.join(', ')}
          </p>

          <ul className="space-y-1 text-xs text-slate-600 dark:text-slate-400 list-disc list-inside">
            {transportation.local_transit_tips.map((tip, idx) => (
              <li key={idx}>{tip}</li>
            ))}
          </ul>
        </div>
      </div>

      {/* Editorial Travel Advice */}
      <div className="bg-white dark:bg-slate-900 border border-slate-200/80 dark:border-slate-800 rounded-3xl p-6 sm:p-8 shadow-xl space-y-6">
        
        {/* Tips */}
        <div>
          <h3 className="text-base font-extrabold text-slate-900 dark:text-white tracking-tight flex items-center gap-2 mb-3">
            <Lightbulb className="w-5 h-5 text-amber-500" />
            <span>Editorial Travel Tips</span>
          </h3>
          <ul className="space-y-2 text-xs sm:text-sm text-slate-700 dark:text-slate-300">
            {tips.map((tip, idx) => (
              <li key={idx} className="flex items-start gap-2">
                <span className="text-amber-500 font-bold">•</span>
                <span>{tip}</span>
              </li>
            ))}
          </ul>
        </div>

        {/* Assumptions */}
        <div className="pt-4 border-t border-slate-100 dark:border-slate-800">
          <h3 className="text-xs font-bold uppercase tracking-wider text-slate-500 dark:text-slate-400 flex items-center gap-2 mb-2">
            <Info className="w-4 h-4 text-blue-500" />
            <span>Key Agent Assumptions</span>
          </h3>
          <ul className="space-y-1 text-xs text-slate-600 dark:text-slate-400">
            {assumptions.map((item, idx) => (
              <li key={idx}>✓ {item}</li>
            ))}
          </ul>
        </div>

        {/* Alternatives */}
        <div className="pt-4 border-t border-slate-100 dark:border-slate-800">
          <h3 className="text-xs font-bold uppercase tracking-wider text-slate-500 dark:text-slate-400 flex items-center gap-2 mb-2">
            <RefreshCw className="w-4 h-4 text-purple-500" />
            <span>Alternative Trip Ideas</span>
          </h3>
          <ul className="space-y-1 text-xs text-slate-600 dark:text-slate-400">
            {alternatives.map((alt, idx) => (
              <li key={idx}>➜ {alt}</li>
            ))}
          </ul>
        </div>

      </div>

    </div>
  );
};
