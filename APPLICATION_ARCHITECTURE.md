# Skilloop - Application Architecture

Complete technical architecture and implementation details.

---

## Application State Flow

```
┌─────────────────────────────────────────────────────────────┐
│                     APPLICATION STATE                        │
├─────────────────────────────────────────────────────────────┤
│  Type: 'landing' | 'login' | 'signup' | 'onboarding' |     │
│        'assessment' | 'assessment-result' | 'app'           │
└─────────────────────────────────────────────────────────────┘
                              ↓
        ┌─────────────────────┴─────────────────────┐
        ↓                                           ↓
┌──────────────┐                            ┌──────────────┐
│ Unauthenticated                           │ Authenticated │
│ Flow          │                            │ Flow         │
├──────────────┤                            ├──────────────┤
│ • Landing     │                            │ • Dashboard  │
│ • Login       │                            │ • Today      │
│ • Signup      │                            │ • Roadmap    │
│ • Onboarding  │                            │ • Leaderboard│
│ • Assessment  │                            │ • Profile    │
│ • Result      │                            │ • Settings   │
└──────────────┘                            └──────────────┘
```

---

## Component Hierarchy

```
App.tsx (Root)
│
├── Unauthenticated Pages
│   ├── Landing.tsx
│   ├── Login.tsx
│   ├── Signup.tsx
│   ├── Onboarding.tsx
│   │   └── Uses: Card, Input, Button
│   ├── SkillAssessment.tsx
│   │   └── Uses: Card, Button
│   └── AssessmentResult.tsx
│       └── Uses: Card, Button
│
└── Authenticated Pages (with Sidebar)
    ├── Sidebar.tsx (Persistent)
    │   └── Uses: Lucide icons
    │
    └── Main Content Area
        ├── Dashboard.tsx
        │   └── Uses: Card, Button, StreakDisplay, ProgressBar
        ├── TodayQuestion.tsx
        │   └── Uses: Card, Button
        ├── Roadmap.tsx
        │   └── Uses: Card, ProgressBar
        ├── Leaderboard.tsx
        │   └── Uses: Card, Lucide icons
        ├── Profile.tsx
        │   └── Uses: Card, StreakDisplay
        └── Settings.tsx
            └── Uses: Card, Input, Button
```

---

## Core Components

### Button Component
**File**: `src/app/components/Button.tsx`

**Variants**: 3
- `primary` - Accent background (main CTAs)
- `secondary` - Gray background (secondary actions)
- `ghost` - Transparent (tertiary actions)

**Sizes**: 3
- `sm` - Small (compact actions)
- `md` - Medium (default)
- `lg` - Large (hero CTAs)

**Props**:
```typescript
interface ButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: 'primary' | 'secondary' | 'ghost';
  size?: 'sm' | 'md' | 'lg';
  children: ReactNode;
}
```

---

### Card Component
**File**: `src/app/components/Card.tsx`

**Purpose**: Content container with consistent styling

**Features**:
- White/dark background (theme-aware)
- 1px border
- 8px border radius
- 24px padding
- Optional hover shadow

**Props**:
```typescript
interface CardProps {
  children: ReactNode;
  className?: string;
  hover?: boolean;
}
```

---

### Input Component
**File**: `src/app/components/Input.tsx`

**Features**:
- Label (optional)
- Error message (optional)
- Focus ring (accent color)
- Extends native input

**Props**:
```typescript
interface InputProps extends InputHTMLAttributes<HTMLInputElement> {
  label?: string;
  error?: string;
}
```

---

### Sidebar Component
**File**: `src/app/components/Sidebar.tsx`

**Structure**:
- Header (logo + brand)
- Navigation (6 items)
- Footer (user card + copyright)

**Props**:
```typescript
interface SidebarProps {
  currentPage: string;
  onNavigate: (page: string) => void;
  userName?: string;
}
```

**Nav Items**:
1. Dashboard
2. Today's Question
3. Roadmap
4. Leaderboard
5. Profile
6. Settings

---

### ProgressBar Component
**File**: `src/app/components/ProgressBar.tsx`

**Features**:
- Animated fill (300ms)
- Optional label and percentage
- Accent color fill

**Props**:
```typescript
interface ProgressBarProps {
  value: number;
  max: number;
  label?: string;
  showPercentage?: boolean;
}
```

---

### StreakDisplay Component
**File**: `src/app/components/StreakDisplay.tsx`

**Features**:
- Flame icon
- Large day count
- Circular background

**Props**:
```typescript
interface StreakDisplayProps {
  days: number;
}
```

---

## Data Models

