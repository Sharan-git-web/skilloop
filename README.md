# Skilloop

A minimal, desktop-first DSA (Data Structures & Algorithms) learning platform designed for college students and placement preparation.

![License](https://img.shields.io/badge/license-MIT-blue.svg)
![React](https://img.shields.io/badge/react-18.3-blue.svg)
![TypeScript](https://img.shields.io/badge/typescript-5.x-blue.svg)
![Tailwind](https://img.shields.io/badge/tailwind-4.x-blue.svg)

---

## Overview

Skilloop helps users master DSA through **daily practice** with a clean, distraction-free interface. Built with React, TypeScript, and Tailwind CSS, it emphasizes consistency over complexity.

### Key Features

- 🔐 **Complete Auth Flow** - Login, signup, and secure authentication
- 📝 **Skill Assessment Quiz** - 10-question quiz to determine your level
- 🎯 **Daily Coding Questions** - One curated problem per day
- 💡 **AI Hints** - Progressive hints that guide without solving
- 📊 **Progress Tracking** - Visual progress across topics
- 🔥 **Streaks** - Gamification to build daily habits
- 🗺️ **Topic Roadmap** - Structured learning path from basics to advanced
- 🏆 **Leaderboard** - Competitive rankings with scoring system
- 👤 **Personalized Onboarding** - Customized based on skill level and goals
- ⚙️ **Settings & Profile** - Full account management

---

## Design Philosophy

### Minimal SaaS Aesthetic
- **Extremely minimal** - No unnecessary elements
- **Calm and distraction-free** - Focused learning environment
- **Fast loading feel** - Instant interactions, no loading spinners
- **Developer-friendly UI** - Patterns from Linear, Notion, Vercel

### Design Principles
1. **Clarity over cleverness** - Obvious, not clever
2. **Instant feedback** - No artificial delays
3. **Clear progress** - Visual advancement
4. **Minimal friction** - Smooth, intuitive flows
5. **Respectful engagement** - Motivating, not manipulative

### Design Inspiration
- [Linear](https://linear.app) - Clean navigation, minimal design
- [Notion](https://notion.so) - Content hierarchy, card layouts
- [Vercel](https://vercel.com) - Typography, spacing
- [LeetCode](https://leetcode.com) - Problem-solving interface
- [Raycast](https://raycast.com) - Keyboard shortcuts, speed

---

## Tech Stack

- **Frontend**: React 18.3
- **Language**: TypeScript
- **Styling**: Tailwind CSS 4.x
- **Icons**: Lucide React
- **Components**: Radix UI primitives
- **Build**: Vite

---

## Project Structure

```
skilloop/
├── src/
│   ├── app/
│   │   ├── components/       # Reusable UI components
│   │   │   ├── Button.tsx
│   │   │   ├── Card.tsx
│   │   │   ├── Input.tsx
│   │   │   ├── Sidebar.tsx
│   │   │   ├── ProgressBar.tsx
│   │   │   └── StreakDisplay.tsx
│   │   ├── pages/            # Main application pages
│   │   │   ├── Landing.tsx
│   │   │   ├── Login.tsx
│   │   │   ├── Signup.tsx
│   │   │   ├── Onboarding.tsx
│   │   │   ├── SkillAssessment.tsx
│   │   │   ├── AssessmentResult.tsx
│   │   │   ├── Dashboard.tsx
│   │   │   ├── TodayQuestion.tsx
│   │   │   ├── Roadmap.tsx
│   │   │   ├── Leaderboard.tsx
│   │   │   ├── Profile.tsx
│   │   │   └── Settings.tsx
│   │   └── App.tsx           # Main app component
│   └── styles/
│       ├── theme.css         # Design tokens & theme
│       └── fonts.css         # Font imports
├── DESIGN_SYSTEM.md          # Complete design system docs
├── COMPONENT_LIBRARY.md      # Component reference
├── UX_FLOW.md                # User journey & interactions
├── COMPLETE_FLOW.md          # Detailed page-by-page flow
└── README.md                 # This file
```

---

## Color System

### Light Mode
```
Background:  #fafafa  (off-white)
Foreground:  #0a0a0a  (near-black)
Accent:      #6366f1  (indigo)
Card:        #ffffff  (white)
Border:      #e5e5e5  (subtle gray)
```

### Dark Mode
```
Background:  #0a0a0a  (near-black)
Foreground:  #fafafa  (off-white)
Accent:      #6366f1  (indigo - same)
Card:        #171717  (dark gray)
Border:      #262626  (subtle dark)
```

### Key Decision
**One accent color only**: `#6366f1` (indigo/purple) for all interactive elements, focus states, and highlights.

---

## Typography

- **Font**: System font stack (SF Pro, Segoe UI, Roboto)
- **Weights**: Only normal (400) and semibold (500)
- **Scale**: 3rem → 2rem → 1.5rem → 1rem → 0.875rem
- **Hierarchy**: Size-based, not weight-based

---

## Components

### Core Components
- **Button** - 3 variants (primary, secondary, ghost), 3 sizes
- **Card** - Clean container with optional hover effect
- **Input** - Form input with label and error states
- **Sidebar** - Persistent navigation (256px wide)
- **ProgressBar** - Animated progress indicator
- **StreakDisplay** - Gamified streak counter

See [COMPONENT_LIBRARY.md](./COMPONENT_LIBRARY.md) for complete reference.

---

## Pages

### 1. Landing
Marketing page with hero, features, and CTAs

### 2. Login & Signup
Complete authentication flow with form validation

### 3. Onboarding
3-step personalization flow:
1. Name collection
2. Skill level (Beginner/Intermediate/Advanced)
3. Goal selection (Placement/Interview/Learning)

### 4. Skill Assessment
10-question quiz to determine user's DSA knowledge level:
- Multiple-choice questions
- Topics: Time complexity, data structures, algorithms
- Can navigate back and change answers
- Score determines recommended difficulty level

### 5. Assessment Result
Shows quiz performance and determined skill level:
- Score out of 10
- Percentage and progress bar
- Personalized message based on performance
- Automatic level assignment (Beginner/Intermediate/Advanced)

### 6. Dashboard
Main hub showing:
- Personalized greeting
- Current streak, problems solved, topics in progress
- Featured daily question
- Topic progress bars
- Recent activity timeline

### 7. Today's Question
Split-screen problem-solving workspace:
- Problem statement with examples (left)
- Code editor (right)
- AI hints (collapsible)
- Run tests & submit buttons
- Success state with streak update

### 8. Roadmap
Visual learning path with:
- 4 categories (Fundamentals → Advanced)
- Topic cards with progress bars
- Status indicators (completed/in-progress/locked)
- Prerequisite-based unlocking

### 9. Leaderboard
Competitive rankings and scoring:
- Your rank and percentile
- Top 10 users display
- Medals for top 3
- Scoring breakdown
- Filter by time period

### 10. Profile
Personal analytics and achievements:
- Stats overview (4 key metrics)
- Activity heatmap (GitHub-style)
- Achievement badges (unlocked/locked)
- Current and longest streak

### 11. Settings
Complete account management:
- Profile information
- Notification preferences
- Appearance (dark mode)
- Security settings
- Account actions (export data, delete)

See [COMPLETE_FLOW.md](./COMPLETE_FLOW.md) for detailed page-by-page documentation.

---

## User Flow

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

### Complete New User Journey

```
1. Land on homepage
2. Click "Get Started" → Sign Up
3. Create account
4. Onboarding: Enter name, select level, choose goal
5. Take 10-question skill assessment
6. View results and determined skill level
7. Enter dashboard
8. Solve first daily question
9. Build streak and climb leaderboard
```

### Core Loop
The entire platform is built around one habit:

```
Wake up → Check Skilloop → Solve daily question → Maintain streak
   ↑                                                      ↓
   └──────────────── Repeat tomorrow ←─────────────────┘
```

---

## Design Decisions

### What's Included
✅ Complete auth flow (login/signup)  
✅ Skill assessment quiz (10 questions)  
✅ Daily questions (one per day)  
✅ Streaks (visible motivation)  
✅ Leaderboard (healthy competition)  
✅ Points system (clear scoring)  
✅ Progress bars (clear advancement)  
✅ Achievements (optional, fun)  
✅ Topic unlocks (progression)  
✅ AI hints (guided learning)  
✅ Settings & preferences  

### What's Excluded
❌ Social comparison (anxiety-inducing)  
❌ Push notifications (respects boundaries)  
❌ Complex animations (distracting)  
❌ Gradients everywhere (visual noise)  
❌ Aggressive gamification (exploitative)  

---

## Accessibility

- **Keyboard Navigation**: Full keyboard support
- **Focus States**: Visible 2px accent rings
- **Semantic HTML**: Proper headings, landmarks
- **Contrast**: WCAG AA minimum
- **Screen Readers**: ARIA labels where needed

---

## Performance

### Targets
- **Page Load**: <1 second
- **Interactions**: <100ms response
- **Build**: Minimal JS bundle

### Strategy
- No loading spinners (instant feel)
- Minimal animations (fast transitions)
- Pre-render static content
- Lazy load non-critical data

---

## Future Enhancements

### Phase 2
- Code syntax highlighting (Monaco editor)
- Test case visualization
- Solution explanations (post-submission)
- Peer solutions (see others' approaches)

### Phase 3
- Discussion forum per question
- Video explanations (embedded)
- Custom practice sessions (filters)
- Export progress (PDF report)

### Never Add
- Social features (comments, likes)
- Real-time multiplayer (distracting)
- Complex gamification (points, levels)

---

## Documentation

- **[DESIGN_SYSTEM.md](./DESIGN_SYSTEM.md)** - Complete design system guide
- **[COMPONENT_LIBRARY.md](./COMPONENT_LIBRARY.md)** - Component reference
- **[UX_FLOW.md](./UX_FLOW.md)** - User journeys and interactions
- **[COMPLETE_FLOW.md](./COMPLETE_FLOW.md)** - Detailed page-by-page flow documentation

---

## Development

### Installation
```bash
pnpm install
```

### Development Server
The Vite dev server is already running in this environment.

### Build
```bash
pnpm build
```

---

## Design Tokens

All design tokens are defined in `src/styles/theme.css` using CSS variables:

```css
:root {
  --background: #fafafa;
  --foreground: #0a0a0a;
  --accent: #6366f1;
  --card: #ffffff;
  --border: #e5e5e5;
  /* ...and more */
}
```

These map to Tailwind classes:
- `bg-background` → `var(--background)`
- `text-accent` → `var(--accent)`
- `border-border` → `var(--border)`

---

## Contributing

When adding new features:

1. **Follow the design system** - Use existing components
2. **Maintain minimalism** - Less is more
3. **Test accessibility** - Keyboard + screen reader
4. **Document changes** - Update relevant .md files
5. **Keep it fast** - No performance regressions

---

## Target Audience

- **College students** learning DSA
- **Placement preparation** (campus recruitment)
- **Interview prep** (technical interviews)
- **Beginners** building fundamentals

### User Persona
*Ravi, 21, Computer Science Student*
- Preparing for campus placements
- Overwhelmed by too many resources
- Wants structured, daily practice
- Prefers clean, focused interfaces
- Studies on laptop (desktop-first makes sense)

---

## Philosophy

> "Skilloop should feel like a tool, not a toy. It should motivate through progress, not pressure. It should respect the user's time, attention, and intelligence."

### Design Mantras
1. **Clarity over cleverness** - Be obvious, not cute
2. **Calm over chaos** - Reduce noise, increase signal
3. **Progress over perfection** - Ship, iterate, improve
4. **Respect over retention** - User's goals > our metrics

---

## Inspiration & References

### Design
- [Linear](https://linear.app) - Navigation, minimal aesthetic
- [Notion](https://notion.so) - Content organization
- [Vercel](https://vercel.com) - Typography, spacing
- [Stripe](https://stripe.com) - Dashboard design
- [Raycast](https://raycast.com) - Speed, keyboard focus

### Learning Platforms
- [LeetCode](https://leetcode.com) - Problem interface
- [Exercism](https://exercism.org) - Mentorship flow
- [Brilliant](https://brilliant.org) - Learning progression

---

## License

MIT License - see LICENSE file for details

---

## Contact & Feedback

Built with ❤️ for learners who want to master DSA without the noise.

For questions, suggestions, or feedback, please open an issue on GitHub.

---

**Remember**: The best learning platform is the one you use every day. Skilloop is designed to be that platform - minimal, focused, and respectful of your time.

Happy coding! 🚀
