import { NavLink, useLocation } from 'react-router-dom';
import { Home, Map, Code, User, Shield, Bot } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { cn } from '@/lib/utils';

interface SidebarProps {
  onOpenTutor: () => void;
}

const navItems = [
  { to: '/', icon: Home, label: 'Dashboard' },
  { to: '/roadmaps', icon: Map, label: 'Roadmaps' },
  { to: '/practice', icon: Code, label: 'Practice' },
  { to: '/profile', icon: User, label: 'Profile' },
  { to: '/admin', icon: Shield, label: 'Admin' },
];

export const Sidebar = ({ onOpenTutor }: SidebarProps) => {
  const location = useLocation();

  return (
    <aside className="w-64 h-screen bg-card border-r flex flex-col">
      <div className="p-6">
        <h1 className="text-2xl font-bold gradient-primary bg-clip-text text-transparent">
          EduAi
        </h1>
        <p className="text-sm text-muted-foreground mt-1">Learn with AI</p>
      </div>

      <nav className="flex-1 px-3 space-y-1">
        {navItems.map((item) => {
          const isActive = location.pathname === item.to;
          return (
            <NavLink
              key={item.to}
              to={item.to}
              className={cn(
                'flex items-center gap-3 px-3 py-2.5 rounded-lg transition-all',
                isActive
                  ? 'bg-primary text-primary-foreground font-medium'
                  : 'hover:bg-muted text-muted-foreground hover:text-foreground'
              )}
            >
              <item.icon className="h-5 w-5" />
              <span>{item.label}</span>
            </NavLink>
          );
        })}
      </nav>

      <div className="p-3">
        <Button
          onClick={onOpenTutor}
          className="w-full gradient-primary"
          size="lg"
        >
          <Bot className="h-5 w-5 mr-2" />
          AI Tutor
        </Button>
      </div>
    </aside>
  );
};
