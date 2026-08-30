import React, { useEffect, useState } from 'react';
import { Sun, Moon, Compass, Sparkles, Bookmark, Info, Menu, X } from 'lucide-react';
import { useTheme } from '../context/ThemeContext';

interface HeaderProps {
  activeTab: 'plan' | 'trips' | 'explore';
  setActiveTab: (tab: 'plan' | 'trips' | 'explore') => void;
  savedCount: number;
  onOpenAbout: () => void;
}

export const Header: React.FC<HeaderProps> = ({
  activeTab,
  setActiveTab,
  savedCount,
  onOpenAbout,
}) => {
  const { theme, toggleTheme } = useTheme();
  const [apiStatus, setApiStatus] = useState<'healthy' | 'checking' | 'error'>('checking');
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    fetch('http://localhost:8001/api/health')
      .then((res) => res.json())
      .then((data) => {
        if (data.status === 'healthy') setApiStatus('healthy');
        else setApiStatus('error');
      })
      .catch(() => setApiStatus('error'));
  }, []);

  return (
    <header className="sticky top-0 z-40 backdrop-blur-xl bg-white/80 dark:bg-slate-950/80 border-b border-slate-200/80 dark:border-slate-800/80 transition-colors">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between">
        
        {/* Brand Logo */}
        <div
          className="flex items-center space-x-3 cursor-pointer group"
          onClick={() => {
            setActiveTab('plan');
            setMobileMenuOpen(false);
          }}
        >
          <div className="w-9 h-9 rounded-xl bg-gradient-to-tr from-indigo-600 via-purple-600 to-pink-500 flex items-center justify-center text-white shadow-md shadow-indigo-500/20 group-hover:scale-105 transition-transform">
            <Compass className="w-5 h-5" />
          </div>
          <div className="flex items-center space-x-2">
            <span className="font-extrabold text-xl tracking-tight text-slate-900 dark:text-white">
              IntelliTravel
            </span>
            <span className="hidden sm:inline-block text-[10px] font-bold px-2 py-0.5 rounded-full bg-indigo-50 dark:bg-indigo-950/80 text-indigo-600 dark:text-indigo-300 border border-indigo-200/60 dark:border-indigo-800/60">
              Agentic AI
            </span>
          </div>
        </div>

        {/* Desktop Navigation */}
        <nav className="hidden md:flex items-center space-x-1">
          <button
            onClick={() => setActiveTab('plan')}
            className={`px-3.5 py-1.5 rounded-xl text-xs font-semibold transition-all flex items-center space-x-1.5 ${
              activeTab === 'plan'
                ? 'bg-slate-900 dark:bg-slate-100 text-white dark:text-slate-900 shadow-sm'
                : 'text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-slate-200 hover:bg-slate-100 dark:hover:bg-slate-800'
            }`}
          >
            <Sparkles className="w-3.5 h-3.5" />
            <span>Plan Trip</span>
          </button>

          <button
            onClick={() => setActiveTab('trips')}
            className={`px-3.5 py-1.5 rounded-xl text-xs font-semibold transition-all flex items-center space-x-1.5 ${
              activeTab === 'trips'
                ? 'bg-slate-900 dark:bg-slate-100 text-white dark:text-slate-900 shadow-sm'
                : 'text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-slate-200 hover:bg-slate-100 dark:hover:bg-slate-800'
            }`}
          >
            <Bookmark className="w-3.5 h-3.5" />
            <span>Saved Trips</span>
            {savedCount > 0 && (
              <span className="ml-1 px-1.5 py-0.2 rounded-full text-[10px] bg-indigo-500 text-white">
                {savedCount}
              </span>
            )}
          </button>

          <button
            onClick={onOpenAbout}
            className="px-3.5 py-1.5 rounded-xl text-xs font-semibold text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-slate-200 hover:bg-slate-100 dark:hover:bg-slate-800 transition-all flex items-center space-x-1.5"
          >
            <Info className="w-3.5 h-3.5" />
            <span>How it Works</span>
          </button>
        </nav>

        {/* Right Tools */}
        <div className="flex items-center space-x-3">
          
          {/* API Health Status Badge */}
          <div className="hidden lg:flex items-center space-x-1.5 text-[11px] font-medium px-2.5 py-1 rounded-full bg-slate-100 dark:bg-slate-900 border border-slate-200 dark:border-slate-800 text-slate-600 dark:text-slate-300">
            <span
              className={`w-2 h-2 rounded-full ${
                apiStatus === 'healthy'
                  ? 'bg-emerald-500 animate-pulse'
                  : apiStatus === 'checking'
                  ? 'bg-amber-500'
                  : 'bg-rose-500'
              }`}
            />
            <span>{apiStatus === 'healthy' ? 'CrewAI Engine Ready' : apiStatus === 'checking' ? 'Connecting...' : 'Offline'}</span>
          </div>

          {/* Dark / Light Theme Toggle */}
          <button
            onClick={toggleTheme}
            aria-label="Toggle theme"
            className="p-2 rounded-xl bg-slate-100 dark:bg-slate-900 text-slate-600 dark:text-slate-300 hover:bg-slate-200 dark:hover:bg-slate-800 transition-colors border border-slate-200 dark:border-slate-800"
          >
            {theme === 'dark' ? <Sun className="w-4 h-4 text-amber-400" /> : <Moon className="w-4 h-4 text-indigo-600" />}
          </button>

          {/* Mobile Hamburger Toggle */}
          <button
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            className="md:hidden p-2 rounded-xl bg-slate-100 dark:bg-slate-900 text-slate-600 dark:text-slate-300 hover:bg-slate-200 dark:hover:bg-slate-800 transition-colors border border-slate-200 dark:border-slate-800"
          >
            {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>

      </div>

      {/* Mobile Drawer */}
      {mobileMenuOpen && (
        <div className="md:hidden border-t border-slate-200 dark:border-slate-800 bg-white/95 dark:bg-slate-950/95 backdrop-blur-lg px-4 py-4 space-y-2">
          <button
            onClick={() => {
              setActiveTab('plan');
              setMobileMenuOpen(false);
            }}
            className="w-full text-left px-4 py-2.5 rounded-xl text-sm font-semibold flex items-center space-x-2 text-slate-900 dark:text-white hover:bg-slate-100 dark:hover:bg-slate-900"
          >
            <Sparkles className="w-4 h-4 text-indigo-500" />
            <span>Plan Trip</span>
          </button>

          <button
            onClick={() => {
              setActiveTab('trips');
              setMobileMenuOpen(false);
            }}
            className="w-full text-left px-4 py-2.5 rounded-xl text-sm font-semibold flex items-center justify-between text-slate-900 dark:text-white hover:bg-slate-100 dark:hover:bg-slate-900"
          >
            <div className="flex items-center space-x-2">
              <Bookmark className="w-4 h-4 text-purple-500" />
              <span>Saved Trips</span>
            </div>
            {savedCount > 0 && (
              <span className="px-2 py-0.5 rounded-full text-xs bg-indigo-500 text-white font-bold">
                {savedCount}
              </span>
            )}
          </button>

          <button
            onClick={() => {
              onOpenAbout();
              setMobileMenuOpen(false);
            }}
            className="w-full text-left px-4 py-2.5 rounded-xl text-sm font-semibold flex items-center space-x-2 text-slate-900 dark:text-white hover:bg-slate-100 dark:hover:bg-slate-900"
          >
            <Info className="w-4 h-4 text-emerald-500" />
            <span>How it Works (7 Agents)</span>
          </button>
        </div>
      )}
    </header>
  );
};
