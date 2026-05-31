import { useState } from 'react';
import { Landing } from './pages/Landing';
import { Auth } from './pages/Auth';
import { OnboardingFlow } from './pages/OnboardingFlow';
import { SkillAssessment } from './pages/SkillAssessment';
import { AssessmentResult } from './pages/AssessmentResult';
import { MainApp } from './pages/MainApp';

type AppState = 'landing' | 'auth' | 'onboarding' | 'assessment' | 'assessment-result' | 'app';

interface UserData {
  name: string;
  level: string;
  goal: string;
  language?: string;
  commitment?: string;
  weakTopics?: string[];
  assessmentScore?: number;
}

export default function App() {
  const [appState, setAppState] = useState<AppState>('landing');
  const [userData, setUserData] = useState<UserData>({
    name: '',
    level: '',
    goal: '',
  });

  const handleGetStarted = () => {
    setAppState('auth');
  };

  const handleBackToLanding = () => {
    setAppState('landing');
  };

  const handleAuthSubmit = () => {
    setAppState('onboarding');
  };

  const handleOnboardingComplete = (data: any) => {
    setUserData({
      ...userData,
      name: 'User',
      goal: data.goal,
      level: data.skillLevel,
      language: data.language,
      commitment: data.commitment,
      weakTopics: data.weakTopics
    });
    setAppState('assessment');
  };

  const handleAssessmentComplete = (score: number) => {
    setUserData({ ...userData, assessmentScore: score });
    setAppState('assessment-result');
  };

  const handleAssessmentResultContinue = () => {
    const score = userData.assessmentScore || 0;
    const percentage = (score / 10) * 100;
    const level = percentage >= 80 ? 'advanced' : percentage >= 50 ? 'intermediate' : 'beginner';
    setUserData({ ...userData, level, name: userData.name || 'Student' });
    setAppState('app');
  };

  if (appState === 'landing') {
    return <Landing onGetStarted={handleGetStarted} />;
  }

  if (appState === 'auth') {
    return (
      <Auth
        onAuth={handleAuthSubmit}
        onBackToLanding={handleBackToLanding}
      />
    );
  }

  if (appState === 'onboarding') {
    return <OnboardingFlow onComplete={handleOnboardingComplete} />;
  }

  if (appState === 'assessment') {
    return <SkillAssessment onComplete={handleAssessmentComplete} />;
  }

  if (appState === 'assessment-result') {
    return (
      <AssessmentResult
        score={userData.assessmentScore || 0}
        onContinue={handleAssessmentResultContinue}
      />
    );
  }

  return (
    <MainApp
      userName={userData.name || 'Student'}
      userLevel={userData.level || 'intermediate'}
      userGoal={userData.goal || 'learning'}
    />
  );
}