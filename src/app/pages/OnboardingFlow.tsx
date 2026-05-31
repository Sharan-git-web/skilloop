import { useState } from 'react';
import { Button } from '../components/Button';
import { Card } from '../components/Card';
import {
  Code2,
  Target,
  Trophy,
  Briefcase,
  BookOpen,
  User,
  Clock,
  CheckCircle2,
  ArrowRight,
  ArrowLeft,
  Sparkles
} from 'lucide-react';

interface OnboardingFlowProps {
  onComplete: (data: OnboardingData) => void;
}

interface OnboardingData {
  goal: string;
  skillLevel: string;
  language: string;
  commitment: string;
  weakTopics: string[];
}

export function OnboardingFlow({ onComplete }: OnboardingFlowProps) {
  const [step, setStep] = useState(1);
  const [goal, setGoal] = useState('');
  const [skillLevel, setSkillLevel] = useState('');
  const [language, setLanguage] = useState('');
  const [commitment, setCommitment] = useState('');
  const [weakTopics, setWeakTopics] = useState<string[]>([]);

  const totalSteps = 7;

  const goals = [
    {
      id: 'placement',
      title: 'Placements',
      icon: Briefcase,
      description: 'Get ready for campus placements',
    },
    {
      id: 'competitive',
      title: 'Competitive Programming',
      icon: Trophy,
      description: 'Excel in coding competitions',
    },
    {
      id: 'internship',
      title: 'Internship Prep',
      icon: Target,
      description: 'Prepare for internship interviews',
    },
    {
      id: 'learning',
      title: 'Beginner Learning',
      icon: BookOpen,
      description: 'Build strong fundamentals',
    },
  ];

  const skillLevels = [
    {
      id: 'beginner',
      title: 'Beginner',
      description: 'New to DSA and algorithms',
    },
    {
      id: 'intermediate',
      title: 'Intermediate',
      description: 'Know basics, need practice',
    },
    {
      id: 'advanced',
      title: 'Advanced',
      description: 'Strong foundation, interview ready',
    },
  ];

  const languages = [
    {
      id: 'cpp',
      title: 'C++',
      description: 'Fast and widely used in competitive programming',
    },
    {
      id: 'java',
      title: 'Java',
      description: 'Popular for enterprise and Android development',
    },
    {
      id: 'python',
      title: 'Python',
      description: 'Easy to learn, great for beginners',
    },
    {
      id: 'javascript',
      title: 'JavaScript',
      description: 'Essential for web development',
    },
  ];

  const commitments = [
    {
      id: '30min',
      title: '30 minutes',
      description: 'Quick daily practice',
    },
    {
      id: '1hour',
      title: '1 hour',
      description: 'Balanced learning pace',
    },
    {
      id: '2hours',
      title: '2 hours',
      description: 'Intensive preparation',
    },
  ];

  const topics = [
    { id: 'arrays', title: 'Arrays' },
    { id: 'trees', title: 'Trees' },
    { id: 'graphs', title: 'Graphs' },
    { id: 'dp', title: 'Dynamic Programming' },
    { id: 'linkedlist', title: 'Linked Lists' },
  ];

  const handleTopicToggle = (topicId: string) => {
    setWeakTopics((prev) =>
      prev.includes(topicId)
        ? prev.filter((id) => id !== topicId)
        : [...prev, topicId]
    );
  };

  const handleNext = () => {
    if (step < totalSteps) {
      setStep(step + 1);
    } else {
      onComplete({
        goal,
        skillLevel,
        language,
        commitment,
        weakTopics,
      });
    }
  };

  const handleBack = () => {
    if (step > 1) {
      setStep(step - 1);
    }
  };

  const canProceed = () => {
    switch (step) {
      case 1:
        return true;
      case 2:
        return goal !== '';
      case 3:
        return skillLevel !== '';
      case 4:
        return language !== '';
      case 5:
        return commitment !== '';
      case 6:
        return weakTopics.length > 0;
      case 7:
        return true;
      default:
        return false;
    }
  };

  const progress = ((step - 1) / (totalSteps - 1)) * 100;

  return (
    <div className="min-h-screen bg-background flex flex-col">
      {/* Header with Progress */}
      <div className="border-b border-border bg-card">
        <div className="max-w-4xl mx-auto px-6 py-6">
          <div className="flex items-center justify-between mb-4">
            <div className="flex items-center gap-2">
              <div className="w-8 h-8 rounded-lg bg-accent flex items-center justify-center">
                <Code2 className="w-5 h-5 text-accent-foreground" />
              </div>
              <span className="font-semibold text-lg">Skilloop</span>
            </div>
            <div className="text-sm text-muted-foreground">
              Step {step} of {totalSteps}
            </div>
          </div>

          {/* Progress Bar */}
          <div className="w-full h-2 bg-secondary rounded-full overflow-hidden">
            <div
              className="h-full bg-accent transition-all duration-500 ease-out"
              style={{ width: `${progress}%` }}
            />
          </div>
        </div>
      </div>

      {/* Content */}
      <div className="flex-1 flex items-center justify-center px-6 py-12">
        <div className="w-full max-w-2xl">
          {/* Step 1: Welcome */}
          {step === 1 && (
            <div className="text-center">
              <div className="w-20 h-20 rounded-2xl bg-accent/10 flex items-center justify-center mx-auto mb-6">
                <Sparkles className="w-10 h-10 text-accent" />
              </div>
              <h1 className="text-4xl font-semibold mb-4">
                Welcome to Skilloop
              </h1>
              <p className="text-xl text-muted-foreground mb-8 max-w-lg mx-auto">
                Let's personalize your learning journey in just a few steps
              </p>
              <div className="flex items-center justify-center gap-8 text-sm text-muted-foreground">
                <div className="flex items-center gap-2">
                  <CheckCircle2 className="w-4 h-4 text-accent" />
                  <span>2 minutes</span>
                </div>
                <div className="flex items-center gap-2">
                  <CheckCircle2 className="w-4 h-4 text-accent" />
                  <span>Personalized roadmap</span>
                </div>
                <div className="flex items-center gap-2">
                  <CheckCircle2 className="w-4 h-4 text-accent" />
                  <span>AI-powered hints</span>
                </div>
              </div>
            </div>
          )}

          {/* Step 2: Goal Selection */}
          {step === 2 && (
            <div>
              <h2 className="text-3xl font-semibold mb-3 text-center">
                What's your primary goal?
              </h2>
              <p className="text-muted-foreground text-center mb-8">
                This helps us tailor your learning path
              </p>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {goals.map((g) => {
                  const Icon = g.icon;
                  return (
                    <Card
                      key={g.id}
                      hover
                      className={`cursor-pointer transition-all ${
                        goal === g.id
                          ? 'border-accent bg-accent/5 shadow-sm'
                          : 'border-border hover:border-accent/50'
                      }`}
                      onClick={() => setGoal(g.id)}
                    >
                      <div className="flex items-start gap-4">
                        <div
                          className={`w-12 h-12 rounded-xl flex items-center justify-center flex-shrink-0 ${
                            goal === g.id
                              ? 'bg-accent text-accent-foreground'
                              : 'bg-accent/10 text-accent'
                          }`}
                        >
                          <Icon className="w-6 h-6" />
                        </div>
                        <div className="flex-1">
                          <h3 className="font-semibold mb-1">{g.title}</h3>
                          <p className="text-sm text-muted-foreground">
                            {g.description}
                          </p>
                        </div>
                      </div>
                    </Card>
                  );
                })}
              </div>
            </div>
          )}

          {/* Step 3: Skill Level */}
          {step === 3 && (
            <div>
              <h2 className="text-3xl font-semibold mb-3 text-center">
                What's your current skill level?
              </h2>
              <p className="text-muted-foreground text-center mb-8">
                Be honest - this helps us start you at the right place
              </p>

              <div className="space-y-3 max-w-xl mx-auto">
                {skillLevels.map((level) => (
                  <Card
                    key={level.id}
                    hover
                    className={`cursor-pointer transition-all ${
                      skillLevel === level.id
                        ? 'border-accent bg-accent/5 shadow-sm'
                        : 'border-border hover:border-accent/50'
                    }`}
                    onClick={() => setSkillLevel(level.id)}
                  >
                    <div className="flex items-center justify-between">
                      <div>
                        <h3 className="font-semibold mb-1">{level.title}</h3>
                        <p className="text-sm text-muted-foreground">
                          {level.description}
                        </p>
                      </div>
                      <div
                        className={`w-6 h-6 rounded-full border-2 flex items-center justify-center ${
                          skillLevel === level.id
                            ? 'border-accent bg-accent'
                            : 'border-border'
                        }`}
                      >
                        {skillLevel === level.id && (
                          <div className="w-2 h-2 rounded-full bg-white" />
                        )}
                      </div>
                    </div>
                  </Card>
                ))}
              </div>
            </div>
          )}

          {/* Step 4: Language */}
          {step === 4 && (
            <div>
              <h2 className="text-3xl font-semibold mb-3 text-center">
                Preferred programming language?
              </h2>
              <p className="text-muted-foreground text-center mb-8">
                You can change this later in settings
              </p>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {languages.map((lang) => (
                  <Card
                    key={lang.id}
                    hover
                    className={`cursor-pointer transition-all ${
                      language === lang.id
                        ? 'border-accent bg-accent/5 shadow-sm'
                        : 'border-border hover:border-accent/50'
                    }`}
                    onClick={() => setLanguage(lang.id)}
                  >
                    <div className="flex items-center justify-between mb-3">
                      <h3 className="font-semibold text-lg">{lang.title}</h3>
                      <div
                        className={`w-6 h-6 rounded-full border-2 flex items-center justify-center ${
                          language === lang.id
                            ? 'border-accent bg-accent'
                            : 'border-border'
                        }`}
                      >
                        {language === lang.id && (
                          <div className="w-2 h-2 rounded-full bg-white" />
                        )}
                      </div>
                    </div>
                    <p className="text-sm text-muted-foreground">
                      {lang.description}
                    </p>
                  </Card>
                ))}
              </div>
            </div>
          )}

          {/* Step 5: Daily Commitment */}
          {step === 5 && (
            <div>
              <h2 className="text-3xl font-semibold mb-3 text-center">
                Daily time commitment?
              </h2>
              <p className="text-muted-foreground text-center mb-8">
                Consistency matters more than duration
              </p>

              <div className="space-y-3 max-w-xl mx-auto">
                {commitments.map((c) => (
                  <Card
                    key={c.id}
                    hover
                    className={`cursor-pointer transition-all ${
                      commitment === c.id
                        ? 'border-accent bg-accent/5 shadow-sm'
                        : 'border-border hover:border-accent/50'
                    }`}
                    onClick={() => setCommitment(c.id)}
                  >
                    <div className="flex items-center gap-4">
                      <div
                        className={`w-12 h-12 rounded-xl flex items-center justify-center flex-shrink-0 ${
                          commitment === c.id
                            ? 'bg-accent text-accent-foreground'
                            : 'bg-accent/10 text-accent'
                        }`}
                      >
                        <Clock className="w-6 h-6" />
                      </div>
                      <div className="flex-1">
                        <h3 className="font-semibold mb-1">{c.title}</h3>
                        <p className="text-sm text-muted-foreground">
                          {c.description}
                        </p>
                      </div>
                      <div
                        className={`w-6 h-6 rounded-full border-2 flex items-center justify-center ${
                          commitment === c.id
                            ? 'border-accent bg-accent'
                            : 'border-border'
                        }`}
                      >
                        {commitment === c.id && (
                          <div className="w-2 h-2 rounded-full bg-white" />
                        )}
                      </div>
                    </div>
                  </Card>
                ))}
              </div>
            </div>
          )}

          {/* Step 6: Weak Topics */}
          {step === 6 && (
            <div>
              <h2 className="text-3xl font-semibold mb-3 text-center">
                Topics you want to improve?
              </h2>
              <p className="text-muted-foreground text-center mb-8">
                Select all that apply - we'll focus on these
              </p>

              <div className="grid grid-cols-2 md:grid-cols-3 gap-3 max-w-xl mx-auto">
                {topics.map((topic) => (
                  <button
                    key={topic.id}
                    onClick={() => handleTopicToggle(topic.id)}
                    className={`px-6 py-4 rounded-xl border-2 transition-all font-medium ${
                      weakTopics.includes(topic.id)
                        ? 'border-accent bg-accent text-accent-foreground'
                        : 'border-border hover:border-accent/50 bg-card'
                    }`}
                  >
                    {topic.title}
                  </button>
                ))}
              </div>

              <p className="text-sm text-muted-foreground text-center mt-6">
                {weakTopics.length} topic{weakTopics.length !== 1 ? 's' : ''} selected
              </p>
            </div>
          )}

          {/* Step 7: Preview */}
          {step === 7 && (
            <div>
              <div className="text-center mb-8">
                <div className="w-20 h-20 rounded-2xl bg-accent/10 flex items-center justify-center mx-auto mb-6">
                  <CheckCircle2 className="w-10 h-10 text-accent" />
                </div>
                <h2 className="text-3xl font-semibold mb-3">
                  Your personalized roadmap is ready!
                </h2>
                <p className="text-muted-foreground">
                  Here's what we've prepared for you
                </p>
              </div>

              <div className="space-y-3 max-w-xl mx-auto">
                <Card>
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-3">
                      <Target className="w-5 h-5 text-accent" />
                      <span className="font-medium">Goal</span>
                    </div>
                    <span className="text-muted-foreground capitalize">
                      {goals.find((g) => g.id === goal)?.title}
                    </span>
                  </div>
                </Card>

                <Card>
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-3">
                      <User className="w-5 h-5 text-accent" />
                      <span className="font-medium">Level</span>
                    </div>
                    <span className="text-muted-foreground capitalize">
                      {skillLevels.find((l) => l.id === skillLevel)?.title}
                    </span>
                  </div>
                </Card>

                <Card>
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-3">
                      <Code2 className="w-5 h-5 text-accent" />
                      <span className="font-medium">Language</span>
                    </div>
                    <span className="text-muted-foreground">
                      {languages.find((l) => l.id === language)?.title}
                    </span>
                  </div>
                </Card>

                <Card>
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-3">
                      <Clock className="w-5 h-5 text-accent" />
                      <span className="font-medium">Daily Commitment</span>
                    </div>
                    <span className="text-muted-foreground">
                      {commitments.find((c) => c.id === commitment)?.title}
                    </span>
                  </div>
                </Card>

                <Card>
                  <div className="flex items-start justify-between">
                    <div className="flex items-center gap-3">
                      <BookOpen className="w-5 h-5 text-accent" />
                      <span className="font-medium">Focus Topics</span>
                    </div>
                    <div className="text-right">
                      {weakTopics.map((topicId) => (
                        <div key={topicId} className="text-sm text-muted-foreground">
                          {topics.find((t) => t.id === topicId)?.title}
                        </div>
                      ))}
                    </div>
                  </div>
                </Card>
              </div>

              <div className="mt-8 p-4 bg-accent/5 border border-accent/20 rounded-xl max-w-xl mx-auto">
                <p className="text-sm text-center text-muted-foreground">
                  We'll start with <span className="font-medium text-foreground">easy problems</span> and gradually increase difficulty based on your progress.
                </p>
              </div>
            </div>
          )}
        </div>
      </div>

      {/* Navigation */}
      <div className="border-t border-border bg-card">
        <div className="max-w-4xl mx-auto px-6 py-6">
          <div className="flex items-center justify-between">
            <Button
              variant="ghost"
              onClick={handleBack}
              disabled={step === 1}
              className="flex items-center gap-2"
            >
              <ArrowLeft className="w-4 h-4" />
              Back
            </Button>

            <Button
              onClick={handleNext}
              disabled={!canProceed()}
              className="flex items-center gap-2"
            >
              {step === totalSteps ? (
                'Get Started'
              ) : (
                <>
                  Continue
                  <ArrowRight className="w-4 h-4" />
                </>
              )}
            </Button>
          </div>
        </div>
      </div>
    </div>
  );
}
