'use client';

import { motion } from 'framer-motion';
import { ArrowRight, Sparkles, Eye, Globe, GitBranch, Cpu, Check, ChevronDown, MessageSquare, Cloud } from 'lucide-react';
import Link from 'next/link';
import { Logo } from '@/components/ui/logo';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { useState } from 'react';

const stagger = {
  animate: { transition: { staggerChildren: 0.05 } },
};

const fadeUp = {
  initial: { opacity: 0, y: 8 },
  animate: { opacity: 1, y: 0, transition: { duration: 0.25 } },
};

const fadeIn = {
  initial: { opacity: 0 },
  animate: { opacity: 1, transition: { duration: 0.2 } },
};

// Navigation
function Nav() {
  return (
    <nav className="fixed top-0 left-0 right-0 z-50 bg-bg-base/80 backdrop-blur-xl border-b border-border-dim">
      <div className="max-w-7xl mx-auto flex items-center justify-between h-12 px-6">
        <Logo />
        <div className="flex items-center gap-4">
          <Link href="/templates" className="text-sm text-text-secondary hover:text-text-primary transition-colors">Templates</Link>
          <Link href="/pricing" className="text-sm text-text-secondary hover:text-text-primary transition-colors">Pricing</Link>
          <Link href="/sign-in">
            <Button variant="ghost" size="sm">Sign In</Button>
          </Link>
          <Link href="/sign-up">
            <Button variant="primary" size="sm">Get Started</Button>
          </Link>
        </div>
      </div>
    </nav>
  );
}

// Features data
const features = [
  { icon: MessageSquare, title: 'Natural Language Input', desc: 'Describe what you want in plain English. No coding required.' },
  { icon: Cpu, title: 'Multi-Agent Pipeline', desc: '6 specialized AI agents work in parallel to build your site.' },
  { icon: Eye, title: 'Live Preview', desc: 'See changes in real-time as the AI generates your site.' },
  { icon: Cloud, title: 'One-Click Deploy', desc: 'Deploy to your subdomain instantly with a single click.' },
  { icon: GitBranch, title: 'Version History', desc: 'Every generation is saved. Go back to any version.' },
  { icon: Globe, title: 'Custom Domains', desc: 'Use your own domain or a free wavoai.app subdomain.' },
];

// Agent data
const agents = [
  { name: 'Orchestrator', role: 'Project Manager', desc: 'Analyzes your prompt and creates a structured project brief.', color: '#4D9EFF' },
  { name: 'Design', role: 'UI/UX Designer', desc: 'Creates a complete design system with colors, typography, and layout.', color: '#3ECF8E' },
  { name: 'Content', role: 'Copywriter', desc: 'Writes compelling, conversion-focused copy. No Lorem Ipsum.', color: '#F5A623' },
  { name: 'SEO', role: 'SEO Specialist', desc: 'Optimizes meta tags, structured data, and accessibility.', color: '#F05252' },
  { name: 'Code', role: 'Senior Engineer', desc: 'Generates production-ready HTML/CSS/JS code.', color: '#4D9EFF' },
  { name: 'QA', role: 'Quality Engineer', desc: 'Reviews code, fixes issues, and scores quality.', color: '#3ECF8E' },
];

// FAQ data
const faqs = [
  { q: 'How does Forge work?', a: 'You describe your website in natural language. Our multi-agent AI pipeline analyzes your request, designs the site, writes the content, generates the code, and previews it — all in under 10 seconds.' },
  { q: 'Can I edit the generated site?', a: 'Yes! You can make surgical edits via chat, or directly edit the code in the built-in Monaco editor. Every change is saved as a new version.' },
  { q: 'What kind of websites can I build?', a: 'Landing pages, portfolios, business sites, blogs, dashboards, and more. Forge handles any static HTML/CSS/JS website.' },
  { q: 'Can I use my own domain?', a: 'Yes, Pro and Agency plans support custom domains. Free plan includes a wavoai.app subdomain.' },
  { q: 'Is there a free plan?', a: 'Yes! Free plan includes 20 generations and 3 projects with a wavoai.app subdomain.' },
];

function FAQItem({ q, a }: { q: string; a: string }) {
  const [open, setOpen] = useState(false);
  return (
    <div className="border-b border-border-dim py-4">
      <button
        onClick={() => setOpen(!open)}
        className="flex items-center justify-between w-full text-left"
      >
        <span className="text-md text-text-primary">{q}</span>
        <ChevronDown className={`text-text-muted transition-transform duration-150 ${open ? 'rotate-180' : ''}`} size={16} />
      </button>
      {open && <p className="mt-3 text-sm text-text-secondary leading-relaxed">{a}</p>}
    </div>
  );
}

