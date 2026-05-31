# Getting Started with Skilloop

Quick start guide for developers and users.

---

## For Developers

### Prerequisites

- Node.js 18+ installed
- pnpm package manager
- Code editor (VS Code recommended)
- Modern browser (Chrome, Firefox, Safari)

### Installation

```bash
# Clone repository
git clone https://github.com/yourusername/skilloop.git
cd skilloop

# Install dependencies
pnpm install

# Start development server
# (Already running in this environment)
```

### Project Structure

```
skilloop/
├── src/
│   ├── app/
│   │   ├── components/    # Reusable UI components
│   │   ├── pages/         # Application pages
│   │   └── App.tsx        # Root component
│   └── styles/
│       └── theme.css      # Design system tokens
├── DESIGN_SYSTEM.md       # Design guidelines
├── COMPONENT_LIBRARY.md   # Component reference
├── COMPLETE_FLOW.md       # User flow documentation
└── README.md              # Project overview
```

### Development Workflow

1. **Read the docs first**
   - `README.md` - Overview and philosophy
   - `DESIGN_SYSTEM.md` - Design tokens and patterns
   - `COMPONENT_LIBRARY.md` - Component API

2. **Make changes**
   - Components: `src/app/components/`
   - Pages: `src/app/pages/`
   - Styles: `src/styles/theme.css`

3. **Follow conventions**
   - PascalCase for components
   - camelCase for functions
   - Tailwind for styling
   - TypeScript for type safety

4. **Test visually**
   - Check all breakpoints
   - Test light/dark mode
   - Verify accessibility

---

## For Users

### How to Use Skilloop

#### 1. Sign Up

**Steps**:
1. Visit homepage
2. Click "Get Started"
3. Fill signup form (name, email, password)
4. Submit

**What happens**:
- Account created
- Redirected to onboarding

---

#### 2. Onboarding (3 Steps)

**Step 1: Name**
- Enter your preferred name
- Used throughout the app

**Step 2: Skill Level**
- Choose: Beginner, Intermediate, or Advanced
- Determines question difficulty

**Step 3: Goal**
- Choose: Placement Prep, Interview Prep, or Learning
- Personalizes content

---

#### 3. Skill Assessment

**What it is**:
- 10 multiple-choice questions
- Tests your DSA knowledge
- Determines your true skill level

**Topics**:
- Time complexity (Big O)
- Data structures (arrays, stacks, trees)
- Algorithms (sorting, searching)
- Graph algorithms

**Tips**:
- Take your time
- You can go back and change answers
- No penalty for wrong answers
- Honest assessment helps us help you

---

#### 4. Assessment Results

**What you'll see**:
- Your score (out of 10)
- Percentage
- Determined skill level
- Personalized message

**Skill Levels**:
- **8-10 correct**: Advanced
- **5-7 correct**: Intermediate
- **0-4 correct**: Beginner

**Next**: Click "Continue to Dashboard"

---

#### 5. Dashboard (Your Home Base)

**What's on the dashboard**:

**Top Stats** (3 cards):
- 🔥 **Streak**: Days in a row solving problems
- ✓ **Solved**: Total problems completed
- 📚 **Topics**: Topics you're working on

**Featured**:
- **Today's Question**: Your daily DSA problem
- Click "Start Solving" to begin

**Progress**:
- Topic-wise progress bars
- See how much you've completed in each topic

**Recent Activity**:
- Last 3 problems you solved
- Quick reference to your work

---

#### 6. Solving Problems

**Steps**:
1. Click "Start Solving" on dashboard
2. Read problem statement (left panel)
3. Check examples and constraints
4. Write code in editor (right panel)
5. Use AI hints if stuck (collapsible)
6. Click "Run Tests" to check
7. Fix issues if tests fail
8. Click "Submit Solution" when ready

**AI Hints**:
- Hidden by default (try first!)
- Click "Show Hints" to expand
- 3 progressive hints (easy → specific)
- Guide you without giving away answer

**After Submission**:
- ✓ Success banner
- Streak increases
- Points added to score
- Come back tomorrow for new question

---

#### 7. Roadmap

**Purpose**: Visual learning path

