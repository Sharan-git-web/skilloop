import { useState } from 'react';
import { Button } from '../components/Button';
import { Input } from '../components/Input';
import { Code2 } from 'lucide-react';

interface SignupProps {
  onSignup: () => void;
  onLogin: () => void;
  onBackToLanding: () => void;
}

export function Signup({ onSignup, onLogin, onBackToLanding }: SignupProps) {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (password !== confirmPassword) {
      alert('Passwords do not match');
      return;
    }
    onSignup();
  };

  return (
    <div className="min-h-screen bg-background flex items-center justify-center px-6">
      <div className="w-full max-w-md">
        <div className="text-center mb-8">
          <div className="flex items-center justify-center gap-2 mb-6">
            <div className="w-10 h-10 rounded-lg bg-accent flex items-center justify-center">
              <Code2 className="w-6 h-6 text-accent-foreground" />
            </div>
            <span className="text-2xl font-semibold">Skilloop</span>
          </div>
          <h1 className="text-2xl font-semibold mb-2">Create your account</h1>
          <p className="text-muted-foreground">
            Start your DSA mastery journey today
          </p>
        </div>

        <div className="bg-card border border-border rounded-lg p-6">
          <form onSubmit={handleSubmit} className="space-y-4">
            <Input
              label="Full Name"
              type="text"
              placeholder="John Doe"
              value={name}
              onChange={(e) => setName(e.target.value)}
              required
            />

            <Input
              label="Email"
              type="email"
              placeholder="your@email.com"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              required
            />

            <Input
              label="Password"
              type="password"
              placeholder="••••••••"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              required
            />

            <Input
              label="Confirm Password"
              type="password"
              placeholder="••••••••"
              value={confirmPassword}
              onChange={(e) => setConfirmPassword(e.target.value)}
              required
            />

            <div className="text-xs text-muted-foreground">
              By signing up, you agree to our{' '}
              <a href="#" className="text-accent hover:text-accent/80">
                Terms of Service
              </a>{' '}
              and{' '}
              <a href="#" className="text-accent hover:text-accent/80">
                Privacy Policy
              </a>
            </div>

            <Button type="submit" className="w-full">
              Create Account
            </Button>
          </form>

          <div className="mt-6 pt-6 border-t border-border text-center text-sm">
            <span className="text-muted-foreground">Already have an account? </span>
            <button
              onClick={onLogin}
              className="text-accent hover:text-accent/80 font-medium"
            >
              Sign in
            </button>
          </div>
        </div>

        <div className="mt-6 text-center">
          <button
            onClick={onBackToLanding}
            className="text-sm text-muted-foreground hover:text-foreground"
          >
            ← Back to home
          </button>
        </div>
      </div>
    </div>
  );
}
