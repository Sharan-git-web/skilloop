import { useState } from 'react';
import { Card } from '../components/Card';
import { Button } from '../components/Button';
import { Lightbulb, CheckCircle2, ArrowLeft } from 'lucide-react';

interface TodayQuestionProps {
  onBack: () => void;
}

export function TodayQuestion({ onBack }: TodayQuestionProps) {
  const [code, setCode] = useState('function maxSubArray(nums) {\n  // Write your solution here\n  \n}');
  const [showHint, setShowHint] = useState(false);
  const [submitted, setSubmitted] = useState(false);

  const hints = [
    'Try using Kadane\'s algorithm - keep track of the maximum sum ending at each position',
    'Think about when to start a new subarray vs. extending the current one',
    'Compare: max_ending_here + current_element vs. current_element alone',
  ];

  return (
    <div className="p-8 space-y-6">
      <div>
        <button
          onClick={onBack}
          className="flex items-center gap-2 text-muted-foreground hover:text-foreground mb-4 transition-colors"
        >
          <ArrowLeft className="w-4 h-4" />
          Back to Dashboard
        </button>
        <h1 className="text-3xl font-semibold mb-2">Maximum Subarray Sum</h1>
        <div className="flex gap-2">
          <span className="px-3 py-1 bg-accent/10 text-accent rounded-full text-sm">
            Medium
          </span>
          <span className="px-3 py-1 bg-secondary text-secondary-foreground rounded-full text-sm">
            Arrays
          </span>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <div className="space-y-6">
          <Card>
            <h2 className="font-semibold mb-3">Problem Statement</h2>
            <p className="text-muted-foreground mb-4">
              Given an integer array <code className="px-2 py-1 bg-secondary rounded text-sm">nums</code>,
              find the contiguous subarray (containing at least one number) which has the largest sum and return its sum.
            </p>

            <h3 className="font-semibold mb-2 mt-4">Example 1:</h3>
            <div className="bg-secondary p-3 rounded-lg text-sm font-mono">
              <div>Input: nums = [-2,1,-3,4,-1,2,1,-5,4]</div>
              <div>Output: 6</div>
              <div className="text-muted-foreground mt-1">
                Explanation: [4,-1,2,1] has the largest sum = 6
              </div>
            </div>

            <h3 className="font-semibold mb-2 mt-4">Example 2:</h3>
            <div className="bg-secondary p-3 rounded-lg text-sm font-mono">
              <div>Input: nums = [1]</div>
              <div>Output: 1</div>
            </div>

            <h3 className="font-semibold mb-2 mt-4">Constraints:</h3>
            <ul className="text-sm text-muted-foreground space-y-1 list-disc list-inside">
              <li>1 ≤ nums.length ≤ 10⁵</li>
              <li>-10⁴ ≤ nums[i] ≤ 10⁴</li>
            </ul>
          </Card>

          <Card>
            <div className="flex items-center justify-between mb-3">
              <h2 className="font-semibold flex items-center gap-2">
                <Lightbulb className="w-5 h-5 text-accent" />
                AI Hints
              </h2>
              <Button
                variant="ghost"
                size="sm"
                onClick={() => setShowHint(!showHint)}
              >
                {showHint ? 'Hide' : 'Show'} Hints
              </Button>
            </div>
            {showHint && (
              <div className="space-y-3">
                {hints.map((hint, i) => (
                  <div key={i} className="flex gap-3">
                    <div className="w-6 h-6 rounded-full bg-accent/10 text-accent flex items-center justify-center text-sm flex-shrink-0">
                      {i + 1}
                    </div>
                    <p className="text-sm text-muted-foreground">{hint}</p>
                  </div>
                ))}
              </div>
            )}
          </Card>
        </div>

        <div className="space-y-6">
          <Card>
            <h2 className="font-semibold mb-3">Your Solution</h2>
            <textarea
              value={code}
              onChange={(e) => setCode(e.target.value)}
              className="w-full h-64 p-4 bg-secondary rounded-lg font-mono text-sm resize-none focus:outline-none focus:ring-2 focus:ring-ring"
              spellCheck={false}
            />
          </Card>

          {submitted && (
            <Card className="border-success">
              <div className="flex items-start gap-3">
                <CheckCircle2 className="w-5 h-5 text-success mt-0.5" />
                <div>
                  <h3 className="font-semibold text-success mb-1">
                    Solution Submitted!
                  </h3>
                  <p className="text-sm text-muted-foreground">
                    Great job! Your streak is now at 8 days. Come back tomorrow for a new question.
                  </p>
                </div>
              </div>
            </Card>
          )}

          <div className="flex gap-3">
            <Button
              variant="secondary"
              className="flex-1"
              onClick={() => alert('Running test cases...')}
            >
              Run Tests
            </Button>
            <Button
              className="flex-1"
              onClick={() => setSubmitted(true)}
            >
              Submit Solution
            </Button>
          </div>
        </div>
      </div>
    </div>
  );
}
