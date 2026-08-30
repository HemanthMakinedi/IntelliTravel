import React from 'react';
import { Compass, Bot, Loader2, Sparkles } from 'lucide-react';

interface AgentProgressProps {
  isSampleRun: boolean;
}

const AGENTS_LIST = [
  { name: 'Travel Requirement Analyst', role: 'Analyzing preferences & normalizing budget constraints' },
  { name: 'Destination Research Agent', role: 'Researching attractions, weather & hidden gems' },
  { name: 'Activity & Experience Planner', role: 'Curating categorized activities & time durations' },
  { name: 'Budget Planner', role: 'Structuring itemized financial breakdown & daily metrics' },
  { name: 'Itinerary Planner', role: 'Designing morning, afternoon & evening timeline' },
  { name: 'Travel Critic', role: 'Auditing travel pacing & budget feasibility' },
  { name: 'Final Travel Advisor', role: 'Synthesizing structured travel recommendation' },
];

export const AgentProgress: React.FC<AgentProgressProps> = ({ isSampleRun }) => {
  return (
    <div className="bg-white dark:bg-slate-900 border border-slate-200/80 dark:border-slate-800 rounded-3xl p-8 sm:p-12 text-center max-w-2xl mx-auto shadow-2xl space-y-8">
      
      {/* Animated Hero Graphic */}
      <div className="relative w-20 h-20 mx-auto flex items-center justify-center">
        <div className="absolute inset-0 rounded-3xl bg-indigo-500/20 dark:bg-indigo-500/30 animate-ping" style={{ animationDuration: '3s' }} />
        <div className="relative w-16 h-16 rounded-2xl bg-slate-900 dark:bg-slate-100 text-white dark:text-slate-900 flex items-center justify-center shadow-xl">
          <Compass className="w-8 h-8 animate-spin" style={{ animationDuration: '6s' }} />
        </div>
      </div>

      <div>
        <h3 className="text-2xl font-extrabold text-slate-900 dark:text-white tracking-tight">
          {isSampleRun ? 'Fetching Demo Trip Recommendation...' : 'Your AI Travel Team is Planning Your Trip'}
        </h3>
        <p className="mt-2 text-xs sm:text-sm text-slate-600 dark:text-slate-400 max-w-md mx-auto leading-relaxed">
          {isSampleRun
            ? 'Loading pre-configured static demo recommendation.'
            : '7 specialized CrewAI agents are collaborating sequentially to research, budget, and design your optimal itinerary.'}
        </p>
      </div>

      {/* Agents Stepper Workflow */}
      <div className="pt-4 border-t border-slate-100 dark:border-slate-800/80 text-left space-y-2.5">
        <div className="flex items-center justify-between text-xs font-bold uppercase tracking-wider text-slate-500 dark:text-slate-400 mb-3 px-1">
          <span className="flex items-center gap-1.5">
            <Bot className="w-4 h-4 text-indigo-500" />
            <span>Active CrewAI Execution Pipeline</span>
          </span>
          <span className="text-[10px] px-2 py-0.5 rounded-full bg-indigo-50 dark:bg-indigo-950 text-indigo-600 dark:text-indigo-300">
            Sequential Process
          </span>
        </div>

        {AGENTS_LIST.map((agent, index) => (
          <div
            key={index}
            className="flex items-center justify-between p-3.5 rounded-2xl bg-slate-50/70 dark:bg-slate-800/40 border border-slate-200/60 dark:border-slate-700/50"
          >
            <div className="flex items-center space-x-3">
              <div className="w-6 h-6 rounded-lg bg-indigo-100 dark:bg-indigo-950 text-indigo-600 dark:text-indigo-400 flex items-center justify-center font-bold text-xs">
                {index + 1}
              </div>
              <div>
                <h4 className="text-xs font-bold text-slate-900 dark:text-white">{agent.name}</h4>
                <p className="text-[11px] text-slate-500 dark:text-slate-400">{agent.role}</p>
              </div>
            </div>
            <Loader2 className="w-4 h-4 text-indigo-500 animate-spin flex-shrink-0" />
          </div>
        ))}
      </div>

      <div className="pt-2 text-xs text-slate-500 dark:text-slate-500 italic flex items-center justify-center gap-1.5">
        <Sparkles className="w-3.5 h-3.5 text-amber-400" />
        <span>Execution in progress. Please wait for LLM synthesis...</span>
      </div>

    </div>
  );
};