**Structure**:
- 4 categories (Fundamentals → Advanced)
- Multiple topics per category
- Each topic has problems to solve

**Topic States**:
- ✓ **Completed**: All problems solved
- ◯ **In Progress**: Working on it
- 🔒 **Locked**: Complete prerequisites first

**How to use**:
- See what you've completed
- Track your progress
- Know what's next
- Stay motivated

---

#### 8. Leaderboard

**Purpose**: Friendly competition

**Your Stats**:
- Your current rank
- Your score (points)
- Your percentile

**Top 10**:
- See top performers
- 🏆 Gold, 🥈 Silver, 🥉 Bronze medals
- Points, streak, problems solved

**Scoring**:
- Easy problem: +10 points
- Medium problem: +20 points
- Hard problem: +30 points
- Daily streak: +5 points per day

**Note**: Competition is friendly, not cutthroat. Focus on your own progress!

---

#### 9. Profile

**What you'll find**:

**Stats** (4 metrics):
- Total problems solved
- Current streak
- Topics mastered
- This week's activity

**Activity Heatmap**:
- Visual of your daily activity
- Color intensity = problems solved
- Like GitHub contributions

**Achievements**:
- Badges you've unlocked
- Progress toward locked badges
- Examples: First Steps, Week Warrior, Array Master

**Streak Detail**:
- Current streak
- Longest streak ever
- Motivation to keep going

---

#### 10. Settings

**Profile**:
- Edit name, email
- Change skill level
- Update learning goal

**Notifications**:
- Daily reminders (on/off)
- Streak alerts (on/off)
- Achievement notifications (on/off)

**Appearance**:
- Dark mode toggle
- (More themes coming soon)

**Security**:
- Change password
- Manage account

**Account Actions**:
- Export your data
- Delete account (if needed)

---

## Tips for Success

### 1. Build a Daily Habit

**Best practices**:
- Solve at same time each day
- Morning works for many (fresh mind)
- Set a reminder (not from us, your own)
- Even 15 minutes counts

**Why it works**:
- Consistency > intensity
- Small daily progress compounds
- Builds muscle memory
- Reduces overwhelm

---

### 2. Use Hints Wisely

**When to use**:
- Stuck for 10+ minutes
- Don't know where to start
- Need a nudge, not answer

**When NOT to use**:
- Haven't tried yet
- First 5 minutes (think first!)
- Want quick answer (defeats purpose)

**Remember**: Struggle is learning. Hints guide, not solve.

---

### 3. Don't Break the Streak

**Streak benefits**:
- Points in leaderboard
- Sense of accomplishment
- Builds habit
- Motivating

**If you miss a day**:
- Start fresh
- Don't give up
- 1-day streak > 0-day streak
- Progress, not perfection

---

### 4. Track Your Progress

**Use the Roadmap**:
- See how far you've come
- Plan what's next
- Celebrate completions
- Visual motivation

**Check Profile**:
- Activity heatmap
- Achievement badges
- Metrics over time

---

### 5. Learn from Mistakes

**When tests fail**:
- Read error messages
- Check edge cases
- Review examples
- Try different approach

**After solving**:
- Review your solution
- Think about optimization
- Could it be cleaner?
- Learn the pattern

---

## Common Questions

### Q: How much time per day?

**A**: 15-30 minutes minimum. Quality > quantity.

- Daily question: 15-20 min
- Learning: 10-15 min
- Review: 5 min

**Total**: ~30 minutes for consistent progress.

---

### Q: I'm stuck on a problem. What do I do?

**A**: Follow this order:

1. **Think** (5 minutes alone)
2. **Review** examples and constraints
3. **Try** different approach
4. **Hints** (one at a time)
5. **Pseudocode** before coding
6. **Test** with examples
7. **Debug** failed tests

Don't rush to hints immediately!

---

### Q: What if I miss a day?

**A**: No penalty, just restart streak.

- No guilt trips from us
- Just start again tomorrow
- Consistency matters more than perfection
- Life happens, we get it

---

### Q: How does scoring work?

**A**: Points for problems + streak bonus.

**Problem Points**:
- Easy: 10
- Medium: 20
- Hard: 30