### User Data
```typescript
interface UserData {
  name: string;
  level: 'beginner' | 'intermediate' | 'advanced';
  goal: 'placement' | 'interview' | 'learning';
  assessmentScore?: number;
}
```

### Topic Data
```typescript
interface Topic {
  id: string;
  name: string;
  solved: number;
  total: number;
  status: 'completed' | 'in-progress' | 'locked';
}
```

### Question Data
```typescript
interface Question {
  id: number;
  title: string;
  difficulty: 'easy' | 'medium' | 'hard';
  topic: string;
  description: string;
  examples: Array<{
    input: string;
    output: string;
    explanation?: string;
  }>;
  constraints: string[];
  hints: string[];
}
```

### Leaderboard Entry
```typescript
interface LeaderboardEntry {
  rank: number;
  name: string;
  score: number;
  streak: number;
  solved: number;
}
```

---

## Page State Management

### App.tsx (Main State)

**State Variables**:
```typescript
const [appState, setAppState] = useState<AppState>('landing');
const [currentPage, setCurrentPage] = useState<Page>('dashboard');
const [userData, setUserData] = useState<UserData>({
  name: '',
  level: '',
  goal: '',
});
```

**State Transitions**:
```typescript
// Landing → Signup
handleGetStarted() → setAppState('signup')

// Signup → Onboarding
handleSignupSubmit() → setAppState('onboarding')

// Onboarding → Assessment
handleOnboardingComplete(data) → 
  setUserData(data) → 
  setAppState('assessment')

// Assessment → Result
handleAssessmentComplete(score) → 
  setUserData({ ...userData, assessmentScore: score }) → 
  setAppState('assessment-result')

// Result → Dashboard
handleAssessmentResultContinue() → 
  determineLevel() → 
  setAppState('app') → 
  setCurrentPage('dashboard')
```

---

## Routing Logic

**Current Implementation**: State-based routing

```typescript
if (appState === 'landing') return <Landing />;
if (appState === 'login') return <Login />;
if (appState === 'signup') return <Signup />;
if (appState === 'onboarding') return <Onboarding />;
if (appState === 'assessment') return <SkillAssessment />;
if (appState === 'assessment-result') return <AssessmentResult />;

// Authenticated app
if (appState === 'app') {
  return (
    <Sidebar + Main>
      {currentPage === 'dashboard' && <Dashboard />}
      {currentPage === 'today' && <TodayQuestion />}
      {currentPage === 'roadmap' && <Roadmap />}
      {currentPage === 'leaderboard' && <Leaderboard />}
      {currentPage === 'profile' && <Profile />}
      {currentPage === 'settings' && <Settings />}
    </Sidebar + Main>
  );
}
```

**Future Enhancement**: React Router
- URL-based routing
- Deep linking
- Browser history
- Shareable URLs

---

## Theme System

**File**: `src/styles/theme.css`

### CSS Variables

**Light Mode**:
```css
--background: #fafafa;
--foreground: #0a0a0a;
--accent: #6366f1;
--card: #ffffff;
--border: #e5e5e5;
--muted: #f3f4f6;
--muted-foreground: #71717a;
```

**Dark Mode**:
```css
--background: #0a0a0a;
--foreground: #fafafa;
--accent: #6366f1; /* Same accent */
--card: #171717;
--border: #262626;
```

### Tailwind Integration

CSS variables map to Tailwind utilities:
```
bg-background  → var(--background)
text-accent    → var(--accent)
border-border  → var(--border)
```

---

## Icon System

**Library**: Lucide React

### Navigation Icons
```typescript
import { 
  Home,        // Dashboard
  Target,      // Today's Question
  Map,         // Roadmap
  Trophy,      // Leaderboard
  User,        // Profile
  Settings     // Settings
} from 'lucide-react';
```

### Status Icons
```typescript
import {
  CheckCircle2,  // Completed
  Circle,        // In Progress
  Lock,          // Locked
  Flame          // Streak
} from 'lucide-react';
```

### Action Icons
```typescript
import {
  Play,          // Start
  Lightbulb,     // Hints
  ArrowLeft,     // Back
  ChevronRight   // Next
} from 'lucide-react';
```

**Default Size**: `w-5 h-5` (20px)

---

## Form Validation

### Login Form
```typescript
interface LoginForm {
  email: string;      // Required, valid email
  password: string;   // Required
  remember: boolean;  // Optional
}
```

**Validation**:
- Email format check
- Both fields required
- Submit disabled until valid

---

