# Skilloop Onboarding Flow

Complete multi-step onboarding experience for personalizing the learning journey.

---

## Overview

A **7-step card-based onboarding flow** that collects user preferences to create a personalized DSA learning roadmap.

### Flow Structure

```
Step 1: Welcome Screen
   ↓
Step 2: Goal Selection (4 options)
   ↓
Step 3: Skill Level (3 options)
   ↓
Step 4: Programming Language (4 options)
   ↓
Step 5: Daily Commitment (3 options)
   ↓
Step 6: Weak Topics (Multi-select, 5 options)
   ↓
Step 7: Personalized Roadmap Preview
   ↓
Dashboard
```

---

## Design System

### Layout

**Container**:
- Max-width: 2xl (672px)
- Centered on page
- Responsive padding

**Card-based**:
- All selections in cards
- Hover effects
- Selected state with accent border
- Smooth transitions

**Progress Indicator**:
- Linear bar at top
- Shows completion (0-100%)
- Smooth animation (500ms)
- Text: "Step X of 7"

### Colors

**Selected State**:
```css
border-accent
bg-accent/5
shadow-sm
```

**Default State**:
```css
border-border
bg-card
```

**Hover State**:
```css
border-accent/50
```

### Spacing

**Vertical Rhythm**:
- Section spacing: 8 (32px)
- Card gap: 4 (16px)
- Internal card padding: 6 (24px)

**Horizontal**:
- Container padding: 6 (24px)
- Max-width constrains content

---

## Step 1: Welcome Screen

### Purpose
Set expectations and build excitement.

### Content

**Icon**: Sparkles (large, 40px)
**Headline**: "Welcome to Skilloop"
**Subheadline**: "Let's personalize your learning journey in just a few steps"

**Features** (3 items):
- ✓ 2 minutes
- ✓ Personalized roadmap
- ✓ AI-powered hints

### Design
- Centered text
- Large icon with accent/10 background
- Clean typography hierarchy
- No selection needed (auto-proceed)

---

## Step 2: Goal Selection

### Question
"What's your primary goal?"

### Subtitle
"This helps us tailor your learning path"

### Options (4)

**1. Placements**
- Icon: Briefcase
- Description: "Get ready for campus placements"
- ID: `placement`

**2. Competitive Programming**
- Icon: Trophy
- Description: "Excel in coding competitions"
- ID: `competitive`

**3. Internship Prep**
- Icon: Target
- Description: "Prepare for internship interviews"
- ID: `internship`

**4. Beginner Learning**
- Icon: BookOpen
- Description: "Build strong fundamentals"
- ID: `learning`

### Layout
- 2x2 grid (desktop)
- 1 column (mobile)
- Icon + text cards
- Large click area

### Selection
- Single choice (radio behavior)
- Clicking toggles selection
- Visual feedback immediate

---

## Step 3: Skill Level

### Question
"What's your current skill level?"

### Subtitle
"Be honest - this helps us start you at the right place"

### Options (3)

**1. Beginner**
- Description: "New to DSA and algorithms"
- ID: `beginner`

**2. Intermediate**
- Description: "Know basics, need practice"
- ID: `intermediate`

**3. Advanced**
- Description: "Strong foundation, interview ready"
- ID: `advanced`

### Layout
- Stacked vertically
- Max-width: xl (576px)
- Full-width cards
- Radio circle on right

### Selection Indicator
- Radio button (visual)
- Filled circle when selected
- Empty circle when not selected

---

## Step 4: Programming Language

### Question
"Preferred programming language?"

### Subtitle
"You can change this later in settings"

### Options (4)

**1. C++**
- Description: "Fast and widely used in competitive programming"
- ID: `cpp`

**2. Java**
- Description: "Popular for enterprise and Android development"
- ID: `java`

**3. Python**
- Description: "Easy to learn, great for beginners"
- ID: `python`

**4. JavaScript**
- Description: "Essential for web development"
- ID: `javascript`

### Layout
- 2x2 grid (desktop)
- 1 column (mobile)
- Language name + description
- Radio indicator

### Why This Matters
- Syntax highlighting in code editor
- Language-specific examples
- Community recommendations

---

## Step 5: Daily Commitment

### Question
"Daily time commitment?"

### Subtitle
"Consistency matters more than duration"

### Options (3)

**1. 30 minutes**
- Description: "Quick daily practice"
- Icon: Clock
- ID: `30min`

**2. 1 hour**
- Description: "Balanced learning pace"
- Icon: Clock
- ID: `1hour`

