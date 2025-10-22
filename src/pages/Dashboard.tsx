import { Flame, Zap, TrendingUp, Target, Award } from 'lucide-react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Progress } from '@/components/ui/progress';
import { Button } from '@/components/ui/button';
import { Link } from 'react-router-dom';
import heroBanner from '@/assets/hero-banner.jpg';

const stats = [
  { label: 'Current Streak', value: '7', unit: 'days', icon: Flame, color: 'text-orange-500' },
  { label: 'Total XP', value: '2,450', unit: 'points', icon: Zap, color: 'text-primary' },
  { label: 'Problems Solved', value: '127', unit: 'total', icon: Target, color: 'text-success' },
  { label: 'Achievements', value: '12', unit: 'unlocked', icon: Award, color: 'text-info' },
];

const recentActivity = [
  { id: 1, title: 'Completed: Two Sum', category: 'Arrays', xp: 15, difficulty: 'Easy' },
  { id: 2, title: 'Roadmap Progress: React Advanced', progress: 65, xp: 50 },
  { id: 3, title: 'Completed: Binary Search', category: 'Algorithms', xp: 25, difficulty: 'Medium' },
];

const activeRoadmaps = [
  { id: 1, title: 'React Developer', progress: 65, color: 'from-info to-blue-400' },
  { id: 2, title: 'DSA Mastery', progress: 45, color: 'from-success to-emerald-400' },
  { id: 3, title: 'System Design', progress: 30, color: 'from-primary to-amber-400' },
];

export default function Dashboard() {
  return (
    <div className="min-h-screen">
      {/* Hero Section */}
      <div className="relative h-64 overflow-hidden">
        <img
          src={heroBanner}
          alt="Dashboard Hero"
          className="w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-secondary/90 to-secondary/50 flex items-center">
          <div className="container mx-auto px-6">
            <h1 className="text-4xl font-bold text-white mb-2">Welcome back! 👋</h1>
            <p className="text-lg text-white/90">Keep up your amazing progress</p>
          </div>
        </div>
      </div>

      <div className="container mx-auto px-6 py-8">
        {/* Stats Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 mb-8">
          {stats.map((stat) => (
            <Card key={stat.label} className="glass-card hover-lift">
              <CardContent className="p-6">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-sm text-muted-foreground">{stat.label}</p>
                    <div className="flex items-baseline gap-2 mt-2">
                      <span className="text-3xl font-bold">{stat.value}</span>
                      <span className="text-sm text-muted-foreground">{stat.unit}</span>
                    </div>
                  </div>
                  <div className={`p-3 rounded-full bg-muted ${stat.color}`}>
                    <stat.icon className="h-6 w-6" />
                  </div>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>

        {/* Quick Actions */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-4 mb-8">
          <Link to="/practice">
            <Button className="w-full h-20 text-lg gradient-primary hover-lift">
              Start Practicing →
            </Button>
          </Link>
          <Link to="/roadmaps">
            <Button className="w-full h-20 text-lg gradient-success hover-lift">
              Browse Roadmaps →
            </Button>
          </Link>
          <Button className="w-full h-20 text-lg bg-info hover:bg-info/90 text-info-foreground hover-lift">
            Daily Challenge →
          </Button>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          {/* Active Roadmaps */}
          <Card className="glass-card">
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <TrendingUp className="h-5 w-5 text-primary" />
                Active Roadmaps
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              {activeRoadmaps.map((roadmap) => (
                <div key={roadmap.id} className="space-y-2">
                  <div className="flex justify-between text-sm">
                    <span className="font-medium">{roadmap.title}</span>
                    <span className="text-muted-foreground">{roadmap.progress}%</span>
                  </div>
                  <Progress value={roadmap.progress} className="h-2" />
                </div>
              ))}
              <Link to="/roadmaps">
                <Button variant="outline" className="w-full mt-4">
                  View All Roadmaps
                </Button>
              </Link>
            </CardContent>
          </Card>

          {/* Recent Activity */}
          <Card className="glass-card">
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Zap className="h-5 w-5 text-primary" />
                Recent Activity
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-3">
              {recentActivity.map((activity) => (
                <div
                  key={activity.id}
                  className="p-3 rounded-lg bg-muted/50 hover:bg-muted transition-colors"
                >
                  <div className="flex justify-between items-start mb-2">
                    <h4 className="font-medium">{activity.title}</h4>
                    <span className="text-primary text-sm font-semibold">+{activity.xp} XP</span>
                  </div>
                  {activity.category && (
                    <div className="flex gap-2 text-xs">
                      <span className="px-2 py-1 rounded bg-secondary text-secondary-foreground">
                        {activity.category}
                      </span>
                      {activity.difficulty && (
                        <span
                          className={`px-2 py-1 rounded ${
                            activity.difficulty === 'Easy'
                              ? 'bg-success/20 text-success'
                              : 'bg-info/20 text-info'
                          }`}
                        >
                          {activity.difficulty}
                        </span>
                      )}
                    </div>
                  )}
                  {activity.progress && (
                    <Progress value={activity.progress} className="h-1.5 mt-2" />
                  )}
                </div>
              ))}
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
}
