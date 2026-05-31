# Skilloop Component Library

A complete reference for all UI components in the Skilloop design system.

---

## Core Components

### Button
**Path**: `src/app/components/Button.tsx`

**Purpose**: Primary interactive element for actions

**Props**:
```typescript
interface ButtonProps {
  variant?: 'primary' | 'secondary' | 'ghost';
  size?: 'sm' | 'md' | 'lg';
  children: ReactNode;
  className?: string;
  ...HTMLButtonAttributes
}
```

**Variants**:
- `primary`: Accent background (default CTA)
- `secondary`: Gray background (secondary actions)
- `ghost`: Transparent (tertiary actions, nav items)

**Sizes**:
- `sm`: Compact (px-3 py-1.5, text-sm)
- `md`: Default (px-4 py-2)
- `lg`: Large (px-6 py-3)

**Examples**:
```tsx
<Button variant="primary" size="lg">
  Get Started
</Button>

<Button variant="secondary">
  Cancel
</Button>

<Button variant="ghost" size="sm">
  Learn More
</Button>
```

**States**:
- Hover: 10% darker background
- Disabled: 50% opacity, cursor-not-allowed
- Focus: 2px accent ring

**When to Use**:
- Form submissions
- Primary page actions
- Navigation triggers
- Modal confirmations

**When Not to Use**:
- Navigation links (use `<a>` instead)
- Toggle actions (use Switch or Checkbox)

---

### Card
**Path**: `src/app/components/Card.tsx`

**Purpose**: Container for grouped content

**Props**:
```typescript
interface CardProps {
  children: ReactNode;
  className?: string;
  hover?: boolean;
}
```

**Features**:
- White background (light mode) / Dark background (dark mode)
- 1px border (subtle)
- Rounded corners (8px)
- 24px internal padding
- Optional hover shadow

**Examples**:
```tsx
<Card>
  <h3>Streak</h3>
  <p>7 days</p>
</Card>

<Card hover>
  {/* Clickable card with hover effect */}
</Card>
```

**Variants** (via className):
- Default: Standard content card
- Success: `border-success` (completed states)
- Accent: `border-accent bg-accent/5` (selected states)

**When to Use**:
- Stats display
- Question cards
- Topic containers
- Achievement badges

**Layout Patterns**:
```tsx
// Stat card
<Card>
  <div className="flex items-center gap-2 mb-2">
    <Icon className="w-5 h-5 text-accent" />
    <span className="text-2xl font-semibold">42</span>
  </div>
  <div className="text-xs text-muted-foreground">Label</div>
</Card>

// Content card
<Card>
  <h3 className="font-semibold mb-2">Title</h3>
  <p className="text-muted-foreground">Description</p>
</Card>
```

---

### Input
**Path**: `src/app/components/Input.tsx`

**Purpose**: Text input field with label and validation

**Props**:
```typescript
interface InputProps extends InputHTMLAttributes {
  label?: string;
  error?: string;
}
```

**Features**:
- Optional label (top)
- Error message (bottom)
- Focus ring (accent color)
- Clean borders

**Examples**:
```tsx
<Input 
  label="Name" 
  placeholder="Enter your name"
  value={name}
  onChange={(e) => setName(e.target.value)}
/>

<Input 
  label="Email"
  type="email"
  error="Invalid email format"
/>
```

**States**:
- Default: Light gray border
- Focus: 2px accent ring
- Error: Red border + error text
- Disabled: Reduced opacity

**When to Use**:
- Forms (onboarding, settings)
- Search inputs
- Text entry fields

---

### Sidebar
**Path**: `src/app/components/Sidebar.tsx`

**Purpose**: Persistent navigation for authenticated pages

**Props**:
```typescript
interface SidebarProps {
  currentPage: string;
  onNavigate: (page: string) => void;
}
```

**Structure**:
- Header: Logo + brand name
- Navigation: List of nav items
- Footer: Copyright/info

**Nav Items**:
1. Dashboard (Home icon)
2. Today's Question (Target icon)
3. Roadmap (Map icon)
4. Profile (User icon)

**Example**:
```tsx
<Sidebar 
  currentPage="dashboard"
  onNavigate={(page) => setCurrentPage(page)}
/>
```