export default function LandingPage() {
  return (
    <motion.div initial="initial" animate="animate" className="bg-bg-base min-h-screen">
      <Nav />

      {/* Hero */}
      <section className="pt-32 pb-20 px-6">
        <motion.div variants={stagger} className="max-w-4xl mx-auto text-center">
          <motion.div variants={fadeIn} className="flex justify-center mb-6">
            <Badge variant="success" className="gap-1.5">
              <Sparkles size={11} />
              AI-Powered Website Builder
            </Badge>
          </motion.div>
          <motion.h1 variants={fadeUp} className="text-4xl md:text-4xl font-medium tracking-tight leading-tight text-text-primary max-w-3xl mx-auto">
            Build websites with AI.
            <br />
            <span className="text-text-secondary">Instantly.</span>
          </motion.h1>
          <motion.p variants={fadeUp} className="mt-5 text-md text-text-secondary max-w-xl mx-auto leading-relaxed">
            Describe your website in natural language. Forge&apos;s multi-agent AI pipeline builds, previews, and deploys it in under 10 seconds.
          </motion.p>
          <motion.div variants={fadeUp} className="flex items-center justify-center gap-3 mt-8">
            <Link href="/sign-up">
              <Button variant="primary" size="lg" className="gap-2">
                Start Building Free <ArrowRight size={14} />
              </Button>
            </Link>
            <Link href="/templates">
              <Button variant="ghost" size="lg">View Templates</Button>
            </Link>
          </motion.div>
        </motion.div>
      </section>

      {/* Stats */}
      <motion.section variants={fadeIn} className="border-y border-border-dim py-8">
        <div className="max-w-4xl mx-auto flex items-center justify-around px-6">
          {[
            { label: 'Sites Built', value: '10K+' },
            { label: 'Generations', value: '50K+' },
            { label: 'Avg Rating', value: '4.9' },
          ].map((stat) => (
            <div key={stat.label} className="text-center">
              <div className="text-2xl font-medium text-text-primary">{stat.value}</div>
              <div className="text-sm text-text-muted mt-1">{stat.label}</div>
            </div>
          ))}
        </div>
      </motion.section>

      {/* How It Works */}
      <section className="py-20 px-6">
        <div className="max-w-5xl mx-auto">
          <div className="text-center mb-14">
            <h2 className="text-2xl font-medium text-text-primary">How It Works</h2>
            <p className="text-md text-text-secondary mt-2">Three simple steps to your live website.</p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {[
              { step: '01', icon: MessageSquare, title: 'Describe', desc: 'Tell Forge what you want in natural language.' },
              { step: '02', icon: Eye, title: 'Preview', desc: 'Watch as AI generates and previews your site in real-time.' },
              { step: '03', icon: Cloud, title: 'Deploy', desc: 'Publish to your subdomain with one click.' },
            ].map((item) => (
              <motion.div
                key={item.step}
                variants={fadeUp}
                className="text-center p-6 rounded-lg bg-bg-surface border border-border-base hover:border-border-strong transition-all duration-150"
              >
                <div className="w-12 h-12 mx-auto rounded-lg bg-bg-elevated border border-border-base flex items-center justify-center mb-4">
                  <item.icon size={20} className="text-text-secondary" />
                </div>
                <div className="text-xs font-mono text-text-muted mb-2">{item.step}</div>
                <h3 className="text-lg font-medium text-text-primary mb-2">{item.title}</h3>
                <p className="text-sm text-text-secondary">{item.desc}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Features */}
      <section className="py-20 px-6 border-t border-border-dim">
        <div className="max-w-5xl mx-auto">
          <div className="text-center mb-14">
            <h2 className="text-2xl font-medium text-text-primary">Everything You Need</h2>
            <p className="text-md text-text-secondary mt-2">Powerful features for building modern websites.</p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            {features.map((f) => (
              <motion.div
                key={f.title}
                variants={fadeUp}
                className="p-5 rounded-lg bg-bg-surface border border-border-base hover:border-border-strong transition-all duration-150"
              >
                <div className="w-9 h-9 rounded-lg bg-bg-elevated border border-border-base flex items-center justify-center mb-3">
                  <f.icon size={16} className="text-text-secondary" />
                </div>
                <h3 className="text-md font-medium text-text-primary mb-1">{f.title}</h3>
                <p className="text-sm text-text-secondary leading-relaxed">{f.desc}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Agents */}
      <section className="py-20 px-6 border-t border-border-dim">
        <div className="max-w-5xl mx-auto">
          <div className="text-center mb-14">
            <h2 className="text-2xl font-medium text-text-primary">6 Specialized AI Agents</h2>
            <p className="text-md text-text-secondary mt-2">A multi-agent pipeline that works in parallel to build your site.</p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            {agents.map((agent) => (
              <motion.div
                key={agent.name}
                variants={fadeUp}
                className="p-5 rounded-lg bg-bg-surface border border-border-base hover:border-border-strong transition-all duration-150"
              >
                <div className="flex items-center gap-2 mb-3">
                  <div className="w-2 h-2 rounded-full" style={{ backgroundColor: agent.color }} />
                  <Badge>{agent.role}</Badge>
                </div>
                <h3 className="text-md font-medium text-text-primary mb-1">{agent.name}</h3>
                <p className="text-sm text-text-secondary leading-relaxed">{agent.desc}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Pricing */}
      <section className="py-20 px-6 border-t border-border-dim">
        <div className="max-w-5xl mx-auto">
          <div className="text-center mb-14">
            <h2 className="text-2xl font-medium text-text-primary">Simple Pricing</h2>
            <p className="text-md text-text-secondary mt-2">Start free. Upgrade as you grow.</p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            {[
              { name: 'Free', price: '$0', desc: '20 generations/mo · 3 projects · wavoai.app subdomain', features: ['20 Generations', '3 Projects', 'Basic Templates', 'wavoai.app Subdomain'], cta: 'Get Started' },
              { name: 'Pro', price: '$19', period: '/mo', desc: '500 generations/mo · Unlimited projects · Custom domain', features: ['500 Generations', 'Unlimited Projects', 'All Templates', 'Custom Domain', 'Priority AI'], cta: 'Subscribe', popular: true },
              { name: 'Agency', price: '$79', period: '/mo', desc: 'Unlimited · API access · White-label · Team seats', features: ['Unlimited Generations', 'Unlimited Projects', 'API Access', 'White-label', 'Team Seats'], cta: 'Subscribe' },
            ].map((plan) => (
              <motion.div
                key={plan.name}
                variants={fadeUp}
                className={`p-6 rounded-lg border ${plan.popular ? 'bg-bg-elevated border-border-bright' : 'bg-bg-surface border-border-base'} transition-all duration-150`}
              >
                <div className="flex items-center justify-between mb-4">
                  <h3 className="text-lg font-medium text-text-primary">{plan.name}</h3>
                  {plan.popular && <Badge variant="success">Popular</Badge>}
                </div>
                <div className="mb-4">
                  <span className="text-3xl font-medium text-text-primary">{plan.price}</span>
                  {plan.period && <span className="text-sm text-text-muted ml-1">{plan.period}</span>}
                </div>
                <p className="text-sm text-text-secondary mb-6">{plan.desc}</p>
                <ul className="space-y-2 mb-6">
                  {plan.features.map((f) => (
                    <li key={f} className="flex items-center gap-2 text-sm text-text-secondary">
                      <Check size={14} className="text-green" />
                      {f}
                    </li>
                  ))}
                </ul>
                <Button variant={plan.popular ? 'primary' : 'ghost'} className="w-full">
                  {plan.cta}
                </Button>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* FAQ */}
      <section className="py-20 px-6 border-t border-border-dim">
        <div className="max-w-3xl mx-auto">
          <div className="text-center mb-10">
            <h2 className="text-2xl font-medium text-text-primary">FAQ</h2>
          </div>
          {faqs.map((faq) => (
            <FAQItem key={faq.q} q={faq.q} a={faq.a} />
          ))}
        </div>
      </section>

      {/* Footer */}
      <footer className="border-t border-border-dim py-8 px-6">
        <div className="max-w-5xl mx-auto flex items-center justify-between">
          <Logo size="sm" />
          <div className="flex items-center gap-6">
            <Link href="/templates" className="text-sm text-text-muted hover:text-text-secondary transition-colors">Templates</Link>
            <Link href="/pricing" className="text-sm text-text-muted hover:text-text-secondary transition-colors">Pricing</Link>
            <Link href="/sign-in" className="text-sm text-text-muted hover:text-text-secondary transition-colors">Sign In</Link>
          </div>
          <div className="text-sm text-text-muted">&copy; 2024 Forge. All rights reserved.</div>
        </div>
      </footer>
    </motion.div>
  );
}