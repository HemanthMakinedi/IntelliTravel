import React, { useState } from 'react';
import {
  MapPin, Calendar, Wallet, Heart, Building,
  Sparkles, PlayCircle, AlertCircle, ArrowRight
} from 'lucide-react';
import type { TravelRequest } from '../types/travel';

interface TravelFormProps {
  onSubmit: (req: TravelRequest, isSample: boolean) => void;
  isLoading: boolean;
}

const EXAMPLE_PROMPTS = [
  {
    label: "5-day trip to Goa from Hyderabad under ₹40,000",
    origin: "Hyderabad",
    destination: "Goa",
    durationDays: 5,
    budget: 40000,
    currency: "INR",
    travelers: 2,
    style: "adventure",
    interests: ["Beaches", "Food & Dining", "Nightlife", "Adventure"]
  },
  {
    label: "7-day luxury trip to Tokyo from London",
    origin: "London",
    destination: "Tokyo",
    durationDays: 7,
    budget: 3500,
    currency: "USD",
    travelers: 2,
    style: "luxury",
    interests: ["Culture & Heritage", "Food & Dining", "Shopping", "History"]
  },
  {
    label: "Budget Bali escape for 2 travelers",
    origin: "Mumbai",
    destination: "Bali",
    durationDays: 6,
    budget: 75000,
    currency: "INR",
    travelers: 2,
    style: "budget",
    interests: ["Beaches", "Nature & Wildlife", "Spa & Wellness"]
  },
  {
    label: "Weekend cultural getaway to Paris",
    origin: "Berlin",
    destination: "Paris",
    durationDays: 3,
    budget: 1200,
    currency: "EUR",
    travelers: 1,
    style: "cultural",
    interests: ["History", "Photography", "Food & Dining"]
  }
];

const TRAVEL_STYLES = [
  { id: 'relaxed', label: 'Relaxation', icon: '🏖️' },
  { id: 'adventure', label: 'Adventure', icon: '⛰️' },
  { id: 'luxury', label: 'Luxury', icon: '✨' },
  { id: 'budget', label: 'Budget-Friendly', icon: '🎒' },
  { id: 'cultural', label: 'Cultural & History', icon: '🏛️' },
  { id: 'food-focused', label: 'Food & Culinary', icon: '🍲' },
  { id: 'nature', label: 'Nature & Wildlife', icon: '🌿' },
  { id: 'nightlife', label: 'Nightlife & Vibe', icon: '🍸' },
];

const INTEREST_TAGS = [
  'Beaches', 'Food & Dining', 'Nightlife', 'Adventure', 'Nature & Wildlife',
  'Culture & Heritage', 'Shopping', 'Photography', 'History', 'Spa & Wellness', 'Water Sports'
];

