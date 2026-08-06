import { useState } from 'react';
import { Outlet } from 'react-router-dom';
import Sidebar from '../components/Sidebar';
import Navbar from '../components/Navbar';

export default function DashboardLayout() {
  const [isCollapsed, setIsCollapsed] = useState(false);

  return (
    <div className="app-shell min-h-screen p-4 md:p-6">
      <div className="relative mx-auto min-h-[calc(100vh-2rem)] overflow-hidden rounded-[36px] border border-white/80 bg-white/70 shadow-[0_40px_140px_rgba(15,23,42,0.1)] md:min-h-[calc(100vh-3rem)]">
        <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_top_left,rgba(78,168,255,0.12),transparent_28%),radial-gradient(circle_at_bottom_right,rgba(140,167,255,0.1),transparent_26%)]" />
        <Sidebar isCollapsed={isCollapsed} onToggle={() => setIsCollapsed(!isCollapsed)} />

        <div
          className="relative flex min-h-[calc(100vh-2rem)] flex-1 flex-col overflow-hidden transition-all duration-300 ease-in-out md:min-h-[calc(100vh-3rem)]"
          style={{ marginLeft: isCollapsed ? '84px' : '292px' }}
        >
          <Navbar />
          <main className="flex-1 overflow-y-auto px-4 py-5 md:px-6 md:py-6 lg:px-8 lg:py-8">
            <Outlet />
          </main>
        </div>
      </div>
    </div>
  );
}