**Styling**:
- Width: 256px (w-64)
- Sticky: Always visible
- Active state: Accent background
- Hover: Semi-transparent accent

**When to Modify**:
- Adding new pages
- Changing brand logo
- Adjusting nav order

---

### ProgressBar
**Path**: `src/app/components/ProgressBar.tsx`

**Purpose**: Visual progress indicator

**Props**:
```typescript
interface ProgressBarProps {
  value: number;
  max: number;
  label?: string;
  showPercentage?: boolean;
}
```

**Features**:
- Animated fill (300ms transition)
- Optional label and percentage
- Accent color fill
- Gray background

**Examples**:
```tsx
<ProgressBar 
  value={12} 
  max={20} 
  label="Arrays"
  showPercentage
/>

<ProgressBar value={5} max={10} />
```

**Visual**:
- Height: 8px (h-2)
- Background: `bg-secondary`
- Fill: `bg-accent`
- Rounded: Full (pill shape)

**When to Use**:
- Topic completion
- Daily goals
- Skill progress
- Loading states (rarely)

---

### StreakDisplay
**Path**: `src/app/components/StreakDisplay.tsx`

**Purpose**: Gamified streak counter

**Props**:
```typescript
interface StreakDisplayProps {
  days: number;
}
```

**Features**:
- Flame icon (accent color)
- Large day count (2xl font)
- Subtle label ("day streak")
- Circular background

**Example**:
```tsx
<StreakDisplay days={7} />
```

**Visual**:
- Icon: 40px circle with flame
- Number: 24px, semibold
- Label: 12px, muted

**When to Use**:
- Dashboard stats
- Profile page
- Motivational displays

**Variations**:
```tsx
// Inside a card
<Card>
  <StreakDisplay days={streak} />
</Card>

// With additional context
<div>
  <StreakDisplay days={current} />
  <div className="mt-4 pt-4 border-t">
    <p>Longest: {longest} days</p>
  </div>
</div>
```

---

## Page Components

### Landing
**Path**: `src/app/pages/Landing.tsx`

**Purpose**: Marketing page for unauthenticated users

**Props**:
```typescript
interface LandingProps {
  onGetStarted: () => void;
}
```

**Sections**:
1. Header (nav)
2. Hero (headline + CTA)
3. Features (4-item grid)
4. Final CTA
5. Footer

**Features Displayed**:
- Daily Practice
- AI Hints
- Track Progress
- Structured Roadmap

---

### Onboarding
**Path**: `src/app/pages/Onboarding.tsx`

**Purpose**: 3-step personalization flow

**Props**:
```typescript
interface OnboardingProps {
  onComplete: (data: UserData) => void;
}

interface UserData {
  name: string;
  level: string;
  goal: string;
}
```

**Steps**:
1. Name collection (text input)
2. Skill level (3 options)
3. Goal selection (3 options)

**Navigation**:
- Back button (steps 2-3)
- Continue/Get Started button
- Step indicator (bottom)

---

### Dashboard
**Path**: `src/app/pages/Dashboard.tsx`

**Purpose**: Main hub for authenticated users

**Props**:
```typescript
interface DashboardProps {
  name: string;
  onNavigate: (page: string) => void;
}
```

**Content**:
- Personalized greeting
- Stats grid (3 cards)
- Today's question (featured)
- Topic progress (bars)
- Recent activity (timeline)

**Actions**:
- Start today's question
- View full roadmap
- Click topic for details

---

### TodayQuestion
**Path**: `src/app/pages/TodayQuestion.tsx`

**Purpose**: Focused problem-solving workspace

**Props**:
```typescript
interface TodayQuestionProps {
  onBack: () => void;
}
```

**Layout**:
- 2-column split (problem | solution)
- Back navigation
- Difficulty badge
- AI hints (collapsible)
- Code editor (textarea)
- Run/Submit buttons

**States**:
- Default: Ready to solve
- Hints shown: Expanded hints section
- Submitted: Success banner

---

### Roadmap
**Path**: `src/app/pages/Roadmap.tsx`

**Purpose**: Visual learning path

**Props**: None (self-contained)

