import { useState } from 'react';
import { Bell } from 'lucide-react';
import { Button } from '@/components/ui/button';
import {
  Popover,
  PopoverContent,
  PopoverTrigger,
} from '@/components/ui/popover';
import { Badge } from '@/components/ui/badge';

const notifications = [
  { id: 1, text: '🔥 7 day streak! Keep it up!', time: '2h ago' },
  { id: 2, text: '🎉 You earned 50 XP from completing a roadmap section', time: '5h ago' },
  { id: 3, text: '⭐ New milestone unlocked: 100 problems solved', time: '1d ago' },
];

export const NotificationBell = () => {
  const [unread] = useState(3);

  return (
    <Popover>
      <PopoverTrigger asChild>
        <Button variant="ghost" size="icon" className="relative">
          <Bell className="h-5 w-5" />
          {unread > 0 && (
            <Badge className="absolute -top-1 -right-1 h-5 w-5 flex items-center justify-center p-0 bg-primary text-primary-foreground">
              {unread}
            </Badge>
          )}
        </Button>
      </PopoverTrigger>
      <PopoverContent className="w-80" align="end">
        <div className="space-y-4">
          <h3 className="font-semibold">Notifications</h3>
          <div className="space-y-2">
            {notifications.map((notification) => (
              <div
                key={notification.id}
                className="p-3 rounded-lg glass-card hover-lift cursor-pointer"
              >
                <p className="text-sm">{notification.text}</p>
                <p className="text-xs text-muted-foreground mt-1">{notification.time}</p>
              </div>
            ))}
          </div>
        </div>
      </PopoverContent>
    </Popover>
  );
};
