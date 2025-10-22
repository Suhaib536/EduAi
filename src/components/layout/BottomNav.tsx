import { NavLink } from 'react-router-dom';
import { Home, Map, Code, User, Bot } from 'lucide-react';
import { cn } from '@/lib/utils';

interface BottomNavProps {
  onOpenTutor: () => void;
}

const navItems = [
  { to: '/', icon: Home, label: 'Home' },
  { to: '/roadmaps', icon: Map, label: 'Roadmaps' },
  { to: '/practice', icon: Code, label: 'Practice' },
  { to: '/profile', icon: User, label: 'Profile' },
];

export const BottomNav = ({ onOpenTutor }: BottomNavProps) => {
  return (
    <nav className="fixed bottom-0 left-0 right-0 h-16 bg-card/95 backdrop-blur-lg border-t z-50">
      <div className="h-full flex items-center justify-around px-2">
        {navItems.map((item) => (
          <NavLink
            key={item.to}
            to={item.to}
            className={({ isActive }) =>
              cn(
                'flex flex-col items-center gap-1 px-3 py-2 rounded-lg transition-colors flex-1',
                isActive ? 'text-primary' : 'text-muted-foreground'
              )
            }
          >
            <item.icon className="h-5 w-5" />
            <span className="text-xs">{item.label}</span>
          </NavLink>
        ))}
        <button
          onClick={onOpenTutor}
          className="flex flex-col items-center gap-1 px-3 py-2 rounded-lg text-primary flex-1"
        >
          <Bot className="h-5 w-5" />
          <span className="text-xs">AI Tutor</span>
        </button>
      </div>
    </nav>
  );
};
