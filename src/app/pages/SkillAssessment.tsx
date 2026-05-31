import { useState } from 'react';
import { Button } from '../components/Button';
import { Card } from '../components/Card';
import { CheckCircle2, Circle, ChevronRight } from 'lucide-react';

interface SkillAssessmentProps {
  onComplete: (score: number) => void;
}

const questions = [
  {
    id: 1,
    question: 'What is the time complexity of binary search?',
    options: ['O(n)', 'O(log n)', 'O(n²)', 'O(1)'],
    correct: 1,
  },
  {
    id: 2,
    question: 'Which data structure uses LIFO (Last In First Out)?',
    options: ['Queue', 'Stack', 'Array', 'Tree'],
    correct: 1,
  },
  {
    id: 3,
    question: 'What is the best case time complexity of Quick Sort?',
    options: ['O(n)', 'O(n log n)', 'O(n²)', 'O(log n)'],
    correct: 1,
  },
  {
    id: 4,
    question: 'Which traversal visits the root node first in a binary tree?',
    options: ['Inorder', 'Preorder', 'Postorder', 'Level order'],
    correct: 1,
  },
  {
    id: 5,
    question: 'What is the space complexity of merge sort?',
    options: ['O(1)', 'O(log n)', 'O(n)', 'O(n²)'],
    correct: 2,
  },
  {
    id: 6,
    question: 'Which data structure is best for implementing a priority queue?',
    options: ['Array', 'Linked List', 'Heap', 'Stack'],
    correct: 2,
  },
  {
    id: 7,
    question: 'What is the worst case time complexity of searching in a hash table?',
    options: ['O(1)', 'O(log n)', 'O(n)', 'O(n²)'],
    correct: 2,
  },
  {
    id: 8,
    question: 'Which algorithm uses a divide-and-conquer approach?',
    options: ['Bubble Sort', 'Insertion Sort', 'Merge Sort', 'Selection Sort'],
    correct: 2,
  },
  {
    id: 9,
    question: 'What is the minimum number of nodes in a complete binary tree of height h?',
    options: ['2^h', '2^h - 1', '2^(h-1)', '2^h + 1'],
    correct: 0,
  },
  {
    id: 10,
    question: 'Which graph algorithm finds the shortest path in weighted graphs?',
    options: ['BFS', 'DFS', 'Dijkstra', 'Binary Search'],
    correct: 2,
  },
];

export function SkillAssessment({ onComplete }: SkillAssessmentProps) {
  const [currentQuestion, setCurrentQuestion] = useState(0);
  const [answers, setAnswers] = useState<number[]>(new Array(questions.length).fill(-1));
  const [selectedOption, setSelectedOption] = useState(-1);

  const handleNext = () => {
    const newAnswers = [...answers];
    newAnswers[currentQuestion] = selectedOption;
    setAnswers(newAnswers);

    if (currentQuestion < questions.length - 1) {
      setCurrentQuestion(currentQuestion + 1);
      setSelectedOption(answers[currentQuestion + 1]);
    } else {
      // Calculate score
      const score = newAnswers.reduce((acc, answer, idx) => {
        return acc + (answer === questions[idx].correct ? 1 : 0);
      }, 0);
      onComplete(score);
    }
  };

  const handlePrevious = () => {
    if (currentQuestion > 0) {
      const newAnswers = [...answers];
      newAnswers[currentQuestion] = selectedOption;
      setAnswers(newAnswers);
      setCurrentQuestion(currentQuestion - 1);
      setSelectedOption(answers[currentQuestion - 1]);
    }
  };

  const question = questions[currentQuestion];
  const progress = ((currentQuestion + 1) / questions.length) * 100;

  return (
    <div className="min-h-screen bg-background flex items-center justify-center px-6 py-12">
      <div className="w-full max-w-2xl">
        <div className="mb-8">
          <div className="flex justify-between items-center mb-4">
            <h1 className="text-2xl font-semibold">Skill Assessment</h1>
            <span className="text-sm text-muted-foreground">
              Question {currentQuestion + 1} of {questions.length}
            </span>
          </div>
          <div className="w-full h-2 bg-secondary rounded-full overflow-hidden">
            <div
              className="h-full bg-accent transition-all duration-300"
              style={{ width: `${progress}%` }}
            />
          </div>
        </div>

        <Card className="mb-6">
          <h2 className="text-lg font-semibold mb-6">{question.question}</h2>
          <div className="space-y-3">
            {question.options.map((option, idx) => (
              <button
                key={idx}
                onClick={() => setSelectedOption(idx)}
                className={`w-full text-left p-4 rounded-lg border transition-all ${
                  selectedOption === idx
                    ? 'border-accent bg-accent/5'
                    : 'border-border hover:border-accent/50'
                }`}
              >
                <div className="flex items-center gap-3">
                  <div
                    className={`w-5 h-5 rounded-full border-2 flex items-center justify-center ${
                      selectedOption === idx
                        ? 'border-accent bg-accent'
                        : 'border-border'
                    }`}
                  >
                    {selectedOption === idx && (
                      <div className="w-2 h-2 rounded-full bg-white" />
                    )}
                  </div>
                  <span>{option}</span>
                </div>
              </button>
            ))}
          </div>
        </Card>

        <div className="flex items-center justify-between">
          <div className="flex gap-1">
            {questions.map((_, idx) => (
              <div
                key={idx}
                className={`w-2 h-2 rounded-full ${
                  idx === currentQuestion
                    ? 'bg-accent'
                    : answers[idx] !== -1
                    ? 'bg-accent/40'
                    : 'bg-border'
                }`}
              />
            ))}
          </div>

          <div className="flex gap-3">
            {currentQuestion > 0 && (
              <Button variant="ghost" onClick={handlePrevious}>
                Previous
              </Button>
            )}
            <Button onClick={handleNext} disabled={selectedOption === -1}>
              {currentQuestion === questions.length - 1 ? 'Finish' : 'Next'}
              <ChevronRight className="w-4 h-4 ml-1" />
            </Button>
          </div>
        </div>
      </div>
    </div>
  );
}
