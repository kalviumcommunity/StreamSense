import { useLocation } from 'react-router-dom';
import { Search, Bell, ChevronDown, Filter, Sparkles, MonitorPlay } from 'lucide-react';
import { useState } from 'react';

const pageTitles = {
  '/dashboard': 'Executive Dashboard',
  '/analytics': 'Library Signal Room',
  '/recommendations': 'Decision Board',
  '/dataset-upload': 'Dataset Intake',
  '/reports': 'Reporting Studio',
  '/settings': 'Control Room',
};

export default function Navbar() {
  const location = useLocation();
  const [showUserMenu, setShowUserMenu] = useState(false);

  const pathBase = '/' + location.pathname.split('/')[1];
  const pageTitle = pageTitles[pathBase] || 'StreamSense';

  return (
    <header className="sticky top-0 z-40 flex h-20 shrink-0 items-center justify-between border-b border-white/10 bg-slate-950/70 px-4 backdrop-blur-2xl md:px-6">
      <div className="flex items-center gap-4">
        <div>
          <p className="section-label hidden md:block">StreamSense</p>
            <h1 className="text-lg font-semibold tracking-tight text-slate-900 md:text-xl">{pageTitle}</h1>
        </div>
        <div className="hidden items-center gap-2 rounded-full border border-cyan-400/15 bg-cyan-400/10 px-3 py-2 lg:flex">
            <MonitorPlay className="h-4 w-4 text-[#4ea8ff]" />
          <span className="text-sm text-slate-300">Live board, synced 2 min ago</span>
        </div>
      </div>

      <div className="hidden h-12 items-center rounded-full border border-white/10 bg-slate-900/70 px-4 md:flex md:w-[360px] lg:w-[420px] focus-within:border-cyan-400/30">
          <Search className="mr-3 h-4 w-4 shrink-0 text-slate-400" />
        <input
          type="text"
          placeholder="Search titles, reports, viewers..."
            className="w-full bg-transparent text-sm text-slate-900 outline-none placeholder:text-slate-400"
        />
      </div>

      <div className="flex items-center gap-2 md:gap-3">
        <button className="pill hidden lg:inline-flex">
            <Filter className="h-4 w-4 text-slate-500" />
          Filters
        </button>
        <button className="relative flex h-11 w-11 items-center justify-center rounded-full border border-white/10 bg-slate-900/70 text-slate-300 transition-colors hover:bg-slate-800 hover:text-white">
          <Bell className="h-5 w-5" />
            <span className="absolute right-2 top-2 h-2 w-2 rounded-full bg-[#4ea8ff] ring-2 ring-white" />
        </button>

        <div className="relative">
          <button
            onClick={() => setShowUserMenu(!showUserMenu)}
            className="flex items-center gap-3 rounded-full border border-white/10 bg-slate-900/70 px-2 py-1.5 transition-colors hover:bg-slate-800"
          >
            <div className="flex h-9 w-9 items-center justify-center rounded-full border border-cyan-400/20 bg-gradient-to-br from-cyan-400 to-indigo-500 text-xs font-bold text-white">
              BN
            </div>
            <div className="hidden text-left lg:block">
                <p className="text-sm font-medium text-slate-900">Bogdan Nikitin</p>
              <p className="text-[11px] text-slate-500">@Nixio</p>
            </div>
              <ChevronDown className="hidden h-4 w-4 text-slate-400 lg:block" />
          </button>

          {showUserMenu && (
              <div className="absolute right-0 top-14 z-50 w-52 rounded-2xl border border-white/80 bg-white/95 p-2 shadow-[0_30px_80px_rgba(15,23,42,0.12)] backdrop-blur-2xl">
                <a href="/settings" className="block rounded-xl px-4 py-2 text-sm text-slate-700 transition-colors hover:bg-slate-50 hover:text-slate-950">
                Profile
              </a>
                <a href="/settings" className="block rounded-xl px-4 py-2 text-sm text-slate-700 transition-colors hover:bg-slate-50 hover:text-slate-950">
                Settings
              </a>
                <div className="my-1 border-t border-slate-200" />
                <a href="/login" className="block rounded-xl px-4 py-2 text-sm text-[#4ea8ff] transition-colors hover:bg-slate-50">
                Sign Out
              </a>
            </div>
          )}
        </div>
      </div>
    </header>
  );
}
