'use client';

import { useRouter } from 'next/navigation';
import { Logo } from '@/components/ui/logo';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Check } from 'lucide-react';
import Link from 'next/link';

const plans = [
  {
    name: 'Free',
    price: '$0',
    desc: 'Perfect for getting started',
    features: ['20 generations per month', '3 projects', 'Basic templates', 'wavoai.app subdomain'],
    cta: 'Get Started',
    href: '/sign-up',
  },
  {
    name: 'Pro',
    price: '$19',
    period: '/mo',
    desc: 'For professionals and small teams',
    features: ['500 generations per month', 'Unlimited projects', 'All templates', 'Custom domain support', 'Priority AI processing'],
    cta: 'Subscribe',
    href: '/sign-up',
    popular: true,
  },
  {
    name: 'Agency',
    price: '$79',
    period: '/mo',
    desc: 'For agencies and power users',
    features: ['Unlimited generations', 'Unlimited projects', 'API access', 'White-label option', 'Team seats', 'Priority support'],
    cta: 'Subscribe',
    href: '/sign-up',
  },
];

export default function PricingPage() {
  const router = useRouter();

  return (
    <div className="min-h-screen bg-bg-base">
      <header className="h-12 border-b border-border-dim flex items-center justify-between px-6">
        <Logo size="sm" />
        <div className="flex items-center gap-3">
          <Button variant="ghost" size="sm" onClick={() => router.push('/dashboard')}>Dashboard</Button>
          <Button variant="ghost" size="sm" onClick={() => router.push('/templates')}>Templates</Button>
        </div>
      </header>

      <main className="max-w-5xl mx-auto px-6 py-16">
        <div className="text-center mb-14">
          <h1 className="text-3xl font-medium text-text-primary">Simple, transparent pricing</h1>
          <p className="text-md text-text-secondary mt-2">Start free. Upgrade as you grow.</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          {plans.map((plan) => (
            <div
              key={plan.name}
              className={`p-6 rounded-lg border ${
                plan.popular ? 'bg-bg-elevated border-border-bright' : 'bg-bg-surface border-border-base'
              } transition-all duration-150`}
            >
              <div className="flex items-center justify-between mb-4">
                <h3 className="text-lg font-medium text-text-primary">{plan.name}</h3>
                {plan.popular && <Badge variant="success">Popular</Badge>}
              </div>
              <div className="mb-1">
                <span className="text-3xl font-medium text-text-primary">{plan.price}</span>
                {plan.period && <span className="text-sm text-text-muted ml-1">{plan.period}</span>}
              </div>
              <p className="text-sm text-text-secondary mb-6">{plan.desc}</p>
              <ul className="space-y-2.5 mb-6">
                {plan.features.map((f) => (
                  <li key={f} className="flex items-center gap-2.5 text-sm text-text-secondary">
                    <Check size={14} className="text-green flex-shrink-0" />
                    {f}
                  </li>
                ))}
              </ul>
              <Link href={plan.href}>
                <Button variant={plan.popular ? 'primary' : 'ghost'} className="w-full">
                  {plan.cta}
                </Button>
              </Link>
            </div>
          ))}
        </div>
      </main>
    </div>
  );
}