export const TravelForm: React.FC<TravelFormProps> = ({ onSubmit, isLoading }) => {
  const [origin, setOrigin] = useState('Hyderabad');
  const [destination, setDestination] = useState('Goa');
  
  const today = new Date();
  const defaultStart = new Date(today.getTime() + 14 * 24 * 60 * 60 * 1000).toISOString().split('T')[0];
  const defaultEnd = new Date(today.getTime() + 19 * 24 * 60 * 60 * 1000).toISOString().split('T')[0];

  const [startDate, setStartDate] = useState(defaultStart);
  const [endDate, setEndDate] = useState(defaultEnd);
  const [travelers, setTravelers] = useState(2);
  const [budget, setBudget] = useState(40000);
  const [currency, setCurrency] = useState('INR');
  const [travelStyle, setTravelStyle] = useState('adventure');
  const [selectedInterests, setSelectedInterests] = useState<string[]>(['Beaches', 'Food & Dining', 'Nightlife', 'Adventure']);
  const [accommodation, setAccommodation] = useState('mid-range');
  const [transportation, setTransportation] = useState('mixed');
  const [dietary, setDietary] = useState('');
  const [additional, setAdditional] = useState('');
  const [validationError, setValidationError] = useState<string | null>(null);

  // Calculate day count dynamically
  const calcDays = () => {
    try {
      const s = new Date(startDate);
      const e = new Date(endDate);
      const diff = Math.max(1, Math.round((e.getTime() - s.getTime()) / (1000 * 3600 * 24)) + 1);
      return diff;
    } catch {
      return 5;
    }
  };

  const applyPrompt = (prompt: typeof EXAMPLE_PROMPTS[0]) => {
    setOrigin(prompt.origin);
    setDestination(prompt.destination);
    setBudget(prompt.budget);
    setCurrency(prompt.currency);
    setTravelers(prompt.travelers);
    setTravelStyle(prompt.style);
    setSelectedInterests(prompt.interests);

    const s = new Date(today.getTime() + 14 * 24 * 60 * 60 * 1000);
    const e = new Date(s.getTime() + (prompt.durationDays - 1) * 24 * 60 * 60 * 1000);
    setStartDate(s.toISOString().split('T')[0]);
    setEndDate(e.toISOString().split('T')[0]);
  };

  const toggleInterest = (interest: string) => {
    if (selectedInterests.includes(interest)) {
      setSelectedInterests(selectedInterests.filter(i => i !== interest));
    } else {
      setSelectedInterests([...selectedInterests, interest]);
    }
  };

  const handleFormSubmit = (e: React.FormEvent, isSample: boolean) => {
    e.preventDefault();
    setValidationError(null);

    if (!destination.trim()) {
      setValidationError('Please specify your target destination.');
      return;
    }
    if (!origin.trim()) {
      setValidationError('Please specify your departure location.');
      return;
    }
    if (new Date(endDate) < new Date(startDate)) {
      setValidationError('End date must be on or after start date.');
      return;
    }
    if (budget <= 0) {
      setValidationError('Please enter a budget greater than zero.');
      return;
    }

    const payload: TravelRequest = {
      origin: origin.trim(),
      destination: destination.trim(),
      start_date: startDate,
      end_date: endDate,
      travelers,
      budget: Number(budget),
      currency,
      travel_style: travelStyle,
      interests: selectedInterests,
      accommodation,
      transportation,
      dietary_preferences: dietary ? dietary.split(',').map(s => s.trim()) : [],
      additional_requirements: additional.trim(),
    };

    onSubmit(payload, isSample);
  };

  return (
    <div className="space-y-10">
      
      {/* Landing Hero Area */}
      <div className="text-center max-w-3xl mx-auto space-y-4 pt-4 sm:pt-8">
        <div className="inline-flex items-center space-x-2 text-xs font-semibold px-3 py-1 rounded-full bg-indigo-50 dark:bg-indigo-950/60 text-indigo-700 dark:text-indigo-300 border border-indigo-200/80 dark:border-indigo-800/80 mb-2">
          <Sparkles className="w-3.5 h-3.5 text-indigo-500" />
          <span>Powered by CrewAI Multi-Agent System</span>
        </div>

        <h1 className="text-4xl sm:text-6xl font-black tracking-tight text-slate-900 dark:text-white leading-[1.1]">
          Plan your next journey with <span className="bg-gradient-to-r from-indigo-600 via-purple-600 to-pink-500 bg-clip-text text-transparent">AI</span>
        </h1>

        <p className="text-base sm:text-lg text-slate-600 dark:text-slate-400 font-normal leading-relaxed max-w-2xl mx-auto">
          7 specialized AI agents collaborate to research, budget, and craft your custom travel itinerary based on your exact preferences.
        </p>

        {/* Clickable Example Prompts */}
        <div className="pt-4">
          <span className="text-[11px] font-bold uppercase tracking-wider text-slate-400 dark:text-slate-500 block mb-2">
            Try these example trip prompts
          </span>
          <div className="flex flex-wrap items-center justify-center gap-2">
            {EXAMPLE_PROMPTS.map((p, idx) => (
              <button
                key={idx}
                type="button"
                onClick={() => applyPrompt(p)}
                className="text-xs px-3.5 py-1.5 rounded-full bg-white dark:bg-slate-900 text-slate-700 dark:text-slate-300 border border-slate-200 dark:border-slate-800 hover:border-indigo-500 dark:hover:border-indigo-500 hover:text-indigo-600 dark:hover:text-indigo-400 shadow-sm transition-all text-left flex items-center gap-1.5"
              >
                <span>✨</span>
                <span>{p.label}</span>
              </button>
            ))}
          </div>
        </div>
      </div>

      {/* Main Planner Card */}
      <div className="bg-white dark:bg-slate-900 border border-slate-200/80 dark:border-slate-800 rounded-3xl p-6 sm:p-10 shadow-2xl shadow-slate-200/50 dark:shadow-none transition-colors">
        
        {validationError && (
          <div className="mb-6 p-4 rounded-2xl bg-rose-50 dark:bg-rose-950/40 border border-rose-200 dark:border-rose-800 flex items-center gap-3 text-rose-700 dark:text-rose-300 text-xs sm:text-sm">
            <AlertCircle className="w-5 h-5 flex-shrink-0" />
            <span>{validationError}</span>
          </div>
        )}

        <form className="space-y-8">
          
          {/* Section 1: WHERE */}
          <div className="space-y-4">
            <h3 className="text-xs font-bold uppercase tracking-wider text-indigo-600 dark:text-indigo-400 flex items-center gap-2">
              <MapPin className="w-4 h-4 text-indigo-500" />
              <span>1. Destination & Origin</span>
            </h3>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label className="block text-xs font-semibold text-slate-700 dark:text-slate-300 mb-1.5">
                  Departing From (Origin)
                </label>
                <input
                  type="text"
                  value={origin}
                  onChange={e => setOrigin(e.target.value)}
                  placeholder="e.g. Hyderabad, London, New York"
                  className="w-full px-4 py-3 rounded-2xl border border-slate-200 dark:border-slate-800 bg-slate-50/50 dark:bg-slate-800/50 text-slate-900 dark:text-white text-sm focus:ring-2 focus:ring-indigo-500 outline-none transition-all"
                  required
                />
              </div>

              <div>
                <label className="block text-xs font-semibold text-slate-700 dark:text-slate-300 mb-1.5">
                  Target Destination
                </label>
                <input
                  type="text"
                  value={destination}
                  onChange={e => setDestination(e.target.value)}
                  placeholder="e.g. Goa, Tokyo, Bali, Paris"
                  className="w-full px-4 py-3 rounded-2xl border border-slate-200 dark:border-slate-800 bg-slate-50/50 dark:bg-slate-800/50 text-slate-900 dark:text-white text-sm focus:ring-2 focus:ring-indigo-500 outline-none transition-all"
                  required
                />
              </div>
            </div>
          </div>

          {/* Section 2: WHEN & WHO */}
          <div className="space-y-4 pt-4 border-t border-slate-100 dark:border-slate-800/80">
            <h3 className="text-xs font-bold uppercase tracking-wider text-indigo-600 dark:text-indigo-400 flex items-center gap-2">
              <Calendar className="w-4 h-4 text-indigo-500" />
              <span>2. Dates & Group Dynamic ({calcDays()} Days)</span>
            </h3>

            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
              <div>
                <label className="block text-xs font-semibold text-slate-700 dark:text-slate-300 mb-1.5">
                  Start Date
                </label>
                <input
                  type="date"
                  value={startDate}
                  onChange={e => setStartDate(e.target.value)}
                  className="w-full px-4 py-3 rounded-2xl border border-slate-200 dark:border-slate-800 bg-slate-50/50 dark:bg-slate-800/50 text-slate-900 dark:text-white text-sm focus:ring-2 focus:ring-indigo-500 outline-none"
                  required
                />
              </div>

              <div>
                <label className="block text-xs font-semibold text-slate-700 dark:text-slate-300 mb-1.5">
                  End Date
                </label>
                <input
                  type="date"
                  value={endDate}
                  onChange={e => setEndDate(e.target.value)}
                  className="w-full px-4 py-3 rounded-2xl border border-slate-200 dark:border-slate-800 bg-slate-50/50 dark:bg-slate-800/50 text-slate-900 dark:text-white text-sm focus:ring-2 focus:ring-indigo-500 outline-none"
                  required
                />
              </div>

              <div>
                <label className="block text-xs font-semibold text-slate-700 dark:text-slate-300 mb-1.5">
                  Travelers
                </label>
                <select
                  value={travelers}
                  onChange={e => setTravelers(Number(e.target.value))}
                  className="w-full px-4 py-3 rounded-2xl border border-slate-200 dark:border-slate-800 bg-slate-50/50 dark:bg-slate-800/50 text-slate-900 dark:text-white text-sm focus:ring-2 focus:ring-indigo-500 outline-none"
                >
                  <option value={1}>1 Solo Traveler</option>
                  <option value={2}>2 Couple / Pair</option>
                  <option value={3}>3 Small Group</option>
                  <option value={4}>4 Group of 4</option>
                  <option value={5}>5+ Family / Large Group</option>
                </select>
              </div>
            </div>
          </div>

          {/* Section 3: BUDGET */}
          <div className="space-y-4 pt-4 border-t border-slate-100 dark:border-slate-800/80">
            <h3 className="text-xs font-bold uppercase tracking-wider text-indigo-600 dark:text-indigo-400 flex items-center gap-2">
              <Wallet className="w-4 h-4 text-emerald-500" />
              <span>3. Total Target Budget</span>
            </h3>

            <div className="flex gap-3">
              <select
                value={currency}
                onChange={e => setCurrency(e.target.value)}
                className="w-28 px-4 py-3 rounded-2xl border border-slate-200 dark:border-slate-800 bg-slate-50/50 dark:bg-slate-800/50 text-slate-900 dark:text-white text-sm font-bold focus:ring-2 focus:ring-indigo-500 outline-none"
              >
                <option value="INR">₹ INR</option>
                <option value="USD">$ USD</option>
                <option value="EUR">€ EUR</option>
                <option value="GBP">£ GBP</option>
              </select>
              <input
                type="number"
                value={budget}
                onChange={e => setBudget(Number(e.target.value))}
                placeholder="40000"
                min={100}
                className="w-full px-4 py-3 rounded-2xl border border-slate-200 dark:border-slate-800 bg-slate-50/50 dark:bg-slate-800/50 text-slate-900 dark:text-white text-sm font-semibold focus:ring-2 focus:ring-indigo-500 outline-none"
                required
              />
            </div>
          </div>

          {/* Section 4: TRAVEL STYLE & INTERESTS */}
          <div className="space-y-4 pt-4 border-t border-slate-100 dark:border-slate-800/80">
            <h3 className="text-xs font-bold uppercase tracking-wider text-indigo-600 dark:text-indigo-400 flex items-center gap-2">
              <Heart className="w-4 h-4 text-purple-500" />
              <span>4. Travel Style & Interests</span>
            </h3>

            <div className="grid grid-cols-2 sm:grid-cols-4 gap-2.5">
              {TRAVEL_STYLES.map(style => (
                <button
                  type="button"
                  key={style.id}
                  onClick={() => setTravelStyle(style.id)}
                  className={`p-3 rounded-2xl border text-xs font-semibold transition-all text-left flex items-center gap-2.5 ${
                    travelStyle === style.id
                      ? 'border-indigo-600 bg-indigo-50 dark:bg-indigo-950/60 text-indigo-700 dark:text-indigo-300 ring-2 ring-indigo-500/20'
                      : 'border-slate-200 dark:border-slate-800 bg-slate-50/30 dark:bg-slate-800/30 text-slate-700 dark:text-slate-300 hover:border-slate-300'
                  }`}
                >
                  <span className="text-base">{style.icon}</span>
                  <span>{style.label}</span>
                </button>
              ))}
            </div>

            <div className="pt-2">
              <span className="block text-xs font-semibold text-slate-700 dark:text-slate-300 mb-2">
                Select Activity Focus Areas:
              </span>
              <div className="flex flex-wrap gap-2">
                {INTEREST_TAGS.map(tag => {
                  const active = selectedInterests.includes(tag);
                  return (
                    <button
                      type="button"
                      key={tag}
                      onClick={() => toggleInterest(tag)}
                      className={`px-3.5 py-1.5 rounded-full text-xs font-semibold transition-all ${
                        active
                          ? 'bg-slate-900 dark:bg-slate-100 text-white dark:text-slate-900 shadow-sm'
                          : 'bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-400 hover:bg-slate-200 dark:hover:bg-slate-700'
                      }`}
                    >
                      {active ? '✓ ' : '+ '}{tag}
                    </button>
                  );
                })}
              </div>
            </div>
          </div>

          {/* Section 5: STAY & TRANSIT */}
          <div className="space-y-4 pt-4 border-t border-slate-100 dark:border-slate-800/80">
            <h3 className="text-xs font-bold uppercase tracking-wider text-indigo-600 dark:text-indigo-400 flex items-center gap-2">
              <Building className="w-4 h-4 text-indigo-500" />
              <span>5. Stay & Transit Preferences</span>
            </h3>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label className="block text-xs font-semibold text-slate-700 dark:text-slate-300 mb-1.5">
                  Accommodation
                </label>
                <select
                  value={accommodation}
                  onChange={e => setAccommodation(e.target.value)}
                  className="w-full px-4 py-3 rounded-2xl border border-slate-200 dark:border-slate-800 bg-slate-50/50 dark:bg-slate-800/50 text-slate-900 dark:text-white text-sm focus:ring-2 focus:ring-indigo-500 outline-none"
                >
                  <option value="budget">Budget Hostels / Homestays</option>
                  <option value="mid-range">Mid-Range Boutique Hotels (3-4★)</option>
                  <option value="luxury">Luxury Resorts & Villas (5★)</option>
                </select>
              </div>

              <div>
                <label className="block text-xs font-semibold text-slate-700 dark:text-slate-300 mb-1.5">
                  Transportation Mode
                </label>
                <select
                  value={transportation}
                  onChange={e => setTransportation(e.target.value)}
                  className="w-full px-4 py-3 rounded-2xl border border-slate-200 dark:border-slate-800 bg-slate-50/50 dark:bg-slate-800/50 text-slate-900 dark:text-white text-sm focus:ring-2 focus:ring-indigo-500 outline-none"
                >
                  <option value="mixed">Mixed Transit (Flight/Train + Taxis & Rentals)</option>
                  <option value="public">Public Transit & Buses</option>
                  <option value="rental">Self-Drive Scooter / Car Rental</option>
                  <option value="taxi">Private Taxi & Chauffeur</option>
                </select>
              </div>
            </div>
          </div>

          {/* Section 6: DIETARY & NOTES */}
          <div className="space-y-4 pt-4 border-t border-slate-100 dark:border-slate-800/80">
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label className="block text-xs font-semibold text-slate-700 dark:text-slate-300 mb-1.5">
                  Dietary Restrictions / Preferences
                </label>
                <input
                  type="text"
                  value={dietary}
                  onChange={e => setDietary(e.target.value)}
                  placeholder="e.g. Vegetarian, Halal, Seafood enthusiast"
                  className="w-full px-4 py-3 rounded-2xl border border-slate-200 dark:border-slate-800 bg-slate-50/50 dark:bg-slate-800/50 text-slate-900 dark:text-white text-sm focus:ring-2 focus:ring-indigo-500 outline-none"
                />
              </div>

              <div>
                <label className="block text-xs font-semibold text-slate-700 dark:text-slate-300 mb-1.5">
                  Additional Notes
                </label>
                <input
                  type="text"
                  value={additional}
                  onChange={e => setAdditional(e.target.value)}
                  placeholder="e.g. Quiet beachfront focus, celebrating anniversary"
                  className="w-full px-4 py-3 rounded-2xl border border-slate-200 dark:border-slate-800 bg-slate-50/50 dark:bg-slate-800/50 text-slate-900 dark:text-white text-sm focus:ring-2 focus:ring-indigo-500 outline-none"
                />
              </div>
            </div>
          </div>

          {/* Submit Actions */}
          <div className="pt-6 flex flex-col sm:flex-row gap-3">
            <button
              type="button"
              disabled={isLoading}
              onClick={e => handleFormSubmit(e, false)}
              className="flex-1 py-4 px-8 rounded-2xl bg-slate-900 dark:bg-slate-100 hover:bg-slate-800 dark:hover:bg-slate-200 text-white dark:text-slate-900 font-bold text-sm sm:text-base shadow-xl transition-all flex items-center justify-center space-x-2 disabled:opacity-50"
            >
              <Sparkles className="w-5 h-5 text-indigo-400 dark:text-indigo-600" />
              <span>Generate My Trip</span>
              <ArrowRight className="w-4 h-4 ml-1" />
            </button>

            <button
              type="button"
              disabled={isLoading}
              onClick={e => handleFormSubmit(e, true)}
              className="py-4 px-6 rounded-2xl bg-slate-100 dark:bg-slate-800/60 hover:bg-slate-200 dark:hover:bg-slate-800 text-slate-700 dark:text-slate-300 font-semibold text-xs sm:text-sm border border-slate-200 dark:border-slate-700 transition-all flex items-center justify-center space-x-2 disabled:opacity-50"
            >
              <PlayCircle className="w-4 h-4 text-emerald-500" />
              <span>Explore Demo Sample</span>
            </button>
          </div>

        </form>
      </div>

    </div>
  );
};
