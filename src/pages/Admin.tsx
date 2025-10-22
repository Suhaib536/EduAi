import { Shield, Users, TrendingUp, Activity, Database } from 'lucide-react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';

const platformStats = [
  { label: 'Total Users', value: '12,450', change: '+12%', icon: Users },
  { label: 'Active Today', value: '3,240', change: '+8%', icon: Activity },
  { label: 'Total Problems', value: '850', change: '+15', icon: Database },
  { label: 'XP Earned', value: '2.4M', change: '+24%', icon: TrendingUp },
];

const recentUsers = [
  { id: 1, name: 'Alice Johnson', email: 'alice@example.com', xp: 1250, status: 'active' },
  { id: 2, name: 'Bob Smith', email: 'bob@example.com', xp: 890, status: 'active' },
  { id: 3, name: 'Carol White', email: 'carol@example.com', xp: 2100, status: 'premium' },
  { id: 4, name: 'David Brown', email: 'david@example.com', xp: 450, status: 'active' },
  { id: 5, name: 'Eva Green', email: 'eva@example.com', xp: 1780, status: 'premium' },
];

export default function Admin() {
  return (
    <div className="min-h-screen">
      {/* Header */}
      <div className="bg-gradient-to-r from-destructive/20 to-orange-400/20 border-b">
        <div className="container mx-auto px-6 py-12">
          <div className="flex items-center gap-3 mb-4">
            <Shield className="h-8 w-8 text-destructive" />
            <h1 className="text-4xl font-bold">Admin Dashboard</h1>
          </div>
          <p className="text-lg text-muted-foreground">
            Manage users, track platform usage, and monitor system health
          </p>
        </div>
      </div>

      <div className="container mx-auto px-6 py-8">
        {/* Stats Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 mb-8">
          {platformStats.map((stat) => (
            <Card key={stat.label} className="glass-card">
              <CardContent className="p-6">
                <div className="flex items-center justify-between mb-2">
                  <stat.icon className="h-5 w-5 text-primary" />
                  <Badge className="bg-success/20 text-success">{stat.change}</Badge>
                </div>
                <div className="text-3xl font-bold mb-1">{stat.value}</div>
                <div className="text-sm text-muted-foreground">{stat.label}</div>
              </CardContent>
            </Card>
          ))}
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Recent Users */}
          <Card className="lg:col-span-2 glass-card">
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Users className="h-5 w-5 text-primary" />
                Recent Users
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-3">
                {recentUsers.map((user) => (
                  <div
                    key={user.id}
                    className="flex items-center justify-between p-4 rounded-lg bg-muted/50 hover:bg-muted transition-colors"
                  >
                    <div className="flex-1">
                      <div className="flex items-center gap-2 mb-1">
                        <h4 className="font-semibold">{user.name}</h4>
                        <Badge
                          variant={user.status === 'premium' ? 'default' : 'secondary'}
                          className={
                            user.status === 'premium' ? 'bg-primary text-primary-foreground' : ''
                          }
                        >
                          {user.status}
                        </Badge>
                      </div>
                      <p className="text-sm text-muted-foreground">{user.email}</p>
                    </div>
                    <div className="text-right mr-4">
                      <div className="text-lg font-bold text-primary">{user.xp}</div>
                      <div className="text-xs text-muted-foreground">XP</div>
                    </div>
                    <Button variant="outline" size="sm">
                      Manage
                    </Button>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>

          {/* Quick Actions */}
          <Card className="glass-card">
            <CardHeader>
              <CardTitle>Quick Actions</CardTitle>
            </CardHeader>
            <CardContent className="space-y-3">
              <Button className="w-full justify-start gradient-primary">
                <Users className="h-4 w-4 mr-2" />
                Manage Users
              </Button>
              <Button className="w-full justify-start" variant="outline">
                <Database className="h-4 w-4 mr-2" />
                View Problems
              </Button>
              <Button className="w-full justify-start" variant="outline">
                <Activity className="h-4 w-4 mr-2" />
                System Logs
              </Button>
              <Button className="w-full justify-start" variant="outline">
                <TrendingUp className="h-4 w-4 mr-2" />
                Analytics
              </Button>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
}
