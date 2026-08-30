import React, { useState } from 'react';
import { Calendar, Sun, Sunset, Moon, Utensils, ChevronDown, ChevronUp } from 'lucide-react';
import type { DayItinerary } from '../../types/travel';

interface ItineraryTimelineProps {
  itinerary: DayItinerary[];
  currency: string;
}

export const ItineraryTimeline: React.FC<ItineraryTimelineProps> = ({ itinerary, currency }) => {
  const [expandedDay, setExpandedDay] = useState<number | null>(1); // Day 1 open by default

  const toggleDay = (dayNum: number) => {
    setExpandedDay(prev => (prev === dayNum ? null : dayNum));
  };

  return (
    <div className="bg-white dark:bg-slate-900 border border-slate-200/80 dark:border-slate-800 rounded-3xl p-6 sm:p-8 shadow-xl mb-8">
      
      {/* Header */}
      <div className="flex items-center justify-between mb-8 pb-4 border-b border-slate-100 dark:border-slate-800">
        <div>
          <h2 className="text-2xl font-extrabold text-slate-900 dark:text-white tracking-tight flex items-center gap-2.5">
            <Calendar className="w-6 h-6 text-indigo-600 dark:text-indigo-400" />
            <span>Vertical Day-by-Day Timeline</span>
          </h2>
          <p className="text-xs sm:text-sm text-slate-500 dark:text-slate-400 mt-1">
            Optimized travel schedule curated by the Itinerary Planner Agent.
          </p>
        </div>

        <button
          onClick={() => setExpandedDay(expandedDay === null ? 1 : null)}
          className="text-xs font-semibold px-3.5 py-1.5 rounded-xl bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-300 hover:bg-slate-200 dark:hover:bg-slate-700 transition-colors"
        >
          {expandedDay === null ? 'Expand All' : 'Collapse View'}
        </button>
      </div>

      {/* Connected Timeline Container */}
      <div className="relative space-y-6">
        
        {/* Visual Line Connector */}
        <div className="hidden sm:block timeline-line" />

        {itinerary.map((dayItem) => {
          const isExpanded = expandedDay === dayItem.day || expandedDay === null;
          return (
            <div key={dayItem.day} className="relative sm:pl-10">
              
              {/* Timeline Bullet Node */}
              <div className="hidden sm:flex absolute left-0 top-3 w-7 h-7 rounded-full bg-white dark:bg-slate-900 border-2 border-indigo-600 dark:border-indigo-400 items-center justify-center text-[10px] font-black text-indigo-600 dark:text-indigo-300 z-10">
                {dayItem.day}
              </div>

              {/* Day Item Wrapper */}
              <div
                className={`rounded-2xl border transition-all ${
                  isExpanded
                    ? 'border-indigo-500/40 bg-white dark:bg-slate-900 shadow-md ring-1 ring-indigo-500/10'
                    : 'border-slate-200 dark:border-slate-800 bg-slate-50/50 dark:bg-slate-800/30 hover:border-slate-300 dark:hover:border-slate-700'
                }`}
              >
                {/* Header button */}
                <button
                  onClick={() => toggleDay(dayItem.day)}
                  className="w-full p-4 sm:p-5 flex items-center justify-between text-left focus:outline-none"
                >
                  <div className="flex items-center space-x-3">
                    <div className="sm:hidden w-8 h-8 rounded-lg bg-indigo-600 text-white font-extrabold text-xs flex items-center justify-center">
                      D{dayItem.day}
                    </div>
                    <div>
                      <span className="text-[11px] font-bold uppercase tracking-wider text-indigo-600 dark:text-indigo-400">
                        {dayItem.date ? `Date: ${dayItem.date}` : `Day ${dayItem.day}`}
                      </span>
                      <h3 className="text-base sm:text-lg font-bold text-slate-900 dark:text-white">
                        {dayItem.title}
                      </h3>
                    </div>
                  </div>

                  <div className="flex items-center space-x-3">
                    <span className="text-xs font-semibold px-3 py-1 rounded-full bg-emerald-50 dark:bg-emerald-950/60 text-emerald-700 dark:text-emerald-300 border border-emerald-200/80 dark:border-emerald-800">
                      Est. {currency} {dayItem.estimated_cost.toLocaleString()}
                    </span>
                    {isExpanded ? (
                      <ChevronUp className="w-5 h-5 text-slate-400" />
                    ) : (
                      <ChevronDown className="w-5 h-5 text-slate-400" />
                    )}
                  </div>
                </button>

                {/* Day Details */}
                {isExpanded && (
                  <div className="p-4 sm:p-6 pt-0 border-t border-slate-100 dark:border-slate-800 space-y-3.5">
                    
                    {/* Morning */}
                    <div className="p-3.5 rounded-xl bg-slate-50 dark:bg-slate-800/50 border border-slate-200/60 dark:border-slate-700/50 flex gap-3">
                      <div className="w-7 h-7 rounded-lg bg-amber-100 dark:bg-amber-950 text-amber-600 dark:text-amber-400 flex items-center justify-center flex-shrink-0 mt-0.5">
                        <Sun className="w-4 h-4" />
                      </div>
                      <div>
                        <h4 className="text-xs font-bold uppercase tracking-wider text-amber-600 dark:text-amber-400">
                          Morning
                        </h4>
                        <p className="text-xs sm:text-sm text-slate-700 dark:text-slate-300 mt-1 leading-relaxed">
                          {dayItem.morning}
                        </p>
                      </div>
                    </div>

                    {/* Afternoon */}
                    <div className="p-3.5 rounded-xl bg-slate-50 dark:bg-slate-800/50 border border-slate-200/60 dark:border-slate-700/50 flex gap-3">
                      <div className="w-7 h-7 rounded-lg bg-orange-100 dark:bg-orange-950 text-orange-600 dark:text-orange-400 flex items-center justify-center flex-shrink-0 mt-0.5">
                        <Sunset className="w-4 h-4" />
                      </div>
                      <div>
                        <h4 className="text-xs font-bold uppercase tracking-wider text-orange-600 dark:text-orange-400">
                          Afternoon
                        </h4>
                        <p className="text-xs sm:text-sm text-slate-700 dark:text-slate-300 mt-1 leading-relaxed">
                          {dayItem.afternoon}
                        </p>
                      </div>
                    </div>

                    {/* Evening */}
                    <div className="p-3.5 rounded-xl bg-slate-50 dark:bg-slate-800/50 border border-slate-200/60 dark:border-slate-700/50 flex gap-3">
                      <div className="w-7 h-7 rounded-lg bg-purple-100 dark:bg-purple-950 text-purple-600 dark:text-purple-400 flex items-center justify-center flex-shrink-0 mt-0.5">
                        <Moon className="w-4 h-4" />
                      </div>
                      <div>
                        <h4 className="text-xs font-bold uppercase tracking-wider text-purple-600 dark:text-purple-400">
                          Evening
                        </h4>
                        <p className="text-xs sm:text-sm text-slate-700 dark:text-slate-300 mt-1 leading-relaxed">
                          {dayItem.evening}
                        </p>
                      </div>
                    </div>

                    {/* Dining */}
                    {dayItem.meals && (
                      <div className="p-3.5 rounded-xl bg-emerald-50/50 dark:bg-emerald-950/20 border border-emerald-200/60 dark:border-emerald-800/40 flex gap-3">
                        <div className="w-7 h-7 rounded-lg bg-emerald-100 dark:bg-emerald-900 text-emerald-600 dark:text-emerald-300 flex items-center justify-center flex-shrink-0 mt-0.5">
                          <Utensils className="w-4 h-4" />
                        </div>
                        <div className="text-xs text-slate-700 dark:text-slate-300 space-y-0.5">
                          <h4 className="font-bold uppercase text-emerald-700 dark:text-emerald-300">Dining Suggestions</h4>
                          {dayItem.meals.breakfast && <p><span className="font-semibold">Breakfast:</span> {dayItem.meals.breakfast}</p>}
                          {dayItem.meals.lunch && <p><span className="font-semibold">Lunch:</span> {dayItem.meals.lunch}</p>}
                          {dayItem.meals.dinner && <p><span className="font-semibold">Dinner:</span> {dayItem.meals.dinner}</p>}
                        </div>
                      </div>
                    )}

                  </div>
                )}

              </div>
            </div>
          );
        })}

      </div>
    </div>
  );
};
