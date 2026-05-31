# Skilloop UX Flow

Complete user journey and interaction patterns for the DSA learning platform.

---

## User Journey Overview

```
Landing Page → Onboarding (3 steps) → Dashboard → Daily Practice Loop
                                         ↓
                              Roadmap ←→ Profile
```

---

## 1. Landing Experience

### First Impression (0-5 seconds)
**Goal**: Communicate value immediately

**Visual Hierarchy**:
1. Hero headline: "Master DSA, One Day at a Time"
2. Subheadline: Clear value proposition
3. Primary CTA: "Get Started Free"

**Scroll Behavior**:
- Hero section → Features grid → Final CTA
- No sticky nav (clean, focused)
- Fast scroll (lightweight content)

**CTAs**:
- Primary: "Get Started Free" (2 locations)
- Secondary: "Sign In" (header, subtle)

**User Actions**:
- Click "Get Started" → Onboarding
- Click "Sign In" → (Future: Auth flow)

---

## 2. Onboarding Flow

### Philosophy
- **Fast**: 3 steps, ~30 seconds
- **Personal**: Collect just enough to customize
- **Progressive**: One question at a time
- **Skippable**: All have defaults (but encourage completion)

### Step 1: Name Collection
**Question**: "What should we call you?"

**Interaction**:
- Auto-focus on input field
- Type name → "Continue" enabled
- Press Enter → Advance to Step 2

**Validation**:
- Required (minimum 1 character)
- No special validation (accept any name)

**UX Polish**:
- Placeholder: "Enter your name"
- Clear, large input field
- Immediate feedback (button state)

---

### Step 2: Skill Level
**Question**: "What's your current level?"

**Options**:
1. Beginner - "New to DSA"
2. Intermediate - "Know basics, need practice"
3. Advanced - "Preparing for interviews"

**Interaction**:
- Click card → Selected state
- Selection → "Continue" enabled
- No multi-select (one level only)

**Visual Feedback**:
- Selected: Accent border + light background
- Hover: Subtle border color change
- Smooth transitions

**Why This Matters**:
- Customizes daily question difficulty
- Personalizes roadmap starting point
- Sets appropriate hints complexity

---

### Step 3: Goal Setting
**Question**: "What's your main goal?"

**Options**:
1. Placement Prep - "Get ready for campus placements"
2. Interview Prep - "Ace technical interviews"
3. Learning - "Build strong fundamentals"

**Interaction**:
- Same pattern as Step 2
- Selection → "Get Started" button
- Click "Get Started" → Dashboard

**Why This Matters**:
- Customizes problem selection
- Tailors motivational messaging
- Informs progress tracking

---

### Navigation Between Steps
- **Back**: Available from Step 2 & 3
- **Progress**: "Step X of 3" indicator
- **Skip**: Not explicitly offered (reduces friction)
- **Data Persistence**: Kept in state, submitted at end

---

## 3. Dashboard Experience

### Mental Model
The dashboard is **mission control** - everything important at a glance.

### Visual Zones
```
┌─────────────────────────────────────────────┐
│  Header: Welcome back, [Name]               │
├─────────────────────────────────────────────┤
│  Stats: Streak | Solved | Topics (3 cards)  │
├─────────────────────────┬───────────────────┤
│                         │                   │
│  Today's Question       │  Recent Activity  │
│  (Featured Card)        │  (Timeline)       │
│                         │                   │
│  Topic Progress         │                   │
│  (Progress Bars)        │                   │
└─────────────────────────┴───────────────────┘
```