**3. 2 hours**
- Description: "Intensive preparation"
- Icon: Clock
- ID: `2hours`

### Layout
- Stacked vertically
- Icon on left
- Text in middle
- Radio on right
- Max-width: xl

### Impact
- Determines daily question count
- Adjusts roadmap timeline
- Sets realistic expectations

---

## Step 6: Weak Topics

### Question
"Topics you want to improve?"

### Subtitle
"Select all that apply - we'll focus on these"

### Options (5)

1. **Arrays** - ID: `arrays`
2. **Trees** - ID: `trees`
3. **Graphs** - ID: `graphs`
4. **Dynamic Programming** - ID: `dp`
5. **Linked Lists** - ID: `linkedlist`

### Layout
- 3-column grid (desktop)
- 2-column grid (mobile)
- Pill-style buttons
- Multi-select (toggle)

### Selection
- Multiple choices allowed
- Click to toggle
- Selected = accent background + white text
- Count shown below: "X topics selected"

### Validation
- Must select at least 1 topic
- No maximum limit

---

## Step 7: Roadmap Preview

### Purpose
Show personalized summary and build confidence.

### Content

**Header**:
- Icon: CheckCircle2 (large, green)
- Headline: "Your personalized roadmap is ready!"
- Subtitle: "Here's what we've prepared for you"

**Summary Cards** (5):

1. **Goal**
   - Icon: Target
   - Label: "Goal"
   - Value: Selected goal title

2. **Level**
   - Icon: User
   - Label: "Level"
   - Value: Selected skill level

3. **Language**
   - Icon: Code2
   - Label: "Language"
   - Value: Selected language

4. **Daily Commitment**
   - Icon: Clock
   - Label: "Daily Commitment"
   - Value: Selected time

5. **Focus Topics**
   - Icon: BookOpen
   - Label: "Focus Topics"
   - Value: List of selected topics

**Info Box** (bottom):
- Light accent background
- Text: "We'll start with easy problems and gradually increase difficulty based on your progress."

### Layout
- Stacked cards
- Icon + label on left
- Value on right
- Clean, scannable

---

## Navigation

### Back Button
- Left side
- Ghost variant
- Arrow icon
- Disabled on Step 1

### Continue/Next Button
- Right side
- Primary variant
- Arrow icon (except last step)
- Disabled when validation fails

**Last Step**:
- Text: "Get Started"
- No arrow
- Leads to Skill Assessment

### Validation Rules

**Step 1**: Always can proceed
**Step 2**: Must select a goal
**Step 3**: Must select skill level
**Step 4**: Must select language
**Step 5**: Must select commitment
**Step 6**: Must select at least 1 topic
**Step 7**: Always can proceed

---

## Progress Indicator

### Header Bar

**Elements**:
- Logo (left)
- Step counter (right)
- Progress bar (full width)

**Progress Calculation**:
```typescript
const progress = ((step - 1) / (totalSteps - 1)) * 100;
```

**Animation**:
- Smooth transition (500ms)
- Ease-out timing
- Width change only

**Visual**:
- Height: 8px (h-2)
- Background: secondary
- Fill: accent
- Rounded full

---

## State Management

### Data Structure

```typescript
interface OnboardingData {
  goal: string;
  skillLevel: string;
  language: string;
  commitment: string;
  weakTopics: string[];
}
```

### State Variables

```typescript
const [step, setStep] = useState(1);
const [goal, setGoal] = useState('');
const [skillLevel, setSkillLevel] = useState('');
const [language, setLanguage] = useState('');
const [commitment, setCommitment] = useState('');
const [weakTopics, setWeakTopics] = useState<string[]>([]);
```

### Topic Toggle Logic

```typescript
const handleTopicToggle = (topicId: string) => {
  setWeakTopics((prev) =>
    prev.includes(topicId)
      ? prev.filter((id) => id !== topicId)
      : [...prev, topicId]
  );
};
```

---

## Animations

### Smooth Transitions

**Progress Bar**:
```css
transition-all duration-500 ease-out
```

**Card Selection**:
```css
transition-all
```

**Step Changes**:
- Instant (no fade/slide)
- Content swaps immediately
- Clean, fast feel

### Hover Effects

**Cards**:
```css
Default: border-border
Hover: border-accent/50
Selected: border-accent bg-accent/5 shadow-sm
```

**Buttons**:
```css
Default: opacity-100
Hover: opacity-90
Disabled: opacity-50 cursor-not-allowed
```

---

## Responsive Design

### Breakpoints

