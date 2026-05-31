import { Card } from '../components/Card';
import { StreakDisplay } from '../components/StreakDisplay';
import { CheckCircle2, Calendar, Trophy, TrendingUp } from 'lucide-react';

interface ProfileProps {
  name: string;
  level: string;
  goal: string;
}

export function Profile({ name, level, goal }: ProfileProps) {
  const stats = [
    { label: 'Total Solved', value: '29', icon: CheckCircle2, color: 'text-success' },
    { label: 'Current Streak', value: '7', icon: Calendar, color: 'text-accent' },
    { label: 'Topics Mastered', value: '2', icon: Trophy, color: 'text-warning' },
    { label: 'This Week', value: '5', icon: TrendingUp, color: 'text-chart-2' },
  ];

  const achievements = [
    { title: 'First Steps', desc: 'Solved your first problem', unlocked: true },
    { title: 'Week Warrior', desc: '7 day streak', unlocked: true },
    { title: 'Array Master', desc: 'Completed all array problems', unlocked: false },
    { title: 'Consistency King', desc: '30 day streak', unlocked: false },
  ];

  const activityData = [
    { date: '2026-05-12', count: 2 },
    { date: '2026-05-13', count: 1 },
    { date: '2026-05-14', count: 3 },
    { date: '2026-05-15', count: 1 },
    { date: '2026-05-16', count: 2 },
    { date: '2026-05-17', count: 1 },
    { date: '2026-05-18', count: 1 },
    { date: '2026-05-19', count: 1 },
  ];

  return (
    <div className="p-8 space-y-8">
      <div>
        <h1 className="text-3xl font-semibold mb-2">{name}</h1>
        <p className="text-muted-foreground capitalize">
          {level} • {goal.replace('-', ' ')}
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
        {stats.map((stat) => {
          const Icon = stat.icon;
          return (
            <Card key={stat.label}>
              <div className="flex items-center gap-3 mb-2">
                <Icon className={`w-5 h-5 ${stat.color}`} />
                <span className="text-2xl font-semibold">{stat.value}</span>
              </div>
              <div className="text-xs text-muted-foreground">{stat.label}</div>
            </Card>
          );
        })}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <div className="lg:col-span-2 space-y-6">
          <Card>
            <h2 className="text-xl font-semibold mb-4">Activity</h2>
            <div className="flex gap-1 flex-wrap">
              {activityData.map((day) => (
                <div
                  key={day.date}
                  className="w-8 h-8 rounded"
                  style={{
                    backgroundColor:
                      day.count === 0
                        ? 'var(--secondary)'
                        : day.count === 1
                        ? 'rgba(99, 102, 241, 0.3)'
                        : day.count === 2
                        ? 'rgba(99, 102, 241, 0.6)'
                        : 'rgba(99, 102, 241, 1)',
                  }}
                  title={`${day.date}: ${day.count} problems`}
                />
              ))}
            </div>
            <p className="text-sm text-muted-foreground mt-4">
              Last 8 days of activity
            </p>
          </Card>

          <Card>
            <h2 className="text-xl font-semibold mb-4">Achievements</h2>
            <div className="space-y-3">
              {achievements.map((achievement) => (
                <div
                  key={achievement.title}
                  className={`flex items-start gap-3 p-3 rounded-lg border ${
                    achievement.unlocked
                      ? 'border-accent bg-accent/5'
                      : 'border-border opacity-50'
                  }`}
                >
                  <Trophy
                    className={`w-5 h-5 mt-0.5 ${
                      achievement.unlocked ? 'text-accent' : 'text-muted-foreground'
                    }`}
                  />
                  <div>
                    <div className="font-medium">{achievement.title}</div>
                    <div className="text-sm text-muted-foreground">
                      {achievement.desc}
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </Card>
        </div>

        <div>
          <Card>
            <h2 className="text-xl font-semibold mb-4">Current Streak</h2>
            <StreakDisplay days={7} />
            <div className="mt-6 pt-6 border-t border-border">
              <div className="text-sm text-muted-foreground mb-2">Longest Streak</div>
              <div className="text-2xl font-semibold">12 days</div>
            </div>
          </Card>
        </div>
      </div>
    </div>
  );
}
