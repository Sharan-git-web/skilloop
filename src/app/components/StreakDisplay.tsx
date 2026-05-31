import { Flame } from 'lucide-react';

interface StreakDisplayProps {
  days: number;
}

export function StreakDisplay({ days }: StreakDisplayProps) {
  return (
    <div className="flex items-center gap-2">
      <div className="w-10 h-10 rounded-full bg-accent/10 flex items-center justify-center">
        <Flame className="w-5 h-5 text-accent" />
      </div>
      <div>
        <div className="text-2xl font-semibold">{days}</div>
        <div className="text-xs text-muted-foreground">day streak</div>
      </div>
    </div>
  );
}
