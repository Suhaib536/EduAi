import { User, Award, TrendingUp, RefreshCw, Settings } from 'lucide-react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Avatar, AvatarFallback } from '@/components/ui/avatar';
import { Badge } from '@/components/ui/badge';
import { Progress } from '@/components/ui/progress';

const achievements = [
  { id: 1, name: 'First Steps', description: 'Complete your first problem', earned: true },
  { id: 2, name: 'Week Warrior', description: '7 day streak', earned: true },
  { id: 3, name: 'Century', description: 'Solve 100 problems', earned: true },
  { id: 4, name: 'Roadmap Explorer', description: 'Complete a roadmap', earned: false },
  { id: 5, name: 'Speed Demon', description: 'Solve 10 problems in a day', earned: false },
  { id: 6, name: 'Master', description: 'Reach 10,000 XP', earned: false },
];

const syncSources = [
  { name: 'LeetCode', username: 'john_doe', synced: true, problems: 127 },
  { name: 'GitHub', username: 'johndoe', synced: true, repos: 23 },
  { name: 'HackerRank', username: '', synced: false, problems: 0 },
];

export default function Profile() {
  return (
    <div className="min-h-screen">
      {/* Header */}
      <div className="bg-gradient-to-r from-primary/20 to-amber-400/20 border-b">
        <div className="container mx-auto px-6 py-12">
          <div className="flex items-start gap-6">
            <Avatar className="h-24 w-24 border-4 border-primary">
              <AvatarFallback className="text-3xl bg-primary text-primary-foreground">
                JD
              </AvatarFallback>
            </Avatar>
            <div className="flex-1">
              <h1 className="text-4xl font-bold mb-2">John Doe</h1>
              <p className="text-lg text-muted-foreground mb-4">john.doe@example.com</p>
              <div className="flex gap-3">
                <Button variant="outline">
                  <Settings className="h-4 w-4 mr-2" />
                  Settings
                </Button>
                <Button variant="outline">
                  <User className="h-4 w-4 mr-2" />
                  Edit Profile
                </Button>
              </div>
            </div>
          </div>
        </div>
      </div>

      <div className="container mx-auto px-6 py-8">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Left Column - Stats & Progress */}
          <div className="lg:col-span-2 space-y-8">
            {/* Level Progress */}
            <Card className="glass-card">
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <TrendingUp className="h-5 w-5 text-primary" />
                  Level Progress
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="flex items-center justify-between mb-3">
                  <span className="text-lg font-semibold">Level 12</span>
                  <span className="text-muted-foreground">2,450 / 3,000 XP</span>
                </div>
                <Progress value={82} className="h-3 mb-2" />
                <p className="text-sm text-muted-foreground">550 XP to next level</p>
              </CardContent>
            </Card>

            {/* Achievements */}
            <Card className="glass-card">
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Award className="h-5 w-5 text-primary" />
                  Achievements
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
                  {achievements.map((achievement) => (
                    <div
                      key={achievement.id}
                      className={`p-4 rounded-lg border-2 transition-all ${
                        achievement.earned
                          ? 'bg-primary/10 border-primary'
                          : 'bg-muted/50 border-muted opacity-50'
                      }`}
                    >
                      <Award
                        className={`h-8 w-8 mb-2 ${
                          achievement.earned ? 'text-primary' : 'text-muted-foreground'
                        }`}
                      />
                      <h4 className="font-semibold text-sm mb-1">{achievement.name}</h4>
                      <p className="text-xs text-muted-foreground">{achievement.description}</p>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>

            {/* Sync Sources */}
            <Card className="glass-card">
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <RefreshCw className="h-5 w-5 text-primary" />
                  Sync Profile
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                {syncSources.map((source) => (
                  <div
                    key={source.name}
                    className="flex items-center justify-between p-4 rounded-lg bg-muted/50"
                  >
                    <div className="flex-1">
                      <div className="flex items-center gap-2 mb-1">
                        <h4 className="font-semibold">{source.name}</h4>
                        {source.synced && (
                          <Badge className="bg-success text-success-foreground">
                            Connected
                          </Badge>
                        )}
                      </div>
                      {source.synced ? (
                        <p className="text-sm text-muted-foreground">
                          @{source.username} •{' '}
                          {source.problems
                            ? `${source.problems} problems`
                            : `${source.repos} repos`}
                        </p>
                      ) : (
                        <p className="text-sm text-muted-foreground">Not connected</p>
                      )}
                    </div>
                    <Button
                      variant={source.synced ? 'outline' : 'default'}
                      className={!source.synced ? 'gradient-primary' : ''}
                    >
                      {source.synced ? 'Disconnect' : 'Connect'}
                    </Button>
                  </div>
                ))}
              </CardContent>
            </Card>
          </div>

          {/* Right Column - Quick Stats */}
          <div className="space-y-4">
            <Card className="glass-card">
              <CardHeader>
                <CardTitle>Quick Stats</CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <div>
                  <div className="text-3xl font-bold text-primary mb-1">127</div>
                  <div className="text-sm text-muted-foreground">Problems Solved</div>
                </div>
                <div>
                  <div className="text-3xl font-bold text-success mb-1">7</div>
                  <div className="text-sm text-muted-foreground">Day Streak</div>
                </div>
                <div>
                  <div className="text-3xl font-bold text-info mb-1">3</div>
                  <div className="text-sm text-muted-foreground">Roadmaps Active</div>
                </div>
                <div>
                  <div className="text-3xl font-bold text-primary mb-1">12</div>
                  <div className="text-sm text-muted-foreground">Achievements</div>
                </div>
              </CardContent>
            </Card>

            <Card className="glass-card">
              <CardHeader>
                <CardTitle>Activity This Week</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-2">
                  <div className="flex justify-between text-sm">
                    <span className="text-muted-foreground">Problems</span>
                    <span className="font-semibold">15</span>
                  </div>
                  <div className="flex justify-between text-sm">
                    <span className="text-muted-foreground">XP Earned</span>
                    <span className="font-semibold">375</span>
                  </div>
                  <div className="flex justify-between text-sm">
                    <span className="text-muted-foreground">Time Spent</span>
                    <span className="font-semibold">8.5h</span>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
      </div>
    </div>
  );
}
