# Skilloop - Complete User Flow Documentation

Complete end-to-end user journey from landing to daily practice.

---

## Flow Overview

```
Landing Page
    ↓
[Sign In] or [Sign Up]
    ↓
Login ←→ Signup
    ↓
Onboarding (3 steps)
    ↓
Skill Assessment Quiz (10 questions)
    ↓
Assessment Result
    ↓
Dashboard (Main App)
    ↓
├── Today's Question
├── Roadmap
├── Leaderboard
├── Profile
└── Settings
```

---

## Detailed Flow

### 1. Landing Page
**File**: `src/app/pages/Landing.tsx`

**Purpose**: Marketing entry point

**Actions**:
- Click "Get Started" → Sign Up page
- Click "Sign In" (header) → Login page

**Content**:
- Hero section with value proposition
- 4 feature cards (Daily Practice, AI Hints, Track Progress, Roadmap)
- CTA sections

---

### 2. Authentication Flow

#### 2A. Login Page
**File**: `src/app/pages/Login.tsx`

**Form Fields**:
- Email
- Password
- Remember me checkbox
- Forgot password link

**Actions**:
- Submit form → Dashboard (existing user)
- "Sign up" link → Sign Up page
- "← Back to home" → Landing page

**UX Details**:
- Auto-focus on email field
- Validation on submit
- Clean, centered card layout

---

#### 2B. Signup Page
**File**: `src/app/pages/Signup.tsx`

**Form Fields**:
- Full Name
- Email
- Password
- Confirm Password

**Validation**:
- Passwords must match
- Email format validation
- Required field checks

**Actions**:
- Submit form → Onboarding (new user flow)
- "Sign in" link → Login page
- "← Back to home" → Landing page

**Legal**:
- Terms of Service link
- Privacy Policy link

---

### 3. Onboarding (Personalization)
**File**: `src/app/pages/Onboarding.tsx`

**Step 1: Name Collection**
- Input: User's preferred name
- Used for: Personalization throughout app
- Validation: Required

**Step 2: Skill Level**
- Options:
  1. Beginner - "New to DSA"
  2. Intermediate - "Know basics, need practice"
  3. Advanced - "Preparing for interviews"
- Used for: Content difficulty calibration
- Selection type: Single choice

**Step 3: Goal Setting**
- Options:
  1. Placement Prep - "Get ready for campus placements"
  2. Interview Prep - "Ace technical interviews"
  3. Learning - "Build strong fundamentals"
- Used for: Content recommendation
- Selection type: Single choice

**Navigation**:
- Back button (steps 2-3)
- Continue/Get Started button
- Step indicator (1/3, 2/3, 3/3)

**On Complete**: → Skill Assessment Quiz

---

### 4. Skill Assessment Quiz
**File**: `src/app/pages/SkillAssessment.tsx`

**Purpose**: Accurately assess user's current DSA knowledge

**Format**:
- 10 multiple-choice questions
- Topics: Time complexity, data structures, algorithms
- Progressive difficulty
- No time limit

**Question Categories**:
1. Binary Search complexity
2. Stack (LIFO)
3. Quick Sort complexity
4. Tree traversal
5. Merge Sort space complexity
6. Priority Queue implementation
7. Hash table worst case
8. Divide-and-conquer algorithm
9. Binary tree nodes
10. Shortest path algorithm

**Navigation**:
- Previous button (available after Q1)
- Next button (enabled after selection)
- Progress bar at top
- Dot indicators at bottom

**UX Features**:
- Selected option highlighted (accent border)
- Smooth transitions between questions
- Can go back and change answers
- All answers stored before final submit

**On Complete**: → Assessment Result

---

### 5. Assessment Result
**File**: `src/app/pages/AssessmentResult.tsx`

**Display**:
- Large score display (X/10)
- Percentage bar
- Determined skill level
- Personalized message

**Skill Level Determination**:
- 80-100% (8-10 correct) → Advanced
- 50-79% (5-7 correct) → Intermediate
- 0-49% (0-4 correct) → Beginner

**Messages**:
- **Advanced**: "Excellent Work! You have a strong foundation in DSA."
- **Intermediate**: "Good Progress! You know the basics."
- **Beginner**: "Great Start! Everyone starts somewhere."

**Stats Breakdown**:
- Score percentage
- Skill level
- Total questions

**Action**: "Continue to Dashboard" → Main App

---

### 6. Main Application (Authenticated)

