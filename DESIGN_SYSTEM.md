# Skilloop Design System

A minimal, developer-friendly design system for the DSA learning platform.

## Design Philosophy

- **Minimal First**: Clean, distraction-free interface
- **Desktop-First**: Optimized for focused learning sessions
- **Developer-Friendly**: Familiar patterns from Linear, Notion, Vercel
- **Performance**: Fast loading, minimal animations
- **Calm**: Reduced cognitive load, easy on the eyes

---

## Color System

### Light Mode
```css
Background:     #fafafa (off-white)
Foreground:     #0a0a0a (near-black)
Card:           #ffffff (pure white)
Border:         #e5e5e5 (subtle gray)
Accent:         #6366f1 (indigo/purple)
Muted:          #f3f4f6 (light gray)
Success:        #10b981 (green)
Destructive:    #ef4444 (red)
Warning:        #f59e0b (amber)
```

### Dark Mode
```css
Background:     #0a0a0a (near-black)
Foreground:     #fafafa (off-white)
Card:           #171717 (dark gray)
Border:         #262626 (subtle dark)
Accent:         #6366f1 (indigo/purple - same)
```

### Usage Guidelines
- **One Accent Only**: Use `#6366f1` (indigo) for all interactive elements
- **Minimal Color**: Backgrounds are neutral, color is purposeful
- **No Gradients**: Flat colors only for clarity
- **Soft Shadows**: Use sparingly, `shadow-sm` only

---

## Typography

### Font Stack
- **Primary**: System font stack (SF Pro, Segoe UI, Roboto, Inter fallback)
- **Monospace**: For code blocks

### Scale
```
Heading 1:    3rem (48px)    - font-semibold
Heading 2:    2rem (32px)    - font-semibold
Heading 3:    1.5rem (24px)  - font-semibold
Heading 4:    1.25rem (20px) - font-semibold
Body:         1rem (16px)    - font-normal
Small:        0.875rem (14px)
Tiny:         0.75rem (12px)
```

### Hierarchy Rules
- Use **size** for hierarchy, not weight
- Only two weights: `font-normal` (400) and `font-semibold` (500)
- Generous line-height (1.5) for readability
- Use `text-muted-foreground` for secondary text

---

## Spacing System

### Scale (Tailwind)
```
0.5 = 2px    (micro spacing)
1   = 4px    (tight)
2   = 8px    (small)
3   = 12px   (base)
4   = 16px   (medium)
6   = 24px   (large)
8   = 32px   (xl)
12  = 48px   (xxl)
```

### Component Spacing
- **Cards**: `p-6` (24px) internal padding
- **Sections**: `space-y-8` (32px) between major sections
- **Lists**: `space-y-3` or `space-y-4` (12-16px)
- **Grids**: `gap-6` (24px)

---

## Layout

### Grid System
```tsx
// Desktop-first responsive grid
<div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
```

### Sidebar Layout
- **Sidebar Width**: 256px (w-64)
- **Sticky**: `sticky top-0` for persistent navigation
- **Content**: `flex-1 overflow-auto` for main area

### Max Widths
- **Landing**: `max-w-6xl` (1152px)
- **Dashboard**: Full width with padding
- **Forms**: `max-w-md` (448px)

---

## Components

### Button
**Variants**: `primary`, `secondary`, `ghost`  
**Sizes**: `sm`, `md`, `lg`

```tsx
<Button variant="primary" size="md">
  Click Me
</Button>
```

**States**:
- Default: `bg-accent text-accent-foreground`
- Hover: `hover:bg-accent/90`
- Disabled: `disabled:opacity-50`

### Card
Clean container with subtle border and optional hover effect

```tsx
<Card hover>
  <h3>Title</h3>
  <p>Content</p>
</Card>
```

**Styling**:
- Background: `bg-card`
- Border: `border border-border`
- Radius: `rounded-lg` (8px)
- Padding: `p-6`
- Shadow: None (optional `hover:shadow-sm`)

### Input
Minimal text input with focus state

```tsx
<Input 
  label="Name" 
  placeholder="Enter your name"
  error="Error message"
/>
```

**States**:
- Default: `border border-input`
- Focus: `focus:ring-2 focus:ring-ring`
- Error: `text-destructive` message

### Progress Bar
Simple horizontal progress indicator

```tsx
<ProgressBar 
  value={12} 
  max={20} 
  label="Arrays"
  showPercentage
/>
```

**Features**:
- Animated: `transition-all duration-300`
- Accent color: `bg-accent`
- Background: `bg-secondary`

### Streak Display
Gamification element for daily streaks

```tsx
<StreakDisplay days={7} />
```

**Visual**:
- Flame icon in accent color
- Large number display
- Subtle background circle

---

## Page Layouts

### 1. Landing Page
**Sections**:
- Hero (centered, max-w-4xl)
- Features (2-column grid)
- CTA (centered)

**Pattern**: Full-width sections with max-width containers

### 2. Onboarding
**Flow**: 3-step wizard
1. Name input
2. Skill level selection
3. Goal selection

**Pattern**: Centered card (max-w-md) with step indicator

### 3. Dashboard
**Layout**:
- 3-column stats grid (streak, solved, topics)
- 2/1 split (main content / sidebar)
- Today's question featured card

**Pattern**: Dense information, scannable cards

### 4. Today's Question
**Layout**:
- 2-column split (problem / solution)
- Problem statement on left
- Code editor on right
- AI hints collapsible

**Pattern**: Focus on problem-solving workspace

### 5. Roadmap
**Structure**:
- Topics grouped by category
- 2-column grid of topic cards
- Progress bars per topic
- Lock state for prerequisites

