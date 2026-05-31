import { Card } from '../components/Card';
import { ProgressBar } from '../components/ProgressBar';
import { CheckCircle2, Circle, Lock } from 'lucide-react';

export function Roadmap() {
  const roadmap = [
    {
      category: 'Fundamentals',
      topics: [
        { name: 'Arrays & Strings', solved: 20, total: 25, status: 'in-progress' },
        { name: 'Hash Tables', solved: 8, total: 12, status: 'in-progress' },
        { name: 'Recursion Basics', solved: 10, total: 10, status: 'completed' },
      ],
    },
    {
      category: 'Data Structures',
      topics: [
        { name: 'Linked Lists', solved: 5, total: 15, status: 'in-progress' },
        { name: 'Stacks & Queues', solved: 3, total: 12, status: 'in-progress' },
        { name: 'Trees (Binary Trees)', solved: 4, total: 20, status: 'in-progress' },
        { name: 'Heaps & Priority Queues', solved: 0, total: 10, status: 'locked' },
        { name: 'Graphs', solved: 1, total: 18, status: 'in-progress' },
      ],
    },
    {
      category: 'Algorithms',
      topics: [
        { name: 'Binary Search', solved: 6, total: 12, status: 'in-progress' },
        { name: 'Two Pointers', solved: 8, total: 10, status: 'in-progress' },
        { name: 'Sliding Window', solved: 4, total: 10, status: 'in-progress' },
        { name: 'Backtracking', solved: 0, total: 15, status: 'locked' },
        { name: 'Dynamic Programming', solved: 0, total: 25, status: 'locked' },
        { name: 'Greedy Algorithms', solved: 0, total: 12, status: 'locked' },
      ],
    },
    {
      category: 'Advanced Topics',
      topics: [
        { name: 'Bit Manipulation', solved: 0, total: 10, status: 'locked' },
        { name: 'Tries', solved: 0, total: 8, status: 'locked' },
        { name: 'Advanced DP', solved: 0, total: 20, status: 'locked' },
        { name: 'System Design Basics', solved: 0, total: 10, status: 'locked' },
      ],
    },
  ];

  const getStatusIcon = (status: string) => {
    if (status === 'completed') return <CheckCircle2 className="w-5 h-5 text-success" />;
    if (status === 'in-progress') return <Circle className="w-5 h-5 text-accent" />;
    return <Lock className="w-5 h-5 text-muted-foreground" />;
  };

  return (
    <div className="p-8 space-y-8">
      <div>
        <h1 className="text-3xl font-semibold mb-2">Learning Roadmap</h1>
        <p className="text-muted-foreground">
          Follow this structured path to master DSA from basics to advanced
        </p>
      </div>

      <div className="space-y-8">
        {roadmap.map((category) => (
          <div key={category.category}>
            <h2 className="text-xl font-semibold mb-4">{category.category}</h2>
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
              {category.topics.map((topic) => (
                <Card
                  key={topic.name}
                  className={topic.status === 'locked' ? 'opacity-60' : ''}
                  hover={topic.status !== 'locked'}
                >
                  <div className="flex items-start gap-3 mb-3">
                    {getStatusIcon(topic.status)}
                    <div className="flex-1">
                      <h3 className="font-semibold mb-1">{topic.name}</h3>
                      <p className="text-sm text-muted-foreground">
                        {topic.solved} / {topic.total} problems
                      </p>
                    </div>
                  </div>
                  {topic.status !== 'locked' && (
                    <ProgressBar
                      value={topic.solved}
                      max={topic.total}
                      showPercentage={false}
                    />
                  )}
                  {topic.status === 'locked' && (
                    <div className="text-sm text-muted-foreground">
                      Complete prerequisites to unlock
                    </div>
                  )}
                </Card>
              ))}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