**Layout**: Sidebar + Main Content

**Sidebar Navigation** (6 items):
1. Dashboard (Home icon)
2. Today's Question (Target icon)
3. Roadmap (Map icon)
4. Leaderboard (Trophy icon)
5. Profile (User icon)
6. Settings (Settings icon)

**Footer**: User profile card

---

### 6A. Dashboard
**File**: `src/app/pages/Dashboard.tsx`

**Layout**:
```
┌─────────────────────────────────────────┐
│  Welcome back, [Name]                   │
├─────────────────────────────────────────┤
│  [Streak] [Solved] [Topics] (3 cards)   │
├───────────────────────┬─────────────────┤
│                       │                 │
│  Today's Question     │  Recent         │
│  (Featured)           │  Activity       │
│                       │                 │
│  Topic Progress       │                 │
│  (Progress Bars)      │                 │
└───────────────────────┴─────────────────┘
```

**Key Stats**:
- Current streak (days)
- Problems solved (total)
- Topics in progress

**Featured**:
- Today's daily question
- "Start Solving" button → Today's Question page

**Topic Progress**:
- 5 main topics with progress bars
- Arrays, Strings, Linked Lists, Trees, Graphs
- Click topic → Roadmap

**Recent Activity**:
- Last 3 solved problems
- Timestamp for each

---

### 6B. Today's Question
**File**: `src/app/pages/TodayQuestion.tsx`

**Layout**: 2-column split

**Left Panel**:
- Problem title
- Difficulty badge (Easy/Medium/Hard)
- Topic badge (e.g., Arrays)
- Problem statement
- Examples (2-3)
- Constraints
- AI Hints (collapsible)

**Right Panel**:
- Code editor (textarea)
- Pre-filled function signature
- Test results area
- Action buttons:
  - "Run Tests" (secondary)
  - "Submit Solution" (primary)

**AI Hints**:
- Hidden by default
- "Show Hints" button to expand
- 3 progressive hints (easy → specific)
- Numbered list format

**Submission Flow**:
```
Write code → Run Tests → Fix issues → Submit
                              ↓
                    Success banner + streak update
```

**Success State**:
- Green checkmark
- "Solution Submitted!" message
- Streak increment
- "Come back tomorrow" encouragement

---

### 6C. Roadmap
**File**: `src/app/pages/Roadmap.tsx`

**Structure**:
4 Categories × Multiple Topics

**Categories**:
1. **Fundamentals**
   - Arrays & Strings
   - Hash Tables
   - Recursion Basics

2. **Data Structures**
   - Linked Lists
   - Stacks & Queues
   - Trees (Binary Trees)
   - Heaps & Priority Queues
   - Graphs

3. **Algorithms**
   - Binary Search
   - Two Pointers
   - Sliding Window
   - Backtracking
   - Dynamic Programming
   - Greedy Algorithms

4. **Advanced Topics**
   - Bit Manipulation
   - Tries
   - Advanced DP
   - System Design Basics

**Topic Card States**:
- **Completed**: Green checkmark, 100% progress
- **In Progress**: Blue circle, partial progress
- **Locked**: Lock icon, grayed out, "Complete prerequisites"

**Layout**: 2-column grid per category

---

### 6D. Leaderboard
**File**: `src/app/pages/Leaderboard.tsx`

**Purpose**: Competitive motivation through rankings

