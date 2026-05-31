import { Card } from '../components/Card';
import { Button } from '../components/Button';
import {
  Flame,
  Target,
  TrendingUp,
  CheckCircle2,
  Clock,
  AlertCircle,
  ArrowRight,
  Calendar,
  Code2,
} from 'lucide-react';

interface DashboardViewProps {
  userName: string;
  onNavigate: (page: string) => void;
}

export function DashboardView({ userName, onNavigate }: DashboardViewProps) {
  const weeklyActivity = [
    { day: 'Mon', solved: 2 },
    { day: 'Tue', solved: 1 },
    { day: 'Wed', solved: 3 },
    { day: 'Thu', solved: 1 },
    { day: 'Fri', solved: 2 },
    { day: 'Sat', solved: 0 },
    { day: 'Sun', solved: 1 },
  ];

  const topicProgress = [
    { topic: 'Arrays', solved: 24, total: 30, percentage: 80 },
    { topic: 'Strings', solved: 15, total: 25, percentage: 60 },
    { topic: 'Trees', solved: 8, total: 20, percentage: 40 },
    { topic: 'Graphs', solved: 5, total: 18, percentage: 28 },
  ];

  const weakTopics = [
    { topic: 'Dynamic Programming', accuracy: 45, attempted: 12 },
    { topic: 'Graphs', accuracy: 52, attempted: 8 },
    { topic: 'Backtracking', accuracy: 58, attempted: 6 },
  ];

  const recentSubmissions = [
    { title: 'Two Sum', status: 'accepted', time: '2 hours ago', difficulty: 'Easy' },
    { title: 'Valid Parentheses', status: 'accepted', time: '1 day ago', difficulty: 'Easy' },
    { title: 'Merge Intervals', status: 'wrong', time: '2 days ago', difficulty: 'Medium' },
    { title: 'Binary Tree Level Order', status: 'accepted', time: '3 days ago', difficulty: 'Medium' },
  ];

  const recommendedPractice = [
    { title: 'Maximum Subarray', difficulty: 'Medium', topic: 'Arrays', estimatedTime: '25 min' },
    { title: 'Longest Substring', difficulty: 'Medium', topic: 'Strings', estimatedTime: '30 min' },
    { title: 'Clone Graph', difficulty: 'Medium', topic: 'Graphs', estimatedTime: '35 min' },
  ];

  const maxActivity = Math.max(...weeklyActivity.map(d => d.solved));

  return (
    <div className="p-6 space-y-6">
      {/* Welcome Section */}
      <div>
        <h1 className="text-3xl font-semibold mb-2">
          Welcome back, {userName}
        </h1>
        <p className="text-muted-foreground">
          Here's your progress overview and today's challenge
        </p>
      </div>

      {/* Top Stats Grid */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {/* Daily Streak */}
        <Card>
          <div className="flex items-center justify-between mb-4">
            <div className="w-12 h-12 rounded-xl bg-accent/10 flex items-center justify-center">
              <Flame className="w-6 h-6 text-accent" />
            </div>
            <div className="text-right">
              <div className="text-3xl font-semibold">7</div>
              <div className="text-sm text-muted-foreground">days</div>
            </div>
          </div>
          <div className="space-y-2">
            <div className="flex justify-between text-sm">
              <span className="text-muted-foreground">Current Streak</span>
              <span className="font-medium">Don't break it!</span>
            </div>
            <div className="w-full h-2 bg-secondary rounded-full overflow-hidden">
              <div className="h-full w-4/5 bg-accent rounded-full" />
            </div>
          </div>
        </Card>

        {/* Total Solved */}
        <Card>
          <div className="flex items-center justify-between mb-4">
            <div className="w-12 h-12 rounded-xl bg-success/10 flex items-center justify-center">
              <CheckCircle2 className="w-6 h-6 text-success" />
            </div>
            <div className="text-right">
              <div className="text-3xl font-semibold">52</div>
              <div className="text-sm text-muted-foreground">solved</div>
            </div>
          </div>
          <div className="flex justify-between text-sm">
            <span className="text-muted-foreground">This month</span>
            <span className="font-medium text-success">+12</span>
          </div>
        </Card>

        {/* Today's Progress */}
        <Card>
          <div className="flex items-center justify-between mb-4">
            <div className="w-12 h-12 rounded-xl bg-chart-2/10 flex items-center justify-center">
              <Target className="w-6 h-6 text-chart-2" />
            </div>
            <div className="text-right">
              <div className="text-3xl font-semibold">1/1</div>
              <div className="text-sm text-muted-foreground">today</div>
            </div>
          </div>
          <div className="flex justify-between text-sm">
            <span className="text-muted-foreground">Daily goal</span>
            <span className="font-medium text-success">Complete!</span>
          </div>
        </Card>
      </div>

      {/* Main Content Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Today's Question - Spans 2 columns */}
        <div className="lg:col-span-2 space-y-6">
          {/* Today's Question Card */}
          <Card>
            <div className="flex items-center justify-between mb-4">
              <h2 className="text-xl font-semibold">Today's Question</h2>
              <span className="px-3 py-1 bg-warning/10 text-warning rounded-full text-sm font-medium">
                Medium
              </span>
            </div>
            <h3 className="text-lg font-medium mb-3">
              Longest Palindromic Substring
            </h3>
            <p className="text-muted-foreground mb-6">
              Given a string s, return the longest palindromic substring in s. You may assume that the maximum length of s is 1000.
            </p>
            <div className="flex items-center gap-4 mb-6">
              <div className="flex items-center gap-2 text-sm text-muted-foreground">
                <Clock className="w-4 h-4" />
                <span>Est. 30 min</span>
              </div>
              <div className="flex items-center gap-2 text-sm text-muted-foreground">
                <Code2 className="w-4 h-4" />
                <span>Strings • DP</span>
              </div>
            </div>
            <Button onClick={() => onNavigate('daily')} className="w-full">
              Start Solving
              <ArrowRight className="w-4 h-4 ml-2" />
            </Button>
          </Card>

          {/* Topic Progress */}
          <Card>
            <div className="flex items-center justify-between mb-6">
              <h2 className="text-xl font-semibold">Topic Progress</h2>
              <button
                onClick={() => onNavigate('roadmap')}
                className="text-sm text-accent hover:text-accent/80 transition-colors"
              >
                View All
              </button>
            </div>
            <div className="space-y-4">
              {topicProgress.map((topic) => (
                <div key={topic.topic}>
                  <div className="flex justify-between items-center mb-2">
                    <span className="font-medium">{topic.topic}</span>
                    <span className="text-sm text-muted-foreground">
                      {topic.solved}/{topic.total}
                    </span>
                  </div>
                  <div className="w-full h-2 bg-secondary rounded-full overflow-hidden">
                    <div
                      className="h-full bg-accent rounded-full transition-all"
                      style={{ width: `${topic.percentage}%` }}
                    />
                  </div>
                </div>
              ))}
            </div>
          </Card>

          {/* Weekly Activity */}
          <Card>
            <div className="flex items-center justify-between mb-6">
              <h2 className="text-xl font-semibold">Weekly Activity</h2>
              <div className="flex items-center gap-2 text-sm text-muted-foreground">
                <Calendar className="w-4 h-4" />
                <span>Last 7 days</span>
              </div>
            </div>
            <div className="flex items-end justify-between gap-3 h-32">
              {weeklyActivity.map((day) => (
                <div key={day.day} className="flex-1 flex flex-col items-center gap-2">
                  <div className="w-full relative">
                    <div
                      className="w-full bg-accent rounded-t-lg transition-all"
                      style={{
                        height: `${(day.solved / (maxActivity || 1)) * 100}%`,
                        minHeight: day.solved > 0 ? '20%' : '0%',
                      }}
                    />
                  </div>
                  <div className="text-xs text-muted-foreground">{day.day}</div>
                </div>
              ))}
            </div>
            <div className="mt-4 pt-4 border-t border-border flex justify-between text-sm">
              <span className="text-muted-foreground">Total this week</span>
              <span className="font-medium">10 problems</span>
            </div>
          </Card>
        </div>

        {/* Right Sidebar */}
        <div className="space-y-6">
          {/* Weak Topics Analysis */}
          <Card>
            <div className="flex items-center gap-2 mb-4">
              <AlertCircle className="w-5 h-5 text-warning" />
              <h2 className="text-lg font-semibold">Weak Topics</h2>
            </div>
            <div className="space-y-4">
              {weakTopics.map((topic) => (
                <div key={topic.topic}>
                  <div className="flex justify-between items-center mb-2">
                    <span className="text-sm font-medium">{topic.topic}</span>
                    <span className="text-sm text-muted-foreground">
                      {topic.accuracy}%
                    </span>
                  </div>
                  <div className="flex items-center gap-2">
                    <div className="flex-1 h-1.5 bg-secondary rounded-full overflow-hidden">
                      <div
                        className="h-full bg-warning rounded-full"
                        style={{ width: `${topic.accuracy}%` }}
                      />
                    </div>
                    <span className="text-xs text-muted-foreground">
                      {topic.attempted} done
                    </span>
                  </div>
                </div>
              ))}
            </div>
            <Button
              variant="secondary"
              className="w-full mt-4"
              onClick={() => onNavigate('practice')}
            >
              Practice These
            </Button>
          </Card>

          {/* Recent Submissions */}
          <Card>
            <h2 className="text-lg font-semibold mb-4">Recent Submissions</h2>
            <div className="space-y-3">
              {recentSubmissions.map((submission, idx) => (
                <div
                  key={idx}
                  className="pb-3 border-b border-border last:border-0 last:pb-0"
                >
                  <div className="flex items-start justify-between mb-1">
                    <span className="font-medium text-sm">{submission.title}</span>
                    {submission.status === 'accepted' ? (
                      <CheckCircle2 className="w-4 h-4 text-success flex-shrink-0" />
                    ) : (
                      <AlertCircle className="w-4 h-4 text-destructive flex-shrink-0" />
                    )}
                  </div>
                  <div className="flex items-center gap-2 text-xs text-muted-foreground">
                    <span>{submission.difficulty}</span>
                    <span>•</span>
                    <span>{submission.time}</span>
                  </div>
                </div>
              ))}
            </div>
          </Card>

          {/* Recommended Practice */}
          <Card>
            <div className="flex items-center gap-2 mb-4">
              <TrendingUp className="w-5 h-5 text-accent" />
              <h2 className="text-lg font-semibold">Recommended</h2>
            </div>
            <div className="space-y-3">
              {recommendedPractice.map((problem, idx) => (
                <button
                  key={idx}
                  onClick={() => onNavigate('practice')}
                  className="w-full text-left p-3 border border-border rounded-lg hover:border-accent/50 hover:bg-accent/5 transition-all"
                >
                  <div className="font-medium text-sm mb-1">{problem.title}</div>
                  <div className="flex items-center gap-2 text-xs text-muted-foreground">
                    <span>{problem.difficulty}</span>
                    <span>•</span>
                    <span>{problem.topic}</span>
                    <span>•</span>
                    <span>{problem.estimatedTime}</span>
                  </div>
                </button>
              ))}
            </div>
          </Card>
        </div>
      </div>
    </div>
  );
}
