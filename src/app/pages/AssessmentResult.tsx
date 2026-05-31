import { Button } from '../components/Button';
import { Card } from '../components/Card';
import { Trophy, Target, TrendingUp } from 'lucide-react';

interface AssessmentResultProps {
  score: number;
  onContinue: () => void;
}

export function AssessmentResult({ score, onContinue }: AssessmentResultProps) {
  const percentage = (score / 10) * 100;
  const level =
    percentage >= 80
      ? 'Advanced'
      : percentage >= 50
      ? 'Intermediate'
      : 'Beginner';

  const getMessage = () => {
    if (percentage >= 80) {
      return {
        title: 'Excellent Work!',
        desc: 'You have a strong foundation in DSA. We\'ll challenge you with advanced problems.',
        icon: Trophy,
        color: 'text-success',
      };
    } else if (percentage >= 50) {
      return {
        title: 'Good Progress!',
        desc: 'You know the basics. We\'ll help you strengthen your intermediate skills.',
        icon: Target,
        color: 'text-accent',
      };
    } else {
      return {
        title: 'Great Start!',
        desc: 'Everyone starts somewhere. We\'ll build your fundamentals step by step.',
        icon: TrendingUp,
        color: 'text-chart-2',
      };
    }
  };

  const message = getMessage();
  const Icon = message.icon;

  return (
    <div className="min-h-screen bg-background flex items-center justify-center px-6">
      <div className="w-full max-w-lg">
        <div className="text-center mb-8">
          <div className={`w-20 h-20 rounded-full bg-accent/10 flex items-center justify-center mx-auto mb-6`}>
            <Icon className={`w-10 h-10 ${message.color}`} />
          </div>
          <h1 className="text-3xl font-semibold mb-2">{message.title}</h1>
          <p className="text-muted-foreground">{message.desc}</p>
        </div>

        <Card className="mb-6 text-center">
          <div className="mb-6">
            <div className="text-5xl font-semibold mb-2">
              {score}/10
            </div>
            <div className="text-sm text-muted-foreground">Questions Correct</div>
          </div>

          <div className="w-full h-2 bg-secondary rounded-full overflow-hidden mb-4">
            <div
              className="h-full bg-accent transition-all duration-500"
              style={{ width: `${percentage}%` }}
            />
          </div>

          <div className="grid grid-cols-3 gap-4 pt-6 border-t border-border">
            <div>
              <div className="text-2xl font-semibold">{percentage}%</div>
              <div className="text-xs text-muted-foreground">Score</div>
            </div>
            <div>
              <div className="text-2xl font-semibold">{level}</div>
              <div className="text-xs text-muted-foreground">Level</div>
            </div>
            <div>
              <div className="text-2xl font-semibold">10</div>
              <div className="text-xs text-muted-foreground">Questions</div>
            </div>
          </div>
        </Card>

        <div className="space-y-3">
          <Button className="w-full" size="lg" onClick={onContinue}>
            Continue to Dashboard
          </Button>
          <p className="text-center text-sm text-muted-foreground">
            Your personalized learning path is ready!
          </p>
        </div>
      </div>
    </div>
  );
}