**Your Stats** (3 cards):
- Your Rank (e.g., #142, +12 from last week)
- Your Score (points)
- Percentile (Top X%)

**Top 10 Display**:
- Rank (1-10)
- Icons for top 3:
  - 🏆 Gold (1st)
  - 🥈 Silver (2nd)
  - 🥉 Bronze (3rd)
- User name
- Problems solved
- Current streak
- Total points

**Filters**:
- "This Month" (active)
- "All Time"

**Scoring System**:
- Easy problem: +10 points
- Medium problem: +20 points
- Hard problem: +30 points
- Daily streak bonus: +5 points per day

**Visual Hierarchy**:
- Top 3 have subtle accent background
- Rest have hover effect
- Clean, scannable list

---

### 6E. Profile
**File**: `src/app/pages/Profile.tsx`

**Header**:
- User name (large)
- Skill level + goal (subtitle)

**Stats Grid** (4 cards):
1. Total Solved (with checkmark icon)
2. Current Streak (with calendar icon)
3. Topics Mastered (with trophy icon)
4. This Week's count (with trend icon)

**Activity Heatmap**:
- GitHub-style contribution grid
- Color intensity by problems solved
- Last 8 days shown
- Hover shows date + count

**Achievements**:
- 4 achievement cards
- Unlocked: Accent border, colored icon
- Locked: Grayscale, reduced opacity

**Examples**:
- First Steps (solved first problem)
- Week Warrior (7 day streak)
- Array Master (completed all arrays)
- Consistency King (30 day streak)

**Streak Detail**:
- Current streak (large)
- Longest streak (secondary)

---

### 6F. Settings
**File**: `src/app/pages/Settings.tsx`

**Sections** (5 cards):

#### 1. Profile
- Icon: User
- Fields:
  - Full Name (input)
  - Email (input)
  - Skill Level (dropdown)
  - Learning Goal (dropdown)
- Button: "Save Changes"

#### 2. Notifications
- Icon: Bell
- Toggles:
  - Daily Reminders (on/off)
  - Streak Alerts (on/off)
  - Achievement Notifications (on/off)
- Toggle UI: iOS-style switches

#### 3. Appearance
- Icon: Palette
- Toggle:
  - Dark Mode (on/off)
- Description: "Use dark theme for reduced eye strain"

#### 4. Security
- Icon: Lock
- Actions:
  - "Change Password" button

#### 5. Account Actions
- Icon: Zap
- Actions:
  - "Export My Data" (secondary button)
  - "Delete Account" (ghost button, red text)

**Layout**: Max-width 3xl, single column

---

## User Journey Scenarios

### Scenario 1: New User (Complete Flow)

```
1. Lands on homepage
2. Clicks "Get Started"
3. Fills signup form → creates account
4. Onboarding:
   - Enters name: "Ravi"
   - Selects level: "Intermediate"
   - Selects goal: "Placement Prep"
5. Takes assessment quiz:
   - Answers 10 questions
   - Scores 6/10 (60%)
6. Views result:
   - Determined as "Intermediate"
   - Sees encouraging message
   - Clicks "Continue to Dashboard"
7. Arrives at Dashboard:
   - Sees personalized greeting
   - Views today's question
   - Checks streak (0 days)
8. Clicks "Start Solving"
9. Reads problem, uses hints
10. Writes solution, submits
11. Streak increases to 1 day
12. Returns to dashboard
```

---

### Scenario 2: Returning User (Daily Practice)

```
1. Visits site, clicks "Sign In"
2. Enters credentials → Dashboard
3. Sees:
   - "Welcome back, Ravi"
   - Streak: 7 days
   - New daily question
4. Clicks "Start Solving"
5. Solves problem
6. Submits successfully
7. Streak → 8 days
8. Checks leaderboard
   - Rank improved: +5
9. Views profile
   - Activity heatmap filled
   - New achievement unlocked
10. Logs out
```

---

### Scenario 3: Exploring Roadmap

```
1. User on Dashboard
2. Clicks "View Full Roadmap" or sidebar
3. Views categories:
   - Fundamentals (mostly complete)
   - Data Structures (in progress)
   - Algorithms (locked)
4. Clicks "Binary Search" topic
   - (Future: Opens topic detail)
5. Sees progress: 6/12 problems
6. Back to dashboard
7. Focuses on today's question
```

---

## State Management

### User State
```typescript
interface UserData {
  name: string;
  level: 'beginner' | 'intermediate' | 'advanced';
  goal: 'placement' | 'interview' | 'learning';
  assessmentScore?: number;
}
```

### App State
```typescript
type AppState = 
  | 'landing'           // Not authenticated
  | 'login'             // Login page
  | 'signup'            // Signup page
  | 'onboarding'        // Personalization
  | 'assessment'        // Skill quiz
  | 'assessment-result' // Quiz results
  | 'app';              // Authenticated app

type Page = 
  | 'dashboard'
  | 'today'
  | 'roadmap'
  | 'leaderboard'
  | 'profile'
  | 'settings';
```

---

## Navigation Flows

### Authentication Flows
```
Landing → Sign Up → Onboarding → Assessment → Result → Dashboard
Landing → Sign In → Dashboard
```

### In-App Navigation (Sidebar)
```
Dashboard (home base)
   ↓
├── Today's Question → Back to Dashboard
├── Roadmap → (persistent)
├── Leaderboard → (persistent)
├── Profile → (persistent)
└── Settings → (persistent)
```

### Quick Actions
```
Dashboard → "Start Solving" → Today's Question
Dashboard → "View Full Roadmap" → Roadmap
Dashboard → Recent Activity Item → (Future: Problem detail)
```

---

## Data Flow

### On Signup
```
1. User fills form
2. Submit → Create account
3. Navigate to Onboarding
4. Collect: name, level, goal
5. Navigate to Assessment
6. Collect: quiz answers
7. Calculate score
8. Determine skill level
9. Navigate to Dashboard
10. App state = 'app'
```

### On Login
```
1. User enters credentials
2. Validate
3. Fetch user data
4. Navigate to Dashboard
5. App state = 'app'
```

### On Problem Submission
```
1. User writes code
2. Clicks "Submit"
3. Validate solution
4. Update:
   - Problems solved count
   - Streak (if daily)
   - Topic progress
   - Score/points
5. Show success message
6. Update dashboard stats
```

---

## Page Transitions

### Transition Type
All page transitions are **instant** (no loading animations).

**Philosophy**: 
- Fast > Fancy
- Instant navigation feels responsive
- No artificial delays

### Visual Continuity
- Sidebar remains consistent
- Only main content area changes
- No full-page reloads
- Smooth scroll to top on page change

---

## Empty States

### Dashboard (First Day)
```
🎯 Ready to start?
Your first problem is waiting.
[Start Today's Question]
```

### Leaderboard (New User)
```
Rank: --
Complete your first problem to enter the leaderboard!
```

### Profile (New User)
```
Streak: 0 days
Solved: 0 problems
Start solving to see your progress!
```

### Settings (Default)
All settings have sensible defaults:
- Notifications: ON
- Dark Mode: OFF
- Email: From account

---

## Error States

### Login Failed
- Red border on inputs
- Error message below form
- "Invalid email or password"

### Assessment (No Selection)
- "Next" button disabled
- No selection = can't proceed

### Problem Submission (Failed Tests)
- Show failed test cases
- Red highlights
- "Try again" message

---

## Success States

### Problem Solved
- Green checkmark icon
- "Solution Submitted!" headline
- Streak update: "Streak now 8 days!"
- Encouraging message

### Achievement Unlocked
- (Future) Toast notification
- Icon + title
- Brief description

### Profile Updated
- "Changes saved" message
- Brief confirmation
- No page reload

---

## Mobile Considerations (Future)

### Responsive Breakpoints
- Desktop: 1024px+
- Tablet: 768-1023px
- Mobile: <768px

### Mobile Adaptations
- Sidebar → Hamburger menu or bottom nav
- 2-column grids → Single column
- Problem workspace → Stacked (problem → editor)
- Reduced padding (p-6 → p-4)

**Priority**: Desktop-first, mobile is secondary

---

## Performance Targets

### Page Load
- Landing: <1s
- Dashboard: <1.5s (with data)
- All pages: <2s

### Interaction
- Button click → action: <100ms
- Page navigation: Instant
- Form submission: <500ms

### Bundle Size
- Keep minimal
- Code-split routes (future)
- Lazy load non-critical components

---

## Accessibility

### Keyboard Navigation
- Tab through all interactive elements
- Enter/Space to activate
- Escape to close modals
- Arrow keys in lists

### Screen Reader
- Semantic HTML
- ARIA labels where needed
- Meaningful alt text
- Form labels

### Focus Management
- Visible focus rings (2px accent)
- Logical tab order
- Auto-focus on first input (forms)
- Focus trap in modals (future)

---

## Future Enhancements

### Phase 2
- Code syntax highlighting (Monaco)
- Test case visualization
- Solution explanations
- Peer solutions view

### Phase 3
- Discussion forum per problem
- Video explanations
- Custom practice filters
- Progress export (PDF)

### Phase 4
- Team challenges
- Mock interviews
- Mentor matching
- Study groups

---

## Summary

Skilloop's complete flow is designed to:
1. **Onboard quickly** - 3-step personalization + 10-question assessment
2. **Assess accurately** - Quiz determines skill level automatically
3. **Motivate daily** - Streaks, leaderboard, achievements
4. **Track progress** - Visual roadmap, stats, heatmap
5. **Stay focused** - Minimal UI, clear paths, no distractions

Every screen supports the core habit: **solve one problem every day**.

From first visit to daily practice, the flow is smooth, purposeful, and respectful of the user's time and attention.
