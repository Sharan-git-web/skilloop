# Skilloop Dashboard Design

Complete desktop-first dashboard for DSA learning platform.

---

## Layout Structure

```
┌─────────────────────────────────────────────────────────────┐
│  SIDEBAR (256px)    │  TOP NAVBAR (full width)              │
│  ─────────────────  │  ─────────────────────────────────── │
│  • Dashboard        │  [Search...] [🔔] [User Menu]         │
│  • Daily Questions  │                                        │
│  • Roadmap          │  ───────────────────────────────────  │
│  • Practice         │                                        │
│  • Analytics        │  MAIN CONTENT AREA                    │
│  • Leaderboard      │  (Grid Layout, Cards, Sections)       │
│  • Profile          │                                        │
│  • Settings         │                                        │
│                     │                                        │
│  © 2026 Skilloop    │                                        │
└─────────────────────────────────────────────────────────────┘
```

---

## Components

### 1. Left Sidebar

**File**: `src/app/components/EnhancedSidebar.tsx`

**Dimensions**:
- Width: 256px (w-64)
- Height: 100vh
- Position: Sticky top-0

**Structure**:
```
┌──────────────────┐
│  Logo + Brand    │ (border-bottom)
├──────────────────┤
│  Navigation      │ (flex-1, scrollable)
│  • Dashboard     │
│  • Daily Qs      │
│  • Roadmap       │
│  • Practice      │
│  • Analytics     │
│  • Leaderboard   │
│  • Profile       │
│  • Settings      │
├──────────────────┤
│  Footer          │ (border-top)
└──────────────────┘
```

**Nav Items**:
1. Dashboard (Home icon)
2. Daily Questions (Target icon)
3. Roadmap (Map icon)
4. Practice (Code2 icon)
5. Analytics (BarChart3 icon)
6. Leaderboard (Trophy icon)
7. Profile (User icon)
8. Settings (Settings icon)

**Styling**:
- Background: card
- Border right: 1px border-border
- Active state: bg-accent, text-accent-foreground
- Hover: bg-secondary, text-foreground
- Default: text-muted-foreground

---

### 2. Top Navbar

**File**: `src/app/components/TopNavbar.tsx`

**Dimensions**:
- Height: 64px (h-16)
- Full width (minus sidebar)

**Elements**:

**Search Bar** (Left):
- Max-width: xl (576px)
- Search icon inside
- Placeholder: "Search problems, topics..."
- Focus ring on interaction

**Right Section**:
- Notifications bell (with red dot indicator)
- User menu dropdown
  - Avatar (initials)
  - Name + level
  - Chevron down

**Styling**:
- Background: card
- Border bottom: 1px border-border
- Hover effects on buttons

---

### 3. Main Dashboard View

**File**: `src/app/pages/DashboardView.tsx`

**Container**: p-6, space-y-6

**Layout Grid**: Responsive

---

## Dashboard Sections

### Section 1: Welcome Header

**Content**:
```
Welcome back, {userName}
Here's your progress overview and today's challenge
```

**Styling**:
- h1: text-3xl font-semibold
- p: text-muted-foreground

---

### Section 2: Top Stats Grid

**Layout**: `grid grid-cols-1 md:grid-cols-3 gap-6`

**Cards**:

**Card 1: Daily Streak**
- Flame icon (accent background)
- Large number: "7 days"
- Progress bar (80% full)
- Text: "Current Streak" / "Don't break it!"

**Card 2: Total Solved**
- CheckCircle2 icon (success background)
- Large number: "52 solved"
- This month stat: "+12"
- Success color for growth

**Card 3: Today's Progress**
- Target icon (chart-2 background)
- Large number: "1/1 today"
- Daily goal: "Complete!"
- Success indicator

**Card Styling**:
- White background (card)
- Subtle border
- Icon in colored circle (12px rounded)
- Large number (3xl font)
- Small label below

---

### Section 3: Main Content Grid

**Layout**: `grid grid-cols-1 lg:grid-cols-3 gap-6`

