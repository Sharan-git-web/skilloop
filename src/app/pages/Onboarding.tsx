import { useState } from 'react';
import { Button } from '../components/Button';
import { Input } from '../components/Input';
import { Card } from '../components/Card';

interface OnboardingProps {
  onComplete: (data: { name: string; level: string; goal: string }) => void;
}

export function Onboarding({ onComplete }: OnboardingProps) {
  const [step, setStep] = useState(1);
  const [name, setName] = useState('');
  const [level, setLevel] = useState('');
  const [goal, setGoal] = useState('');

  const handleSubmit = () => {
    if (step === 1 && name) {
      setStep(2);
    } else if (step === 2 && level) {
      setStep(3);
    } else if (step === 3 && goal) {
      onComplete({ name, level, goal });
    }
  };

  const levels = [
    { id: 'beginner', label: 'Beginner', desc: 'New to DSA' },
    { id: 'intermediate', label: 'Intermediate', desc: 'Know basics, need practice' },
    { id: 'advanced', label: 'Advanced', desc: 'Preparing for interviews' },
  ];

  const goals = [
    { id: 'placement', label: 'Placement Prep', desc: 'Get ready for campus placements' },
    { id: 'interview', label: 'Interview Prep', desc: 'Ace technical interviews' },
    { id: 'learning', label: 'Learning', desc: 'Build strong fundamentals' },
  ];

  return (
    <div className="min-h-screen bg-background flex items-center justify-center px-6">
      <div className="w-full max-w-md">
        <div className="text-center mb-8">
          <h1 className="text-3xl font-semibold mb-2">Welcome to Skilloop</h1>
          <p className="text-muted-foreground">
            Let's personalize your learning journey
          </p>
        </div>

        <Card className="mb-6">
          {step === 1 && (
            <div className="space-y-4">
              <h2 className="text-xl font-semibold">What should we call you?</h2>
              <Input
                placeholder="Enter your name"
                value={name}
                onChange={(e) => setName(e.target.value)}
                autoFocus
              />
            </div>
          )}

          {step === 2 && (
            <div className="space-y-4">
              <h2 className="text-xl font-semibold">What's your current level?</h2>
              <div className="space-y-3">
                {levels.map((l) => (
                  <button
                    key={l.id}
                    onClick={() => setLevel(l.id)}
                    className={`w-full text-left p-4 rounded-lg border transition-all ${
                      level === l.id
                        ? 'border-accent bg-accent/5'
                        : 'border-border hover:border-accent/50'
                    }`}
                  >
                    <div className="font-medium mb-1">{l.label}</div>
                    <div className="text-sm text-muted-foreground">{l.desc}</div>
                  </button>
                ))}
              </div>
            </div>
          )}

          {step === 3 && (
            <div className="space-y-4">
              <h2 className="text-xl font-semibold">What's your main goal?</h2>
              <div className="space-y-3">
                {goals.map((g) => (
                  <button
                    key={g.id}
                    onClick={() => setGoal(g.id)}
                    className={`w-full text-left p-4 rounded-lg border transition-all ${
                      goal === g.id
                        ? 'border-accent bg-accent/5'
                        : 'border-border hover:border-accent/50'
                    }`}
                  >
                    <div className="font-medium mb-1">{g.label}</div>
                    <div className="text-sm text-muted-foreground">{g.desc}</div>
                  </button>
                ))}
              </div>
            </div>
          )}
        </Card>

        <div className="flex justify-between items-center">
          <div className="text-sm text-muted-foreground">
            Step {step} of 3
          </div>
          <div className="flex gap-2">
            {step > 1 && (
              <Button variant="ghost" onClick={() => setStep(step - 1)}>
                Back
              </Button>
            )}
            <Button
              onClick={handleSubmit}
              disabled={
                (step === 1 && !name) ||
                (step === 2 && !level) ||
                (step === 3 && !goal)
              }
            >
              {step === 3 ? 'Get Started' : 'Continue'}
            </Button>
          </div>
        </div>
      </div>
    </div>
  );
}