**Structure**:
- 4 categories (Fundamentals → Advanced)
- Topic cards (2-column grid)
- Status icons (completed/in-progress/locked)
- Progress bars per topic

**Data Structure**:
```typescript
{
  category: string;
  topics: {
    name: string;
    solved: number;
    total: number;
    status: 'completed' | 'in-progress' | 'locked';
  }[]
}
```

---

### Profile
**Path**: `src/app/pages/Profile.tsx`

**Purpose**: Personal analytics and achievements

**Props**:
```typescript
interface ProfileProps {
  name: string;
  level: string;
  goal: string;
}
```

**Sections**:
1. User info (name, level, goal)
2. Stats grid (4 metrics)
3. Activity heatmap
4. Achievements list
5. Streak detail

**Achievements**:
```typescript
{
  title: string;
  desc: string;
  unlocked: boolean;
}
```

---

## Utility Patterns

### Selection Card
Reusable pattern for option selection

```tsx
<button
  onClick={() => setSelected(id)}
  className={`
    w-full text-left p-4 rounded-lg border transition-all
    ${selected === id 
      ? 'border-accent bg-accent/5' 
      : 'border-border hover:border-accent/50'
    }
  `}
>
  <div className="font-medium">{title}</div>
  <div className="text-sm text-muted-foreground">{desc}</div>
</button>
```

**Used In**: Onboarding, Settings

---

### Stat Card
Compact metric display

```tsx
<Card>
  <div className="flex items-center gap-3 mb-2">
    <Icon className="w-5 h-5 text-accent" />
    <span className="text-2xl font-semibold">{value}</span>
  </div>
  <div className="text-xs text-muted-foreground">{label}</div>
</Card>
```

**Used In**: Dashboard, Profile

---

### List Item (Timeline)
Activity or history item

```tsx
<div className="flex items-start gap-3">
  <CheckCircle2 className="w-5 h-5 text-success mt-0.5 flex-shrink-0" />
  <div className="flex-1 min-w-0">
    <div className="font-medium truncate">{title}</div>
    <div className="text-xs text-muted-foreground">{meta}</div>
  </div>
</div>
```

**Used In**: Dashboard (Recent Activity), Profile (History)

---

### Badge
Small label for status/category

```tsx
<span className="px-3 py-1 bg-accent/10 text-accent rounded-full text-sm">
  {label}
</span>
```

**Variants**:
- Accent: `bg-accent/10 text-accent` (new, active)
- Success: `bg-success/10 text-success` (completed)
- Muted: `bg-secondary text-secondary-foreground` (info)

**Used In**: Question cards, Topic cards

---

## Icons Reference

All icons from `lucide-react`

### Navigation Icons
```tsx
import { Home, Target, Map, User } from 'lucide-react';
```

### Status Icons
```tsx
import { CheckCircle2, Circle, Lock } from 'lucide-react';
```

### Action Icons
```tsx
import { Play, Lightbulb, ArrowLeft } from 'lucide-react';
```

### Metric Icons
```tsx
import { Flame, Trophy, TrendingUp, Calendar } from 'lucide-react';
```

### Feature Icons
```tsx
import { Code2, Target, TrendingUp, Zap, Sparkles } from 'lucide-react';
```

**Default Size**: `w-5 h-5` (20px)

---

## Color Usage Guide

### Semantic Colors

**Accent** (`#6366f1` - Indigo)
- Primary buttons
- Active states
- Links
- Progress fills
- Focus rings

**Success** (`#10b981` - Green)
- Completed items
- Success messages
- Checkmarks
- Positive metrics

**Destructive** (`#ef4444` - Red)
- Error messages
- Delete actions
- Validation errors

**Warning** (`#f59e0b` - Amber)
- Caution states
- Important notices

**Muted** (`#71717a` - Gray)
- Secondary text
- Placeholders
- Disabled states
- De-emphasized content

---

## Responsive Utilities

### Grid Patterns
```tsx
// 1 col mobile, 2 col tablet, 3 col desktop
<div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">

// 1 col mobile, 3 col desktop (2/1 split)
<div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
  <div className="lg:col-span-2">{/* Main */}</div>
  <div>{/* Sidebar */}</div>
</div>
```

