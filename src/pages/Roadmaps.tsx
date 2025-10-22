import { useState } from 'react';
import { Map, Filter, Search } from 'lucide-react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Progress } from '@/components/ui/progress';
import { Badge } from '@/components/ui/badge';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select';
import roadmapIllustration from '@/assets/roadmap-illustration.jpg';

const roadmaps = [
  {
    id: 1,
    title: 'React Developer',
    description: 'Master React from basics to advanced concepts',
    progress: 65,
    difficulty: 'Intermediate',
    category: 'Frontend',
    modules: 12,
    xp: 850,
  },
  {
    id: 2,
    title: 'DSA Mastery',
    description: 'Data Structures & Algorithms comprehensive guide',
    progress: 45,
    difficulty: 'Advanced',
    category: 'Algorithms',
    modules: 20,
    xp: 1200,
  },
  {
    id: 3,
    title: 'System Design',
    description: 'Learn to design scalable systems',
    progress: 30,
    difficulty: 'Advanced',
    category: 'Architecture',
    modules: 15,
    xp: 1500,
  },
  {
    id: 4,
    title: 'Python Fundamentals',
    description: 'Start your programming journey with Python',
    progress: 0,
    difficulty: 'Beginner',
    category: 'Backend',
    modules: 10,
    xp: 600,
  },
  {
    id: 5,
    title: 'TypeScript Deep Dive',
    description: 'Advanced TypeScript patterns and best practices',
    progress: 0,
    difficulty: 'Intermediate',
    category: 'Frontend',
    modules: 8,
    xp: 500,
  },
  {
    id: 6,
    title: 'Node.js Backend',
    description: 'Build scalable backend applications',
    progress: 20,
    difficulty: 'Intermediate',
    category: 'Backend',
    modules: 14,
    xp: 900,
  },
];

export default function Roadmaps() {
  const [searchQuery, setSearchQuery] = useState('');
  const [difficultyFilter, setDifficultyFilter] = useState('all');
  const [categoryFilter, setCategoryFilter] = useState('all');

  const filteredRoadmaps = roadmaps.filter((roadmap) => {
    const matchesSearch = roadmap.title.toLowerCase().includes(searchQuery.toLowerCase());
    const matchesDifficulty = difficultyFilter === 'all' || roadmap.difficulty === difficultyFilter;
    const matchesCategory = categoryFilter === 'all' || roadmap.category === categoryFilter;
    return matchesSearch && matchesDifficulty && matchesCategory;
  });

  const getDifficultyColor = (difficulty: string) => {
    switch (difficulty) {
      case 'Beginner':
        return 'bg-success/20 text-success border-success/30';
      case 'Intermediate':
        return 'bg-info/20 text-info border-info/30';
      case 'Advanced':
        return 'bg-destructive/20 text-destructive border-destructive/30';
      default:
        return 'bg-muted text-muted-foreground';
    }
  };

  return (
    <div className="min-h-screen">
      {/* Header */}
      <div className="bg-gradient-to-r from-primary/20 to-amber-400/20 border-b">
        <div className="container mx-auto px-6 py-12">
          <div className="flex items-center gap-3 mb-4">
            <Map className="h-8 w-8 text-primary" />
            <h1 className="text-4xl font-bold">Learning Roadmaps</h1>
          </div>
          <p className="text-lg text-muted-foreground max-w-2xl">
            Follow structured learning paths designed by experts. Track your progress and master new skills step by step.
          </p>
        </div>
      </div>

      <div className="container mx-auto px-6 py-8">
        {/* Filters */}
        <div className="flex flex-col md:flex-row gap-4 mb-8">
          <div className="flex-1 relative">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
            <Input
              placeholder="Search roadmaps..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="pl-10"
            />
          </div>
          <Select value={difficultyFilter} onValueChange={setDifficultyFilter}>
            <SelectTrigger className="w-full md:w-[180px]">
              <Filter className="h-4 w-4 mr-2" />
              <SelectValue placeholder="Difficulty" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="all">All Levels</SelectItem>
              <SelectItem value="Beginner">Beginner</SelectItem>
              <SelectItem value="Intermediate">Intermediate</SelectItem>
              <SelectItem value="Advanced">Advanced</SelectItem>
            </SelectContent>
          </Select>
          <Select value={categoryFilter} onValueChange={setCategoryFilter}>
            <SelectTrigger className="w-full md:w-[180px]">
              <Filter className="h-4 w-4 mr-2" />
              <SelectValue placeholder="Category" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="all">All Categories</SelectItem>
              <SelectItem value="Frontend">Frontend</SelectItem>
              <SelectItem value="Backend">Backend</SelectItem>
              <SelectItem value="Algorithms">Algorithms</SelectItem>
              <SelectItem value="Architecture">Architecture</SelectItem>
            </SelectContent>
          </Select>
        </div>

        {/* Roadmaps Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredRoadmaps.map((roadmap) => (
            <Card key={roadmap.id} className="glass-card hover-lift group">
              <CardHeader>
                <div className="aspect-video rounded-lg overflow-hidden mb-4">
                  <img
                    src={roadmapIllustration}
                    alt={roadmap.title}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                  />
                </div>
                <div className="flex items-start justify-between mb-2">
                  <CardTitle className="text-xl">{roadmap.title}</CardTitle>
                  <Badge className={getDifficultyColor(roadmap.difficulty)} variant="outline">
                    {roadmap.difficulty}
                  </Badge>
                </div>
                <p className="text-sm text-muted-foreground">{roadmap.description}</p>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  <div className="flex gap-4 text-sm text-muted-foreground">
                    <span>{roadmap.modules} modules</span>
                    <span>•</span>
                    <span>{roadmap.xp} XP</span>
                    <span>•</span>
                    <span>{roadmap.category}</span>
                  </div>

                  {roadmap.progress > 0 && (
                    <div className="space-y-2">
                      <div className="flex justify-between text-sm">
                        <span className="text-muted-foreground">Progress</span>
                        <span className="font-medium">{roadmap.progress}%</span>
                      </div>
                      <Progress value={roadmap.progress} className="h-2" />
                    </div>
                  )}

                  <Button className="w-full gradient-primary">
                    {roadmap.progress > 0 ? 'Continue Learning' : 'Start Roadmap'}
                  </Button>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </div>
  );
}
