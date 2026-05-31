import { Card } from '../components/Card';
import { Trophy, Medal, Award, TrendingUp } from 'lucide-react';

const leaderboardData = [
  { rank: 1, name: 'Priya Sharma', score: 2850, streak: 45, solved: 287 },
  { rank: 2, name: 'Arjun Patel', score: 2720, streak: 38, solved: 265 },
  { rank: 3, name: 'Ananya Reddy', score: 2680, streak: 42, solved: 258 },
  { rank: 4, name: 'Rohan Kumar', score: 2540, streak: 35, solved: 241 },
  { rank: 5, name: 'Neha Gupta', score: 2480, streak: 31, solved: 234 },
  { rank: 6, name: 'Vikram Singh', score: 2420, streak: 28, solved: 228 },
  { rank: 7, name: 'Isha Verma', score: 2350, streak: 25, solved: 219 },
  { rank: 8, name: 'Aditya Joshi', score: 2280, streak: 22, solved: 212 },
  { rank: 9, name: 'Sanya Mehta', score: 2210, streak: 20, solved: 205 },
  { rank: 10, name: 'Karthik Nair', score: 2150, streak: 18, solved: 198 },
];

export function Leaderboard() {
  const getRankIcon = (rank: number) => {
    if (rank === 1) return <Trophy className="w-5 h-5 text-yellow-500" />;
    if (rank === 2) return <Medal className="w-5 h-5 text-gray-400" />;
    if (rank === 3) return <Award className="w-5 h-5 text-orange-600" />;
    return <span className="w-5 h-5 flex items-center justify-center text-sm font-semibold text-muted-foreground">{rank}</span>;
  };

  return (
    <div className="p-8 space-y-8">
      <div>
        <h1 className="text-3xl font-semibold mb-2">Leaderboard</h1>
        <p className="text-muted-foreground">
          Top performers this month
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <Card>
          <div className="flex items-center gap-3 mb-2">
            <Trophy className="w-5 h-5 text-accent" />
            <span className="text-2xl font-semibold">142</span>
          </div>
          <div className="text-xs text-muted-foreground">Your Rank</div>
          <div className="mt-2 flex items-center gap-1 text-sm">
            <TrendingUp className="w-4 h-4 text-success" />
            <span className="text-success">+12 from last week</span>
          </div>
        </Card>

        <Card>
          <div className="flex items-center gap-3 mb-2">
            <Award className="w-5 h-5 text-accent" />
            <span className="text-2xl font-semibold">1,850</span>
          </div>
          <div className="text-xs text-muted-foreground">Your Score</div>
        </Card>

        <Card>
          <div className="flex items-center gap-3 mb-2">
            <Medal className="w-5 h-5 text-accent" />
            <span className="text-2xl font-semibold">Top 15%</span>
          </div>
          <div className="text-xs text-muted-foreground">Percentile</div>
        </Card>
      </div>

      <Card>
        <div className="flex items-center justify-between mb-6">
          <h2 className="text-xl font-semibold">Top 10 Users</h2>
          <div className="flex gap-2">
            <button className="px-3 py-1 bg-accent text-accent-foreground rounded-lg text-sm">
              This Month
            </button>
            <button className="px-3 py-1 bg-secondary text-secondary-foreground rounded-lg text-sm hover:bg-secondary/80">
              All Time
            </button>
          </div>
        </div>

        <div className="space-y-1">
          {leaderboardData.map((user, idx) => (
            <div
              key={user.rank}
              className={`flex items-center gap-4 p-4 rounded-lg transition-colors ${
                idx < 3 ? 'bg-accent/5' : 'hover:bg-secondary'
              }`}
            >
              <div className="w-8 flex justify-center">
                {getRankIcon(user.rank)}
              </div>
              <div className="flex-1">
                <div className="font-medium">{user.name}</div>
                <div className="text-sm text-muted-foreground">
                  {user.solved} problems • {user.streak} day streak
                </div>
              </div>
              <div className="text-right">
                <div className="font-semibold">{user.score}</div>
                <div className="text-xs text-muted-foreground">points</div>
              </div>
            </div>
          ))}
        </div>
      </Card>

      <Card>
        <h3 className="font-semibold mb-4">How Scoring Works</h3>
        <div className="space-y-3 text-sm">
          <div className="flex justify-between">
            <span className="text-muted-foreground">Easy problem solved</span>
            <span className="font-medium">+10 points</span>
          </div>
          <div className="flex justify-between">
            <span className="text-muted-foreground">Medium problem solved</span>
            <span className="font-medium">+20 points</span>
          </div>
          <div className="flex justify-between">
            <span className="text-muted-foreground">Hard problem solved</span>
            <span className="font-medium">+30 points</span>
          </div>
          <div className="flex justify-between">
            <span className="text-muted-foreground">Daily streak bonus (per day)</span>
            <span className="font-medium">+5 points</span>
          </div>
        </div>
      </Card>
    </div>
  );
}