**Left Section** (2 columns): Main content
**Right Section** (1 column): Sidebar widgets

---

### Section 4: Today's Question

**Location**: Left section, top card

**Content**:
- Header: "Today's Question" + Difficulty badge (Medium)
- Title: Problem name (large, bold)
- Description: Problem statement preview
- Metadata:
  - Estimated time (Clock icon)
  - Topics (Code2 icon)
- CTA Button: "Start Solving" (full width, primary)

**Styling**:
- Card with padding
- Warning badge (bg-warning/10)
- Muted text for description
- Icon + text pairs for metadata
- Arrow icon on button

---

### Section 5: Topic Progress

**Location**: Left section, middle card

**Content**:
- Header: "Topic Progress" + "View All" link
- Progress bars (4 topics):
  - Topic name + count (24/30)
  - Horizontal bar (colored fill)

**Data**:
- Arrays: 80% (24/30)
- Strings: 60% (15/25)
- Trees: 40% (8/20)
- Graphs: 28% (5/18)

**Styling**:
- space-y-4 for bars
- Font-medium for topic names
- Text-muted for counts
- Accent color fill
- Secondary background

---

### Section 6: Weekly Activity Graph

**Location**: Left section, bottom card

**Content**:
- Header: "Weekly Activity" + Calendar icon
- Bar chart (7 days)
- Total count below

**Visual**:
- Height: h-32 (128px)
- Bars: Responsive height based on max
- Accent color fill
- Day labels below
- Border-top separator
- Summary: "Total this week: 10 problems"

**Data**:
```
Mon: 2, Tue: 1, Wed: 3, Thu: 1, Fri: 2, Sat: 0, Sun: 1
```

---

### Section 7: Weak Topics Analysis

**Location**: Right sidebar, top card

**Content**:
- Header: "Weak Topics" + AlertCircle icon
- 3 topics with accuracy bars:
  - Topic name + accuracy %
  - Progress bar (warning color)
  - Attempted count
- CTA: "Practice These" button (secondary)

**Data**:
- Dynamic Programming: 45% (12 done)
- Graphs: 52% (8 done)
- Backtracking: 58% (6 done)

**Styling**:
- Warning color for header icon
- Small font sizes
- Compact spacing
- Full-width button at bottom

---

### Section 8: Recent Submissions

**Location**: Right sidebar, middle card

**Content**:
- Header: "Recent Submissions"
- List of 4 recent attempts:
  - Problem name
  - Status icon (checkmark or alert)
  - Difficulty + time ago

**Data**:
```
Two Sum - Accepted - Easy - 2 hours ago
Valid Parentheses - Accepted - Easy - 1 day ago
Merge Intervals - Wrong - Medium - 2 days ago
Binary Tree Level Order - Accepted - Medium - 3 days ago
```

**Styling**:
- space-y-3
- Border between items
- Success/Destructive icons
- Compact text (text-sm, text-xs)

---

### Section 9: Recommended Practice

**Location**: Right sidebar, bottom card

**Content**:
- Header: "Recommended" + TrendingUp icon
- 3 clickable problem cards:
  - Problem title
  - Difficulty + Topic + Time estimate

**Data**:
```
Maximum Subarray - Medium - Arrays - 25 min
Longest Substring - Medium - Strings - 30 min
Clone Graph - Medium - Graphs - 35 min
```

**Styling**:
- Clickable cards (border on hover)
- Hover: border-accent/50, bg-accent/5
- Compact info with bullets
- space-y-3

---

## Design System

### Colors

