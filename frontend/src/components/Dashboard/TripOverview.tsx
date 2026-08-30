import React from 'react';
import { MapPin, Calendar, Users, Wallet, Info, BookmarkCheck, ArrowLeft, Download } from 'lucide-react';
import type { TravelRecommendation } from '../../types/travel';

interface TripOverviewProps {
  data: TravelRecommendation;
  onReset: () => void;
  onSave: () => void;
  isSaved: boolean;
}

export const TripOverview: React.FC<TripOverviewProps> = ({ data, onReset, onSave, isSaved }) => {
  const { trip_summary, destination_overview, is_demo_sample } = data;

  const handlePrint = () => {
    window.print();
  };

  return (
    <div className="bg-slate-900 dark:bg-slate-900/90 text-white rounded-3xl p-6 sm:p-10 shadow-2xl relative overflow-hidden mb-8 border border-slate-800">
      
      {/* Subtle Background Glow */}
      <div className="absolute -top-32 -right-32 w-96 h-96 rounded-full bg-indigo-500/10 blur-3xl pointer-events-none" />
      <div className="absolute -bottom-32 -left-32 w-96 h-96 rounded-full bg-purple-500/10 blur-3xl pointer-events-none" />

      {/* Top Action Controls */}
      <div className="flex flex-wrap items-center justify-between gap-4 mb-8 relative z-10">
        <button
          onClick={onReset}
          className="inline-flex items-center space-x-2 text-xs font-semibold px-3.5 py-2 rounded-xl bg-white/10 hover:bg-white/20 text-white backdrop-blur-md border border-white/10 transition-colors"
        >
          <ArrowLeft className="w-3.5 h-3.5" />
          <span>Plan Another Trip</span>
        </button>

        <div className="flex items-center space-x-3">
          {is_demo_sample && (
            <span className="inline-flex items-center gap-1.5 text-xs font-bold px-3 py-1.5 rounded-full bg-amber-500/20 text-amber-300 border border-amber-500/30">
              <Info className="w-3.5 h-3.5" />
              <span>Static Demo Sample</span>
            </span>
          )}

          <button
            onClick={onSave}
            className={`inline-flex items-center space-x-2 text-xs font-semibold px-4 py-2 rounded-xl transition-all ${
              isSaved
                ? 'bg-emerald-500 text-white shadow-md'
                : 'bg-indigo-600 hover:bg-indigo-500 text-white shadow-md'
            }`}
          >
            <BookmarkCheck className="w-4 h-4" />
            <span>{isSaved ? 'Saved to Trips' : 'Save Itinerary'}</span>
          </button>

          <button
            onClick={handlePrint}
            className="inline-flex items-center space-x-2 text-xs font-semibold px-3 py-2 rounded-xl bg-white/10 hover:bg-white/20 text-white border border-white/10 transition-colors"
          >
            <Download className="w-3.5 h-3.5" />
            <span>Export / Print</span>
          </button>
        </div>
      </div>

      {/* Destination Headline */}
      <div className="relative z-10 space-y-3">
        <div className="flex items-center space-x-2">
          <span className="text-xs font-extrabold uppercase tracking-widest text-indigo-400">
            Custom Multi-Agent Itinerary
          </span>
          <span className="text-xs text-slate-500">•</span>
          <span className="text-xs text-slate-400 font-medium">Paced for {trip_summary.travel_style}</span>
        </div>

        <h1 className="text-3xl sm:text-5xl font-black tracking-tight text-white uppercase">
          {trip_summary.destination}
        </h1>

        <p className="text-slate-300 text-xs sm:text-base max-w-3xl leading-relaxed">
          {destination_overview.description}
        </p>
      </div>

      {/* Key Metric Cards */}
      <div className="mt-8 grid grid-cols-2 sm:grid-cols-4 gap-3 relative z-10">
        <div className="p-4 rounded-2xl bg-white/5 backdrop-blur-md border border-white/10">
          <div className="flex items-center space-x-2 text-indigo-300 text-xs font-semibold mb-1">
            <MapPin className="w-3.5 h-3.5" />
            <span>Route</span>
          </div>
          <p className="text-base font-bold text-white truncate">{trip_summary.origin} ➔ {trip_summary.destination}</p>
        </div>

        <div className="p-4 rounded-2xl bg-white/5 backdrop-blur-md border border-white/10">
          <div className="flex items-center space-x-2 text-purple-300 text-xs font-semibold mb-1">
            <Calendar className="w-3.5 h-3.5" />
            <span>Duration</span>
          </div>
          <p className="text-base font-bold text-white">{trip_summary.duration_days} Days</p>
        </div>

        <div className="p-4 rounded-2xl bg-white/5 backdrop-blur-md border border-white/10">
          <div className="flex items-center space-x-2 text-pink-300 text-xs font-semibold mb-1">
            <Users className="w-3.5 h-3.5" />
            <span>Travelers</span>
          </div>
          <p className="text-base font-bold text-white">{trip_summary.travelers} Traveler(s)</p>
        </div>

        <div className="p-4 rounded-2xl bg-white/5 backdrop-blur-md border border-white/10">
          <div className="flex items-center space-x-2 text-emerald-300 text-xs font-semibold mb-1">
            <Wallet className="w-3.5 h-3.5" />
            <span>Target Budget</span>
          </div>
          <p className="text-base font-bold text-white">
            {trip_summary.currency} {trip_summary.total_budget.toLocaleString()}
          </p>
        </div>
      </div>

      {/* Tag Chips */}
      <div className="mt-6 pt-6 border-t border-white/10 flex flex-wrap items-center justify-between gap-3 relative z-10">
        <div className="flex flex-wrap gap-1.5">
          {trip_summary.key_tags.map((tag, idx) => (
            <span
              key={idx}
              className="text-[11px] px-3 py-1 rounded-full bg-indigo-500/20 text-indigo-200 border border-indigo-500/30 font-semibold"
            >
              #{tag}
            </span>
          ))}
        </div>

        <div className="text-xs text-slate-400">
          <span className="font-semibold text-slate-200">Best Time to Visit:</span> {destination_overview.best_time_to_visit}
        </div>
      </div>

    </div>
  );
};
