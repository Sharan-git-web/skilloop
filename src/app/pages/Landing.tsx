import { Button } from '../components/Button';
import { Card } from '../components/Card';
import { Code2, Target, TrendingUp, Zap, Map, Flame, Lightbulb, CheckCircle2, ArrowRight, Trophy, Users, ChevronDown } from 'lucide-react';
import { useState } from 'react';

interface LandingProps {
  onGetStarted: () => void;
}

export function Landing({ onGetStarted }: LandingProps) {
  const [openFaq, setOpenFaq] = useState<number | null>(null);

  const features = [
    {
      icon: Target,
      title: 'Daily Problems',
      description: 'One curated DSA question every day. Build consistency without overwhelm.',
    },
    {
      icon: Lightbulb,
      title: 'AI Hints',
      description: 'Smart hints that guide you without giving away the answer. Learn by solving.',
    },
    {
      icon: Map,
      title: 'Smart Roadmaps',
      description: 'Structured learning path from fundamentals to advanced. Know what to learn next.',
    },
    {
      icon: TrendingUp,
      title: 'Progress Tracking',
      description: 'Visual analytics show your improvement across topics and time.',
    },
    {
      icon: Flame,
      title: 'Streaks',
      description: 'Build a daily habit. See your consistency grow with streak tracking.',
    },
  ];

  const steps = [
    {
      number: '01',
      title: 'Take Skill Assessment',
      description: 'Quick 10-question quiz determines your current level',
    },
    {
      number: '02',
      title: 'Get Your Roadmap',
      description: 'Personalized learning path based on your goals and skill level',
    },
    {
      number: '03',
      title: 'Solve Daily',
      description: 'One problem each day with AI hints when you need them',
    },
    {
      number: '04',
      title: 'Track Progress',
      description: 'Watch your streak grow and skills improve week by week',
    },
  ];

  const outcomes = [
    { metric: '2,500+', label: 'Students Placed' },
    { metric: '50,000+', label: 'Problems Solved' },
    { metric: '85%', label: 'Placement Rate' },
    { metric: '4.8/5', label: 'Average Rating' },
  ];

  const testimonials = [
    {
      name: 'Priya Sharma',
      role: 'SDE at Amazon',
      text: 'Skilloop helped me build consistency. The daily practice made DSA feel achievable, not overwhelming.',
    },
    {
      name: 'Arjun Patel',
      role: 'Placed at Google',
      text: 'The AI hints were game-changing. I learned to think through problems instead of memorizing solutions.',
    },
    {
      name: 'Neha Gupta',
      role: 'Final Year, IIT Delhi',
      text: 'Simple, focused, effective. No distractions, just daily progress toward my placement goals.',
    },
  ];

  const faqs = [
    {
      question: 'How much time do I need per day?',
      answer: '15-30 minutes is enough. One focused problem daily is better than hours of unfocused practice.',
    },
    {
      question: 'What if I miss a day?',
      answer: 'No penalties. Just start again the next day. We focus on long-term consistency, not perfect streaks.',
    },
    {
      question: 'How are problems selected?',
      answer: 'Based on your skill level, topic progression, and interview patterns. Each problem builds on previous ones.',
    },
    {
      question: 'Can I solve more than one problem per day?',
      answer: 'Currently, we focus on quality over quantity with one daily problem. Practice mode coming soon.',
    },
    {
      question: 'How do AI hints work?',
      answer: 'Progressive hints guide your thinking without revealing the answer. Start with approach hints, get more specific as needed.',
    },
    {
      question: 'Is this suitable for beginners?',
      answer: 'Yes! Our skill assessment places you at the right level. We start with fundamentals and build up gradually.',
    },
  ];

  return (
    <div className="min-h-screen bg-background">
      {/* Navbar */}
      <header className="sticky top-0 z-50 bg-background/80 backdrop-blur-sm border-b border-border">
        <div className="max-w-7xl mx-auto px-6 py-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-2">
              <div className="w-8 h-8 rounded-lg bg-accent flex items-center justify-center">
                <Code2 className="w-5 h-5 text-accent-foreground" />
              </div>
              <span className="font-semibold text-lg">Skilloop</span>
            </div>

            <nav className="hidden md:flex items-center gap-8">
              <a href="#features" className="text-sm text-muted-foreground hover:text-foreground transition-colors">
                Features
              </a>
              <a href="#pricing" className="text-sm text-muted-foreground hover:text-foreground transition-colors">
                Pricing
              </a>
              <a href="#about" className="text-sm text-muted-foreground hover:text-foreground transition-colors">
                About
              </a>
            </nav>

            <div className="flex items-center gap-3">
              <Button variant="ghost" onClick={onGetStarted}>
                Login
              </Button>
              <Button onClick={onGetStarted}>
                Get Started
              </Button>
            </div>
          </div>
        </div>
      </header>

      <main>
        {/* Hero Section */}
        <section className="max-w-7xl mx-auto px-6 py-24 md:py-32">
          <div className="max-w-3xl mx-auto text-center">
            <h1 className="text-5xl md:text-6xl font-semibold mb-6 leading-tight">
              Master DSA Daily
              <br />
              Without Feeling Lost
            </h1>
            <p className="text-xl text-muted-foreground mb-8 max-w-2xl mx-auto">
              One problem a day, personalized hints, and a clear roadmap.
              Build the skills you need for placements and interviews.
            </p>
            <div className="flex items-center justify-center gap-4">
              <Button size="lg" onClick={onGetStarted}>
                Start Free Trial
                <ArrowRight className="w-4 h-4 ml-2" />
              </Button>
              <Button size="lg" variant="ghost" onClick={() => document.getElementById('how-it-works')?.scrollIntoView({ behavior: 'smooth' })}>
                See How It Works
              </Button>
            </div>
          </div>

          {/* Dashboard Preview */}
          <div className="mt-20 max-w-5xl mx-auto">
            <div className="bg-card border border-border rounded-lg p-8 shadow-sm">
              <div className="flex items-center justify-between mb-6">
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-full bg-accent/10 flex items-center justify-center">
                    <Flame className="w-5 h-5 text-accent" />
                  </div>
                  <div>
                    <div className="text-2xl font-semibold">7</div>
                    <div className="text-xs text-muted-foreground">day streak</div>
                  </div>
                </div>
                <div className="flex gap-6">
                  <div>
                    <div className="text-2xl font-semibold">29</div>
                    <div className="text-xs text-muted-foreground">solved</div>
                  </div>
                  <div>
                    <div className="text-2xl font-semibold">5</div>
                    <div className="text-xs text-muted-foreground">topics</div>
                  </div>
                </div>
              </div>
              <div className="border-t border-border pt-6">
                <div className="flex items-center justify-between mb-3">
                  <h3 className="font-semibold">Today's Question</h3>
                  <span className="px-2 py-1 bg-accent/10 text-accent text-xs rounded-full">Medium</span>
                </div>
                <p className="text-muted-foreground mb-4">Maximum Subarray Sum</p>
                <div className="flex gap-2">
                  <div className="flex-1 h-2 bg-accent/20 rounded-full overflow-hidden">
                    <div className="h-full w-3/5 bg-accent rounded-full" />
                  </div>
                  <span className="text-xs text-muted-foreground">60%</span>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Features Section */}
        <section id="features" className="py-24 bg-secondary/30">
          <div className="max-w-7xl mx-auto px-6">
            <div className="text-center mb-16">
              <h2 className="text-3xl md:text-4xl font-semibold mb-4">
                Everything you need to succeed
              </h2>
              <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
                A minimal, focused platform designed for consistent progress
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 max-w-5xl mx-auto">
              {features.map((feature) => {
                const Icon = feature.icon;
                return (
                  <Card key={feature.title} className="hover:shadow-md transition-shadow">
                    <div className="w-12 h-12 rounded-lg bg-accent/10 flex items-center justify-center mb-4">
                      <Icon className="w-6 h-6 text-accent" />
                    </div>
                    <h3 className="font-semibold mb-2">{feature.title}</h3>
                    <p className="text-sm text-muted-foreground">{feature.description}</p>
                  </Card>
                );
              })}
            </div>
          </div>
        </section>

        {/* How It Works */}
        <section id="how-it-works" className="py-24">
          <div className="max-w-7xl mx-auto px-6">
            <div className="text-center mb-16">
              <h2 className="text-3xl md:text-4xl font-semibold mb-4">
                How it works
              </h2>
              <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
                Get started in minutes, build skills over months
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 max-w-6xl mx-auto">
              {steps.map((step, idx) => (
                <div key={step.number} className="relative">
                  <div className="text-6xl font-semibold text-accent/20 mb-4">
                    {step.number}
                  </div>
                  <h3 className="font-semibold mb-2">{step.title}</h3>
                  <p className="text-sm text-muted-foreground">{step.description}</p>
                  {idx < steps.length - 1 && (
                    <ArrowRight className="hidden lg:block absolute top-8 -right-4 w-6 h-6 text-muted-foreground/30" />
                  )}
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Student Outcomes */}
        <section className="py-24 bg-secondary/30">
          <div className="max-w-7xl mx-auto px-6">
            <div className="text-center mb-16">
              <h2 className="text-3xl md:text-4xl font-semibold mb-4">
                Real results from real students
              </h2>
              <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
                Join thousands building DSA skills daily
              </p>
            </div>

            <div className="grid grid-cols-2 md:grid-cols-4 gap-8 max-w-4xl mx-auto">
              {outcomes.map((outcome) => (
                <div key={outcome.label} className="text-center">
                  <div className="text-4xl md:text-5xl font-semibold mb-2 text-accent">
                    {outcome.metric}
                  </div>
                  <div className="text-sm text-muted-foreground">{outcome.label}</div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Testimonials */}
        <section className="py-24">
          <div className="max-w-7xl mx-auto px-6">
            <div className="text-center mb-16">
              <h2 className="text-3xl md:text-4xl font-semibold mb-4">
                What students say
              </h2>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-6 max-w-6xl mx-auto">
              {testimonials.map((testimonial) => (
                <Card key={testimonial.name}>
                  <p className="text-muted-foreground mb-6 leading-relaxed">
                    "{testimonial.text}"
                  </p>
                  <div className="flex items-center gap-3">
                    <div className="w-10 h-10 rounded-full bg-accent/10 flex items-center justify-center">
                      <Users className="w-5 h-5 text-accent" />
                    </div>
                    <div>
                      <div className="font-semibold text-sm">{testimonial.name}</div>
                      <div className="text-xs text-muted-foreground">{testimonial.role}</div>
                    </div>
                  </div>
                </Card>
              ))}
            </div>
          </div>
        </section>

        {/* FAQ */}
        <section className="py-24 bg-secondary/30">
          <div className="max-w-3xl mx-auto px-6">
            <div className="text-center mb-16">
              <h2 className="text-3xl md:text-4xl font-semibold mb-4">
                Frequently asked questions
              </h2>
            </div>

            <div className="space-y-3">
              {faqs.map((faq, idx) => (
                <div
                  key={idx}
                  className="bg-card border border-border rounded-lg overflow-hidden"
                >
                  <button
                    onClick={() => setOpenFaq(openFaq === idx ? null : idx)}
                    className="w-full px-6 py-4 flex items-center justify-between hover:bg-secondary/50 transition-colors"
                  >
                    <span className="font-semibold text-left">{faq.question}</span>
                    <ChevronDown
                      className={`w-5 h-5 text-muted-foreground transition-transform ${
                        openFaq === idx ? 'rotate-180' : ''
                      }`}
                    />
                  </button>
                  {openFaq === idx && (
                    <div className="px-6 pb-4 pt-2 text-muted-foreground">
                      {faq.answer}
                    </div>
                  )}
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* CTA Section */}
        <section className="py-24">
          <div className="max-w-4xl mx-auto px-6 text-center">
            <h2 className="text-3xl md:text-4xl font-semibold mb-4">
              Start building your DSA skills today
            </h2>
            <p className="text-lg text-muted-foreground mb-8 max-w-2xl mx-auto">
              Join thousands of students mastering algorithms and data structures through consistent daily practice
            </p>
            <Button size="lg" onClick={onGetStarted}>
              Get Started Free
              <ArrowRight className="w-4 h-4 ml-2" />
            </Button>
            <p className="text-sm text-muted-foreground mt-4">
              No credit card required • Free trial • Cancel anytime
            </p>
          </div>
        </section>
      </main>

      {/* Footer */}
      <footer className="border-t border-border bg-secondary/30">
        <div className="max-w-7xl mx-auto px-6 py-12">
          <div className="grid grid-cols-2 md:grid-cols-5 gap-8 mb-12">
            <div className="col-span-2">
              <div className="flex items-center gap-2 mb-4">
                <div className="w-8 h-8 rounded-lg bg-accent flex items-center justify-center">
                  <Code2 className="w-5 h-5 text-accent-foreground" />
                </div>
                <span className="font-semibold text-lg">Skilloop</span>
              </div>
              <p className="text-sm text-muted-foreground max-w-xs">
                Master data structures and algorithms through consistent daily practice.
              </p>
            </div>

            <div>
              <h4 className="font-semibold mb-3 text-sm">Product</h4>
              <ul className="space-y-2 text-sm text-muted-foreground">
                <li><a href="#" className="hover:text-foreground transition-colors">Features</a></li>
                <li><a href="#" className="hover:text-foreground transition-colors">Pricing</a></li>
                <li><a href="#" className="hover:text-foreground transition-colors">Roadmap</a></li>
              </ul>
            </div>

            <div>
              <h4 className="font-semibold mb-3 text-sm">Company</h4>
              <ul className="space-y-2 text-sm text-muted-foreground">
                <li><a href="#" className="hover:text-foreground transition-colors">About</a></li>
                <li><a href="#" className="hover:text-foreground transition-colors">Blog</a></li>
                <li><a href="#" className="hover:text-foreground transition-colors">Careers</a></li>
              </ul>
            </div>

            <div>
              <h4 className="font-semibold mb-3 text-sm">Support</h4>
              <ul className="space-y-2 text-sm text-muted-foreground">
                <li><a href="#" className="hover:text-foreground transition-colors">Help Center</a></li>
                <li><a href="#" className="hover:text-foreground transition-colors">Contact</a></li>
                <li><a href="#" className="hover:text-foreground transition-colors">Privacy</a></li>
              </ul>
            </div>
          </div>

          <div className="border-t border-border pt-8 flex flex-col md:flex-row items-center justify-between gap-4">
            <div className="text-sm text-muted-foreground">
              © 2026 Skilloop. All rights reserved.
            </div>
            <div className="flex gap-6 text-sm text-muted-foreground">
              <a href="#" className="hover:text-foreground transition-colors">Terms</a>
              <a href="#" className="hover:text-foreground transition-colors">Privacy</a>
              <a href="#" className="hover:text-foreground transition-colors">Cookies</a>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
}
