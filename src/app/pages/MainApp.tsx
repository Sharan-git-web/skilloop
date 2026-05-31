import { useState } from 'react';
import { EnhancedSidebar } from '../components/EnhancedSidebar';
import { TopNavbar } from '../components/TopNavbar';
import { DashboardView } from './DashboardView';
import { TodayQuestion } from './TodayQuestion';
import { Roadmap } from './Roadmap';
import { Leaderboard } from './Leaderboard';
import { Profile } from './Profile';
import { Settings } from './Settings';

interface MainAppProps {
  userName: string;
  userLevel: string;
  userGoal: string;
}

type Page = 'dashboard' | 'daily' | 'roadmap' | 'practice' | 'analytics' | 'leaderboard' | 'profile' | 'settings';

export function MainApp({ userName, userLevel, userGoal }: MainAppProps) {
  const [currentPage, setCurrentPage] = useState<Page>('dashboard');

  return (
    <div className="flex h-screen bg-background">
      {/* Sidebar */}
      <EnhancedSidebar
        currentPage={currentPage}
        onNavigate={(page) => setCurrentPage(page as Page)}
      />

      {/* Main Content */}
      <div className="flex-1 flex flex-col overflow-hidden">
        {/* Top Navbar */}
        <TopNavbar userName={userName} />

        {/* Page Content */}
        <main className="flex-1 overflow-y-auto">
          {currentPage === 'dashboard' && (
            <DashboardView
              userName={userName}
              onNavigate={(page) => setCurrentPage(page as Page)}
            />
          )}
          {currentPage === 'daily' && (
            <TodayQuestion onBack={() => setCurrentPage('dashboard')} />
          )}
          {currentPage === 'roadmap' && <Roadmap />}
          {currentPage === 'practice' && (
            <div className="p-6">
              <h1 className="text-3xl font-semibold mb-2">Practice</h1>
              <p className="text-muted-foreground">Browse and solve problems by topic</p>
            </div>
          )}
          {currentPage === 'analytics' && (
            <div className="p-6">
              <h1 className="text-3xl font-semibold mb-2">Analytics</h1>
              <p className="text-muted-foreground">Detailed insights into your progress</p>
            </div>
          )}
          {currentPage === 'leaderboard' && <Leaderboard />}
          {currentPage === 'profile' && (
            <Profile name={userName} level={userLevel} goal={userGoal} />
          )}
          {currentPage === 'settings' && <Settings />}
        </main>
      </div>
    </div>
  );
}
