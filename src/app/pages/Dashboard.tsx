import { Card } from '../components/Card';
import { Button } from '../components/Button';
import { StreakDisplay } from '../components/StreakDisplay';
import { ProgressBar } from '../components/ProgressBar';
import { CheckCircle2, Circle, Play, Sparkles } from 'lucide-react';

interface DashboardProps {
  name: string;
  onNavigate: (page: string) => void;
}

export function Dashboard({ name, onNavigate }: DashboardProps) {
  const topics = [
    { id: 'arrays', name: 'Arrays', solved: 12, total: 20, color: 'bg-blue-500' },
    { id: 'strings', name: 'Strings', solved: 8, total: 15, color: 'bg-purple-500' },
    { id: 'linked-lists', name: 'Linked Lists', solved: 5, total: 12, color: 'bg-pink-500' },
    { id: 'trees', name: 'Trees', solved: 3, total: 18, color: 'bg-green-500' },
    { id: 'graphs', name: 'Graphs', solved: 1, total: 15, color: 'bg-orange-500' },
  ];

  const recentActivity = [
    { question: 'Two Sum', status: 'solved', date: 'Today' },
    { question: 'Valid Parentheses', status: 'solved', date: 'Yesterday' },
    { question: 'Merge Two Sorted Lists', status: 'solved', date: '2 days ago' },
  ];

  return (
    <div className="p-8 space-y-8">
      <div>
        <h1 className="text-3xl font-semibold mb-2">Welcome back, {name}</h1>
        <p className="text-muted-foreground">Keep up the momentum. You're doing great!</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <Card>
          <StreakDisplay days={7} />
        </Card>

        <Card>
          <div className="flex items-center gap-2 mb-2">
            <CheckCircle2 className="w-5 h-5 text-success" />
            <span className="text-2xl font-semibold">29</span>
          </div>
          <div className="text-xs text-muted-foreground">problems solved</div>
        </Card>

        <Card>
          <div className="flex items-center gap-2 mb-2">
            <Sparkles className="w-5 h-5 text-accent" />
            <span className="text-2xl font-semibold">5</span>
          </div>
          <div className="text-xs text-muted-foreground">topics in progress</div>
        </Card>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <div className="lg:col-span-2 space-y-6">
          <Card>
            <div className="flex items-center justify-between mb-4">
              <div>
                <h2 className="text-xl font-semibold mb-1">Today's Question</h2>
                <p className="text-sm text-muted-foreground">Medium • Arrays</p>
              </div>
              <div className="px-3 py-1 bg-accent/10 text-accent rounded-full text-sm">
                New
              </div>
            </div>
            <h3 className="text-lg mb-4">Maximum Subarray Sum</h3>
            <p className="text-muted-foreground mb-6">
              Given an integer array, find the contiguous subarray which has the largest sum and return its sum.
            </p>
            <Button onClick={() => onNavigate('today')}>
              <Play className="w-4 h-4 mr-2" />
              Start Solving
            </Button>
          </Card>

          <Card>
            <h2 className="text-xl font-semibold mb-4">Topic Progress</h2>
            <div className="space-y-4">
              {topics.map((topic) => (
                <div key={topic.id}>
                  <ProgressBar
                    value={topic.solved}
                    max={topic.total}
                    label={topic.name}
                  />
                </div>
              ))}
            </div>
            <Button
              variant="ghost"
              className="w-full mt-4"
              onClick={() => onNavigate('roadmap')}
            >
              View Full Roadmap
            </Button>
          </Card>
        </div>

        <div>
          <Card>
            <h2 className="text-xl font-semibold mb-4">Recent Activity</h2>
            <div className="space-y-3">
              {recentActivity.map((activity, i) => (
                <div key={i} className="flex items-start gap-3">
                  <CheckCircle2 className="w-5 h-5 text-success mt-0.5 flex-shrink-0" />
                  <div className="flex-1 min-w-0">
                    <div className="font-medium truncate">{activity.question}</div>
                    <div className="text-xs text-muted-foreground">{activity.date}</div>
                  </div>
                </div>
              ))}
            </div>
          </Card>
        </div>
      </div>
    </div>
  );
}