**Backgrounds**:
- Page: background (#fafafa light, #0a0a0a dark)
- Cards: card (#ffffff light, #171717 dark)
- Secondary areas: secondary

**Borders**:
- All cards: 1px solid border-border
- Subtle, not prominent

**Accents**:
- Primary: accent (#6366f1)
- Success: success (#10b981)
- Warning: warning (#f59e0b)
- Destructive: destructive (#ef4444)

**Text**:
- Primary: foreground
- Secondary: muted-foreground
- Labels: text-sm or text-xs

---

### Typography

**Headings**:
- Page title (h1): text-3xl font-semibold
- Section title (h2): text-xl font-semibold
- Subsection (h3): text-lg font-medium
- Card title: text-lg font-semibold

**Body**:
- Default: text-base
- Secondary: text-sm
- Tertiary: text-xs

**Hierarchy**:
- Size-based (not weight)
- Semibold for titles
- Medium for emphasis
- Normal for body

---

### Spacing

**Container**:
- Main padding: p-6 (24px)
- Section gap: space-y-6 (24px)

**Grids**:
- Gap: gap-6 (24px)
- Consistent throughout

**Cards**:
- Internal padding: p-6 (24px)
- Margin between sections: mb-4 or mb-6

**Lists**:
- Item gap: space-y-3 or space-y-4
- Compact: space-y-2

---

### Cards

**Base Styling**:
```css
bg-card
border border-border
rounded-lg
p-6
```

**Hover** (when clickable):
```css
hover:border-accent/50
hover:bg-accent/5
transition-all
cursor-pointer
```

**Shadows**:
- None by default (flat design)
- Optional: shadow-sm on hover

---

### Buttons

**Primary**:
- bg-accent, text-accent-foreground
- Hover: bg-accent/90
- Full width or auto

**Secondary**:
- bg-secondary, text-secondary-foreground
- Hover: bg-secondary/80

**Ghost**:
- Transparent
- Hover: bg-secondary

**Icon Buttons**:
- p-2, rounded-lg
- Hover: bg-secondary

---

### Icons

**Sizes**:
- Small: w-4 h-4 (16px)
- Default: w-5 h-5 (20px)
- Large: w-6 h-6 (24px)

**Icon Circles**:
- Small: w-8 h-8 rounded-lg
- Medium: w-10 h-10 rounded-xl
- Large: w-12 h-12 rounded-xl

**Colors**:
- Colored background (accent/10, success/10, etc.)
- Icon in solid color

---

## Responsive Behavior

### Breakpoints

**Desktop** (≥1024px):
- 3-column layout (2 main + 1 sidebar)
- Full sidebar visible
- Horizontal navbar

**Tablet** (768-1023px):
- 2-column layout
- Sidebar collapsible
- Stacked cards

**Mobile** (<768px):
- 1-column layout
- Sidebar as overlay/drawer
- Full-width cards

---

### Grid Adjustments

**Top Stats**:
- Desktop: 3 columns
- Mobile: 1 column

**Main Content**:
- Desktop: 2/3 + 1/3 split
- Tablet/Mobile: Stacked

---

## Interactions

### Navigation

**Sidebar**:
- Click item → Navigate to page
- Active state persists
- Smooth background transition

**Top Navbar**:
- Search: Focus ring on click
- Notifications: Show count badge
- User menu: Dropdown (future)

### Cards

**Clickable**:
- Hover: Border color + background
- Cursor: pointer
- Transition: 200ms

**Static**:
- No hover effect
- Display only

### Buttons

**Default**:
- Hover: Opacity or background change
- Active: Scale down slightly (optional)

**Disabled**:
- Opacity: 50%
- Cursor: not-allowed

---

## Data Visualization

### Progress Bars

**Horizontal**:
- Container: h-2, bg-secondary, rounded-full
- Fill: bg-accent, animated width
- Percentage-based width

**Example**:
```tsx
<div className="w-full h-2 bg-secondary rounded-full">
  <div
    className="h-full bg-accent rounded-full transition-all"
    style={{ width: '80%' }}
  />
</div>
```

### Bar Charts

**Weekly Activity**:
- Container: h-32
- Bars: Responsive height
- Accent color fill
- Day labels below

**Calculation**:
```tsx
const maxActivity = Math.max(...data);
const barHeight = (value / maxActivity) * 100;
```

---

## State Management

### Dashboard State

```typescript
interface DashboardState {
  streak: number;
  totalSolved: number;
  todayProgress: number;
  weeklyActivity: Array<{ day: string; solved: number }>;
  topicProgress: Array<{ topic: string; solved: number; total: number }>;
  weakTopics: Array<{ topic: string; accuracy: number }>;
  recentSubmissions: Array<{ title: string; status: string }>;
  recommended: Array<{ title: string; difficulty: string }>;
}
```

### Navigation State

```typescript
const [currentPage, setCurrentPage] = useState<Page>('dashboard');
```

---

## Performance

### Optimizations

1. **Virtual Scrolling**: For long lists (future)
2. **Lazy Loading**: Load sections on demand
3. **Memoization**: Prevent unnecessary re-renders
4. **Code Splitting**: Per-page bundles

### Bundle Size

- Dashboard: ~30KB
- Sidebar: ~5KB
- Navbar: ~3KB
- Total: ~40KB (gzipped)

---

## Accessibility

### Keyboard Navigation

- Tab through all interactive elements
- Enter/Space to activate
- Arrow keys in lists
- Escape to close dropdowns

### Screen Reader

```html
<nav aria-label="Main navigation">
<main aria-label="Dashboard content">
<button aria-label="Start solving today's question">
```

### Focus Management

- Visible focus rings (2px accent)
- Logical tab order
- Skip to main content link

---

## Loading States

### Initial Load

- Show skeleton cards
- Fade in content
- No spinner (instant feel)

### Data Updates

- Smooth transitions
- No flash of empty state
- Optimistic UI updates

---

## Empty States

### No Data

```
No activity this week
Start solving to see your progress!
[Start Solving Button]
```

### No Weak Topics

```
Great job! No weak topics detected.
Keep practicing to maintain your skills.
```

---

## Error States

### API Failure

```
Unable to load data
Please refresh the page or try again later.
[Retry Button]
```

### No Internet

```
You're offline
Some features may be limited.
```

---

## Future Enhancements

### Phase 2
- Drag-and-drop dashboard customization
- Dark/light theme toggle in navbar
- Notification center
- Real-time updates
- Export data (CSV, PDF)

### Phase 3
- Custom dashboard widgets
- Collaborative features
- Video tutorials integration
- Mentor chat

---

## Testing Checklist

### Visual
- [ ] All cards align properly
- [ ] Responsive grid works
- [ ] Icons render correctly
- [ ] Colors are consistent
- [ ] Typography hierarchy clear
- [ ] Spacing is even

### Functional
- [ ] Navigation works
- [ ] Search functions
- [ ] Buttons clickable
- [ ] Data updates
- [ ] Filters work
- [ ] Links navigate correctly

### Responsive
- [ ] Desktop layout (1920px)
- [ ] Laptop layout (1440px)
- [ ] Tablet layout (768px)
- [ ] Mobile layout (375px)

### Accessibility
- [ ] Keyboard navigation
- [ ] Screen reader labels
- [ ] Focus visible
- [ ] Color contrast
- [ ] ARIA attributes

---

## Best Practices

### Do's ✅
- Use grid system consistently
- Keep cards flat (minimal shadows)
- Focus on typography
- Generous whitespace
- Clear hierarchy
- Subtle hover effects
- Semantic HTML

### Don'ts ❌
- Don't overcrowd cards
- Don't use heavy shadows
- Don't mix grid systems
- Don't hide important data
- Don't auto-refresh aggressively
- Don't use complex animations

---

## Summary

The Skilloop dashboard is a **minimal SaaS-style interface** that provides:

1. **Clear Overview**: Top stats, streaks, progress
2. **Daily Focus**: Featured question prominent
3. **Progress Tracking**: Topics, activity, submissions
4. **Actionable Insights**: Weak topics, recommendations
5. **Clean Navigation**: Sidebar + top nav
6. **Typography-Driven**: Content over decoration
7. **Responsive**: Desktop-first, mobile-friendly

**Design Philosophy**: 
- Clarity over cleverness
- Content over chrome
- Function over form
- Speed over spectacle

The dashboard helps users focus on what matters: **consistent daily practice and measurable progress**.
