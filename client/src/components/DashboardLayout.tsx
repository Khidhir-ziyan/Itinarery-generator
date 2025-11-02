import { type ReactNode, useState } from 'react';
import { Button } from '@/components/ui/button';
import { Menu, X } from 'lucide-react';
import Sidebar from './Sidebar';

interface DashboardLayoutProps {
  children: ReactNode;
}

export const DashboardLayout = ({ children }: DashboardLayoutProps) => {
  const [sidebarOpen, setSidebarOpen] = useState(true);

  const toggleSidebar = () => {
    setSidebarOpen(!sidebarOpen);
  };

  return (
    // MODIFICATION 1: Use a clearer, light background color (e.g., bg-gray-50)
    <div className="flex h-screen bg-gray-50">
      {/* Mobile sidebar toggle */}
      <div className="md:hidden fixed top-4 left-4 z-50">
        <Button variant="outline" size="icon" onClick={toggleSidebar}>
          {sidebarOpen ? <X className="h-4 w-4" /> : <Menu className="h-4 w-4" />}
        </Button>
      </div>

      <Sidebar isOpen={sidebarOpen} onToggle={toggleSidebar} />

      {/* Overlay for mobile */}
      {sidebarOpen && (
        <div
          className="fixed inset-0 z-30 bg-black/50 md:hidden"
          onClick={toggleSidebar}
        />
      )}

      {/* Main content */}
      {/* Ensure main can scroll and remove the md:ml-64 from this line, as Sidebar is relative on desktop */}
      <main className="flex-1 overflow-y-auto">
        {/* MODIFICATION 2: Increase padding for more breathing room (p-6/p-10) */}
        <div className="p-6 md:p-10">
          {children}
        </div>
      </main>
    </div>
  );
};
