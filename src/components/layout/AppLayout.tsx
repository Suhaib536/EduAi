import { useState } from 'react';
import { Outlet } from 'react-router-dom';
import { Sidebar } from './Sidebar';
import { BottomNav } from './BottomNav';
import { AiTutorDrawer } from '../ai/AiTutorDrawer';
import { NotificationBell } from '../notifications/NotificationBell';

export const AppLayout = () => {
  const [isTutorOpen, setIsTutorOpen] = useState(false);

  return (
    <div className="min-h-screen flex w-full bg-background">
      {/* Desktop Sidebar */}
      <div className="hidden lg:block">
        <Sidebar onOpenTutor={() => setIsTutorOpen(true)} />
      </div>

      {/* Main Content */}
      <div className="flex-1 flex flex-col min-h-screen">
        {/* Top Bar */}
        <header className="h-16 border-b bg-card/50 backdrop-blur-sm sticky top-0 z-40 flex items-center justify-between px-4 lg:px-6">
          <h1 className="text-xl font-bold gradient-primary bg-clip-text text-transparent">
            EduAi
          </h1>
          <NotificationBell />
        </header>

        {/* Page Content */}
        <main className="flex-1 overflow-auto pb-20 lg:pb-0">
          <Outlet />
        </main>

        {/* Mobile Bottom Navigation */}
        <div className="lg:hidden">
          <BottomNav onOpenTutor={() => setIsTutorOpen(true)} />
        </div>
      </div>

      {/* AI Tutor Drawer */}
      <AiTutorDrawer open={isTutorOpen} onOpenChange={setIsTutorOpen} />
    </div>
  );
};