**Pattern**: Visual learning path progression

### 6. Profile
**Layout**:
- Stats grid (4 columns)
- Activity heatmap
- Achievements list
- Current streak card

**Pattern**: Personal analytics and gamification

---

## Icons

**Library**: `lucide-react`

**Usage**:
- Keep icon set minimal (8-10 core icons)
- Size: `w-5 h-5` (20px) default
- Color: Match parent text color or use semantic colors

**Core Icons**:
- `Home` - Dashboard
- `Target` - Daily question
- `Map` - Roadmap
- `User` - Profile
- `Flame` - Streak
- `CheckCircle2` - Completed
- `Circle` - In progress
- `Lock` - Locked
- `Lightbulb` - Hints
- `Play` - Start

---

## Interaction Patterns

### Navigation
- Sidebar for main navigation
- Active state: `bg-sidebar-accent`
- Hover: `hover:bg-sidebar-accent/50`
- Click: Direct page change (no loading states)

### Cards
- Clickable cards: `cursor-pointer hover:shadow-sm`
- Non-clickable: No hover effect
- Border on active/selected: `border-accent bg-accent/5`

### Forms
- Auto-focus first input
- Show validation on blur
- Disabled submit until valid
- Clear error states

### Feedback
- Success: Green checkmark + message
- Error: Red text + border
- Loading: Minimal spinner (if needed)
- Toast: Use `sonner` for notifications

---

## Responsive Behavior

### Breakpoints
```
sm:  640px
md:  768px
lg:  1024px
xl:  1280px
```

### Mobile Strategy (if needed)
- Hide sidebar → hamburger menu
- Stack grid columns → single column
- Reduce padding: `p-6` → `p-4`
- Keep desktop-first mentality

---

## Accessibility

### Focus States
- All interactive elements: `focus:ring-2 focus:ring-ring`
- Visible focus indicators
- No `outline-none` without custom focus

### Contrast
- Text on background: WCAG AA minimum
- Accent has sufficient contrast
- Muted text readable but de-emphasized

### Semantic HTML
- Use `<button>` for actions
- Use `<a>` for navigation
- Headings in proper order (h1 → h2 → h3)

---

## Animation Guidelines

### Minimal Motion
- Transitions: `transition-colors` or `transition-all`
- Duration: `duration-200` (instant feel)
- No complex animations
- No auto-playing motion

### Allowed Animations
- Progress bar fill: `duration-300`
- Button hover: `transition-colors`
- Card hover: `transition-shadow`
- Page transitions: None (instant)

---

## Code Standards

### Component Structure
```tsx
// 1. Imports
import { Icon } from 'lucide-react';

// 2. Types
interface ComponentProps {
  prop: string;
}

// 3. Component
export function Component({ prop }: ComponentProps) {
  return <div>{prop}</div>;
}
```

### Naming Conventions
- Components: PascalCase (`Button.tsx`)
- Props: camelCase (`onClick`)
- CSS classes: Tailwind utilities only
- Files: Match component name

### Tailwind Best Practices
- Use design tokens (colors, spacing)
- Avoid arbitrary values `[#abc123]`
- Group related classes: layout → spacing → colors
- Extract repeated patterns to components

---

## Examples

### Stat Card Pattern
```tsx
<Card>
  <div className="flex items-center gap-2 mb-2">
    <Icon className="w-5 h-5 text-accent" />
    <span className="text-2xl font-semibold">42</span>
  </div>
  <div className="text-xs text-muted-foreground">Label</div>
</Card>
```

### Selection Card Pattern
```tsx
<button className={`
  w-full p-4 rounded-lg border transition-all
  ${selected ? 'border-accent bg-accent/5' : 'border-border hover:border-accent/50'}
`}>
  <div className="font-medium">{title}</div>
  <div className="text-sm text-muted-foreground">{description}</div>
</button>
```

### List Item Pattern
```tsx
<div className="flex items-start gap-3">
  <Icon className="w-5 h-5 text-success mt-0.5 flex-shrink-0" />
  <div className="flex-1 min-w-0">
    <div className="font-medium truncate">{title}</div>
    <div className="text-xs text-muted-foreground">{meta}</div>
  </div>
</div>
```

---

## Don'ts

❌ **Avoid**:
- Multiple accent colors
- Complex gradients
- Heavy shadows (`shadow-lg`, `shadow-xl`)
- Rounded corners beyond `rounded-lg`
- Auto-playing animations
- Skeleton loaders (fast loading preferred)
- Complex state machines (keep it simple)
- Over-engineering (ship fast, iterate)

✅ **Do**:
- One accent color (`#6366f1`)
- Flat backgrounds
- Subtle shadows (`shadow-sm` only)
- Standard radius (`rounded-lg`)
- Static content (no spinners unless necessary)
- Instant page transitions
- Simple state management
- Build for clarity

---

## Future Considerations

### Potential Additions
- Dark mode toggle (system preference default)
- Code syntax highlighting (for solution editor)
- Toast notifications (success/error)
- Keyboard shortcuts (power users)
- Export/import progress data

### Scale Considerations
- Keep components pure and reusable
- Maintain flat structure (avoid deep nesting)
- Document patterns as they emerge
- Test on 1440p+ displays (primary use case)

---

## Summary

Skilloop's design system prioritizes **clarity over cleverness**. Every design decision should pass the test: "Does this help the user focus on learning DSA?" If it's decorative, remove it. If it's functional, make it obvious.

The goal is a calm, productive environment where students can focus on what matters: solving problems and building skills.
