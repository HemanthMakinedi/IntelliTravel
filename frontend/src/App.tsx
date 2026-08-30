import React, { useState, useEffect } from 'react';
import { ThemeProvider } from './context/ThemeContext';
import { Header } from './components/Header';
import { TravelForm } from './components/TravelForm';
import { AgentProgress } from './components/AgentProgress';
import { TripOverview } from './components/Dashboard/TripOverview';
import { ItineraryTimeline } from './components/Dashboard/ItineraryTimeline';
import { BudgetVisualizer } from './components/Dashboard/BudgetVisualizer';
import { ActivityGrid } from './components/Dashboard/ActivityGrid';
import { TipsAndAlternatives } from './components/Dashboard/TipsAndAlternatives';
import { SavedTripsModal } from './components/SavedTripsModal';
import { AboutModal } from './components/AboutModal';
import type { TravelRequest, TravelRecommendation } from './types/travel';
import { AlertTriangle, Compass } from 'lucide-react';

const API_BASE_URL = 'http://localhost:8001/api';

export const MainContent: React.FC = () => {
  const [activeTab, setActiveTab] = useState<'plan' | 'trips' | 'explore'>('plan');
  const [recommendation, setRecommendation] = useState<TravelRecommendation | null>(null);
  const [isLoading, setIsLoading] = useState(false);
  const [isSampleRun, setIsSampleRun] = useState(false);
  const [errorMessage, setErrorMessage] = useState<string | null>(null);
  
  const [savedTrips, setSavedTrips] = useState<TravelRecommendation[]>(() => {
    try {
      const stored = localStorage.getItem('intellitravel-saved-trips');
      return stored ? JSON.parse(stored) : [];
    } catch {
      return [];
    }
  });

  const [showSavedModal, setShowSavedModal] = useState(false);
  const [showAboutModal, setShowAboutModal] = useState(false);

  useEffect(() => {
    try {
      localStorage.setItem('intellitravel-saved-trips', JSON.stringify(savedTrips));
    } catch (e) {
      console.error('Failed to persist saved trips', e);
    }
  }, [savedTrips]);

  const handleFormSubmit = async (req: TravelRequest, isSample: boolean) => {
    setIsLoading(true);
    setIsSampleRun(isSample);
    setErrorMessage(null);

    const endpoint = isSample ? `${API_BASE_URL}/travel/sample` : `${API_BASE_URL}/travel/recommend`;

    try {
      const response = await fetch(endpoint, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(req),
      });

      if (!response.ok) {
        const errorData = await response.json().catch(() => ({}));
        throw new Error(
          errorData.detail ||
            "We couldn't generate your trip right now. Please check your AI configuration and try again."
        );
      }

      const data: TravelRecommendation = await response.json();
      setRecommendation(data);
    } catch (err: any) {
      console.error('Travel recommendation error:', err);
      setErrorMessage(
        err.message ||
          "We couldn't generate your trip right now. Please check your AI configuration and try again."
      );
    } finally {
      setIsLoading(false);
    }
  };

  const handleSaveTrip = () => {
    if (!recommendation) return;
    const exists = savedTrips.some(
      t => t.trip_summary.title === recommendation.trip_summary.title
    );
    if (!exists) {
      setSavedTrips([recommendation, ...savedTrips]);
    }
  };

  const handleDeleteTrip = (index: number) => {
    const updated = savedTrips.filter((_, i) => i !== index);
    setSavedTrips(updated);
  };

  const handleSelectSavedTrip = (trip: TravelRecommendation) => {
    setRecommendation(trip);
    setShowSavedModal(false);
    setActiveTab('plan');
  };

  const handleTabChange = (tab: 'plan' | 'trips' | 'explore') => {
    if (tab === 'trips') {
      setShowSavedModal(true);
    } else {
      setActiveTab(tab);
    }
  };

  const isSavedCurrent = recommendation
    ? savedTrips.some(t => t.trip_summary.title === recommendation.trip_summary.title)
    : false;

  return (
    <div className="min-h-screen flex flex-col bg-slate-50 dark:bg-slate-950 transition-colors">
      
      {/* Redesigned Header */}
      <Header
        activeTab={activeTab}
        setActiveTab={handleTabChange}
        savedCount={savedTrips.length}
        onOpenAbout={() => setShowAboutModal(true)}
      />

      <main className="flex-1 max-w-7xl w-full mx-auto px-4 sm:px-6 lg:px-8 py-8 sm:py-12">
        
        {/* Error Banner */}
        {errorMessage && (
          <div className="mb-8 p-4 sm:p-5 rounded-2xl bg-rose-50 dark:bg-rose-950/60 border border-rose-200 dark:border-rose-800 text-rose-800 dark:text-rose-200 flex items-center justify-between gap-4 shadow-sm">
            <div className="flex items-center space-x-3">
              <AlertTriangle className="w-6 h-6 text-rose-500 flex-shrink-0" />
              <div>
                <h4 className="font-bold text-sm">Trip Generation Error</h4>
                <p className="text-xs text-rose-700 dark:text-rose-300 mt-0.5">{errorMessage}</p>
              </div>
            </div>
            <button
              onClick={() => setErrorMessage(null)}
              className="text-xs font-semibold px-3 py-1.5 rounded-lg bg-rose-100 dark:bg-rose-900 text-rose-800 dark:text-rose-200 hover:bg-rose-200"
            >
              Dismiss
            </button>
          </div>
        )}

        {/* Dynamic Views */}
        {isLoading ? (
          <AgentProgress isSampleRun={isSampleRun} />
        ) : recommendation ? (
          /* Results Dashboard */
          <div>
            <TripOverview
              data={recommendation}
              onReset={() => setRecommendation(null)}
              onSave={handleSaveTrip}
              isSaved={isSavedCurrent}
            />

            <ItineraryTimeline
              itinerary={recommendation.itinerary}
              currency={recommendation.trip_summary.currency}
            />

            <BudgetVisualizer
              budget={recommendation.budget}
              travelers={recommendation.trip_summary.travelers}
              durationDays={recommendation.trip_summary.duration_days}
            />

            <ActivityGrid activities={recommendation.activities} />

            <TipsAndAlternatives
              tips={recommendation.travel_tips}
              assumptions={recommendation.assumptions}
              alternatives={recommendation.alternatives}
              accommodation={recommendation.accommodation}
              transportation={recommendation.transportation}
              currency={recommendation.trip_summary.currency}
            />
          </div>
        ) : (
          /* Initial Hero Landing & Planner Form */
          <div className="max-w-4xl mx-auto">
            <TravelForm onSubmit={handleFormSubmit} isLoading={isLoading} />
          </div>
        )}

      </main>

      {/* Saved Trips Modal */}
      {showSavedModal && (
        <SavedTripsModal
          savedTrips={savedTrips}
          onSelectTrip={handleSelectSavedTrip}
          onDeleteTrip={handleDeleteTrip}
          onClose={() => setShowSavedModal(false)}
        />
      )}

      {/* How it Works / About Modal */}
      {showAboutModal && (
        <AboutModal onClose={() => setShowAboutModal(false)} />
      )}

      {/* Footer */}
      <footer className="mt-auto border-t border-slate-200 dark:border-slate-800/80 bg-white dark:bg-slate-950 py-6 text-xs text-slate-500 dark:text-slate-400">
        <div className="max-w-7xl mx-auto px-4 flex flex-col sm:flex-row items-center justify-between gap-3">
          <div className="flex items-center space-x-2">
            <Compass className="w-4 h-4 text-indigo-500" />
            <span className="font-bold text-slate-800 dark:text-slate-200">IntelliTravel Agentic AI</span>
            <span>— Multi-Agent CrewAI Architecture</span>
          </div>
          <p>© 2026 IntelliTravel. All prices and schedules are AI-generated estimates for planning purposes.</p>
        </div>
      </footer>

    </div>
  );
};

export default function App() {
  return (
    <ThemeProvider>
      <MainContent />
    </ThemeProvider>
  );
}