### Priority Hierarchy
1. **Today's Question** - Primary action (largest card, "New" badge)
2. **Streak Display** - Motivation (flame icon, prominent)
3. **Progress Overview** - Context (what you're working on)
4. **Recent Activity** - Validation (what you've accomplished)

---

### Key Interactions

#### 1. Starting Daily Question
**Path**: Dashboard → Today's Question

**Trigger**: Click "Start Solving" button

**Result**: Navigate to full question page

**Visual Cue**:
- Large, colorful card
- "New" badge if not attempted
- Play icon on button

---

#### 2. Viewing Progress
**Path**: Dashboard → Roadmap (click "View Full Roadmap")

**What's Shown**:
- Topic-wise completion bars
- Current topic highlighted
- Locked topics grayed out

**Why This Works**:
- Gives sense of achievement
- Shows clear path forward
- Motivates completion

---

#### 3. Sidebar Navigation
**Always Visible**: Yes (sticky)

**States**:
- Active page: Accent background
- Hover: Semi-transparent accent
- Inactive: Transparent

**Keyboard Shortcuts** (Future):
- `Cmd/Ctrl + 1`: Dashboard
- `Cmd/Ctrl + 2`: Today's Question
- `Cmd/Ctrl + 3`: Roadmap
- `Cmd/Ctrl + 4`: Profile

---

## 4. Daily Question Page

### Purpose
Focused problem-solving environment with minimal distraction.

### Layout Strategy
```
┌─────────────────────┬─────────────────────┐
│                     │                     │
│  Problem Statement  │  Code Editor        │
│  Examples           │  (Your Solution)    │
│  Constraints        │                     │
│  AI Hints           │  Test Results       │
│                     │  [Run] [Submit]     │
└─────────────────────┴─────────────────────┘
```

### Left Panel: Problem
**Content**:
- Title + Difficulty badge
- Problem statement (clear, concise)
- Examples (formatted blocks)
- Constraints (bullet list)
- AI Hints (collapsible)

**Reading Experience**:
- Large text, generous spacing
- Code examples in monospace
- Syntax highlighting (subtle)

---

### Right Panel: Solution
**Code Editor**:
- Textarea with monospace font
- Syntax: Basic (or future: Monaco/CodeMirror)
- Auto-save (local storage)
- Pre-filled function signature

**Actions**:
1. **Run Tests**: Check against sample cases
2. **Submit Solution**: Mark as complete

**Feedback**:
- Test results inline (pass/fail)
- Submission success: Green banner
- Streak increment notification

---

### AI Hints System
**Philosophy**: Guide, don't solve

**UX Pattern**:
- Collapsed by default (encourages thinking first)
- Click "Show Hints" → Expands
- Progressive disclosure (3 hints, ordered easy → specific)

**Visual**:
- Lightbulb icon (universal "idea" symbol)
- Numbered hints (1, 2, 3)
- Subtle background to differentiate

**Why This Works**:
- Reduces frustration (user control)
- Maintains challenge (not auto-shown)
- Builds understanding (not just answers)

---

### Completion Flow
```
Write code → Run Tests → (Fix issues) → Submit → Success Banner
                                           ↓
                              "Streak now 8 days!" 
                                           ↓
                              "Come back tomorrow"
```

**Success State**:
- Checkmark icon
- Encouraging message
- Streak update
- Subtle confetti (optional, minimal)

---

## 5. Roadmap Page

### Purpose
Visual learning path, showing progression from basics to advanced.

### Organization
**Categories** (4 sections):
1. Fundamentals
2. Data Structures
3. Algorithms
4. Advanced Topics

**Topics per Category**:
- Card-based grid (2 columns)
- Progress bar per topic
- Status icon (completed / in-progress / locked)

---

### Topic Card States

#### Completed
- ✓ Green checkmark icon
- 100% progress bar
- Full color, clickable

#### In Progress
- ◯ Accent circle icon
- Partial progress bar (e.g., "5/12 problems")
- Full color, clickable

#### Locked
- 🔒 Lock icon
- No progress bar
- Grayed out, not clickable
- Text: "Complete prerequisites to unlock"

---

### Interaction Patterns
- **Click Topic Card**: (Future) View topic problem list
- **Hover**: Subtle shadow (only if unlocked)
- **Scroll**: Natural flow through categories

### Mental Model
Think of it as a skill tree in a game:
- Clear progression
- Prerequisites unlock next topics
- Visual satisfaction of completion

---

## 6. Profile Page

### Purpose
Personal analytics, achievements, and motivation.

### Content Sections

#### Stats Overview (4 cards)
1. Total Solved
2. Current Streak
3. Topics Mastered
4. This Week's Activity

**Visual**: Same card pattern as dashboard

---

#### Activity Heatmap
**Inspiration**: GitHub contributions graph

**Visual**:
- Grid of squares (1 square = 1 day)
- Color intensity = problems solved
- Hover: Tooltip with exact count

**Why This Works**:
- Visual streak reinforcement
- Pattern recognition (consistency visible)
- Gamification (fill the grid)

---

#### Achievements System
**Unlockable Badges**:
- First Steps (solve 1 problem)
- Week Warrior (7 day streak)
- Array Master (complete arrays topic)
- Consistency King (30 day streak)

**Display**:
- Unlocked: Color, accent border
- Locked: Grayscale, reduced opacity

**Future**: Share achievements, public profiles

---

#### Streak Detail
**Current Streak**: Large display with flame icon
**Longest Streak**: Secondary metric
**Goal**: Motivate daily return

---

## 7. Micro-Interactions

### Buttons
- **Hover**: Color darkens slightly (10% opacity change)
- **Click**: Instant action (no loading spinner unless >500ms)
- **Disabled**: 50% opacity, cursor-not-allowed

### Cards
- **Hover**: Subtle shadow appears (`shadow-sm`)
- **Click**: Instant navigation
- **Active**: Accent border (if selectable)

### Forms
- **Focus**: Ring appears (2px accent color)
- **Error**: Border red + error message below
- **Success**: Checkmark + green message

### Progress Bars
- **Update**: Smooth animation (300ms)
- **Completion**: Brief highlight/pulse

---

## 8. Error States & Edge Cases

### No Internet
- Show cached data (if available)
- Subtle banner: "You're offline"
- Allow code writing (save locally)

### First Day (No Streak)
- Show "Start your streak today!"
- Emphasize daily question

### All Topics Locked (New User)
- Unlock first topic automatically
- Guide: "Start with Fundamentals"

### No Activity (Returning User)
- Welcoming message: "Welcome back!"
- Highlight missed days (gently)
- Don't guilt-trip, encourage

---

## 9. Empty States

### Dashboard - No Problems Solved Yet
```
🎯 Ready to start?
Your first problem is waiting.
[Start Today's Question]
```

### Roadmap - Fresh User
```
📍 You're at the beginning
Start with fundamentals and work your way up.
[Begin with Arrays]
```

### Profile - New Account
```
📊 Your journey starts here
Solve your first problem to see stats.
```

---

## 10. Navigation Patterns

### Sidebar Navigation
- **Always visible** on desktop
- **Active state**: Clear visual indicator
- **Click**: Instant page change

### Breadcrumbs
- Not needed (flat hierarchy)
- Use "Back" buttons for sub-pages only

### Deep Linking
- Each page has unique URL (future routing)
- Shareable links to specific questions

---

## 11. Engagement Loops

### Daily Loop (Primary)
```
Wake up → Open Skilloop → See streak → Solve question 
   ↑                                          ↓
   └──────── Repeat tomorrow ←────────────────┘
```

### Weekly Loop
- Review weekly progress (profile page)
- See which topics advanced
- Plan next week's focus

### Topic Completion Loop
```
Start topic → Solve problems → See progress → Complete 
     ↑                                            ↓
     └─────────── Next topic unlocked ←───────────┘
```

---

## 12. Gamification Elements (Subtle)

### What's Included
✅ Streak counter (visible, motivating)
✅ Progress bars (clear advancement)
✅ Achievements (optional, fun)
✅ Topic unlocks (progression)

### What's Avoided
❌ Leaderboards (too competitive)
❌ Points/XP (arbitrary numbers)
❌ Social comparison (anxiety-inducing)
❌ Push notifications (respects boundaries)

**Philosophy**: Internal motivation > external pressure

---

## 13. Accessibility Considerations

### Keyboard Navigation
- Tab through all interactive elements
- Enter to activate buttons/links
- Arrow keys in lists/grids

### Screen Readers
- Semantic HTML (headings, landmarks)
- Alt text for icons (when meaningful)
- ARIA labels for complex interactions

### Focus Management
- Visible focus rings
- Logical tab order
- Auto-focus on first input (forms)

---

## 14. Performance Expectations

### Page Load
- **Target**: <1 second
- **Strategy**: Minimal JS, no heavy libraries
- **Perception**: Instant feel

### Interactions
- **Target**: <100ms response
- **Strategy**: No artificial delays
- **Perception**: Snappy, responsive

### Data Loading
- **Strategy**: Load dashboard data on mount
- **No spinners**: Pre-render with static data
- **Progressive**: Load non-critical data after paint

---

## 15. Mobile Considerations (Future)

### Layout Changes
- Sidebar → Bottom nav or hamburger
- 2-column grids → Single column
- Reduce padding (6 → 4)

### Question Page
- Stack vertically (problem → editor)
- Collapsible sections
- Fixed action buttons (bottom)

### Focus
- Still optimize for desktop first
- Mobile is supplementary (quick checks)

---

## 16. Future Enhancements

### Phase 2 Ideas
- Code syntax highlighting (Monaco editor)
- Test case visualization
- Solution explanations (after submission)
- Peer solutions (see others' approaches)

### Phase 3 Ideas
- Discussion forum per question
- Video explanations (embed YouTube)
- Custom practice sessions (topic filters)
- Export progress (PDF report)

### Never Add
- Social features (comments, likes)
- Real-time multiplayer (distracting)
- Complex gamification (points, levels)

---

## Summary

Skilloop's UX is designed around one core loop: **daily problem solving**.

Every screen, interaction, and feature supports this loop or gets out of the way. The result is a calm, focused environment where users build skills through consistency, not complexity.

**Key Principles**:
1. Clarity over cleverness
2. Instant feedback
3. Clear progress
4. Minimal friction
5. Respectful engagement

The user should feel accomplished, not overwhelmed. Motivated, not manipulated. Focused, not distracted.
