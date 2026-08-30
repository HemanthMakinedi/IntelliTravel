import React from 'react';
import { X, Compass, ShieldCheck, Sparkles, Layers } from 'lucide-react';

interface AboutModalProps {
  onClose: () => void;
}

const AGENTS = [
  {
    num: '01',
    name: 'Travel Requirement Analyst',
    role: 'Requirement Extraction & Constraint Normalization',
    desc: 'Analyzes target destination, budget, group dynamics, travel styles, and flags conflicting constraints.',
  },
  {
    num: '02',
    name: 'Destination Research Agent',
    role: 'Landmark, Culture & Seasonal Intelligence',
    desc: 'Uncovers top attractions, hidden gems, weather outlooks, and local cultural nuances tailored to interests.',
  },
  {
    num: '03',
    name: 'Activity & Experience Planner',
    role: 'Categorized Activity Curation',
    desc: 'Curates experiences across Adventure, Food, Culture, Nature, Nightlife, and estimates realistic durations.',
  },
  {
    num: '04',
    name: 'Budget Planner',
    role: 'Financial Allocation & Cost Auditing',
    desc: 'Calculates itemized allocations (Stay, Transit, Food, Activities, Misc) and per-day / per-person averages.',
  },
  {
    num: '05',
    name: 'Itinerary Planner',
    role: 'Day-by-Day Timeline Optimization',
    desc: 'Structures logical daily schedules featuring Morning, Afternoon, Evening, and dining recommendations.',
  },
  {
    num: '06',
    name: 'Travel Critic / Quality Reviewer',
    role: 'Feasibility & Pacing Quality Control',
    desc: 'Audits draft plans for excessive travel friction, budget consistency, repeated spots, or overpacked days.',
  },
  {
    num: '07',
    name: 'Final Travel Advisor',
    role: 'Structured Output Synthesis',
    desc: 'Harmonizes all agent outputs into a validated, typed Pydantic JSON travel recommendation payload.',
  },
];

export const AboutModal: React.FC<AboutModalProps> = ({ onClose }) => {
  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/70 backdrop-blur-md">
      <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-3xl p-6 sm:p-8 max-w-3xl w-full max-h-[90vh] overflow-y-auto shadow-2xl relative">
        
        {/* Header */}
        <div className="flex items-center justify-between mb-6 pb-4 border-b border-slate-100 dark:border-slate-800">
          <div className="flex items-center space-x-3">
            <div className="w-10 h-10 rounded-2xl bg-indigo-600 text-white flex items-center justify-center shadow-lg shadow-indigo-500/30">
              <Compass className="w-5 h-5" />
            </div>
            <div>
              <h2 className="text-xl font-extrabold text-slate-900 dark:text-white">How IntelliTravel Works</h2>
              <p className="text-xs text-slate-500 dark:text-slate-400">CrewAI Multi-Agent Architecture Overview</p>
            </div>
          </div>

          <button
            onClick={onClose}
            className="p-2 rounded-xl text-slate-400 hover:text-slate-600 dark:hover:text-slate-200 hover:bg-slate-100 dark:hover:bg-slate-800 transition-colors"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Overview Banner */}
        <div className="p-4 rounded-2xl bg-indigo-50 dark:bg-indigo-950/40 border border-indigo-200 dark:border-indigo-800/60 mb-6">
          <div className="flex items-start space-x-3">
            <Sparkles className="w-5 h-5 text-indigo-600 dark:text-indigo-400 flex-shrink-0 mt-0.5" />
            <p className="text-xs sm:text-sm text-indigo-950 dark:text-indigo-200 leading-relaxed">
              Unlike generic chatbot interfaces, <strong>IntelliTravel</strong> uses a sequential crew of 7 specialized AI agents powered by <strong>CrewAI</strong> and <strong>FastAPI</strong>. Each agent performs a dedicated domain task before passing structured intelligence downstream.
            </p>
          </div>
        </div>

        {/* 7 Agents List */}
        <div className="space-y-3">
          <h3 className="text-xs font-bold uppercase tracking-wider text-slate-500 dark:text-slate-400 flex items-center gap-1.5 mb-2">
            <Layers className="w-4 h-4 text-indigo-500" />
            <span>Specialized Agents Pipeline</span>
          </h3>

          {AGENTS.map((agent) => (
            <div
              key={agent.num}
              className="p-4 rounded-2xl bg-slate-50 dark:bg-slate-800/40 border border-slate-200 dark:border-slate-700/60 flex items-start space-x-3"
            >
              <span className="text-xs font-extrabold px-2.5 py-1 rounded-lg bg-indigo-100 dark:bg-indigo-950 text-indigo-700 dark:text-indigo-300 border border-indigo-200 dark:border-indigo-800 flex-shrink-0">
                {agent.num}
              </span>
              <div>
                <h4 className="text-sm font-bold text-slate-900 dark:text-white flex items-center gap-2">
                  <span>{agent.name}</span>
                  <span className="text-[10px] font-semibold px-2 py-0.5 rounded-full bg-slate-200 dark:bg-slate-700 text-slate-600 dark:text-slate-300">
                    {agent.role}
                  </span>
                </h4>
                <p className="text-xs text-slate-600 dark:text-slate-400 mt-1">
                  {agent.desc}
                </p>
              </div>
            </div>
          ))}
        </div>

        <div className="mt-6 pt-4 border-t border-slate-100 dark:border-slate-800 flex items-center justify-between text-xs text-slate-500 dark:text-slate-400">
          <span className="flex items-center gap-1">
            <ShieldCheck className="w-4 h-4 text-emerald-500" />
            Strict Pydantic Schema Validation Guaranteed
          </span>
          <button
            onClick={onClose}
            className="px-4 py-2 rounded-xl bg-slate-900 dark:bg-slate-100 text-white dark:text-slate-900 font-semibold text-xs hover:opacity-90 transition-opacity"
          >
            Got It
          </button>
        </div>

      </div>
    </div>
  );
};