### Spacing Scale
- `space-y-1`: 4px (tight lists)
- `space-y-3`: 12px (compact lists)
- `space-y-4`: 16px (standard lists)
- `space-y-6`: 24px (section spacing)
- `space-y-8`: 32px (page sections)

### Gap Scale
- `gap-3`: 12px (compact grids)
- `gap-4`: 16px (standard grids)
- `gap-6`: 24px (spacious grids)

---

## Animation Standards

### Transitions
```css
transition-colors    /* Color changes (buttons, links) */
transition-all       /* Multi-property (cards, selections) */
transition-shadow    /* Shadow on hover */
```

### Durations
```css
duration-200         /* Fast (default interactions) */
duration-300         /* Medium (progress bars) */
```

**Rule**: No animation longer than 300ms

---

## Accessibility Checklist

### Interactive Elements
- [ ] Keyboard accessible (Tab navigation)
- [ ] Focus visible (2px accent ring)
- [ ] ARIA labels (where needed)
- [ ] Disabled states clear

### Colors
- [ ] Contrast ratio WCAG AA minimum
- [ ] Not relying on color alone for info
- [ ] Muted text still readable

### Structure
- [ ] Semantic HTML (button, input, nav)
- [ ] Heading hierarchy (h1 → h2 → h3)
- [ ] Alt text for meaningful icons

---

## File Structure

```
src/
├── app/
│   ├── components/
│   │   ├── Button.tsx
│   │   ├── Card.tsx
│   │   ├── Input.tsx
│   │   ├── Sidebar.tsx
│   │   ├── ProgressBar.tsx
│   │   └── StreakDisplay.tsx
│   ├── pages/
│   │   ├── Landing.tsx
│   │   ├── Onboarding.tsx
│   │   ├── Dashboard.tsx
│   │   ├── TodayQuestion.tsx
│   │   ├── Roadmap.tsx
│   │   └── Profile.tsx
│   └── App.tsx
└── styles/
    ├── theme.css
    └── fonts.css
```

---

## Component Creation Checklist

When creating new components:

1. **Props Interface**
   - TypeScript interface
   - Extends HTML attributes when appropriate
   - Optional props with defaults

2. **Styling**
   - Use theme colors (no arbitrary values)
   - Follow spacing scale
   - Consistent border radius

3. **States**
   - Hover effects (if interactive)
   - Disabled state (if applicable)
   - Focus ring (if focusable)

4. **Accessibility**
   - Semantic HTML element
   - Keyboard navigation
   - Screen reader friendly

5. **Documentation**
   - Add to this file
   - Include usage examples
   - Note when to use / not use

---

## Quick Reference

### Most Used Combinations

**Primary CTA**:
```tsx
<Button variant="primary" size="lg">Get Started</Button>
```

**Secondary Action**:
```tsx
<Button variant="secondary">Cancel</Button>
```

**Stat Display**:
```tsx
<Card>
  <div className="flex items-center gap-2 mb-2">
    <Icon className="w-5 h-5 text-accent" />
    <span className="text-2xl font-semibold">{value}</span>
  </div>
  <div className="text-xs text-muted-foreground">{label}</div>
</Card>
```

**Progress with Label**:
```tsx
<ProgressBar value={12} max={20} label="Arrays" showPercentage />
```

**Form Input**:
```tsx
<Input label="Name" placeholder="Enter name" value={name} onChange={...} />
```

---

## Extending the System

### Adding New Components

1. Create in `src/app/components/`
2. Follow naming: PascalCase
3. Export as named export
4. Document here
5. Add examples
6. Include in App imports

### Modifying Existing

1. Check impact (search usage)
2. Maintain backward compatibility
3. Update documentation
4. Test all variants
5. Consider props deprecation over breaking changes

### Theme Changes

1. Edit `src/styles/theme.css`
2. Use CSS variables
3. Test light + dark modes
4. Update docs if new tokens added

---

## Summary

Skilloop's component library is intentionally small. Each component has a clear purpose and limited variants. This reduces decision fatigue and maintains visual consistency.

When in doubt:
- **Reuse** existing components
- **Compose** simple patterns
- **Document** new additions
- **Test** accessibility

The goal is a system that's easy to learn, hard to misuse, and delightful to work with.