### Signup Form
```typescript
interface SignupForm {
  name: string;              // Required
  email: string;             // Required, valid email
  password: string;          // Required, min 8 chars
  confirmPassword: string;   // Required, must match password
}
```

**Validation**:
- Email format check
- Password strength (future)
- Passwords must match
- All fields required

---

### Settings Form
```typescript
interface SettingsForm {
  name: string;
  email: string;
  level: 'beginner' | 'intermediate' | 'advanced';
  goal: 'placement' | 'interview' | 'learning';
}
```

**Validation**:
- Name and email required
- Email format check
- Level and goal from dropdown

---

## Assessment System

### Quiz Structure

**Questions**: 10 total

**Topics Covered**:
1. Time complexity (Big O)
2. Data structures (Stack, Queue, etc.)
3. Sorting algorithms
4. Tree traversals
5. Space complexity
6. Heaps & priority queues
7. Hash tables
8. Algorithm paradigms
9. Tree properties
10. Graph algorithms

**Scoring**:
```typescript
const calculateScore = (answers: number[]) => {
  return answers.reduce((acc, answer, idx) => {
    return acc + (answer === questions[idx].correct ? 1 : 0);
  }, 0);
};
```

**Level Determination**:
```typescript
const determineLevel = (score: number) => {
  const percentage = (score / 10) * 100;
  if (percentage >= 80) return 'advanced';
  if (percentage >= 50) return 'intermediate';
  return 'beginner';
};
```

---

## Leaderboard Scoring

### Point System

**Problem Difficulty**:
- Easy: +10 points
- Medium: +20 points
- Hard: +30 points

**Streak Bonus**:
- +5 points per day in streak

**Example Calculation**:
```typescript
const calculatePoints = (user: User) => {
  const problemPoints = 
    (user.easySolved * 10) +
    (user.mediumSolved * 20) +
    (user.hardSolved * 30);
  
  const streakBonus = user.streak * 5;
  
  return problemPoints + streakBonus;
};
```

---

## File Structure

```
src/
├── app/
│   ├── components/
│   │   ├── Button.tsx         (195 lines)
│   │   ├── Card.tsx           (45 lines)
│   │   ├── Input.tsx          (78 lines)
│   │   ├── Sidebar.tsx        (145 lines)
│   │   ├── ProgressBar.tsx    (92 lines)
│   │   └── StreakDisplay.tsx  (67 lines)
│   │
│   ├── pages/
│   │   ├── Landing.tsx            (312 lines)
│   │   ├── Login.tsx              (178 lines)
│   │   ├── Signup.tsx             (201 lines)
│   │   ├── Onboarding.tsx         (245 lines)
│   │   ├── SkillAssessment.tsx    (387 lines)
│   │   ├── AssessmentResult.tsx   (198 lines)
│   │   ├── Dashboard.tsx          (289 lines)
│   │   ├── TodayQuestion.tsx      (356 lines)
│   │   ├── Roadmap.tsx            (267 lines)
│   │   ├── Leaderboard.tsx        (234 lines)
│   │   ├── Profile.tsx            (298 lines)
│   │   └── Settings.tsx           (401 lines)
│   │
│   └── App.tsx                (412 lines - main orchestrator)
│
└── styles/
    ├── theme.css              (182 lines - design tokens)
    └── fonts.css              (font imports)
```

**Total Components**: 6  
**Total Pages**: 12  
**Total Code**: ~4,000 lines

---

## Styling Strategy

### Utility-First with Tailwind

**Approach**: Inline Tailwind classes

**Example**:
```tsx
<button className="px-4 py-2 bg-accent text-accent-foreground rounded-lg hover:bg-accent/90">
  Click Me
</button>
```

### When to Extract

**Extract to Component** when:
- Pattern used 3+ times
- Complex conditional styling
- Multiple variants needed

**Example**:
```tsx
// Instead of repeating:
<button className="px-4 py-2 bg-accent...">A</button>
<button className="px-4 py-2 bg-accent...">B</button>

// Create:
<Button>A</Button>
<Button>B</Button>
```

---

## Performance Optimizations

### Current Optimizations

1. **No Loading Spinners**: Instant UI transitions
2. **Minimal JS**: Pure React, no heavy libraries
3. **CSS Variables**: Fast theme switching
4. **Component Reuse**: Smaller bundle size
5. **Lazy Loading**: (Future) Code-split routes

### Planned Optimizations

1. **React Router**: Code-split by route
2. **Memoization**: useMemo for expensive calculations
3. **Virtual Scrolling**: For long lists (leaderboard)
4. **Image Optimization**: WebP, lazy loading
5. **Code Splitting**: Dynamic imports for pages

