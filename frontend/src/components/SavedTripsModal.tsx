import React from 'react';
import { Bookmark, Trash2, MapPin, ArrowRight, X } from 'lucide-react';
import type { TravelRecommendation } from '../types/travel';

interface SavedTripsModalProps {
  savedTrips: TravelRecommendation[];
  onSelectTrip: (trip: TravelRecommendation) => void;
  onDeleteTrip: (index: number) => void;
  onClose: () => void;
}

export const SavedTripsModal: React.FC<SavedTripsModalProps> = ({
  savedTrips,
  onSelectTrip,
  onDeleteTrip,
  onClose,
}) => {
  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/60 backdrop-blur-sm">
      <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-3xl p-6 sm:p-8 max-w-2xl w-full max-h-[85vh] overflow-y-auto shadow-2xl relative">
        
        <div className="flex items-center justify-between mb-6 pb-4 border-b border-slate-100 dark:border-slate-800">
          <div className="flex items-center space-x-3">
            <div className="w-10 h-10 rounded-xl bg-indigo-100 dark:bg-indigo-950 text-indigo-600 dark:text-indigo-400 flex items-center justify-center">
              <Bookmark className="w-5 h-5" />
            </div>
            <div>
              <h2 className="text-xl font-extrabold text-slate-900 dark:text-white">Saved Itineraries</h2>
              <p className="text-xs text-slate-500">Your previously saved AI travel recommendations</p>
            </div>
          </div>

          <button
            onClick={onClose}
            className="p-2 rounded-xl text-slate-400 hover:text-slate-600 dark:hover:text-slate-200 hover:bg-slate-100 dark:hover:bg-slate-800 transition-colors"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {savedTrips.length === 0 ? (
          <div className="text-center py-12">
            <p className="text-sm text-slate-500 dark:text-slate-400 mb-2">No saved trips yet.</p>
            <p className="text-xs text-slate-400">Generate a custom itinerary and click "Save Itinerary" to store it here.</p>
          </div>
        ) : (
          <div className="space-y-3">
            {savedTrips.map((trip, idx) => (
              <div
                key={idx}
                className="p-4 rounded-2xl bg-slate-50 dark:bg-slate-800/40 border border-slate-200 dark:border-slate-700/60 flex items-center justify-between hover:border-indigo-500 transition-all"
              >
                <div className="cursor-pointer" onClick={() => onSelectTrip(trip)}>
                  <span className="text-xs font-bold text-indigo-600 dark:text-indigo-400 uppercase tracking-wider block">
                    {trip.trip_summary.duration_days} Days • {trip.trip_summary.travel_style}
                  </span>
                  <h3 className="text-base font-bold text-slate-900 dark:text-white">
                    {trip.trip_summary.title}
                  </h3>
                  <div className="flex items-center space-x-3 text-xs text-slate-500 dark:text-slate-400 mt-1">
                    <span className="flex items-center gap-1">
                      <MapPin className="w-3.5 h-3.5 text-pink-500" />
                      {trip.trip_summary.destination}
                    </span>
                    <span>•</span>
                    <span>{trip.trip_summary.currency} {trip.trip_summary.total_budget.toLocaleString()}</span>
                  </div>
                </div>

                <div className="flex items-center space-x-2">
                  <button
                    onClick={() => onSelectTrip(trip)}
                    className="p-2 rounded-xl bg-indigo-600 text-white hover:bg-indigo-700 transition-colors text-xs font-semibold flex items-center gap-1"
                  >
                    <span>View</span>
                    <ArrowRight className="w-3.5 h-3.5" />
                  </button>

                  <button
                    onClick={() => onDeleteTrip(idx)}
                    className="p-2 rounded-xl text-rose-500 hover:bg-rose-50 dark:hover:bg-rose-950/40 transition-colors"
                  >
                    <Trash2 className="w-4 h-4" />
                  </button>
                </div>
              </div>
            ))}
          </div>
        )}

      </div>
    </div>
  );
};