**Streak Bonus**:
- 5 points per day

**Example**: 
- Solve 1 medium (20)
- Maintain 5-day streak (25)
- Total: 45 points

---

### Q: When are topics unlocked?

**A**: After completing prerequisites.

**Example**:
- Complete "Arrays" fully
- "Linked Lists" unlocks
- Complete "Stacks"
- "Backtracking" unlocks

**Why**: Build foundation before advanced topics.

---

### Q: Can I solve extra problems?

**A**: (Future feature) For now, focus on daily question.

**Current**: One per day
**Future**: Practice mode with filters

**Philosophy**: Quality > quantity. Master one problem deeply each day.

---

## Troubleshooting

### Problem: Can't login

**Solutions**:
- Check email/password spelling
- Ensure caps lock is off
- Try "Forgot password"
- Clear browser cache

---

### Problem: Code won't submit

**Check**:
- Tests passing?
- Any syntax errors?
- Browser console for errors
- Try "Run Tests" first

---

### Problem: Progress not saving

**Current**: State is in-memory (demo)
**Future**: Will persist with backend
**Workaround**: Complete session without closing tab

---

### Problem: Dark mode not working

**Check**:
- Settings → Appearance → Dark Mode toggle
- Browser support
- Refresh page

---

## Support

### Documentation
- **README.md** - Project overview
- **DESIGN_SYSTEM.md** - Design guidelines
- **COMPLETE_FLOW.md** - User flow details

### Community
- GitHub Issues (for bugs)
- Discussions (for questions)
- Email: support@skilloop.com

### Contributing
- Read CONTRIBUTING.md
- Check open issues
- Submit PRs
- Report bugs

---

## What's Next?

### After Your First Week

**You'll have**:
- 7-day streak (if consistent)
- 7 problems solved
- Sense of progress
- Growing confidence

**Next steps**:
- Keep the streak
- Explore roadmap
- Check leaderboard
- Unlock achievements

---

### After Your First Month

**You'll have**:
- 30 problems solved
- Multiple topics in progress
- Visible improvement
- Strong habit

**Next steps**:
- Tackle harder problems
- Unlock advanced topics
- Climb leaderboard
- Help others (future feature)

---

### Long-term Goals

**3 months**:
- Complete 2-3 full topics
- Advanced-level problems
- Top percentile
- Ready for interviews

**6 months**:
- Most topics completed
- Advanced algorithms mastered
- Placement-ready
- Teaching others

---

## Philosophy Reminder

> **Skilloop is a tool, not a game.**

We're here to help you:
- Build real skills
- Develop consistency
- Master DSA
- Get placed/land interviews

We're NOT here to:
- Waste your time
- Manipulate you
- Create FOMO
- Exploit addiction

**You're in control.** We just provide the path.

---

## Quick Reference

### Daily Routine
```
1. Open Skilloop
2. Check streak
3. Read today's problem
4. Solve (15-20 min)
5. Submit
6. Review
7. Close app
8. Repeat tomorrow
```

### Navigation
```
Dashboard     → Home base
Today         → Daily problem
Roadmap       → Learning path
Leaderboard   → Rankings
Profile       → Your stats
Settings      → Preferences
```

### Keyboard Shortcuts (Future)
```
Cmd/Ctrl + 1  → Dashboard
Cmd/Ctrl + 2  → Today
Cmd/Ctrl + 3  → Roadmap
Cmd/Ctrl + 4  → Leaderboard
```

---

## Success Stories (Coming Soon)

We'll share stories of users who:
- Got placed through consistent practice
- Cracked FAANG interviews
- Built strong fundamentals
- Developed daily habits

**Your story could be next!**

---

## Final Words

**Welcome to Skilloop.**

You're joining a community of learners who believe in:
- Consistency over cramming
- Progress over perfection
- Learning over leaderboards
- Daily practice over heroic sprints

**The journey of 1000 problems starts with one.**

See you tomorrow. 🚀

---

## Contact

- Website: skilloop.com
- Email: hello@skilloop.com
- GitHub: github.com/skilloop/skilloop
- Twitter: @skilloop

---

**Built with ❤️ for learners who want to master DSA without the noise.**
