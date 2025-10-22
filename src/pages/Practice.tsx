import { useState } from 'react';
import { Code, CheckCircle2, Circle, Filter, Search } from 'lucide-react';
import { Card, CardContent } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Badge } from '@/components/ui/badge';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select';

const problems = [
  {
    id: 1,
    title: 'Two Sum',
    difficulty: 'Easy',
    category: 'Arrays',
    solved: true,
    xp: 15,
    description: 'Find two numbers that add up to a target',
  },
  {
    id: 2,
    title: 'Binary Search',
    difficulty: 'Medium',
    category: 'Algorithms',
    solved: true,
    xp: 25,
    description: 'Implement binary search algorithm',
  },
  {
    id: 3,
    title: 'Merge Sort',
    difficulty: 'Medium',
    category: 'Algorithms',
    solved: false,
    xp: 30,
    description: 'Implement merge sort algorithm',
  },
  {
    id: 4,
    title: 'Valid Parentheses',
    difficulty: 'Easy',
    category: 'Stack',
    solved: true,
    xp: 15,
    description: 'Check if parentheses are valid',
  },
  {
    id: 5,
    title: 'LRU Cache',
    difficulty: 'Hard',
    category: 'Design',
    solved: false,
    xp: 50,
    description: 'Implement Least Recently Used cache',
  },
  {
    id: 6,
    title: 'Reverse Linked List',
    difficulty: 'Easy',
    category: 'Linked List',
    solved: false,
    xp: 20,
    description: 'Reverse a singly linked list',
  },
  {
    id: 7,
    title: 'Maximum Subarray',
    difficulty: 'Medium',
    category: 'Dynamic Programming',
    solved: false,
    xp: 35,
    description: 'Find the contiguous subarray with maximum sum',
  },
  {
    id: 8,
    title: 'Climbing Stairs',
    difficulty: 'Easy',
    category: 'Dynamic Programming',
    solved: true,
    xp: 15,
    description: 'Count ways to climb n stairs',
  },
];

export default function Practice() {
  const [searchQuery, setSearchQuery] = useState('');
  const [difficultyFilter, setDifficultyFilter] = useState('all');
  const [statusFilter, setStatusFilter] = useState('all');

  const filteredProblems = problems.filter((problem) => {
    const matchesSearch = problem.title.toLowerCase().includes(searchQuery.toLowerCase());
    const matchesDifficulty = difficultyFilter === 'all' || problem.difficulty === difficultyFilter;
    const matchesStatus =
      statusFilter === 'all' ||
      (statusFilter === 'solved' && problem.solved) ||
      (statusFilter === 'unsolved' && !problem.solved);
    return matchesSearch && matchesDifficulty && matchesStatus;
  });

  const getDifficultyColor = (difficulty: string) => {
    switch (difficulty) {
      case 'Easy':
        return 'bg-success/20 text-success border-success/30';
      case 'Medium':
        return 'bg-info/20 text-info border-info/30';
      case 'Hard':
        return 'bg-destructive/20 text-destructive border-destructive/30';
      default:
        return 'bg-muted text-muted-foreground';
    }
  };

  const solvedCount = problems.filter((p) => p.solved).length;
  const totalProblems = problems.length;
  const solvedPercentage = Math.round((solvedCount / totalProblems) * 100);

  return (
    <div className="min-h-screen">
      {/* Header */}
      <div className="bg-gradient-to-r from-info/20 to-blue-400/20 border-b">
        <div className="container mx-auto px-6 py-12">
          <div className="flex items-center gap-3 mb-4">
            <Code className="h-8 w-8 text-info" />
            <h1 className="text-4xl font-bold">Practice Problems</h1>
          </div>
          <div className="flex items-center gap-6">
            <p className="text-lg text-muted-foreground">
              Solve coding challenges and improve your skills
            </p>
            <div className="flex items-center gap-2 text-lg">
              <CheckCircle2 className="h-5 w-5 text-success" />
              <span className="font-semibold">
                {solvedCount}/{totalProblems}
              </span>
              <span className="text-muted-foreground">({solvedPercentage}% solved)</span>
            </div>
          </div>
        </div>
      </div>

      <div className="container mx-auto px-6 py-8">
        {/* Filters */}
        <div className="flex flex-col md:flex-row gap-4 mb-8">
          <div className="flex-1 relative">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
            <Input
              placeholder="Search problems..."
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
              <SelectItem value="Easy">Easy</SelectItem>
              <SelectItem value="Medium">Medium</SelectItem>
              <SelectItem value="Hard">Hard</SelectItem>
            </SelectContent>
          </Select>
          <Select value={statusFilter} onValueChange={setStatusFilter}>
            <SelectTrigger className="w-full md:w-[180px]">
              <Filter className="h-4 w-4 mr-2" />
              <SelectValue placeholder="Status" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="all">All Problems</SelectItem>
              <SelectItem value="solved">Solved</SelectItem>
              <SelectItem value="unsolved">Unsolved</SelectItem>
            </SelectContent>
          </Select>
        </div>

        {/* Problems List */}
        <div className="space-y-3">
          {filteredProblems.map((problem) => (
            <Card key={problem.id} className="glass-card hover-lift group">
              <CardContent className="p-6">
                <div className="flex items-start justify-between">
                  <div className="flex-1">
                    <div className="flex items-center gap-3 mb-2">
                      {problem.solved ? (
                        <CheckCircle2 className="h-5 w-5 text-success flex-shrink-0" />
                      ) : (
                        <Circle className="h-5 w-5 text-muted-foreground flex-shrink-0" />
                      )}
                      <h3 className="text-lg font-semibold">{problem.title}</h3>
                      <Badge className={getDifficultyColor(problem.difficulty)} variant="outline">
                        {problem.difficulty}
                      </Badge>
                      <Badge variant="secondary">{problem.category}</Badge>
                    </div>
                    <p className="text-sm text-muted-foreground ml-8">{problem.description}</p>
                  </div>
                  <div className="flex items-center gap-4 ml-6">
                    <div className="text-right">
                      <div className="text-sm text-muted-foreground">XP</div>
                      <div className="text-lg font-bold text-primary">{problem.xp}</div>
                    </div>
                    <Button className="gradient-primary">
                      {problem.solved ? 'Review' : 'Solve'}
                    </Button>
                  </div>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </div>
  );
}
