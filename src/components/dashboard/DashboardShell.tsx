'use client';

import { useState } from 'react';
import { Sidebar } from '@/src/components/dashboard/Sidebar';

export function DashboardShell({ children }: { children: React.ReactNode }) {
  const [isCollapsed, setIsCollapsed] = useState(false);

  return (
    <div className="min-h-screen bg-[#000000]">
      <Sidebar isCollapsed={isCollapsed} onToggle={() => setIsCollapsed(!isCollapsed)} />
      <main
        className={`transition-all duration-200 ease-in-out pt-16 ${
          isCollapsed ? 'ml-16' : 'ml-60'
        }`}
      >
        <div className="p-6">
          {children}
        </div>
      </main>
    </div>
  );
}