**Desktop (≥768px)**:
- 2-column grids
- Wider max-width
- More horizontal space

**Mobile (<768px)**:
- 1-column grids
- Reduced padding
- Stacked layout

### Grid Changes

**Goal Selection**:
- Desktop: 2x2
- Mobile: 1x4

**Language Selection**:
- Desktop: 2x2
- Mobile: 1x4

**Weak Topics**:
- Desktop: 3 columns
- Mobile: 2 columns

---

## User Experience

### First-Time Flow

```
1. User signs up
2. Lands on Welcome screen
3. Reads benefits (2 min, personalized, AI)
4. Clicks "Continue"
5. Selects goal (e.g., Placements)
6. Clicks "Continue"
7. Selects skill level (e.g., Intermediate)
8. Clicks "Continue"
9. Selects language (e.g., Python)
10. Clicks "Continue"
11. Selects commitment (e.g., 1 hour)
12. Clicks "Continue"
13. Selects weak topics (e.g., DP, Graphs)
14. Clicks "Continue"
15. Reviews summary
16. Clicks "Get Started"
17. Proceeds to Skill Assessment
```

**Time**: ~2-3 minutes

### Error States

**No Selection**:
- Continue button disabled
- Gray text on button
- Cursor not-allowed

**Going Back**:
- Previous selections preserved
- Can change answers
- No data loss

---

## Data Flow

### On Complete

```typescript
onComplete({
  goal: 'placement',
  skillLevel: 'intermediate',
  language: 'python',
  commitment: '1hour',
  weakTopics: ['dp', 'graphs']
});
```

### Parent Handling

```typescript
const handleOnboardingComplete = (data: OnboardingData) => {
  setUserData({
    ...userData,
    goal: data.goal,
    level: data.skillLevel,
    language: data.language,
    commitment: data.commitment,
    weakTopics: data.weakTopics
  });
  setAppState('assessment');
};
```

---

## Accessibility

### Keyboard Navigation
- Tab through all options
- Enter/Space to select
- Arrow keys in lists
- Back/Continue with Tab+Enter

### Screen Reader
```html
<h2>What's your primary goal?</h2>
<button aria-label="Select Placements as your goal">
  Placements
</button>
```

### Focus Management
- Visible focus rings
- Logical tab order
- Skip to main content

---

## Validation Logic

### Step Validation

```typescript
const canProceed = () => {
  switch (step) {
    case 1: return true;
    case 2: return goal !== '';
    case 3: return skillLevel !== '';
    case 4: return language !== '';
    case 5: return commitment !== '';
    case 6: return weakTopics.length > 0;
    case 7: return true;
    default: return false;
  }
};
```

### Visual Feedback
- Button disabled when invalid
- No error messages (implicit)
- Selection required to proceed

---

## Best Practices

### Do's ✅
- Keep questions simple
- Show progress clearly
- Allow going back
- Preserve selections
- Single choice per step (except topics)
- Visual selection feedback
- Validate before proceeding

### Don'ts ❌
- Don't skip validation
- Don't lose data on back
- Don't auto-advance
- Don't overwhelm with options
- Don't show error messages (use disabled state)
- Don't fade between steps (instant)

---

## Testing Checklist

### Functional
- [ ] All steps navigate correctly
- [ ] Back button works
- [ ] Continue button validation
- [ ] Selections persist on back
- [ ] Data passed on complete
- [ ] Progress bar updates

### Visual
- [ ] Cards align properly
- [ ] Selected state clear
- [ ] Icons render correctly
- [ ] Responsive on mobile
- [ ] Hover effects work
- [ ] Progress bar animates

### Edge Cases
- [ ] Can't proceed without selection
- [ ] Can't go back from Step 1
- [ ] Multiple topic selection works
- [ ] Deselecting topics works
- [ ] Empty weak topics prevented

---

## Future Enhancements

### Phase 2
- Skip option (use defaults)
- Edit selections after completion
- Save as draft (partial completion)
- Social login prefill

### Phase 3
- Animations between steps
- Confetti on completion
- Personalized welcome video
- Team/class code entry

---

## Summary

The Skilloop onboarding flow is:

1. **Quick**: 7 steps, ~2 minutes
2. **Clear**: One question per step
3. **Visual**: Card-based selection
4. **Smooth**: Progress bar, transitions
5. **Validated**: Can't skip required fields
6. **Flexible**: Can go back and change
7. **Personal**: Creates custom roadmap

Every step builds toward a personalized learning experience that matches the user's goals, level, and preferences.