---

## Accessibility Implementation

### Keyboard Navigation

**Focus Management**:
- All interactive elements focusable
- Logical tab order
- Visible focus rings (2px accent)

**Keyboard Shortcuts** (Future):
```typescript
Cmd/Ctrl + 1 → Dashboard
Cmd/Ctrl + 2 → Today's Question
Cmd/Ctrl + 3 → Roadmap
Escape       → Close modals
```

### Screen Reader Support

**Semantic HTML**:
```tsx
<nav>       // For sidebar navigation
<main>      // For main content
<article>   // For problem cards
<button>    // For actions (not divs)
```

**ARIA Labels**:
```tsx
<button aria-label="Close dialog">
  <X className="w-4 h-4" />
</button>
```

### Color Contrast

**WCAG AA Compliance**:
- Text on background: 4.5:1 minimum
- Large text: 3:1 minimum
- Accent color tested: Passes AA

**Muted Text**:
- Light mode: #71717a on #fafafa (4.6:1) ✓
- Dark mode: #a1a1aa on #0a0a0a (8.2:1) ✓

---

## Testing Strategy

### Current State
- Manual testing during development
- Visual regression testing (by eye)
- Browser testing (Chrome, Firefox, Safari)

### Future Testing

**Unit Tests**:
```typescript
// Component tests
describe('Button', () => {
  it('renders with primary variant', () => {
    render(<Button variant="primary">Click</Button>);
    expect(screen.getByRole('button')).toHaveClass('bg-accent');
  });
});
```

**Integration Tests**:
```typescript
// User flow tests
describe('Onboarding Flow', () => {
  it('completes 3 steps and navigates to assessment', () => {
    render(<App />);
    // Step 1: Enter name
    // Step 2: Select level
    // Step 3: Select goal
    // Assert: Navigated to assessment
  });
});
```

**E2E Tests** (Playwright):
```typescript
test('Complete user journey', async ({ page }) => {
  await page.goto('/');
  await page.click('text=Get Started');
  // ... complete signup, onboarding, assessment
  await expect(page).toHaveURL('/dashboard');
});
```

---

## Deployment

### Build Process

**Command**: `pnpm build`

**Output**: `dist/` folder

**Assets**:
- HTML entry point
- Bundled JS
- Bundled CSS
- Static assets

### Environment Variables

```env
VITE_API_URL=https://api.skilloop.com
VITE_ENVIRONMENT=production
```

### Hosting Options

**Recommended**:
- Vercel (optimal for React)
- Netlify (simple setup)
- Cloudflare Pages (fast CDN)

**Configuration**:
- Build command: `pnpm build`
- Output directory: `dist`
- Node version: 18+

---

## Future Architecture

### Phase 2: Backend Integration

**API Structure**:
```
/api/auth/login
/api/auth/signup
/api/user/profile
/api/problems/daily
/api/problems/submit
/api/leaderboard
/api/progress
```

**State Management**:
- Context API for global state
- React Query for server state
- LocalStorage for persistence

### Phase 3: Real-time Features

**WebSocket Integration**:
- Live leaderboard updates
- Real-time streak notifications
- Multiplayer problem-solving

**Database**:
- PostgreSQL for relational data
- Redis for caching
- S3 for user submissions

---

## Security Considerations

### Current (Client-Side)

**No Sensitive Data**:
- No real authentication (demo flow)
- No API keys
- No persistent storage

### Future (With Backend)

**Authentication**:
- JWT tokens
- HttpOnly cookies
- Refresh token rotation

**API Security**:
- Rate limiting
- CORS configuration
- Input validation
- SQL injection prevention

**User Data**:
- Password hashing (bcrypt)
- Encrypted data at rest
- HTTPS only
- GDPR compliance

---

## Monitoring & Analytics

### Future Implementation

**Performance Monitoring**:
- Vercel Analytics
- Web Vitals (LCP, FID, CLS)
- Error tracking (Sentry)

**User Analytics**:
- Page views
- User flows
- Conversion rates
- Feature usage

**Privacy-First**:
- No third-party trackers
- Anonymized data
- User consent
- GDPR compliant

---

## Summary

Skilloop's architecture is designed for:
1. **Simplicity**: Minimal dependencies, clear structure
2. **Performance**: Fast load times, instant interactions
3. **Scalability**: Easy to extend, well-organized
4. **Maintainability**: Consistent patterns, documented

The codebase prioritizes clarity over cleverness, making it easy to understand, modify, and scale as the platform grows.

From state management to component design, every decision supports the core mission: **help users build DSA skills through consistent daily practice**.
